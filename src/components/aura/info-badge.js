import {Badge} from './index.js';

export function infoBadge(value){
 const badge=Badge({variantId:'339:3',props:{type:'Info',size:'M',color:'Blue'},interactive:false});
 badge.classList.add('booking-info-badge');
 badge.querySelector('p').textContent=value;
 return badge.outerHTML;
}
