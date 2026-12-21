import {bookingStatus} from './product-state.js';
export function filterBookings(bookings,{tab='upcoming',sort='soonest',status='all',period='all'}={},now=Date.now()){
 const frequency=new Map();bookings.forEach(b=>{if(bookingStatus(b,now)==='completed')frequency.set(b.restaurant,(frequency.get(b.restaurant)||0)+1)});
 return bookings.filter(b=>{const s=bookingStatus(b,now);return (tab==='upcoming'?s==='confirmed':s!=='confirmed')&&(tab==='upcoming'?(period==='all'||b.at<=now+(period==='day'?1:7)*86400000):(status==='all'||s===status))}).sort((a,b)=>sort==='frequent'?(frequency.get(b.restaurant)||0)-(frequency.get(a.restaurant)||0)||b.at-a.at:sort==='recent'?b.at-a.at:a.at-b.at);
}
