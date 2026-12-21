import {createRestaurantTimeChip} from './restaurant-time-chip.js';
// Reuse the exact Aura time chip from restaurant cards, including its skin.
export function bookingHoldTimer(time) {
 const host=createRestaurantTimeChip(time);
 host.classList.add('booking-hold-timer');
 const button=host.querySelector('button');
 button.setAttribute('data-hold-explanation','');
 button.setAttribute('aria-haspopup','dialog');
 const label=button.querySelector('p');
 label.replaceChildren();
 const value=document.createElement('span');
 value.dataset.paymentTime='';value.setAttribute('role','timer');
 value.setAttribute('aria-label','Time remaining to complete booking');value.textContent=time;
 label.append('Book in ',value);
 return host.outerHTML;
}

export function bookingHoldExplanation() {
 return '<div class="filter-handle"></div><h2>Complete your booking</h2><p>We are temporarily holding your selected table. Complete your booking before the time runs out. After that, you will need to check availability again.</p><div class="notice-actions"><button class="primary" data-close-hold-explanation>Got it</button></div>';
}
