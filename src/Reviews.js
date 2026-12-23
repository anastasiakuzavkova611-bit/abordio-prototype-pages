import { selectedRadioIcon } from './components/aura/selection-controls.js'
import {reviewVisits,reviewCanSave,reviewHasChanges,saveReviewAndReturn,isReviewPending} from './review-flow.js';
import {sampleReviews,reviewCard,bindReviewCards} from './review-card.js';
import {AuraButton} from './components/aura/index.js';
import {listItem} from './components/aura/list-item.js';
import {reviewBookingRow} from './components/aura/review-booking-row.js';
import {bookingConfirmationDetails} from './components/aura/booking-confirmation.js';
import {reviewEntry} from './components/aura/review-entry.js';
import {reviewSummary} from './components/aura/review-summary.js';
import {filterChipMarkup} from './components/aura/filter-chip.js';
import {bindReviewOpen,bindReviewOwnerActions,reviewModeration,reviewOwnerActions} from './review-actions.js';
import {accountId,escapeHTML as esc} from './product-state.js';
import {captureScroll,restoreScroll} from './scroll-memory.js';
const reviewOptions={
 rating:[['all','All ratings'],['9','9–10'],['7','7–8.9'],['low','Below 7']],
 sort:[['recent','Newest first'],['high','Highest rated'],['low','Lowest rated']]
};
export function createReviews({onMap,screen,status,img,restaurants,state,toast,ensureLogin,modal,close,host}){
 let page,prior,origin,current,mode,done,filter={photos:false,rating:'all',sort:'recent'},draft,originalReview,underModeration,busy=false,uploadErrors=[];const positions=new Map();
 const detailViews=new Map();
 let activeDetailView;
 const sample=id=>sampleReviews(restaurants,id);
 function ownReview(id){const review=state.review(id);return review?{...review,own:true}:null}
 function all(id){const own=ownReview(id);return [...(own&&!isReviewPending(own)?[own]:[]),...sample(id)]}
 const card=reviewCard;
 function shell(title,actions=''){return `${status()}<header class="flow-header"><button data-review-back aria-label="Back from reviews">${img('aea7e.svg')}</button><h1>${title}</h1>${actions}</header>`}
 function mount(){if(page)destroy();prior=[...screen.children].map(n=>[n,n.inert]);prior.forEach(([n])=>n.inert=true);origin=document.activeElement;page=document.createElement('section');page.className='reviews-page';page.setAttribute('aria-label','Reviews');screen.append(page)}
 function destroy(){
  if(!page)return;
  const scroll=captureScroll(page);
  if(mode==='detail'){
   activeDetailView.scroll=scroll;
   activeDetailView.expanded=page.querySelector('.review-expand')?.getAttribute('aria-expanded')==='true';
   activeDetailView=null;
  }else{
   positions.set(mode+current,scroll);
  }
  if(mode==='compose'){draft=null;originalReview=null;uploadErrors=[];busy=false}
  page.remove();page=null;
  prior.forEach(([n,v])=>{if(n.isConnected)n.inert=v});
  origin?.focus({preventScroll:true});
 }
 function requestLeave(){
  const onReturn=done;
  const leave=()=>{destroy();onReturn()};
  if(!busy&&!uploadErrors.length&&!reviewHasChanges(draft,originalReview)){leave();return}
  modal(`<div class="profile-confirm-copy"><h2 id="discard-review-title">Discard changes?</h2><p>Your review has not been saved.</p></div><div class="notice-actions"><button type="button" class="primary" data-review-keep>Keep editing</button><button type="button" class="hero-secondary" data-review-discard>Discard changes</button></div>`,'profile-confirm-sheet');
  const dialog=host.querySelector('[role=dialog]');
  dialog.setAttribute('aria-labelledby','discard-review-title');
  dialog.querySelector('[data-review-keep]').onclick=close;
  dialog.querySelector('[data-review-discard]').onclick=()=>{close();leave()};
 }
 function back(){if(mode==='compose')requestLeave();else destroy()}
 function list(id){mount();current=id;mode='list';renderList()}
 function renderReviewFilters(focus){
  const options=[
   {key:'photos',label:'With photos',active:filter.photos,button:`data-photo-filter aria-pressed="${filter.photos}"`},
   ...Object.entries(reviewOptions).map(([key,rows])=>({
    key,label:rows.find(([value])=>filter[key]===value)[1],active:filter[key]!==rows[0][0],
    button:`data-review-filter="${key}" aria-haspopup="dialog"`
   }))
  ];
  options.sort((a,b)=>Number(b.active)-Number(a.active));
  const bar=page.querySelector('.review-filter-chips');
  bar.innerHTML=options.map(({key,label,active,button})=>filterChipMarkup({
   label,active,button,clear:`data-review-clear="${key}" aria-label="Clear ${key==='photos'?'photo filter':key==='rating'?'rating filter':'review sorting'}"`,
   trailing:key!=='photos'&&!active?img('0fe54.svg'):''
  })).join('');
  if(focus)bar.querySelector(focus)?.focus({preventScroll:true});
  results();
 }
 function renderList(){
  const own=ownReview(current),pending=isReviewPending(own);
  const summary=reviewSummary({rating:restaurants[current].rating,count:all(current).length,action:!own&&state.canReview(current)?reviewEntry():''});
  page.innerHTML=shell('All reviews')+`${summary}<div class="collection-filters review-filter-chips" role="group" aria-label="Review filters and sorting"></div><div class="reviews-results">${pending?`<div class="reviews-own-pending">${card(own,{openId:current,moderation:reviewModeration(own),actions:reviewOwnerActions()})}</div>`:''}<div class="reviews-results-body"></div></div><div class="hero-bottom"><div class="indicator"></div></div>`;
  if(pending){
   const ownCard=page.querySelector('.reviews-own-pending');
   bindListActions(ownCard);
   bindReviewCards(ownCard,[own],photo);
  }
  page.querySelector('[data-review-back]').onclick=destroy;
  page.querySelector('[data-compose]')?.addEventListener('click',()=>{const id=current;destroy();compose(id,()=>list(id),{underModeration:true})});
  page.querySelector('.review-filter-chips').onclick=event=>{
   const button=event.target.closest('button');
   if(!button)return;
   if(button.dataset.reviewFilter){filterSheet(button.dataset.reviewFilter);return}
   const clear=button.dataset.reviewClear;
   if(clear&&clear!=='photos'){
    filter[clear]=reviewOptions[clear][0][0];
    renderReviewFilters(`[data-review-filter="${clear}"]`);
    return;
   }
   filter.photos=clear==='photos'?false:!filter.photos;
   renderReviewFilters('[data-photo-filter]');
  };
  renderReviewFilters();
  restoreScroll(page,positions.get(mode+current));
 }
 function bindListActions(root){
  bindReviewOpen(root,{
   open:id=>detail(id,()=>list(id)),
   edit:id=>{destroy();compose(id,()=>list(id))},
   more:id=>showReviewActions(id,()=>{
    positions.set(mode+current,captureScroll(page));
    renderList();
   }),
  });
 }
 function results(){let rows=all(current).filter(r=>(!filter.photos||r.photos?.length)&&(filter.rating==='all'||filter.rating==='9'&&r.rating>=9||filter.rating==='7'&&r.rating>=7&&r.rating<9||filter.rating==='low'&&r.rating<7));rows.sort((a,b)=>filter.sort==='recent'?b.at-a.at:filter.sort==='high'?b.rating-a.rating:a.rating-b.rating);const target=page.querySelector('.reviews-results-body');target.innerHTML=rows.length?rows.map(r=>card(r,r.own?{openId:current,actions:reviewOwnerActions()}:undefined)).join(''):`<div class="flow-empty">${img('2b9a7.png')}<h2>No reviews found</h2><p>Try another rating or turn off the photo filter.</p><button class="primary" data-reset-reviews>Reset filters</button></div>`;target.querySelector('[data-reset-reviews]')?.addEventListener('click',()=>{filter={photos:false,rating:'all',sort:'recent'};renderList()});bindListActions(target);bindReviewCards(target,rows,photo);}
 function filterSheet(key){const options=reviewOptions[key];modal(`<div class="filter-handle"></div><h2>${key==='rating'?'Rating':'Sort reviews'}</h2><div class="booking-radio-list" role="radiogroup" aria-label="${key==='rating'?'Rating':'Sort reviews'}">${options.map(([value,label])=>`<label><input type="radio" name="review-option" value="${value}" ${filter[key]===value?'checked':''}><span class="booking-radio-art">${img('3ba7b.svg','off')}${selectedRadioIcon("on")}</span><span>${label}</span></label>`).join('')}</div>`,'booking-option-sheet review-filter-sheet');host.querySelectorAll('[name=review-option]').forEach(input=>input.onchange=()=>{filter[key]=input.value;close();renderReviewFilters(`[data-review-filter="${key}"]`)})}
 function photo(photos,index){const savedScroll=captureScroll(screen),photoOrigin=document.activeElement,covered=[...screen.children].map(n=>[n,n.inert]);const overlay=document.createElement('section');const dismiss=()=>{overlay.remove();covered.forEach(([n,value])=>{if(n.isConnected)n.inert=value});restoreScroll(screen,savedScroll);if(photoOrigin?.isConnected)photoOrigin.focus({preventScroll:true})};covered.forEach(([n])=>n.inert=true);overlay.className='review-photo-overlay';const render=()=>{overlay.innerHTML=`${status('dark')}<header><button data-photo-close aria-label="Close review photo">${img('76def.svg')}</button><span>${photos.length>1?`${index+1} of ${photos.length}`:''}</span></header><img class="review-full-photo" src="${photos[index]}" alt="Photo from the visit">${photos.length>1?'<nav><button data-prev aria-label="Previous photo">'+img('76def.svg')+'</button><button data-next aria-label="Next photo">'+img('76def.svg')+'</button></nav>':''}`;overlay.querySelector('[data-photo-close]').onclick=dismiss;overlay.querySelector('[data-prev]')?.addEventListener('click',()=>{index=(index-1+photos.length)%photos.length;render()});overlay.querySelector('[data-next]')?.addEventListener('click',()=>{index=(index+1)%photos.length;render()})};screen.append(overlay);render();overlay.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();dismiss()}};overlay.querySelector('button').focus({preventScroll:true})}
 function compose(id,onSaved=()=>{},{underModeration:moderate=false}={}){ensureLogin(()=>{if(!state.canReview(id)){toast('You can review a restaurant after a completed visit.','warning');return}mount();current=id;mode='compose';done=onSaved;underModeration=moderate;originalReview=state.review(id);uploadErrors=[];draft={...(originalReview||{rating:0,text:'',photos:[]})};draft.photos=(draft.photos||[]).slice(0,5);renderCompose()})}
 function bindVisit(visit,restaurant){
  page.querySelector('[data-review-booking]')?.addEventListener('click',event=>{
   event.currentTarget.focus({preventScroll:true});
   modal(`${status()}<header class="flow-header">
     <button type="button" aria-label="Back from booking details" data-close-review-booking>${img('aea7e.svg')}</button>
     <h1 id="review-booking-title">Booking details</h1>
    </header>
    <div class="booking-details-body">${bookingConfirmationDetails(visit,restaurant,{detail:true})}</div>
    <div class="hero-bottom"><div class="indicator"></div></div>`,'booking-details-sheet review-visit-sheet');
   const dialog=host.querySelector('[role=dialog]');
   dialog.setAttribute('aria-labelledby','review-booking-title');
   dialog.querySelector('[data-close-review-booking]').onclick=close;
   dialog.querySelector('[data-booking-map]').onclick=()=>onMap(visit,dialog);
   dialog.querySelector('[data-booking-demo-call]')?.addEventListener('click',()=>toast('This restaurant uses a demo phone number.','info'));
  });
 }
 function renderCompose(){
 const visit=reviewVisits(state.bookings).find(b=>b.restaurant===current);
 const upload=AuraButton({interactive:false,width:'100%',label:'Add photos',props:{type:'Secondary',size:'L',state:'Default',iconLeft:true,iconRight:false}});
 page.innerHTML=shell(state.review(current)?'Edit your review':'Leave a review','<button type="button" class="aura-top-bar__text-action" data-review-clear>Clear</button>')+`<form id="review-compose-form" class="review-compose"><button type="button" class="review-compose-venue booking-checkout-row" data-review-booking aria-haspopup="dialog">${reviewBookingRow(restaurants[current],visit)}</button><section class="review-form-card"><fieldset><legend>How was your visit?</legend><div class="review-ratings">${Array.from({length:10},(_,i)=>`<label><input type="radio" name="rating" value="${i+1}" ${draft.rating===i+1?'checked':''}><span>${i+1}</span></label>`).join('')}</div><div class="review-rating-scale"><span>1 · Poor</span><span>10 · Excellent</span></div></fieldset></section><section class="review-form-card"><label class="flow-field">Your review <span>(optional)</span><textarea class="aura-text-area" name="review" maxlength="1000" rows="5" placeholder="Food, atmosphere, service…">${esc(draft.text)}</textarea></label></section><section class="review-form-card"><div class="review-upload-heading"><h3>Photos <span>(optional)</span></h3><small>Up to 5 · JPG, PNG, WebP · 10 MB each</small></div><div class="review-upload-preview"></div><div class="review-upload-errors" role="status"></div><label class="upload-button">${upload.outerHTML}<input type="file" accept="image/jpeg,image/png,image/webp" multiple aria-label="Add review photos"></label></section><p class="flow-error" role="alert" data-review-error></p></form><footer class="review-compose-footer"><button class="primary" type="submit" form="review-compose-form">Save review</button></footer><div class="hero-bottom"><div class="indicator"></div></div>`;page.querySelector('[data-review-clear]').onclick=()=>{if(busy)return;draft={rating:0,text:'',photos:[]};uploadErrors=[];renderCompose()};
 bindVisit(visit,restaurants[current]);
 page.querySelector('[data-review-back]').onclick=requestLeave;const form=page.querySelector('form'),submit=page.querySelector('[type=submit]');updateSaveState();form.oninput=e=>{if(e.target.type==='file')return;draft.rating=Number(new FormData(form).get('rating')||0);draft.text=form.querySelector('textarea').value;updateSaveState()};form.querySelector('[type=file]').onchange=async e=>{if(busy)return;const files=[...e.target.files];const err=form.querySelector('[data-review-error]');err.textContent='';if(files.length+draft.photos.length+uploadErrors.length>5){err.textContent='You can add up to 5 photos.';e.target.value='';return}if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10*1024*1024)){err.textContent='Choose JPG, PNG or WebP images under 10 MB.';return}busy=true;e.target.disabled=true;submit.disabled=true;try{const loaded=await Promise.allSettled(files.map(compress));if(page?.contains(form)){loaded.forEach((result,i)=>{if(result.status==='fulfilled')draft.photos.push(result.value);else uploadErrors.push(files[i])});}}finally{if(page?.contains(form)){busy=false;e.target.value='';paintUploads()}}};form.onsubmit=e=>{e.preventDefault();if(!reviewCanSave(draft,originalReview,{busy,failedPhotos:uploadErrors.length}))return;if(uploadErrors.length){form.querySelector('[data-review-error]').textContent='Retry or remove the photos that could not be added before publishing.';page.querySelector('.review-upload-errors').scrollIntoView({block:'center'});return}if(!navigator.onLine){form.querySelector('[data-review-error]').textContent='You’re offline. Reconnect to save your review.';form.querySelector('[data-review-error]').scrollIntoView({block:'center',behavior:'smooth'});return}try{saveReviewAndReturn({state,restaurant:current,draft,underModeration,close:destroy,onReturn:done,toast})}catch(error){const feedback=form.querySelector('[data-review-error]');feedback.textContent=error.message==='login'?'Log in again to save your review.':error.message==='visit'?'Reviews are available after a completed visit.':'Your review could not be saved. Please try again.';feedback.setAttribute('role','alert');feedback.scrollIntoView({block:'center',behavior:'instant'})}};paintUploads()}
 function updateSaveState(){const button=page?.querySelector('[type=submit]');if(button)button.disabled=!reviewCanSave(draft,originalReview,{busy,failedPhotos:uploadErrors.length})}
 function paintUploads(){const target=page?.querySelector('.review-upload-preview');if(!target)return;
 const errors=page.querySelector('.review-upload-errors');errors.innerHTML=uploadErrors.length?`<p>${uploadErrors.length} photo${uploadErrors.length===1?'':'s'} could not be added. Your text, rating and other photos are kept.</p><div class="failed-photo-list">${uploadErrors.map((file,i)=>`<div class="failed-photo-row"><span>${esc(file.name)}</span><div><button type="button" class="text-action" data-retry-photo="${i}" ${busy?'disabled':''}>Retry</button><button type="button" class="text-action" data-remove-failed="${i}" ${busy?'disabled':''}>Remove</button></div></div>`).join('')}</div>`:'';
 errors.querySelectorAll('[data-retry-photo]').forEach(button=>button.onclick=async()=>{if(busy)return;busy=true;const currentPage=page,file=uploadErrors[Number(button.dataset.retryPhoto)];paintUploads();try{const src=await compress(file);if(page!==currentPage)return;if(draft.photos.length<5){draft.photos.push(src);uploadErrors=uploadErrors.filter(f=>f!==file)}}catch{}finally{if(page===currentPage){busy=false;paintUploads()}}});
 errors.querySelectorAll('[data-remove-failed]').forEach(button=>button.onclick=()=>{if(busy)return;uploadErrors.splice(Number(button.dataset.removeFailed),1);paintUploads()});
 const input=page.querySelector('[type=file]');input.disabled=busy||draft.photos.length+uploadErrors.length>=5;input.closest('label').setAttribute('aria-disabled',String(input.disabled));updateSaveState();
 target.innerHTML=draft.photos.map((src,i)=>`<div><img src="${src}" alt="Attached photo ${i+1}"><button type="button" data-remove="${i}" aria-label="Remove photo ${i+1}" ${busy?'disabled':''}>×</button></div>`).join('');target.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(busy)return;draft.photos.splice(Number(b.dataset.remove),1);paintUploads()})}
 async function compress(file){const bitmap=await createImageBitmap(file),scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();return canvas.toDataURL('image/jpeg',.78)}

 function detail(id,onChange=()=>{}){
  const review=ownReview(id);
  if(!review){compose(id,onChange);return}
  mount();current=id;mode='detail';
  const viewKey=accountId(state.user)+':'+id;
  const previousView=detailViews.get(viewKey);
  activeDetailView=previousView&&previousView.revision===review.at
   ?previousView
   :{revision:review.at,expanded:false,scroll:[]};
  detailViews.set(viewKey,activeDetailView);
  const visit=reviewVisits(state.bookings).find(booking=>booking.restaurant===id);
  const restaurant=restaurants[id];
  const bookingRow=visit
   ?`<button type="button" class="booking-checkout-row" data-review-booking aria-haspopup="dialog">${reviewBookingRow(restaurant,visit)}</button>`
   :`<div class="booking-checkout-row">${reviewBookingRow(restaurant)}</div>`;
  page.innerHTML=shell('Your review')+`<div class="review-detail-scroll"><section class="booking-checkout-section"><h2>Booking details</h2>${bookingRow}</section>${card(review,{moderation:reviewModeration(review),actions:reviewOwnerActions(),expanded:activeDetailView.expanded,authorLabel:null})}</div><div class="hero-bottom"><div class="indicator"></div></div>`;
  page.querySelector('[data-review-back]').onclick=()=>{destroy();onChange()};
  bindReviewOwnerActions(page,{
   edit:()=>{
    destroy();
    compose(id,result=>{
     if(result?.saved)onChange(result);
     else detail(id,onChange);
    });
   },
   more:()=>showReviewActions(id,()=>{destroy();onChange()}),
  });
  bindVisit(visit,restaurant);
  bindReviewCards(page,[review],photo);
  restoreScroll(page,activeDetailView.scroll);
 }
 function showReviewActions(id,onDelete=()=>{}){
  if(!state.review(id))return;
  const viewKey=accountId(state.user)+':'+id;
  const action=listItem({title:'Delete review',chevron:false,instance:'review-delete-action',
   leadingHTML:'<span class="review-delete-icon" aria-hidden="true"></span>'});
  modal(`<h2 id="review-actions-title">Review actions</h2><ul class="review-action-list"><li><button type="button" class="shared-list-owner danger" data-delete-review>${action}</button></li></ul>`,'notice-confirm review-actions-sheet');
  host.querySelector('[role=dialog]').setAttribute('aria-labelledby','review-actions-title');
  host.querySelector('[data-delete-review]').onclick=()=>{
   close();
   remove(id,()=>{detailViews.delete(viewKey);onDelete()});
  };
 }
 function remove(id,onDone=()=>{}){modal(`<h2 id="review-delete-title">Delete your review?</h2><p>Your rating, text and photos will be removed.</p><div class="notice-actions"><button class="primary" data-keep-review>Keep review</button><button class="hero-secondary danger" data-confirm-delete>Delete review</button></div>`,'notice-confirm');host.querySelector('[role=dialog]').setAttribute('aria-labelledby','review-delete-title');host.querySelector('[data-keep-review]').onclick=close;host.querySelector('[data-confirm-delete]').onclick=()=>{try{state.deleteReview(id)}catch{toast('Your review could not be deleted. Please try again.','error');return}close();onDone();toast('Review deleted','success')};}
 return {list,compose,detail,destroy,back,photo,showReviewActions,get isOpen(){return !!page}};
}
