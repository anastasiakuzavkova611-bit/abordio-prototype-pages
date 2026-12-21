import {TabBar} from './index.js'
import {trackBottomGaps} from './bottom-gap.js'
import {adoptTopBarRow,centerNavigationTitle} from './top-bar.js'

const headers='.flow-header,.collection-title,.notice-header,.filter-title,.favorites-scroll>header,.menu-viewer>header'
const fullscreenDialogs='.booking-details-sheet,.filter-sheet,.filter-subpage,.profile-method-sheet,.profile-card-sheet,.profile-country-picker'
const footers='.booking-plan-footer,.review-compose-footer,.profile-country-footer,.filter-footer,.filter-choice-footer,.restaurant-detail-footer,footer.profile-actions,.standard-sheet>.notice-actions'

// Reuse the live buttons rather than copying markup: listeners, form ownership,
// disabled state and the controller's references stay attached to the same nodes.
function bottomComponent(actions,stacked=false){
 const bar=TabBar({props:{type:'Buttons',background:true,rounded:true,shadow:false,buttonsStacked:stacked},interactive:false})
 bar.classList.add('aura-action-bar','page-action-component')
 bar.querySelector('.aura-bottom-bar__actions').replaceChildren(...actions)
 bar.querySelector('.aura-bottom-bar__home-indicator').replaceChildren()
 return bar
}

