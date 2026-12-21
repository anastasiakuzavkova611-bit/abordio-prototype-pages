import {h} from './vdom.js'
export function photoPosition(count,index=0,visible=true){
 const total=Math.max(0,Math.trunc(Number(count)||0)),current=Math.max(0,Math.min(total-1,Math.trunc(Number(index)||0)))
 return {visible:visible!==false&&total>1,index:current,count:total,offset:total>1?44*current/(total-1):0}
}
export function photoPaginationMarkup({count,index=0,visible=true,showSingle=false}={}){
 const p=photoPosition(count,index,visible)
 return (p.visible||(showSingle&&visible!==false&&p.count===1))?'<span class="aura-photo-pagination" role="img" aria-label="Photo '+(p.index+1)+' of '+p.count+'" style="--photo-marker-x:'+p.offset+'px"><span class="aura-photo-pagination__track"></span><span class="aura-photo-pagination__marker"></span></span>':''
}
export function PhotoPagination({position='Start'}={}){
 const x=position==='End'?44:position==='Middle'?22:0
 return h('span',{className:'aura-photo-pagination',role:'img','aria-label':'Photo position: '+position,style:'--photo-marker-x:'+x+'px'},h('span',{className:'aura-photo-pagination__track'}),h('span',{className:'aura-photo-pagination__marker'}))
}
export function RestaurantPhotoCard({showPagination=true}={}){
 return h('div',{className:'aura-restaurant-photo-card'},h('img',{src:new URL('../../assets/figma/341-129/6f06a.png',import.meta.url).href,alt:'Restaurant interior'}),showPagination?h('div',{className:'aura-restaurant-photo-card__pagination'},PhotoPagination()):null)
}
