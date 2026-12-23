import {h} from './vdom.js'
const photo=new URL('../../assets/figma-mobile/5f386.png',import.meta.url).href
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
// Aura 723:1138: the booking target and review action are siblings, never nested buttons.
export function ReservationCard({badge=true,buttons=true,name='Maison Amber',caption='17 Sept · 10:00 · 1 guest · 2 Table',status='confirmed',statusText='Confirmed',hasReview=false,reviewLabel=hasReview?'View review':'Leave a review',photoUrl=photo,bookingId,restaurantId}={}){
 return h('div',{className:'booking-card figma-booking-card aura-reservation-card','data-node-id':'723:1138'},
  h('button',{className:'booking-card-target',type:'button','data-booking':bookingId,'aria-label':name+' '+caption+' '+statusText}),
  h('img',{src:photoUrl,alt:'',className:'reservation-card-image'}),
  h('div',{className:'booking-card-copy'},
   h('div',{className:'booking-card-data'},h('b',{},name),h('span',{className:'booking-venue'},caption)),
   h('div',{className:'reservation-card-bottom'},badge?h('span',{className:'semantic-status '+status},statusText):null,
    buttons?h('button',{className:'text-action booking-card-review',type:'button','data-review-open':hasReview?undefined:restaurantId,'data-review-view':hasReview?restaurantId:undefined},reviewLabel):null)))
}
function html(node){
 if(Array.isArray(node))return node.map(html).join('')
 if(node==null)return ''
 if(typeof node!=='object')return escape(node)
 const attrs=Object.entries(node.props).filter(([,v])=>v!=null&&v!==false).map(([k,v])=>' '+(k==='className'?'class':k)+'="'+escape(v)+'"').join('')
 return '<'+node.tag+attrs+'>'+(['img','input','br'].includes(node.tag)?'':node.children.map(html).join('')+'</'+node.tag+'>')
}
export function reservationCardMarkup(booking,restaurant,{hasReview=false,date='',status='confirmed',statusText='Confirmed',badge=true,visitCaption}={}){
 return html(ReservationCard({name:restaurant.name,badge,caption:visitCaption??date+' · '+booking.guests+' guest'+(booking.guests===1?'':'s')+' · Table '+booking.table,status,statusText,hasReview,buttons:status==='completed',photoUrl:new URL('../../assets/prototype/'+restaurant.photo,import.meta.url).href,bookingId:booking.id,restaurantId:booking.restaurant}))
}
