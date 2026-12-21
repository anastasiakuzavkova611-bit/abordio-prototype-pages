import {photoPaginationMarkup} from './photo-pagination.js'

export const restaurantPhotos = r => r.photos?.length ? r.photos : [r.photo]
export function restaurantPhotoMarkup(r,img){
 const photos=restaurantPhotos(r)
 return `<div class="feed-photo-track" ${photos.length>1?'tabindex="0" role="group" aria-label="Restaurant photos"':''}>${photos.map(p=>`<div class="feed-photo-slide">${img(p)}</div>`).join('')}</div><div class="feed-photo-pagination">${photoPaginationMarkup({count:photos.length,showSingle:true})}</div>`
}
export function bindRestaurantPhotoCarousels(root){
 const bound=new WeakSet()
 const bind=()=>root.querySelectorAll('.feed-photo-track').forEach(track=>{
  if(bound.has(track))return;bound.add(track)
  const count=track.children.length;if(count<2)return
  let startX=0,startScroll=0,swiped=false
  track.onpointerdown=e=>{startX=e.clientX;startScroll=track.scrollLeft;swiped=false}
  track.onpointermove=e=>{if(e.buttons&&Math.abs(e.clientX-startX)>8){swiped=true;track.scrollLeft=startScroll+startX-e.clientX}}
  track.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopPropagation();swiped=false}},true)
  track.onscroll=()=>{if(Math.abs(track.scrollLeft-startScroll)>8)swiped=true;track.nextElementSibling.innerHTML=photoPaginationMarkup({count,showSingle:true,index:Math.round(track.scrollLeft/track.clientWidth)})}
  track.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();track.scrollBy({left:(e.key==='ArrowRight'?1:-1)*track.clientWidth,behavior:'smooth'})}}
 })
 const observer=new MutationObserver(bind);observer.observe(root,{childList:true,subtree:true});bind()
}
