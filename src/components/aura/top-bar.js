import {h} from './vdom.js'
import Button from './generated/2-115.js'
import StatusBar from './generated/344-1303.js'

const asset=file=>new URL(`../../assets/prototype/${file}`,import.meta.url).href
const image=(file,style)=>h('img',{src:asset(file),alt:'',style})

// The same original Status bar artwork used by the application, not a second
// status/icon library. Slots accept mounted nodes in TopBar({slots:{...}}).
export function TopBarTemplate({navigation='Root',rounded=true,background=true,shadow=false,statusBar=true,navigationRow=true,showTitle=true,customHeader=false,additionalContent=false,title='Favorites',action1=false,action2=false,actionLabel='Clear'}={}){
 const action=(role,label,file)=>h('button',{type:'button',className:file?'aura-top-bar__action':'aura-top-bar__action aura-top-bar__text-action','data-top-action':role,'aria-label':label},
  h('span',{className:'aura-top-bar__button-skin','aria-hidden':'true'},Button({size:'M',type:'Text',state:'Default',iconLeft:false,iconRight:false})),
  file?image(file,'width:24px;height:24px'):h('span',{className:'aura-top-bar__action-label'},label))
 return h('div',{className:`aura-top-bar${rounded?' is-rounded':''}${background?' has-background':''}${shadow?' has-shadow':''}`,'data-navigation':navigation,'data-figma-component':'882:619'},
  statusBar&&StatusBar({className:'aura-top-bar__status-source'}),
  navigationRow&&h('header',{className:'aura-top-bar__row'},navigation==='Back'&&action('back','Back','aea7e.svg'),h('div',{className:'aura-top-bar__center','data-top-slot':'header'},showTitle&&!customHeader&&h('h1',{},title)),action1&&action('action1',actionLabel),action2&&action('action2','Sort','cce87.svg')),
  additionalContent&&h('div',{className:'aura-top-bar__content','data-top-slot':'below'}))
}

// Balance the available title space without moving the navigation actions.
export function centerNavigationTitle(row, title) {
 if(!title)return
 const style=getComputedStyle(row)
 const gap=parseFloat(style.columnGap)||0
 let start=parseFloat(style.paddingLeft)||0
 let end=parseFloat(style.paddingRight)||0
 let beforeTitle=true
 for(const child of row.children){
  if(child===title){beforeTitle=false;continue}
  if(!child.offsetWidth)continue
  if(beforeTitle)start+=child.offsetWidth+gap
  else end+=child.offsetWidth+gap
 }
 title.setAttribute('data-centered-navigation-title','')
 title.style.setProperty('--navigation-title-balance',`${end-start}px`)
}

/** Adopt a controller-owned row without replacing its buttons, input or events. */
export function adoptTopBarRow(row,{navigation,background=true,rounded=true}={}){
 row.classList.add('aura-top-bar__row','page-bar')
 row.dataset.figmaComponent='882:619'
 const title=row.querySelector(':scope>h1,:scope>h2')
 const beforeTitle=title?[...row.children].slice(0,[...row.children].indexOf(title)):[]
 row.dataset.navigation=navigation||(beforeTitle.some(el=>el.matches('button'))||!title?'Back':'Root')
 row.classList.toggle('has-background',background)
 row.classList.toggle('is-rounded',rounded)
 for(const button of row.querySelectorAll(':scope>button,:scope>.booking-header-tools>button'))button.classList.add('aura-top-bar__action')
 return row
}
