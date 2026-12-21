import { selectedRadioUrl } from './components/aura/selection-controls.js'
import {createApp} from './App.js'
import {prepareMobileScreen,repairMobileAssets,editableText,awaitScreenAssets} from './FigmaMobileLayout.js'
import {prepareMobileComponentHeadings} from './components/aura/mobile-component-headings.js'

const base=new URL('./figma-mobile/',import.meta.url)
const routes={home:'275:4402',search:'125:3592',favorites:'44:988',booking:'128:6036',profile:'127:3651',restaurant:'98:895',collection:'80:426',auth:'132:10714',email:'147:27679',code:'147:28032',signup:'146:27005',personal:'78:7072',dietary:'87:10062',payment:'88:11551',reviews:'103:21918',support:'106:25616',settings:'106:27450'}
const text=el=>el.textContent.replace(/\s+/g,' ').trim()
const originalAsset=name=>new URL('./assets/figma-mobile/'+name,import.meta.url).href
export async function mountFigmaMobile(root){
 const index=await fetch(new URL('index.json',base)).then(r=>r.json())
 const cache=new Map(),history=[],params=new URLSearchParams(location.search)
 let current,version=0,legacyStarted=false,legacyReady,legacyRoot,uiRoot,signedIn=true,signupIntent=false
 root.replaceChildren()
 uiRoot=document.createElement('div');uiRoot.className='fm-studio'+(params.get('mode')==='mobile'?' fm-mobile':'');uiRoot.innerHTML='<div class="fm-device"><div class="fm-viewport"><div class="fm-canvas"></div></div></div>'
 root.append(uiRoot)
 const canvas=uiRoot.querySelector('.fm-canvas'),device=uiRoot.querySelector('.fm-device'),viewport=uiRoot.querySelector('.fm-viewport')
 function resize(){if(params.has('component'))return;const s=viewport.clientWidth/375;canvas.style.transform=`scale(${s})`;canvas.style.height=`${viewport.clientHeight/s}px`;canvas.style.setProperty('--fm-height',viewport.clientHeight/s+'px')}
 new ResizeObserver(resize).observe(viewport)
 async function legacy(action){
  if(!legacyStarted){legacyStarted=true;legacyRoot=document.createElement('div');legacyRoot.className='fm-legacy';root.append(legacyRoot);createApp(legacyRoot);legacyReady=new Promise(resolve=>{const observer=new MutationObserver(()=>{const home=legacyRoot.querySelector('[data-action=home]');if(home){observer.disconnect();legacyRoot.querySelector('[data-action=deny]')?.click();resolve()}});observer.observe(legacyRoot,{childList:true,subtree:true})});legacyRoot.addEventListener('click',e=>{const a=e.target.closest('[data-action]')?.dataset.action;if(['home','profile','favorites','bookings','search-tab'].includes(a)){e.preventDefault();e.stopImmediatePropagation();uiRoot.hidden=false;legacyRoot.hidden=true;show(a==='bookings'?'booking':a==='search-tab'?'search':a)}},true)}
  if(!legacyRoot.querySelector('[data-action=home]'))await legacyReady;uiRoot.hidden=true;legacyRoot.hidden=false
  if(action==='planner')legacyRoot.querySelector('[data-action=search]')?.click()
  else if(action==='filters'){legacyRoot.querySelector('[data-action=search-tab]')?.click();setTimeout(()=>legacyRoot.querySelector('[data-action=filters]')?.click(),100)}
  else if(action==='book'){legacyRoot.querySelector('[data-action=restaurant][data-id="7"]')?.click();legacyRoot.querySelector('[data-detail-book]')?.click()}
  else if(action==='reviews'){legacyRoot.querySelector('[data-action=restaurant][data-id="7"]')?.click();legacyRoot.querySelector('[data-detail-reviews]')?.click()}
  else if(action==='notifications')legacyRoot.querySelector('[data-action=notifications]')?.click()
 }
 function bind(el,fn,label){if(!el)return;el.dataset.fmAction='';el.setAttribute('role','button');el.tabIndex=0;if(label)el.setAttribute('aria-label',label);if(el.matches('[data-name="Buttons"]')&&[...el.querySelectorAll('p')].some(p=>getComputedStyle(p).color==='rgb(181, 183, 186)')){el.setAttribute('aria-disabled','true');el.tabIndex=-1}el.addEventListener('click',e=>{e.stopPropagation();if(el.getAttribute('aria-disabled')!=='true')fn(e)});el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(el.getAttribute('aria-disabled')!=='true')fn(e)}})}
 function enableSave(label='Save changes'){for(const p of canvas.querySelectorAll('p'))if(text(p)===label){const b=target(p);b.style.backgroundColor='#ff6c53';p.style.color='#fff';b.setAttribute('aria-disabled','false');b.tabIndex=0}}
 function target(p){let node=p;for(let i=0;i<5&&node.parentElement&&node.parentElement!==canvas.firstElementChild;i++){const name=node.getAttribute('data-name')||'';if(/^(Buttons|Button|List item|Tab Item|Main button|Set card|Rest card|Chips|Segment text)/i.test(name))return node;node=node.parentElement}return p.parentElement}
 function words(label,fn){for(const p of canvas.querySelectorAll('p'))if(text(p).toLowerCase()===label.toLowerCase())bind(target(p),fn,label)}
 function back(){show(history.pop()||'home',false)}
 function sourceNode(id){return canvas.querySelector(`[data-node-id="${id}"]`)}
 function formField(slot,label,type='text'){
  if(!slot||slot.querySelector('input'))return
  const labels=[...slot.querySelectorAll('p')],value=labels.at(-1),placeholder=labels.length===1
  const input=editableText(value,{label,type,placeholder});input?.addEventListener('input',()=>enableSave());return input
 }
 function wire(meta){
  const home=()=>show('home'),to=r=>()=>show(r)
  words('Home',home);words('Restaurant',to('search'));words('Favorites',to('favorites'));words('Booking',to('booking'));words('Profile',to('profile'))
  const navRoutes={Home:'home',Restaurant:'search',Favorites:'favorites',Booking:'booking',Profile:'profile'}
  for(const p of canvas.querySelectorAll('[data-name="Tab Bar" i] p'))if(navRoutes[text(p)])bind(p.parentElement.parentElement,to(navRoutes[text(p)]),text(p))
  for(const el of canvas.querySelectorAll('[data-name="arrow_left_outline_24"]'))bind(el.parentElement,back,'Back')
  if(meta.group==='home'){
   words('Find a restaurant or a city',()=>legacy('planner'));for(const name of ['Discounts and cashback','Popular now','Best terraces','New location','Amazing view','Family dinners','More','Choose restaurant'])words(name,to('collection'))
   words('10% discount on the first booking',to('152:1929'));words('Well',home);words('Got it',home)
   for(const el of canvas.querySelectorAll('[data-name="Location"]'))bind(el,to('275:6301'),'Choose city')
   for(const el of canvas.querySelectorAll('[data-name="Notifications"]'))bind(el,()=>legacy('notifications'),'Notifications')
   for(const el of canvas.querySelectorAll('[data-name="City input"],[data-name="Input search"]'))formField(el,'Search city','search')
   for(const p of canvas.querySelectorAll('p'))if(/^(Amsterdam|Alkmaar|Almere|Haarlem)$/.test(text(p)))bind(target(p),home,'Choose '+text(p))
  }
  for(const el of canvas.querySelectorAll('[data-name="Rest card"]'))bind(el,to('restaurant'),'Open restaurant')
  for(const el of canvas.querySelectorAll('[data-fm-component="Favourites"],[data-name="Favourites"]')){if(el.querySelector('[data-name="share_outline_24"]'))continue;const img=el.querySelector('img');if(!img)continue;let active=/0d3ba|0e558/.test(img.src)||!!el.querySelector('[data-name*="filled"]');bind(el,()=>{active=!active;img.src=originalAsset(active?'0d3ba.svg':'0a5d4.svg');el.setAttribute('aria-pressed',String(active))},'Save restaurant');el.setAttribute('aria-pressed',String(active))}
  for(const el of canvas.querySelectorAll('[data-name="filter_24"]'))bind(el.parentElement,()=>legacy('filters'),'Filters')
  for(const p of canvas.querySelectorAll('p'))if(/^\d{2}:\d{2}$/.test(text(p)))bind(target(p),to('restaurant'),'Choose '+text(p))
  if(meta.group==='restaurant'){words('Choose a table',()=>legacy('book'));words('Book a table',()=>legacy('book'));words('Change details',()=>legacy('planner'));words('All reviews',()=>legacy('reviews'));for(const el of canvas.querySelectorAll('[data-name="Map"]'))bind(el,to('175:1115'),'Open map')}
  if(meta.group==='booking'){words('Explore restaurants',to('search'));words('Log in',to('auth'));words('Log in or sign up',to('auth'));words('View restaurant',to('restaurant'));words('History',to('135:14227'));words('Active',to('booking'))}
  if(meta.group==='profile'||meta.group==='auth'){
   words('Anastasiya Kuzavkova',to('personal'));words('Dietary preferences',to('dietary'));words('Payment',to('payment'));words('My reviews',to('reviews'));words('Settings',to('settings'));words('Get support',to('support'))
   // Titles are not navigation targets on their own detail screen.
   const header=canvas.querySelector('[data-name="Headline"]');if(header)header.querySelectorAll('[data-fm-action]').forEach(n=>{n.removeAttribute('role');n.removeAttribute('tabindex')})
   for(const el of canvas.querySelectorAll('[data-fm-component="Toggle"]')){const thumb=el.querySelector('[data-name="Block / Default / All-Corners"]'),track=el.querySelector(':scope > img');if(!thumb||!track)continue;let on=parseFloat(getComputedStyle(thumb).left)>15;const onboard=/d550d|346f5/.test(track.src);bind(el,()=>{on=!on;track.src=originalAsset(on?(onboard?'346f5.svg':'9b38d.svg'):(onboard?'d550d.svg':'dfe1a.svg'));thumb.style.left=on?'30px':'2px';el.setAttribute('aria-checked',String(on));enableSave()},'Toggle '+text(el.parentElement.querySelector('p')||el));el.setAttribute('role','switch');el.setAttribute('aria-checked',String(on))}
   for(const el of canvas.querySelectorAll('[data-fm-component="RadioButtons"]')){bind(el,()=>{for(const r of canvas.querySelectorAll('[data-fm-component="RadioButtons"]')){r.querySelector('img').src=r===el?selectedRadioUrl:originalAsset('edda8.svg');r.setAttribute('aria-checked',String(r===el))}enableSave()},'Select payment method');el.setAttribute('role','radio');el.setAttribute('aria-checked',String(JSON.parse(el.dataset.fmProps||'{}').status===true))}
   if(meta.id==='127:3651'||/^127:/.test(meta.id))return
   words('Save changes',to('profile'));words('Save preferences',to('profile'));words('Log in or sign up',to('auth'));words('Choose a language',to('111:28827'));words('Privacy Policy',to('111:29187'));words('Terms of service',to('111:29187'));words('Log out',meta.id==='111:29063'?()=>{signedIn=false;show('97:1186')}:to('111:29063'));words('Delete the account',to('111:28961'));words('Keep account',to('settings'));words('Delete account',()=>{signedIn=false;show('97:1186')});words('Cancel',to('settings'));words('Stay logged in',to('settings'));words('Add payment method',to('90:12014'));words('Add a payment method',to('90:12014'));words('Change the review',to('101:15469'));words('Leave a review',to('101:15469'));words('Save review',to('103:21918'))
   if(meta.id==='88:11551'){words('Personal',to('104:22281'));words('Personal 2',to('104:22281'))}
   words('Keep payment method',to('payment'));words('Delete this payment method',to('90:12866'))
   if(meta.id==='101:15469'||meta.id==='104:23169'){const ratings=[...canvas.querySelectorAll('p')].filter(p=>/^(?:[1-9]|10)$/.test(text(p)));for(const p of ratings)bind(target(p),()=>{for(const r of ratings){target(r).style.backgroundColor=r===p?'var(--aura-color-background-primary-invert,#2f3337)':'#f5f7f9';r.style.color=r===p?'#fff':'#2f3337'}enableSave('Save review')},'Rate '+text(p));for(const p of canvas.querySelectorAll('p'))if(text(p)==='Food, atmosphere, service…'){const input=editableText(p,{label:'Your review',multiline:true,placeholder:true});input.maxLength=1000;input.addEventListener('input',()=>{enableSave('Save review');const count=[...canvas.querySelectorAll('p')].find(x=>/^\d+\/1000$/.test(text(x)));if(count)count.textContent=input.value.length+'/1000'})}}
   if(meta.id==='78:7072'||meta.id==='135:24559')for(const el of canvas.querySelectorAll('[data-name="Input"]'))formField(el,el.textContent.includes('Surname')?'Surname':el.textContent.includes('Email')?'Email':'Name')
  }
  if(meta.group==='auth'){
   words('Continue with Email',to('email'));words('Continue with Emaii',to('email'));words('Sign up!',()=>{signupIntent=true;show('signup')});words('Sign up',()=>{signupIntent=true;show('signup')})
   if(['132:10714','135:22658','135:23264','146:27005','143:25550'].includes(meta.id)){words('Continue with Email',to('email'));words('Log in',to('auth'));return}
   if(meta.id==='135:24559'||meta.id==='136:24744'){words('Continue',to('147:27139'));return}
   if(meta.id==='147:27139'){words('Save changes',to('profile'));words('Skip',to('profile'));return}
   if(meta.codeScreen)return
   const allP=[...canvas.querySelectorAll('p')]
   if(allP.some(p=>/Enter the CODE/.test(text(p)))){const fields=allP.filter(p=>text(p)==='4').map((p,i)=>{const input=editableText(p,{label:'Code digit '+(i+1)});input.dataset.fmOtp='';input.inputMode='numeric';input.maxLength=1;return input});fields.forEach((f,i)=>f.addEventListener('input',()=>{f.value=f.value.replace(/\D/g,'').slice(-1);if(f.value)fields[i+1]?.focus()}));words('Continue',()=>{if(fields.every(f=>f.value)){signedIn=true;show(signupIntent?'135:24559':'profile')}});words('Resend code',to('code'))}
   else{const mail=allP.find(p=>text(p)==='Mail');let input;if(mail){input=formField(mail.parentElement.parentElement,'Email','email');input?.addEventListener('keydown',e=>{if(e.key==='Enter'&&input.validity.valid&&input.value)show('code')});input?.addEventListener('input',()=>{for(const p of allP.filter(p=>text(p)==='Log in')){const button=target(p),valid=input.value&&input.validity.valid;button.style.backgroundColor=valid?'#ff6c53':'#ebebeb';p.style.color=valid?'#fff':'#b5b7ba';button.setAttribute('aria-disabled',String(!valid))}})}words('Log in',()=>{if(input?.value&&input.validity.valid)show('code')});words('Continue',to('code'))}
  }
 }
 async function show(route,push=true){if(!signedIn&&route==='profile')route='97:1186';if(!signedIn&&route==='booking')route='128:1085';const id=routes[route]||route,meta=index.find(s=>s.id===id);if(!meta||push&&id===current)return
  const token=++version;if(push&&current)history.push(current);current=id
  const data=cache.get(id)||await fetch(new URL(meta.file,base)).then(r=>r.json());if(token!==version)return;cache.set(id,data)
  await awaitScreenAssets(data.html);if(token!==version)return
  canvas.innerHTML=data.html;canvas.dataset.screen=id;device.setAttribute('aria-label',data.name);resize()
  if(params.get('qa')!=='reference')prepareMobileScreen(canvas,data)
  else repairMobileAssets(canvas.firstElementChild)
  if(!params.has('qa')||params.get('qa')==='interactive')wire(data)
  if(params.has('component')){
   repairMobileAssets(canvas.firstElementChild)
   const id=params.get('component'),target=[...canvas.querySelectorAll('[data-node-id],[id]')].find(n=>(n.getAttribute('data-node-id')||n.id)===id)
   if(target&&params.get('componentHeadings')==='app')prepareMobileComponentHeadings(target,{name:params.get('componentName'),screenId:meta.id})
   if(target){const box=target.getBoundingClientRect(),clone=target.cloneNode(true),a=[target,...target.querySelectorAll('*')],b=[clone,...clone.querySelectorAll('*')];a.forEach((n,i)=>{const s=getComputedStyle(n);b[i].style.cssText=[...s].map(k=>k+':'+s.getPropertyValue(k)).join(';')});canvas.replaceChildren(clone);Object.assign(clone.style,{position:'relative',left:'0',top:'0',right:'auto',bottom:'auto',margin:'0',translate:'none',transform:'none',width:box.width+'px',height:box.height+'px'});Object.assign(canvas.style,{position:'relative',width:box.width+'px',height:box.height+'px',overflow:'visible',transform:'none'});Object.assign(device.style,{width:box.width+'px',height:box.height+'px',padding:'0',borderRadius:'0',boxShadow:'none',background:'transparent',overflow:'visible'});Object.assign(viewport.style,{overflow:'visible',borderRadius:'0',background:'transparent'});uiRoot.style.background='transparent';window.parent.postMessage({type:'mobile-component-size',width:box.width,height:box.height},location.origin)}
  }
  canvas.dataset.ready='true'
 }
 await show(params.get('screen')||'home',false)
 return {show,index}
}
