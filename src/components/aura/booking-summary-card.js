import {escapeHTML as esc,bookingDate,bookingStatus,statusLabel} from '../../product-state.js';
const asset=name=>new URL('../../assets/booking-card/'+name,import.meta.url).href;
const filled=new URL('../../assets/prototype/0d3ba.svg',import.meta.url).href;
export const bookingFavoriteIcon=liked=>'<img alt="" width="24" height="24" src="'+(liked?filled:asset('favorite.svg'))+'">';
// Figma Booking mobile 174:1078. Shared summary for list and detail; product actions stay with Account.
export function bookingSummaryCard(b,r,{detail=false,liked=false,hasReview=false,reference=false}={}){
 const status=bookingStatus(b),label=statusLabel(b),date=reference?'17 Sept · 10:00':bookingDate(b).replace(',', ' ·');
 const photo=reference?asset('reference-photo.png'):new URL('../../assets/prototype/'+r.photo,import.meta.url).href;
 const target=detail?'':'<button type="button" class="booking-summary-target" data-booking="'+esc(b.id)+'" aria-label="More detailed · '+esc(r.name)+' · '+esc(date)+' · '+esc(label)+'"></button>';
 const review=!detail&&status==='completed';
 return '<article class="booking-summary-card'+(detail?' is-detail':'')+'" data-node-id="174:1078" data-booking-status="'+esc(status)+'">'+target+
 '<div class="booking-summary-photo"><img class="booking-summary-image" src="'+esc(photo)+'" alt=""><button type="button" class="booking-summary-favorite" data-action="favorite" data-id="'+b.restaurant+'" aria-pressed="'+liked+'" aria-label="'+(liked?'Remove ':'Add ')+esc(r.name)+(liked?' from':' to')+' favorites">'+bookingFavoriteIcon(liked)+'</button></div>'+
 '<div class="booking-summary-content"><div class="booking-summary-heading"><b title="'+esc(r.name)+'">'+esc(r.name)+'</b><span class="semantic-status '+esc(status)+'">'+esc(label)+'</span></div>'+
 '<div class="booking-summary-facts"><span class="booking-summary-date"><img alt="" width="20" height="20" src="'+asset('calendar.svg')+'"><span>'+esc(date)+'</span></span><span class="booking-summary-guests"><img alt="" width="20" height="20" src="'+asset('guests.svg')+'"><span>'+esc(b.guests)+' guest'+(b.guests===1?'':'s')+'</span></span></div>'+
 (detail?'':review&&!hasReview?'<button type="button" class="booking-summary-action" data-review-open="'+b.restaurant+'">Leave a review</button>':'<span class="booking-summary-action" aria-hidden="true">More detailed</span>')+'</div></article>';
}
export function bookingSummaryCatalog(){return ['confirmed','completed','cancelled','missed'].map((status,i)=>'<section><h2>'+({confirmed:'Confirmed',completed:'Completed',cancelled:'Cancelled',missed:'No-show'})[status]+'</h2>'+bookingSummaryCard({id:'catalog-'+i,restaurant:1,guests:1,status,at:Date.now()+86400000},{name:'Canal & Co. Riverside Kitchen'},{reference:true})+'</section>').join('');}
