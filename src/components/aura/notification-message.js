import {bookingConfirmationDetails} from './booking-confirmation.js';
import {bookingStatus,canCancel,refundCopy,escapeHTML as esc} from '../../product-state.js';
import {staleNotification} from '../../live-conditions.js';

export function notificationIsVisible(n,bookings,restaurants,validity={}){
 return !n.recoveryPayment&&n.type!=='replacement'&&(!n.bookingId||bookings.some(b=>b.id===n.bookingId))&&!staleNotification({...n,...validity},restaurants);
}

export function notificationMessage(n,{bookings,restaurants,review,city}){
 const booking=n.bookingId?bookings.find(b=>b.id===n.bookingId):null;
 const simple=(title,body,actions='')=>`<div class="notice-detail-card"><h2>${esc(title)}</h2>${body?`<p>${esc(body)}</p>`:''}${actions?`<div class="notice-actions">${actions}</div>`:''}</div>`;
 const button=(label,attr)=>`<button class="primary" ${attr}>${label}</button>`;
 if(n.recovery){const d=n;return simple(n.title,d.phase==='refunded'?`Your €${d.refundAmount} deposit has been returned to your original payment method.`:d.phase==='refund_failed'?'Your refund needs to be checked. Please contact support.':`Your booking was not confirmed. A full refund of €${d.refundAmount} has been requested. Processing time depends on your bank.`)}
 if(n.type==='refund')return simple(n.title,refundCopy(booking));
 if(['booking','cancellation'].includes(n.type)){
  if(!booking)return '';
  const status=bookingStatus(booking);
  let title=status==='cancelled'?(booking.cancelledBy==='restaurant'?'Restaurant cancelled your booking':'Booking cancelled'):status==='completed'?'Your visit is complete':status==='missed'?'Booking no longer active':n.title;
  if(status==='cancelled'&&booking.refundStatus==='refunded')return simple(title,refundCopy(booking));
  const minutes=Math.max(0,Math.ceil((booking.at-Date.now())/60000)),amount=minutes>=60?`${Math.floor(minutes/60)}h ${minutes%60}min`:`${minutes} min`;
  const timer=status==='confirmed'?`<div class="notice-countdown"><strong>${amount}</strong>${title==='Booking confirmed'?'':'<span>until your booking</span>'}</div>`:'';
  const warning=status==='cancelled'&&(booking.refundStatus==='not-refundable'||booking.cancelledBy==='restaurant'&&booking.deposit>0&&booking.refundStatus==='pending')?`<div class="notice-refund-alert"><span aria-hidden="true"></span><p>${esc(refundCopy(booking))}</p></div>`:'';
  const actions=status==='confirmed'?(canCancel(booking)?'<button class="hero-secondary" data-cancel>Cancel booking</button>':'<p class="flow-caption">Online cancellation is closed.</p>'):['completed','missed'].includes(status)?button('Book again',`data-notice-restaurant="${booking.restaurant}"`):'';
  const full=bookingConfirmationDetails(booking,restaurants[booking.restaurant],{detail:true,statusBadge:true,showPhone:status==='confirmed'||Boolean(warning),actions});
  return `<div class="notice-detail-card notice-booking-heading"><div class="${title==='Booking confirmed'?'notice-inline-header':'notice-heading-stack'}"><h2>${esc(title)}</h2>${timer}</div>${warning}</div>${full}`;
 }
 if(n.type==='discount')return simple(n.title,n.restaurant!==undefined?'Enjoy 20% off food at Casa Oliva. Drinks are excluded. Choose a booking with the discount label.':'Find a restaurant with a special offer for your next visit.',n.restaurant!==undefined?button('View restaurant',`data-notice-restaurant="${n.restaurant}"`):button('Explore offers','data-category="0"'));
 if(['recommendation','collection'].includes(n.type))return simple(n.title,`Looking for a table in ${city}? Discover our selection of terraces and find your next favourite spot.`,button('Explore restaurants','data-category="2"'));
 return simple(n.title,'How were the food, service and atmosphere? Rate your visit from 1 to 10 and add photos if you like.',button(review?'View your review':'Leave a review','data-review'));
}
