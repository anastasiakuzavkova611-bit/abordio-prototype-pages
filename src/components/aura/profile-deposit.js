import {attendanceDepositRequired,attendanceDepositProgress} from '../../booking-model.js';
import {actionBarMarkup} from './action-bar.js';
import {bookingStatus} from '../../product-state.js';


export function profileDepositMarkup(identity,bookings){
 if(!attendanceDepositRequired(bookings))return identity;
 const chevron=[...identity.matchAll(/<img\b[^>]*>/g)].at(-1)?.[0]||'';
 return `<div class="profile-deposit-group">${identity}<button type="button" class="profile-deposit-tab" data-account-action="deposit-info" aria-haspopup="dialog"><span>Deposit required</span>${chevron}</button></div>`;
}

export function profileDepositDetails(bookings){
 const {completedVisits,remainingVisits}=attendanceDepositProgress(bookings);
 const pendingVisits=Math.min(remainingVisits,bookings.filter(booking=>bookingStatus(booking)==='confirmed').length);
 const glyph=(file,className='profile-deposit-info-icon')=>`<span class="${className}" aria-hidden="true" style="--deposit-icon:url('${new URL('../../assets/icons/'+file,import.meta.url).href}')"></span>`;
 const explanation=(icon,title,copy)=>`<section class="profile-deposit-info-row"><span class="profile-deposit-icon-tile">${glyph(icon)}</span><div><h3>${title}</h3><p>${copy}</p></div></section>`;
 return `<div class="filter-handle"></div><h2>Deposit required</h2>
 <div class="profile-deposit-explanation">
  <div class="profile-deposit-progress-card">
   <div class="profile-deposit-progress" role="progressbar" aria-label="Consecutive completed visits toward removing the deposit requirement" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${completedVisits}" aria-valuetext="${completedVisits} of 3 visits completed, ${pendingVisits} booked, ${remainingVisits} ${remainingVisits===1?'visit':'visits'} to go">${[0,1,2].map(index=>`<span class="profile-deposit-visit ${index<completedVisits?'is-complete':index<completedVisits+pendingVisits?'is-booked':''}" aria-hidden="true"><span class="profile-deposit-visit-mark">${glyph(index<completedVisits?'done_outline_24--8-2390.svg':'clock_outline_24--8-2180.svg','profile-deposit-visit-check')}</span><span class="profile-deposit-visit-label">Visit ${index+1}</span></span>`).join('')}</div>
  </div>
  <div class="profile-deposit-info-rows">
   ${explanation('history_backward_outline_24--8-2165.svg','Why this applies','After 3 missed bookings, a deposit is required at every restaurant.')}
   ${explanation('check_circle_outline_24--8-2420.svg','How to remove it','Attend 3 bookings in a row. We’ll lift this requirement automatically.')}
   ${explanation('refresh_outline_24--8-1146.svg','If you miss another booking','Progress resets to zero. You’ll need to start again.')}
  </div>
 </div><footer class="profile-deposit-footer">${actionBarMarkup({className:'page-action-component',actions:'<button type="button" class="primary" data-close-deposit-info>Got it</button>'})}</footer>`;
}