export function installPageBars(root){
 let frame=0
 const tracked=new Map()
 const bottomGaps=trackBottomGaps(root)
 const scrollParent=el=>{
  for(let parent=el.parentElement;parent&&parent!==root;parent=parent.parentElement){
   if(/auto|scroll/.test(getComputedStyle(parent).overflowY))return parent
  }
  return null
 }
 function sync(){
  for(const [header,scroll] of tracked){
   if(!header.isConnected){tracked.delete(header);continue}
   header.classList.toggle('page-bar-docked',!!scroll?.isConnected&&scroll.scrollTop>1)
  }
 }
 function slots(header,scroll){
  if(!scroll)return
  const selectors='.profile-deposit-group,.profile-intro,.reviews-summary,.review-filter-chips,.profile-country-search,.filter-choice-search'
  const extras=[]
  for(let next=header.nextElementSibling;next&&next.matches(selectors);next=next.nextElementSibling)extras.push(next)
  if(!extras.length)return
  header.classList.add('has-top-bar-content')
  extras.forEach((node,index)=>{node.classList.add('aura-top-bar-slot');node.classList.toggle('top-bar-slot-last',index===extras.length-1)})
  if(!scroll.contains(header)){
   scroll.prepend(...extras)
   scroll.classList.add('top-bar-slot-scroller')
  }
 }
 function contentSpacing(header,scroll){
  if(header.classList.contains('top-bar-media')||header.matches('h2'))return
  let content=header.nextElementSibling
  while(content?.matches('.aura-top-bar-slot'))content=content.nextElementSibling
  if(content===scroll&&scroll.firstElementChild?.matches('.aura-top-bar-slot')){
   content=scroll.firstElementChild
   while(content?.matches('.aura-top-bar-slot'))content=content.nextElementSibling
  }
  // A form can own both its scroller and footer. Apply the separation at the
  // content edge, preserving form ownership and the original inner padding.
  if(content?.matches('.filter-form'))content=content.querySelector('.filter-fields')
  if(!content||content.matches('.hero-bottom,.page-action-host,footer'))return
  content.classList.add('top-bar-content-start')
  content.classList.toggle('top-bar-scroll-start',content===scroll)
  const color=getComputedStyle(content).backgroundColor
  content.classList.toggle('top-bar-content-surface',color!=='transparent'&&color!=='rgba(0, 0, 0, 0)')
 }
 function refresh(){
  frame=0
  for(const special of root.querySelectorAll('.restaurant-detail-toolbar,.home-nav,.pinned-header,.map-input-wrap,.map-list-heading')){
   special.dataset.figmaComponent='882:619'
  }
  for(const title of root.querySelectorAll('.favorites-scroll>h1')){
   const row=document.createElement('header');title.before(row);row.append(title)
   const filter=row.nextElementSibling
   if(filter?.matches('.favorites-filter'))row.append(filter)
  }
  for(const header of root.querySelectorAll(headers)){
   // Booking details is a full-screen page hosted by the modal controller.
   // Bottom sheets and media viewers keep their own presentation.
   if(!header.closest('.booking-details-sheet')&&header.closest('.modal-host,.standard-sheet,[role=dialog],dialog,.photo-viewer,.review-photo-overlay')){
    if(header.closest(fullscreenDialogs))centerNavigationTitle(header,header.querySelector(':scope>h1,:scope>h2'))
    continue
   }
   if(tracked.has(header)){adoptTopBarRow(header,{background:!header.classList.contains('top-bar-media')});continue}
   const ownScroll=scrollParent(header)
   const panel=header.closest('.menu-viewer,.auth-page,.account-page,.reviews-page,.booking-flow-page,.collection-page,.notifications-page,.filter-sheet,.filter-subpage,.hero-search-page,.standard-sheet,.profile-country-picker,.booking-details-sheet,.favorites-page')
   const scroll=ownScroll||panel?.querySelector('.account-scroll,.auth-content,.notice-scroll,.collection-scroll,.reviews-results,.review-compose,.review-detail-scroll,.booking-flow-scroll,.filter-scroll,.booking-details-body,.profile-country-results,.filter-fields,.filter-choice-list,.menu-page-feed')||[...(panel?.querySelectorAll('*')||[])].find(el=>/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.clientHeight>0)
   const media=header.matches('.collection-title')||!!header.closest('.hero-search-page')||!!header.closest('.auth-page[data-step=entry]')
   header.classList.toggle('top-bar-media',media)
   adoptTopBarRow(header,{background:!media})
   if(!media)panel?.querySelector(':scope>.status')?.classList.add('aura-top-bar-status')
   slots(header,scroll)
   if(ownScroll){
    header.classList.add('page-bar-in-scroll')
    const box=header.getBoundingClientRect(),edge=ownScroll.getBoundingClientRect(),style=getComputedStyle(header),scale=ownScroll.clientWidth?edge.width/ownScroll.clientWidth:1
    const left=Math.max(0,(box.left-edge.left)/scale),right=Math.max(0,(edge.right-box.right)/scale)
    if(left||right){
     header.style.marginLeft=`${(parseFloat(style.marginLeft)||0)-left}px`;header.style.marginRight=`${(parseFloat(style.marginRight)||0)-right}px`
     header.style.paddingLeft=`${parseFloat(style.paddingLeft)+left}px`;header.style.paddingRight=`${parseFloat(style.paddingRight)+right}px`
     header.style.width=`calc(100% + ${left+right}px)`
    }
   }
   tracked.set(header,scroll)
  }
  for(const footer of root.querySelectorAll(footers)){
   if(footer.classList.contains('page-action-host')||footer.closest('.aura-action-bar'))continue
   const group=footer.querySelector(':scope>.booking-plan-actions,:scope>.notice-actions')
   const actions=group?[...group.children]:[...footer.children].filter(el=>el.matches('button,a.primary'))
   if(!actions.length)continue
   const stacked=group?getComputedStyle(group).flexDirection==='column':getComputedStyle(footer).flexDirection==='column'
   const bar=bottomComponent(actions,stacked)
   footer.querySelectorAll(':scope>.hero-bottom,:scope>.indicator').forEach(el=>el.remove())
   group?.remove()
   footer.classList.add('page-action-host')
   footer.append(bar)
   footer.parentElement.querySelectorAll(':scope>.hero-bottom').forEach(el=>el.remove())
  }
  // These existing form actions were sticky individual buttons, with content
  // visible underneath. Give them the same solid surface and safe area as footers.
  for(const footer of root.querySelectorAll('.account-scroll>.page-action-host,.review-detail-scroll>.page-action-host')){
   const scroll=footer.parentElement
   const page=footer.closest('.account-page,.reviews-page')
   if(!page)continue
   scroll.classList.add('page-actions-detached-scroll')
   page.append(footer)
  }
  const floating=new Set(root.querySelectorAll('.account-scroll form>.primary,.support-profile>.primary,.auth-page[data-step="preferences"] form>.primary,.profile-card-sheet form>.primary'))
  for(const button of root.querySelectorAll('button.primary,button.hero-secondary'))if(getComputedStyle(button).position==='sticky')floating.add(button)
  for(const button of floating){
   if(button.closest('.aura-action-bar'))continue
   const parent=button.parentElement
   const style=getComputedStyle(parent)
   const bar=bottomComponent([])
   bar.classList.add('page-floating-actions')
   const bounds=parent.getBoundingClientRect(),surfaceNode=parent.closest('.screen,.modal-host'),surface=surfaceNode?.getBoundingClientRect(),scale=surface&&surfaceNode.clientWidth?surface.width/surfaceNode.clientWidth:1
   bar.style.setProperty('--bar-inset-left',`${parseFloat(style.paddingLeft)+(surface?Math.max(0,bounds.left-surface.left)/scale:0)}px`)
   bar.style.setProperty('--bar-inset-right',`${parseFloat(style.paddingRight)+(surface?Math.max(0,surface.right-bounds.right)/scale:0)}px`)
   button.before(bar)
   bar.querySelector('.aura-bottom-bar__actions').append(button)
   parent.classList.add('has-page-actions')
   parent.closest('.account-scroll,.auth-content')?.classList.add('has-page-actions-scroll')
   parent.closest('.auth-page,.profile-card-sheet')?.querySelectorAll(':scope>.hero-bottom').forEach(el=>el.remove())
  }
  for(const [header,scroll] of tracked)if(header.isConnected){
   if(header.dataset.navigation==='Back')centerNavigationTitle(header,header.querySelector(':scope>h1,:scope>h2'))
   contentSpacing(header,scroll)
  }
  bottomGaps.refresh()
  sync()
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(refresh)}
 const beforeRestore=()=>{cancelAnimationFrame(frame);frame=0;refresh()}
 const observer=new MutationObserver(schedule)
 observer.observe(root,{childList:true,subtree:true})
 root.addEventListener('scroll',sync,true)
 window.addEventListener('resize',schedule)
 root.addEventListener('prototype-before-scroll-restore',beforeRestore)
 schedule()
 return ()=>{observer.disconnect();bottomGaps.disconnect();cancelAnimationFrame(frame);root.removeEventListener('scroll',sync,true);window.removeEventListener('resize',schedule);root.removeEventListener('prototype-before-scroll-restore',beforeRestore);tracked.clear()}
}
