import {bookingHoldTimer,bookingHoldExplanation} from './components/aura/booking-hold-timer.js';
import {depositExplanation} from './components/aura/deposit-explanation.js';
import {createComponent} from './components/aura/index.js';
import {floorTableShape} from './components/aura/floor-table-shape.js';
import {floorFocusPosition,floorZoomPosition,FLOOR_PLAN_WIDTH,FLOOR_PLAN_HEIGHT} from './components/aura/floor-plan-viewport.js';
import {restaurantUnavailable,liveDiscount,bookingTermsChanged} from './live-conditions.js';
import {bookingFacts,refundPolicyMarkup} from './booking-presentation.js';
import {recoveryPhase,recoveryRemaining,sameBookingDetails} from './booking-recovery.js';
import {platformServices} from './platform-services.js';
import {paymentProfile} from './profile-model.js';
import {createPaymentMethodEditor} from './payment-method-editor.js';
import {inputClearButton} from './components/aura/input-clear.js';
import {actionBarMarkup} from './components/aura/action-bar.js';
import {emailVerificationCaption} from './account-presentation.js';
import {bookingContactRow,bookingPaymentChoice,bookingPaymentChoices,bookingVenueRow,bookingWishChips,rememberBookingPaymentChoice} from './components/aura/booking-checkout.js';
import {bookingConfirmationDetails,bookingOutcomeStatus} from './components/aura/booking-confirmation.js';
import {escapeHTML as esc} from './product-state.js';
import {BOOKING_DURATION,HOLD_DURATION,DEPOSIT_PAYMENT_DURATION,depositPaymentDeadline,depositPaymentRemaining,depositPolicy,amsterdamTimestamp,tableOccupied,floorTables} from './booking-model.js';
export function createBooking({screen,status,img,restaurants,state,toast,ensureLogin,editDetails,onBookings,onBack,modal,close,host,recovery=null,onHome=()=>{},onSupport=()=>{},onBooked=()=>{},onMap=()=>{}}){
 let observedQuote=null,paymentChoice=null;
 let recovering=false,recoveryViewKey='',notifiedExpiry=null;
 let closeBookingMap,page,prior,origin,details,selected=null,holdUntil=0,paymentUntil=0,clock,step,zoom=1,floor=0,contact={},busy=false,completedId=null;
 const planViews=new Map();let planFloor=0;
 function rememberPlanView(){const view=page?.querySelector('.floor-viewport');if(view)planViews.set(planFloor,{left:view.scrollLeft,top:view.scrollTop,zoom})}
 const levels=()=>restaurants[details.restaurant].floors||([0,1].includes(details.restaurant)?['Ground floor','First floor']:['Ground floor']);
 const shownTables=()=>floorTables.filter(t=>levels().length===1||(t.id<=8?0:1)===floor);
 const discount=t=>liveDiscount(restaurants[details.restaurant],t);
 const policy=()=>depositPolicy(restaurants[details.restaurant],state.bookings,details.guests);
 const at=()=>amsterdamTimestamp(details.date,details.time);
 const formatClock=seconds=>String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 const paymentTime=()=>formatClock((paymentUntil||holdUntil)?depositPaymentRemaining(paymentUntil||holdUntil):DEPOSIT_PAYMENT_DURATION/1000);
 function paymentCheckTime(operation){
  if(!operation?.payload?.paid||!Number.isFinite(operation.submittedAt))return '';
  return formatClock(Math.max(0,Math.floor((Date.now()-operation.submittedAt)/1000)));
 }
 const holdExpired=(phase=recovery?.phase())=>phase==='expired'||Boolean((paymentUntil||holdUntil)&&Date.now()>=(paymentUntil||holdUntil));
 function holdTable(quote){
  const saved=recovery?.get();
  if(saved?.deadline){holdUntil=saved.deadline;paymentUntil=quote.required?holdUntil:0;return;}
  const held=recovery?.hold(quote);
  holdUntil=held?.deadline||depositPaymentDeadline(holdUntil);
  paymentUntil=quote.required?holdUntil:0;
 }
 function bindHoldExplanation(){page.querySelector('[data-hold-explanation]')?.addEventListener('click',()=>{modal(bookingHoldExplanation(),'notice-confirm booking-hold-explanation','hold');host.querySelector('[data-close-hold-explanation]').onclick=close;});}
 function planHold(){
  if(selected&&Number.isFinite(at())&&at()>Date.now()){saveDraft();holdTable(policy());}
  page.querySelector('[data-hold-explanation]')?.remove();
  if(selected&&holdUntil){page.querySelector('.flow-header').insertAdjacentHTML('beforeend',bookingHoldTimer(paymentTime()));bindHoldExplanation();}
 }
 const title=(t,action='')=>`${status()}<header class="flow-header"><button data-book-back aria-label="Back from booking">${img('aea7e.svg')}</button>${t?`<h1>${t}</h1>`:''}${action}</header>`;
 const bottom=()=>'<div class="hero-bottom"><div class="indicator"></div></div>';
 const dateText=()=>new Date(at()).toLocaleDateString('en-GB',{timeZone:'Europe/Amsterdam',day:'numeric',month:'short'});
 const endText=()=>new Date(at()+BOOKING_DURATION).toLocaleTimeString('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit'});
 const terms=()=>`${policy().required?`Cancel at least ${policy().cancellationHours} hours before your booking for a full deposit refund. Later cancellations are non-refundable.`:'You can cancel before your booking starts.'}`;
 function depositDetails(){modal(depositExplanation(policy()),'notice-confirm deposit-details-sheet','deposit');host.querySelector('[role="dialog"]').setAttribute('aria-labelledby','deposit-explanation-title');host.querySelector('[data-close-deposit]').onclick=close;}

 function bindDeposit(){page.querySelector('[data-deposit-details]')?.addEventListener('click',depositDetails);}

 function rememberPaymentChoice(){
  try {rememberBookingPaymentChoice(paymentChoice,platformServices().wallet?.type);}
  catch {toast('Your payment choice could not be saved for next time.','warning');}
 }

 const paymentEditor=createPaymentMethodEditor({img,modal,close,host,status,toast,onSaved:method=>{
  paymentChoice=method.type==='card'?method.id:'wallet';
  rememberPaymentChoice();
  if(step==='contact')renderPaymentOptions(true);
 }});

 function mount(value){destroy();details={...value};observedQuote=null;paymentChoice=null;floor=0;zoom=1;planViews.clear();selected=null;completedId=null;notifiedExpiry=null;contact={};origin=document.activeElement;prior=[...screen.children].map(n=>[n,n.inert]);prior.forEach(([n])=>n.inert=true);page=document.createElement('section');page.className='booking-flow-page';page.setAttribute('aria-label','Book a table');screen.append(page);renderPlan();clock=setInterval(tick,1000)}
 function destroy(preserve=true){if(preserve&&page&&details&&step!=='success')saveDraft();dismissBookingSheet();closeBookingMap?.();closeBookingMap=null;clearInterval(clock);page?.remove();page=null;prior?.forEach(([n,v])=>{if(n.isConnected)n.inert=v});origin?.focus({preventScroll:true});holdUntil=0;paymentUntil=0;busy=false}
 function occupied(t){return tableOccupied(state.bookings,details.restaurant,t.id,at())}
 function available(t){return !!t&&!occupied(t)&&t.seats>=details.guests}
 const visibleDiscount=t=>available(t)?discount(t):0;
 function bindBack(fn,selector='[data-book-back]'){page.querySelector(selector).onclick=fn;page.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();fn()}}}
 function focusOutcomeTitle(){
  const heading=page.querySelector('#booking-outcome-title');
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
 }
 function renderPlan(){rememberPlanView();step='table';const valid=Number.isFinite(at())&&at()>Date.now();const eligible=shownTables().filter(available);if(selected&&!available(selected))selected=null;
 page.innerHTML=title('Choose a table')+`${levels().length>1?`<div class="booking-floors" data-booking-floors></div>`:''}${!valid||!eligible.length?`<div class="booking-empty"><div class="empty ds-placeholder">${img('2b9a7.png','empty-illustration')}<div class="placeholder-copy"><h2>${!valid?'Choose another time':'No suitable tables'}</h2><p>${!valid?'Your booking must start in the future.':'Try another time or change the number of guests.'}</p></div><div class="placeholder-actions"><button class="primary" data-change-details>Change details</button></div></div></div>`:`<div class="floor-view"><div class="floor-viewport" tabindex="0" aria-label="Restaurant floor plan. Scroll to explore"><div class="floor-size"><div class="booking-floor"><div class="floor-wall"></div><div class="floor-windows" role="img" aria-label="Windows"><span></span><span></span><span></span></div><span class="floor-bar">Bar</span><span class="floor-kitchen">Kitchen</span><span class="floor-entrance">Entrance</span>${shownTables().map(t=>`<button class="floor-table ${t.shape} ${occupied(t)?'occupied':t.seats<details.guests?'capacity':'available'} ${selected?.id===t.id?'selected':''}" style="left:${t.x}px;top:${t.y}px" data-table="${t.id}" aria-label="Table ${t.id}, ${t.seats} seats, ${t.description}${occupied(t)?', booked':t.seats<details.guests?', too small':''}" ${occupied(t)?'disabled':''} aria-disabled="${!available(t)}" aria-pressed="${selected?.id===t.id}"><span class="table-label">T-${String(t.id).padStart(2,'0')}</span>${floorTableShape(t)}${visibleDiscount(t)?`<span class="table-discount" aria-label="${visibleDiscount(t)}% discount"><img src="${new URL('./assets/icons/table-discount-badge.svg',import.meta.url).href}" alt=""></span>`:''}</button>`).join('')}</div></div></div><div class="floor-zoom"><button data-floor-zoom="1" aria-label="Zoom in floor plan"><span class="floor-zoom-icon" aria-hidden="true"></span></button><button data-floor-zoom="-1" aria-label="Zoom out floor plan"><span class="floor-zoom-icon" aria-hidden="true"></span></button></div></div>`}<footer class="booking-plan-footer"><div class="booking-plan-actions"><button class="hero-secondary" data-change-details>Details</button><button class="primary" data-continue-booking ${!valid||!selected?'disabled':''}>Continue</button></div>${bottom()}</footer>`;
 bindBack(()=>{const value={...details};destroy();onBack(value)});page.querySelectorAll('[data-change-details]').forEach(b=>b.onclick=()=>editDetails(details,value=>{const previousViewport=page.querySelector('.floor-viewport');const position=previousViewport&&[previousViewport.scrollLeft,previousViewport.scrollTop];const changed=!sameBookingDetails(details,value);details=value;const lostSelection=selected&&!available(selected);if(lostSelection)selected=null;if(changed||lostSelection){paymentUntil=0;holdUntil=0;}saveDraft();renderPlan();screen.dispatchEvent?.(new Event('prototype-before-scroll-restore',{bubbles:true}));const viewport=page.querySelector('.floor-viewport');if(position&&viewport)viewport.scrollTo(...position);if(lostSelection&&viewport)toast('Choose another table for these booking details.','warning')}));const floorControl=page.querySelector('[data-booking-floors]');if(floorControl)floorControl.append(createComponent('10:13244',{variantId:levels().length===3?'10:13248':'10:13245',props:{badge:false},width:'100%',options:levels(),value:floor,ariaLabel:'Restaurant floor',onChange:index=>{if(index===floor)return;floor=index;renderPlan();page.querySelector('[data-booking-floors] [aria-selected=true]')?.focus({preventScroll:true})}}));page.querySelectorAll('[data-table]').forEach(b=>b.onclick=()=>{const t=floorTables.find(t=>t.id===Number(b.dataset.table));if(occupied(t))return;if(selected?.id===t.id&&!holdExpired())selectTable(null);else if(available(t)&&!visibleDiscount(t))selectTable(t);else tableDetails(t)});
 const viewport=page.querySelector('.floor-viewport');if(viewport){planFloor=floor;const savedView=planViews.get(floor);zoom=savedView?.zoom||1;screen.dispatchEvent?.(new Event('prototype-before-scroll-restore',{bubbles:true}));const scale=(next=zoom)=>{const position=floorZoomPosition({left:viewport.scrollLeft,top:viewport.scrollTop,width:viewport.clientWidth,height:viewport.clientHeight,from:zoom,to:next});zoom=next;page.querySelector('.booking-floor').style.transform=`scale(${zoom})`;Object.assign(page.querySelector('.floor-size').style,{width:FLOOR_PLAN_WIDTH*zoom+'px',height:FLOOR_PLAN_HEIGHT*zoom+'px'});viewport.scrollLeft=position.left;viewport.scrollTop=position.top};const minZoom=1,maxZoom=1.6;const zoomButtons=[...page.querySelectorAll('[data-floor-zoom]')];const updateZoomButtons=()=>zoomButtons.forEach(button=>{button.disabled=Number(button.dataset.floorZoom)>0?zoom>=maxZoom:zoom<=minZoom});scale();const target=viewport.querySelector('.floor-table.selected')||viewport.querySelector('.floor-table.available');const position=savedView||(target&&floorFocusPosition({target:{left:target.offsetLeft,top:target.offsetTop,width:target.offsetWidth,height:target.offsetHeight},width:viewport.clientWidth,height:viewport.clientHeight,zoom}));if(position)viewport.scrollTo(position.left,position.top);rememberPlanView();viewport.addEventListener('scroll',rememberPlanView);updateZoomButtons();zoomButtons.forEach(button=>button.onclick=()=>{scale(Math.max(minZoom,Math.min(maxZoom,Math.round((zoom+Number(button.dataset.floorZoom)*.15)*100)/100)));updateZoomButtons();rememberPlanView()});let drag;viewport.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(e.pointerId)};viewport.onpointermove=e=>{if(drag){viewport.scrollLeft=drag.left+drag.x-e.clientX;viewport.scrollTop=drag.top+drag.y-e.clientY}};viewport.onpointerup=viewport.onpointercancel=()=>drag=null;}
 planHold();
 if(holdExpired())disableExpiredAction();
 page.querySelector('[data-continue-booking]').onclick=()=>{if(!selected||!available(selected))return;if(['expired','past'].includes(recovery?.phase())){renderRecovery(recovery.phase());return}rememberPlanView();saveDraft();ensureLogin(()=>{if(!page)return;if(!available(selected)){conflict();return}if(!policy().required){if(['expired','past'].includes(recovery?.phase())){renderRecovery(recovery.phase());return}const d=recovery?.hold(policy());holdUntil=d?.deadline||Date.now()+HOLD_DURATION;}renderContact()})};}
 function tableOfferDescription(t,offer){return `Book Table ${t.id} for ${dateText()} at ${esc(details.time)} to get ${offer}% off food. This offer applies to this table at the selected date and time. Drinks are excluded.`;}
 function tableDetails(t){const canSelect=available(t),offer=visibleDiscount(t);modal(`<div class="filter-handle"></div><h2>Table ${t.id}${offer?` · ${offer}% off food`:''}</h2><p>${t.seats} seats</p>${offer?`<p>${tableOfferDescription(t,offer)}</p>`:''}${!canSelect?`<p>This table is too small for your group.</p>`:''}<div class="notice-actions"><button class="primary" data-table-select ${canSelect?'':'disabled'}>Select table</button></div>`,'notice-confirm',offer?'table-offer':null);host.querySelector('[data-table-select]').onclick=()=>{selectTable(t);close()};}
 function selectTable(table){
  if(table&&!available(table))return;
  if(holdExpired())clearExpiredSelection();
  if(selected?.id!==table?.id){holdUntil=0;paymentUntil=0;observedQuote=null;}
  selected=table;
  details.selectedDiscount=table?discount(table):0;
  page.querySelectorAll('[data-table]').forEach(button=>{
   const isSelected=Number(button.dataset.table)===selected?.id;
   button.classList.toggle('selected',isSelected);
   button.setAttribute('aria-pressed',String(isSelected));
  });
  page.querySelector('[data-continue-booking]').disabled=!selected;
  saveDraft();
  planHold();
 }
 function saveDraft(){if(recovery&&details&&!recovering){recovery.edit(details,selected?.id||null,contact);storageWarning();}}
 function storageWarning(){if(!page)return;const old=page.querySelector('[data-storage-warning]');if(!recovery?.storageFailed){old?.remove();return}if(old)return;const warning=document.createElement('aside');warning.className='account-info-card draft-warning';warning.dataset.storageWarning='';warning.setAttribute('role','alert');warning.innerHTML='<h2>Your draft could not be saved</h2><p>Your details are still on this screen. Keep it open: they may be lost if you close it. Confirmation is paused until saving works again.</p><button class="text-action" data-retry-saving>Try again</button>';page.querySelector('.booking-flow-scroll')?.prepend(warning);warning.querySelector('button').onclick=()=>{recovery.retrySave();storageWarning()}}
 function checkConditions(next){if(!state.user||state.user.sessionExpired){ensureLogin(()=>{if(page)checkConditions(next)});return}if(restaurantUnavailable(restaurants[details.restaurant])){step='unavailable';page.innerHTML=title('Booking')+'<div class="flow-empty">'+img('2b9a7.png','empty-illustration')+'<h2>Online booking is unavailable</h2><p>This restaurant is no longer accepting online bookings. Your booking has not been confirmed.</p><button class="primary" data-other-restaurants>Find another restaurant</button></div>'+bottom();bindBack(destroy);page.querySelector('[data-other-restaurants]').onclick=()=>{destroy();onHome()};return}if(!Number.isFinite(at())||at()<=Date.now()){renderRecovery('past');return}if(!available(selected)){conflict();return}const currentDiscount=discount(selected);if(Number(details.selectedDiscount||0)>currentDiscount){modal(`<div class="filter-handle"></div><h2>This discount has ended</h2><p>The ${details.selectedDiscount}% food discount is no longer available. You can keep this table without the discount.${policy().required?' Your deposit stays the same.':''}</p><div class="notice-actions"><button class="primary" data-without-discount>Continue without discount</button><button class="hero-secondary" data-other-table>Choose another table</button></div>`,'notice-confirm');host.querySelector('[data-without-discount]').onclick=()=>{details.selectedDiscount=currentDiscount;saveDraft();close();checkConditions(next)};host.querySelector('[data-other-table]').onclick=()=>{close();selected=null;details.selectedDiscount=0;saveDraft();renderPlan()};return}if(bookingTermsChanged(observedQuote,policy())){showChangedTerms();return}next()}


 function showChangedTerms(){const before=observedQuote||recovery?.get()?.quote,after=policy();const row=(label,a,b)=>`<div><dt>${label}</dt><dd><span>${a}</span><strong>${b}</strong></dd></div>`;modal(`<div class="filter-handle"></div><h2>Booking conditions changed</h2><p>Review the new conditions before continuing. No payment has been made.</p><dl class="terms-comparison">${row('Deposit',`€${before?.amount||0}`,`€${after.amount}`)}${row('Full refund deadline',`${before?.cancellationHours||2} hours before`,`${after.cancellationHours} hours before`)}</dl><p>${after.required?'After this deadline, the deposit is not refunded.':'No deposit is required.'}</p><div class="notice-actions"><button class="primary" data-accept-terms>Accept and review booking</button><button class="hero-secondary" data-back-terms>Back to details</button></div>`,'notice-confirm');host.querySelector('[data-accept-terms]').onclick=()=>{observedQuote={...after};recovery?.acceptQuote(after);close();if(bookingTermsChanged(observedQuote,policy())){showChangedTerms();return}renderContact()};host.querySelector('[data-back-terms]').onclick=()=>{close();renderContact()};}

 function open(value){const d=recovery?.get();if(['restaurant','map-search'].includes(value.source)&&d&&recoveryPhase(d)!=='confirmed'){
  if(['payment_pending','refund_pending','refund_failed'].includes(recoveryPhase(d))){resume();return}
  if(recoveryPhase(d)==='held'&&sameBookingDetails(d.details,value)){resume({showPlan:true});return}
  recovery.dismiss();
  mount(value);recovery.start(details);saveDraft();return;
 }if(d&&recoveryPhase(d)!=='confirmed'){
  modal(`<div class="filter-handle"></div><h2>Continue your booking?</h2><p>You already have an unfinished booking at ${esc(restaurants[d.details.restaurant].name)}.</p><div class="notice-actions"><button class="primary" data-resume-draft>Continue booking</button>${['payment_pending','refund_pending','refund_failed'].includes(recoveryPhase(d))?'':'<button class="hero-secondary" data-replace-draft>Start a new booking</button>'}</div>`,'notice-confirm');host.querySelector('[data-resume-draft]').onclick=()=>{close();resume()};host.querySelector('[data-replace-draft]')?.addEventListener('click',()=>{close();recovery.dismiss();open(value)});return;
 }mount(value);recovery?.start(details);saveDraft();}
 function resume({showPlan=false}={}){const d=recovery?.get();if(!d)return;recovering=true;mount(d.details);details={...d.details};selected=floorTables.find(t=>t.id===d.table)||null;contact={...d.contact};holdUntil=d.deadline||0;paymentUntil=d.quote?.required?d.deadline:0;recovering=false;
  const phase=recoveryPhase(d);if(phase==='confirmed'){
   const booking=state.bookings.find(item=>item.id===d.bookingId);
   if(booking)renderSuccess(booking);else returnToRestaurant();
   return;
  }
  if(phase==='expired'){
   if(showPlan||!selected)renderPlan();else renderContact();
   renderExpiredHold();
   return;
  }
  if(['payment_pending','refund_pending','refunded','refund_failed','past'].includes(phase)){renderRecovery(phase);return}
  if(!selected||!available(selected)){selected=null;saveDraft();renderPlan();return}
  if(showPlan){renderPlan();return}
  ensureLogin(()=>{
   if(!page)return;
   const current=recovery.get(), currentPhase=recoveryPhase(current);
   if(['expired','past'].includes(currentPhase)){renderRecovery(currentPhase);return;}
   if(current.paymentError&&policy().required){renderDeclinedPayment();return;}
   observedQuote=current.quote;
   renderContact();
  });
 }
 function validHold(){const phase=recovery?.phase();if(phase==='payment_pending'){renderRecovery(phase);return false}if(holdExpired(phase)){renderExpiredHold();return false}if(!available(selected)){conflict();return false}if(!holdUntil)holdUntil=Date.now()+HOLD_DURATION;return true}
 function recoveryKey(kind){return kind+':'+navigator.onLine+':'+Boolean(recovery?.get()?.deadline&&Date.now()>=recovery.get().deadline)}
 function disableExpiredAction(){
  const action=page.querySelector('[data-continue-booking], [form="booking-contact"]');
  if(action)action.disabled=true;
  const timer=page.querySelector('[data-payment-time]');
  if(timer&&timer.textContent!=='00:00')timer.textContent='00:00';
  const heldTable=page.querySelector('.floor-table.selected');
  if(heldTable){heldTable.classList.remove('selected');heldTable.setAttribute('aria-pressed','false');}
  if(step==='contact')page.setAttribute('data-payment-expired','true');
 }
 function clearExpiredSelection(){
  recovery?.recheck();
  paymentUntil=0;
  holdUntil=0;
  selected=null;
  observedQuote=null;
  notifiedExpiry=null;
  details.selectedDiscount=0;
 }
 function renderExpiredHold(){
  if(step==='payment'){
   dismissBookingSheet();
   renderContact();
  }
  disableExpiredAction();
  const deadline=recovery?.get()?.deadline||paymentUntil||holdUntil;
  if(notifiedExpiry===deadline||host.querySelector('[role="dialog"]'))return;
  notifiedExpiry=deadline;
  modal(`<h2 id="payment-expired-title">Table hold expired</h2><p id="payment-expired-copy">Your table has been released. Choose another table to continue.</p><div class="notice-actions"><button class="primary" data-expired-check>Check availability</button><button class="hero-secondary" data-expired-home>Back to Home</button></div>`,'notice-confirm payment-expired-sheet','expired');
  const dialog=host.querySelector('.payment-expired-sheet');
  dialog.setAttribute('aria-labelledby','payment-expired-title');dialog.setAttribute('aria-describedby','payment-expired-copy');
  host.querySelector('[data-expired-check]').onclick=()=>{
   if(!navigator.onLine){toast('No internet connection. Reconnect to check availability.','error');return;}
   close();
   clearExpiredSelection();
   saveDraft();
   renderPlan();
  };
  host.querySelector('[data-expired-home]').onclick=()=>{close();destroy();onHome();};
 }
 function renderRecovery(kind){
  if(kind==='expired'){renderExpiredHold();return;}
  const draft=recovery?.get();
  dismissBookingSheet();step='recovery';recoveryViewKey=recoveryKey(kind);
  const hasOutcome=['payment_pending','refund_pending','refunded','refund_failed'].includes(kind);
  let content,action;
  if(hasOutcome){
   const checkingBooking=kind==='payment_pending'&&!draft?.operation?.payload?.paid;
   const outcome=checkingBooking?'booking_pending':kind;
   let paymentMessage='Please don’t pay again.';
   if(!navigator.onLine)paymentMessage='Reconnect to check the payment. Please don’t pay again.';
   else if(draft?.deadline&&Date.now()>=draft.deadline)paymentMessage='Payment started before the deadline. Please don’t pay again.';
   const refundAmount=draft?.refundAmount;
   const copies={
    payment_pending:[paymentMessage],
    booking_pending:[navigator.onLine?'':'Reconnect to check your booking.'],
    refund_pending:[refundAmount>0?`Full refund of €${refundAmount} requested.`:'Full refund requested.'],
    refunded:[refundAmount>0?`€${refundAmount} returned to your original payment method.`:'Returned to your original payment method.','Find another table'],
    refund_failed:['','Get support'],
   };
   const [message,label]=copies[outcome];
   action=label;
   const elapsed=outcome==='payment_pending'?paymentCheckTime(draft?.operation):'';
   content=status()+`<div class="booking-flow-scroll booking-outcome-scroll">${bookingOutcomeStatus(outcome,{message,elapsed})}</div>`;
  }else{
   action='Change details';
   content=title('Booking')+`<div class="booking-flow-scroll recovery-scroll"><section class="recovery-card"><span class="recovery-symbol"><span class="recovery-clock"></span></span><h2>Choose a new date</h2><p>The time for this booking has passed. Your details are saved.</p><div class="recovery-venue">${img(restaurants[details.restaurant].photo)}<div><b>${esc(restaurants[details.restaurant].name)}</b><span>${esc(details.date)} · ${esc(details.time)} · ${details.guests} guests</span></div></div></section></div>`;
  }
  const primary=action?`<button class="primary" data-recovery-action>${action}</button>`:'';
  const backHome=hasOutcome?'':'<button class="text-action recovery-home" data-recovery-home>Back to Home</button>';
  page.innerHTML=content+(primary||backHome?`<footer class="booking-plan-footer">${primary}${backHome}${bottom()}</footer>`:'');
  const home=()=>{destroy();onHome()};
  bindBack(home,hasOutcome?'[data-booking-outcome-close]':undefined);
  page.querySelector('[data-recovery-home]')?.addEventListener('click',home);
  if(hasOutcome)focusOutcomeTitle();
  page.querySelector('[data-recovery-action]')?.addEventListener('click',()=>{if(kind==='refund_failed'){destroy();onSupport();return}if(!navigator.onLine){toast('No internet connection. Reconnect to check availability.','error');return}const previous=selected;recovery?.recheck();paymentUntil=0;holdUntil=0;selected=null;if(kind==='past'){editDetails(details,v=>{details=v;saveDraft();renderPlan()});return}if(previous&&available(previous))selected=previous;saveDraft();renderPlan();});
 }
 async function checkRecovery(){if(!navigator.onLine){toast('No internet connection. Reconnect to check the status.','error');return}if(!state.user||state.user.sessionExpired){ensureLogin(checkRecovery);return}const d=recovery?.resolve(state);recovery?.settleRefund();if(d?.phase==='confirmed'){renderSuccess(state.bookings.find(b=>b.id===d.bookingId));return}if(d?.phase==='held'){paymentUntil=d.deadline;holdUntil=d.deadline;renderDeclinedPayment();return}const next=recovery?.phase()||'expired';if(recoveryViewKey!==recoveryKey(next))renderRecovery(next);}
 function tick(){if(!page)return;storageWarning();const phase=recovery?.phase();if(step==='success'){const latest=state.bookings.find(b=>b.id===completedId);if(latest&&latest.status!=='confirmed'){const id=completedId;destroy(false);onBookings(id);return}}
 if(step==='recovery'){
  if(recoveryViewKey!==recoveryKey(phase))renderRecovery(phase);
  if(phase==='payment_pending'){
   const timer=page.querySelector('[data-payment-check-time]');
   if(timer){
    const elapsed=paymentCheckTime(recovery.get()?.operation);
    if(timer.textContent!==elapsed)timer.textContent=elapsed;
   }
   if(navigator.onLine&&state.user)checkRecovery();
  }else if(phase==='refund_pending'&&navigator.onLine){
   recovery.settleRefund();
   if(recovery.phase()!=='refund_pending')renderRecovery(recovery.phase());
  }
  return;
 }
 if(!['table','contact','payment'].includes(step))return;if(recovery&&['confirmed','payment_pending','refund_pending','refunded'].includes(phase)){if(phase==='confirmed')renderSuccess(state.bookings.find(b=>b.id===recovery.get().bookingId));else renderRecovery(phase);return}
 if(holdExpired(phase)){renderExpiredHold();return}
 const timer=page.querySelector('[data-payment-time]');if(timer&&timer.textContent!==paymentTime())timer.textContent=paymentTime();
 }

 function fieldError(input,message){const wrapper=input.closest('.booking-field');input.setAttribute('aria-invalid',String(!!message));wrapper.querySelector('.auth-ds-input').classList.toggle('invalid',!!message);const error=wrapper.querySelector('.field-error');error.textContent=message;error.hidden=!message;}
 function contactError(input){if(!input.value.trim())return `Enter your ${input.name==='first'?'first name':input.name==='last'?'last name':'email'}.`;return input.checkValidity()?'':'Enter a valid email address.';}
 function bindFieldErrors(form,validate){for(const input of form.querySelectorAll('input')){input.addEventListener('input',()=>fieldError(input,''));input.addEventListener('blur',()=>{if(input.value)fieldError(input,validate(input));});}}
 function validateFields(form,validate){let first;for(const input of form.querySelectorAll('input')){const message=validate(input);fieldError(input,message);if(message&&!first)first=input;}first?.focus();return !first;}
 function bookingVisit(quote){
  return {
   restaurant:details.restaurant,city:details.city,at:at(),duration:BOOKING_DURATION,
   guests:details.guests,table:selected.id,tableDescription:selected.description,
   discount:discount(selected),deposit:quote.amount,depositRequired:quote.required,
   cancellationHours:quote.cancellationHours
  };
 }
 function openBookingDetails(quote){
  const visit=bookingVisit(quote);
  const actions='<button type="button" class="primary" data-change-booking-table>Choose another table</button>';
  modal(`${status()}<header class="flow-header">
    <button type="button" data-close-checkout-details aria-label="Back to your booking">${img('aea7e.svg')}</button>
    <h1 id="checkout-details-title">Booking details</h1>
   </header>
   <div class="booking-details-body">
    ${bookingConfirmationDetails(visit,restaurants[visit.restaurant],{showPhone:false,actions})}
    ${visit.discount?`<section class="booking-checkout-section"><p>${tableOfferDescription(selected,visit.discount)}</p></section>`:''}
   </div><div class="hero-bottom"><div class="indicator"></div></div>`,'booking-details-sheet booking-checkout-sheet');
  const dialog=host.querySelector('.booking-checkout-sheet');
  dialog.setAttribute('aria-labelledby','checkout-details-title');
  dialog.querySelector('[data-booking-map]').onclick=()=>onMap(visit,dialog,'Back to booking details');
  dialog.querySelector('[data-change-booking-table]').onclick=()=>{close();renderPlan();};
  dialog.querySelector('[data-close-checkout-details]').onclick=close;
 }
 function openContactDetails(trigger,validate=false){
  const fields=[['first','First name','given-name'],['last','Last name','family-name'],['email','Email','email']].map(([key,label,autocomplete])=>`
    <div class="booking-field"><label class="auth-ds-input has-value"><span>${label}</span>
      <input aria-describedby="${key==='email'?'contact-email-hint ':''}contact-${key}-error" name="${key}" aria-label="${label}" type="${key==='email'?'email':'text'}" autocomplete="${autocomplete}" value="${esc(contact[key])}" required>
      ${inputClearButton(label.toLowerCase(),contact[key])}
    </label><p class="field-error" id="contact-${key}-error" role="alert" hidden></p></div>`).join('');
  const actions=actionBarMarkup({actions:`
   <button type="submit" class="primary" id="save-checkout-contact" form="checkout-contact-fields" disabled>Save</button>`});
  modal(`${status()}<header class="flow-header">
    <button type="button" data-back-checkout-contact aria-label="Back">${img('aea7e.svg')}</button>
    <h1 id="checkout-contact-title">Contact details</h1>
   </header>
   <div class="booking-details-body booking-contact-body">
    <form id="checkout-contact-fields" class="booking-checkout-section booking-contact booking-checkout-fields" novalidate>${fields}${emailVerificationCaption('contact-email-hint')}</form>
   </div>${actions}`,'booking-details-sheet booking-contact-sheet');
  host.querySelector('[role="dialog"]').setAttribute('aria-labelledby','checkout-contact-title');
  const form=host.querySelector('#checkout-contact-fields');
  host.querySelector('[data-back-checkout-contact]').onclick=close;
  const save=form.elements.namedItem('save-checkout-contact');
  const inputs=[...form.querySelectorAll('input')];
  const hasChanges=()=>inputs.some(input=>input.value.trim()!==input.defaultValue.trim());
  const updateSave=()=>{save.disabled=!hasChanges();};
  form.addEventListener('input',updateSave);
  form.addEventListener('change',updateSave);
  updateSave();
  bindFieldErrors(form,contactError);
  if(validate)validateFields(form,contactError);
  form.onsubmit=event=>{
   event.preventDefault();
   if(!hasChanges()||!validateFields(form,contactError))return;
   Object.assign(contact,Object.fromEntries(new FormData(form)));
   trigger.innerHTML=bookingContactRow(contact);
   saveDraft();
   close();
  };
 }
 function renderContact(){
  if(!observedQuote)observedQuote={...policy()};
  step='contact';
  const names=(state.user?.name||'').trim().split(/\s+/);
  contact={comment:'',first:state.user?.firstName||names[0]||'',last:state.user?.lastName||names.slice(1).join(''),email:state.user?.email||'',...contact};
  const restaurant=restaurants[details.restaurant], quote=policy();
  const checkoutExpired=holdExpired();
  saveDraft();
  if(!checkoutExpired)holdTable(quote);
  page.setAttribute('data-payment-expired',String(checkoutExpired));
  const offer=discount(selected);
  const visit=`${dateText()} · ${details.time}–${endText()} · ${details.guests} guest${details.guests===1?'':'s'} · Table ${selected.id}`;
  const venue={name:restaurant.name,visit,offer,imageUrl:new URL('./assets/prototype/'+restaurant.photo,import.meta.url).href};
  const wishes=bookingWishChips(state.bookings);
  page.innerHTML=title('Your booking',bookingHoldTimer(paymentTime()))+`
    <div class="booking-flow-scroll booking-checkout">
      <section class="booking-checkout-section">
        <h2>Booking details</h2>
        <button type="button" class="booking-checkout-row" data-edit-booking aria-haspopup="dialog">
          ${bookingVenueRow(venue)}
        </button>
      </section>
      <form id="booking-contact" class="booking-contact" novalidate>
        <section class="booking-checkout-section">
          <h2>Contact details</h2>
          <button type="button" class="booking-checkout-row" data-edit-booking-contact
            aria-haspopup="dialog">${bookingContactRow(contact)}</button>
        </section>
        <section class="booking-checkout-section">
          <h2 id="booking-checkout-wishes">Wishes for the visit</h2>
          <div class="booking-checkout-wishes">
            <textarea class="aura-text-area" name="comment" aria-labelledby="booking-checkout-wishes" maxlength="500" rows="3" placeholder="Special requests or anything we should know…">${esc(contact.comment||'')}</textarea>
            <div class="booking-checkout-wish-chips" role="group" aria-label="Quick wishes">${wishes}</div>
          </div>
        </section>
      </form>
      ${quote.required?`<section class="booking-checkout-section">
        <h2 id="booking-checkout-methods">Payment method</h2>
        <div class="booking-checkout-methods"></div>
      </section>`:''}
    </div>
    <footer class="booking-plan-footer booking-checkout-footer">
      ${quote.required?`<div class="booking-checkout-deposit">
        <button type="button" data-deposit-details aria-label="About your deposit">Deposit ${img('bb50a.svg')}</button>
        <strong>€${quote.amount}</strong>
      </div>`:''}
      <button form="booking-contact" class="primary" ${checkoutExpired?'disabled':''}>${quote.required?'Continue to payment':'Confirm booking'}</button>${bottom()}
    </footer>`;
  bindHoldExplanation();
  bindBack(renderPlan);
  page.querySelector('[data-edit-booking]').onclick=()=>openBookingDetails(quote);
  bindDeposit();
  const form=page.querySelector('#booking-contact');
  const contactToggle=form.querySelector('[data-edit-booking-contact]');
  contactToggle.onclick=()=>openContactDetails(contactToggle);
  const comment=form.elements.comment;
  const wishBar=form.querySelector('.booking-checkout-wish-chips');
  const wishChips=[...wishBar.querySelectorAll('[data-booking-wish]')];
  const selectedOccasions=new Set(contact.occasions);
  const commentWithBoundaries=()=>`\n${comment.value}\n`;
  const syncWishes=()=>{
   const focused=wishChips.includes(document.activeElement)?document.activeElement:null;
   const value=commentWithBoundaries();
   const selected=[];
   const unselected=[];
   wishChips.forEach(chip=>{
    const wish=chip.dataset.bookingWish;
    const active=chip.hasAttribute('data-booking-occasion')?selectedOccasions.has(wish):value.includes(`\n${wish}\n`);
    chip.setAttribute('aria-pressed',String(active));
    (active?selected:unselected).push(chip);
   });
   const ordered=[...selected,...unselected];
   ordered.forEach((chip,index)=>{
    if(wishBar.children[index]!==chip)wishBar.insertBefore(chip,wishBar.children[index]);
   });
   if(focused&&document.activeElement!==focused)focused.focus({preventScroll:true});
  };
  form.oninput=event=>{
   contact[event.target.name]=event.target.value;
   if(event.target===comment)syncWishes();
   saveDraft();
  };
  wishChips.forEach(chip=>chip.onclick=()=>{
   const wish=chip.dataset.bookingWish;
   if(chip.hasAttribute('data-booking-occasion')){
    if(!selectedOccasions.delete(wish))selectedOccasions.add(wish);
    contact.occasions=[...selectedOccasions];
    syncWishes();
    saveDraft();
    return;
   }
   const block=`\n${wish}\n`;
   const combined=commentWithBoundaries().includes(block)
    ? commentWithBoundaries().replace(block,'\n').slice(1,-1)
    : [comment.value,wish].filter(Boolean).join('\n');
   if(combined.length>comment.maxLength)return;
   comment.value=combined;
   comment.dispatchEvent(new Event('input',{bubbles:true}));
  });
  syncWishes();
  if(quote.required)renderPaymentOptions();
  form.onsubmit=event=>{
   event.preventDefault();
   const trigger=event.submitter||page.querySelector('[form="booking-contact"]');
   if(holdExpired()){renderExpiredHold();return;}
   const email=document.createElement('input');
   email.type='email';email.required=true;email.value=contact.email;
   if(!contact.first.trim()||!contact.last.trim()||!email.checkValidity()){
    openContactDetails(contactToggle,true);
    return;
   }
   if(!validHold())return;
   checkConditions(()=>{
    if(policy().required)startDepositPayment(trigger);
    else confirm();
   });
  };
  tick();
 }
 function renderPaymentOptions(focusSelected=false){
  const methods=page.querySelector('.booking-checkout-methods');
  const {wallet}=platformServices(), payment=paymentProfile();
  paymentChoice=bookingPaymentChoice(payment,wallet,paymentChoice);
  methods.innerHTML=bookingPaymentChoices(payment.methods,wallet,paymentChoice,img);
  methods.querySelector('[data-booking-payment-add]').onclick=event=>paymentEditor.open(event.currentTarget);
  const radios=[...methods.querySelectorAll('[name="booking-payment-choice"]')];
  methods.scrollLeft=0;
  if(focusSelected)radios.find(input=>input.checked)?.focus({preventScroll:true});
  radios.forEach(input=>input.onchange=()=>{
   if(!input.checked)return;
   paymentChoice=input.value;
   rememberPaymentChoice();
   renderPaymentOptions(true);
  });
 }
 function startDepositPayment(trigger){
  if(busy||!validHold())return;
  if(!navigator.onLine){toast('No internet connection. Reconnect to pay your deposit.','error');return;}
  const {wallet}=platformServices();
  const availableChoice=bookingPaymentChoice(paymentProfile(),wallet,paymentChoice);
  if(paymentChoice&&paymentChoice!=='new'&&availableChoice!==paymentChoice){renderContact();return;}
  paymentChoice=availableChoice;
  if(paymentChoice==='new'){
   if(step==='payment'){renderContact();trigger=page.querySelector('[data-booking-payment-add]');}
   paymentEditor.open(trigger);
  }else if(paymentChoice==='wallet')confirm({type:wallet.type});
  else confirm({type:'card',id:paymentChoice});
 }
 function renderDeclinedPayment(){
  step='payment';
  const quote=policy();
  if(!observedQuote)observedQuote=recovery?.get()?.quote||{...quote};
  if(bookingTermsChanged(observedQuote,quote)){showChangedTerms();return}
  page.innerHTML=status()+`
    <div class="booking-flow-scroll booking-outcome-scroll">
      ${bookingOutcomeStatus('declined',{timer:paymentTime()})}
    </div>
    <footer class="booking-plan-footer">
      <button type="button" class="primary" data-pay-deposit>Pay €${quote.amount} deposit</button>${bottom()}
    </footer>`;
  bindHoldExplanation();
  bindBack(renderContact,'[data-booking-outcome-close]');
  page.querySelector('[data-pay-deposit]').onclick=event=>{
   const trigger=event.currentTarget;
   checkConditions(()=>{
    if(policy().required)startDepositPayment(trigger);
    else renderContact();
   });
  };
  focusOutcomeTitle();
  tick();
 }
 function dismissBookingSheet(){if(paymentEditor.isOpen||host?.querySelector('.booking-checkout-sheet,.booking-contact-sheet,.payment-expired-sheet,.booking-hold-explanation'))close();}
 async function confirm(paymentMethod){
 if(busy||!validHold())return;
 if(!navigator.onLine){toast('No internet connection. Your booking has not been confirmed.','error');return;}
 if(paymentMethod?.type==='card'&&!paymentProfile().methods.some(method=>method.type==='card'&&method.id===paymentMethod.id)){
  renderContact();
  return;
 }
 saveDraft();
 busy=true;
 const p=policy(),paid=Boolean(paymentMethod);
 const payload={...bookingVisit(p),contact,paid,holdUntil,...(paymentMethod?{paymentMethod}:{})};
 if(paid)rememberPaymentChoice();
 if(recovery){try{if(!recovery.get().deadline)recovery.hold(p);recovery.submit(payload);renderRecovery('payment_pending');setTimeout(()=>{busy=false;if(page&&navigator.onLine)checkRecovery()},1000);}catch(error){busy=false;if(error.message==='storage'){storageWarning();page.querySelector('[data-storage-warning]')?.scrollIntoView({block:'center'});}else renderRecovery('expired')}return}
 try{const b=state.addBooking(payload);busy=false;renderSuccess(b)}catch(error){busy=false;if(error.message==='conflict')conflict();else{renderContact();toast('Could not confirm the booking. Please try again.','error')}}}
 function returnToRestaurant(){const value={...details};destroy();onBooked(value)}
 function renderSuccess(booking){
  if(!booking||!page||(step==='success'&&completedId===booking.id))return;
  if(booking.status!=='confirmed'||((booking.depositRequired||booking.deposit>0)&&!booking.paid)){
   destroy(false);
   onBookings(booking.id);
   return;
  }
  dismissBookingSheet();
  busy=false;
  completedId=booking.id;
  holdUntil=0;
  paymentUntil=0;
  step='success';
  page.setAttribute('aria-label','Booking confirmed');
  page.innerHTML=status()+`
    <div class="booking-flow-scroll booking-outcome-scroll">
      ${bookingOutcomeStatus('confirmed')}
      ${bookingConfirmationDetails(booking,restaurants[booking.restaurant])}
    </div>`;
  bindBack(returnToRestaurant,'[data-booking-outcome-close]');
  page.querySelector('[data-booking-map]').onclick=()=>{closeBookingMap=onMap(booking,page)};
  page.querySelector('[data-booking-demo-call]')?.addEventListener('click',()=>toast('This restaurant uses a demo phone number.','info'));
  focusOutcomeTitle();
 }

 function conflict(){dismissBookingSheet();holdUntil=0;step='conflict';page.innerHTML=title('Table unavailable')+`<div class="flow-empty"><h2>This table has just been booked</h2><p>Your booking has not been confirmed. Choose another table.</p><button class="primary" data-retry-plan>See available tables</button></div>${bottom()}`;bindBack(destroy);page.querySelector('[data-retry-plan]').onclick=()=>{selected=null;renderPlan()}}
 return {open,resume,destroy,checkRecovery,get isOpen(){return !!page}};
}
