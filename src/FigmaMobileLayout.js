import {prepareSetCard} from './components/aura/set-card.js'
import {prepareAddActions} from './components/aura/add-action.js'

/** Adapt only scroll regions and fixed chrome; preserve every saved layer's geometry. */
export function prepareMobileScreen(canvas,meta){
 const screen=canvas.firstElementChild
 screen.classList.add('fm-screen')
 // Aura 582:161. Leave raw reference mode and unrelated icons untouched.
 for(const icon of screen.querySelectorAll('[data-name="Placeholder"] > :is([data-name="Icon"],[data-fm-component="Icon"],[data-fm-component="Icon1"])')){
   const copy=icon.nextElementSibling
   if(copy?.dataset.name!=='Text')continue
   Object.assign(icon.style,{width:'120px',height:'120px',flexShrink:'0'})
   copy.style.marginTop='32px'
 }
 Object.assign(screen.style,{width:'375px',height:'100%',overflow:'hidden'})
 const canvasBox=canvas.getBoundingClientRect(),ratio=canvasBox.width/375||1
 const bars=[...screen.querySelectorAll('[data-name="Tab Bar" i]')].filter(n=>[...n.querySelectorAll('p')].some(p=>p.textContent.trim()==='Home'))
 const visibleBars=bars.filter(n=>(n.getBoundingClientRect().bottom-canvasBox.top)/ratio<=meta.height+.5)
 const nav=(visibleBars.length?visibleBars:bars).at(-1)
 let navGap=0
 if(nav){navGap=nav.classList.contains('bottom-0')?0:Math.max(0,meta.height-(nav.getBoundingClientRect().bottom-canvasBox.top)/ratio);screen.append(nav);Object.assign(nav.style,{position:'absolute',top:'auto',bottom:navGap+'px',left:'0',right:'0',zIndex:'10'})}
 const chrome=[...screen.children].filter(el=>el!==nav&&getComputedStyle(el).position==='absolute'&&(getComputedStyle(el).bottom==='0px')&&!el.matches('[data-name="Status bar"]'))
 const footerHeight=Math.max((nav?.getBoundingClientRect().height||0)+navGap*ratio,...chrome.filter(n=>!n.querySelector('[data-name="Status bar"]')&&!/Blackout|Overlay/i.test(n.getAttribute('data-name')||'')&&n.getBoundingClientRect().height/ratio<=220).map(n=>n.getBoundingClientRect().height),0)
 const reserve=footerHeight/ratio
 for(const el of screen.children){
  if(el===nav||chrome.includes(el))continue
  const css=getComputedStyle(el),top=parseFloat(css.top)
  if(css.position!=='absolute'||!Number.isFinite(top)||top>54||el.matches('[data-name="Status bar"]'))continue
  const available=canvas.clientHeight-top-reserve
  if(el.scrollHeight>available+1){
   Object.assign(el.style,{maxHeight:`calc(100% - ${top+reserve}px)`,overflowY:'auto',scrollbarWidth:'none',overscrollBehavior:'contain'})
   el.dataset.fmScroll=''
  }
 }
 // Full-page exports keep the same content but pin their original CTA footer.
 if(meta.id==='98:895'||meta.group==='home'&&/Mobile Main/.test(meta.name)){
  const content=screen.children[0]
  Object.assign(content.style,{height:'100%',maxHeight:'100%',overflowY:'auto',scrollbarWidth:'none',paddingBottom:`${reserve}px`})
  content.dataset.fmScroll=''
 }
 // Some payment frames specify the original 812px footer with an explicit top.
 for(const el of screen.children){
  const css=getComputedStyle(el),top=parseFloat(css.top)
  if(css.position==='absolute'&&top>600&&el.querySelector('[data-name="Home Indicator"]')&&!el.querySelector('[data-name="Status bar"]')){
   const gap=Math.max(0,meta.height-top-el.getBoundingClientRect().height/ratio)
   Object.assign(el.style,{top:'auto',bottom:gap+'px'})
  }
 }
 repairMobileAssets(screen)
}

export function repairMobileAssets(screen){
 prepareAddActions(screen)
 // The source headline contains explicit Figma line breaks. Keep those lines
 // intact even when SF Pro resolves through a platform font on non-Apple hosts.
 for(const headline of screen.querySelectorAll('[class*="SF_Pro"]')){
  const apple=/Mac|iPhone|iPad|iPod/.test(navigator.platform)
  headline.style.fontVariationSettings='normal'
  if(!apple){headline.style.fontFamily='Arial,sans-serif';headline.style.fontWeight='700'}
  headline.style.width='343px'
  for(const p of headline.querySelectorAll(':scope > p'))p.style.whiteSpace='nowrap'
 }
 // Figma's export encoded a flipped fill using negative CSS dimensions.
 for(const img of screen.querySelectorAll('img[src$="10897.png"]'))Object.assign(img.style,{width:'609.34%',height:'207.75%',left:'-419.56%',top:'-84.94%',transform:'rotate(180deg)'})
 // SVG export loses Figma's progressive blur; share the product/catalog implementation.
 for(const img of screen.querySelectorAll('img[src$="109a8.svg"],img[src$="fe19b.svg"]'))prepareSetCard(img.parentElement.parentElement)
}

/** Editable text overlays the source text without adding padding or changing flow. */
export function editableText(source,{label,type='text',multiline=false,placeholder=false}={}){
 if(!source||source.querySelector('input,textarea'))return source?.querySelector('input,textarea')
 const value=source.textContent,style=getComputedStyle(source),height=source.getBoundingClientRect().height/(source.closest('.fm-canvas')?.getBoundingClientRect().width/375||1)
 const text=document.createElement('span');text.textContent=value;text.style.visibility='hidden'
 const input=document.createElement(multiline?'textarea':'input')
 if(!multiline)input.type=type
 input.className='fm-editable';input.setAttribute('aria-label',label||value)
 input.value=placeholder?'':value;input.placeholder=placeholder?value:''
 input.style.cssText=`position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:transparent;outline:0;resize:none;font:${style.font};letter-spacing:${style.letterSpacing};text-align:${style.textAlign};color:${style.color};line-height:${style.lineHeight};border-radius:0;`
 if(style.position==='static')source.style.position='relative'
 source.style.minHeight=height+'px'
 source.replaceChildren(text,input)
 return input
}

export async function awaitScreenAssets(html){
 const urls=[...new Set([...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]))]
 await Promise.all([
  document.fonts.load('500 16px "PT Root UI"'),document.fonts.load('700 16px "PT Root UI"'),
  ...urls.map(src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=resolve;image.onerror=()=>reject(new Error('Missing local Figma asset: '+src));image.src=src;if(image.complete&&image.naturalWidth)resolve()}))
 ])
}
