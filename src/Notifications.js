import {notificationIsVisible,notificationMessage} from './components/aura/notification-message.js';
import {notificationThread} from './components/aura/notification-thread.js';
import {recoveryPaymentNotice} from './recovery-payment-notice.js';
import {groupNotifications,notificationTime,receiveNotifications} from './notification-topics.js';
import {staleNotification} from './live-conditions.js';
import {bookingFacts,refundPolicyMarkup} from './booking-presentation.js';
import {captureScroll,restoreScroll} from './scroll-memory.js';
import {bookingEvents,bookingReminders,bookingStatus,bookingDate,canCancel,cancellationCopy,refundCopy,statusLabel,escapeHTML as esc,json,persist,accountId} from './product-state.js';
import {listItem} from './components/aura/list-item.js';
const icons={replacement:'calendar_outline_24--8-2185.svg',cancellation:'calendar_outline_24--8-2185.svg',refund:'payment_card_outline_24--8-1402.svg',booking:'clock_outline_24--8-2180.svg',discount:'discount_outline_24--8-1446.svg',recommendation:'grid_4_uneven_vertical_outline_24--8-1347.svg',collection:'grid_4_uneven_vertical_outline_24--8-1347.svg',review:'pen_outline_24--8-851.svg',read:'checks_outline_24--8-2408.svg'};
const icon=type=>`<span class="notice-icon" aria-hidden="true" style="--notice-icon:url('${new URL('./assets/icons/'+icons[type],import.meta.url).href}')"></span>`;
export function createNotifications({recovery=null,onRecovery=()=>{},screen,status,img,restaurants,state,toast,openRestaurant,openCollection,onReview,onCancel,onBooking,getCity,onMap,collectionCover=()=>null}){
 const recoveryNotices=new Map(json('recovery-refund-notices',[]));const readIds=new Set(json('notifications-read-v2',[])),positions=new Map(),reminders=new Map();let page,active=null,topic=null,origin,prior=[],renderedKey,interval,readObserver,closeMap;
 let owner=accountId(state.user),receivedTimes=json('notification-received-v1',{});
 const withTimes=list=>{const before=Object.keys(receivedTimes).length;const stamped=receiveNotifications(list,receivedTimes);if(before!==Object.keys(receivedTimes).length)persist('notification-received-v1',receivedTimes);return stamped};
 function resetOwner(){const next=accountId(state.user);if(owner===next)return;owner=next;receivedTimes=json('notification-received-v1',{});reminders.clear();positions.clear();readIds.clear();json('notifications-read-v2',[]).forEach(id=>readIds.add(id));recoveryNotices.clear();json('recovery-refund-notices',[]).forEach(([id,n])=>recoveryNotices.set(id,n));active=null;topic=null;}
 const fixed=[{id:'discount-restaurant',type:'discount',restaurant:2,title:'20% off at Casa Oliva',summary:'Make your next dinner a little more special.'},{id:'recommendations',type:'recommendation',category:'2',title:'A terrace near you',summary:'Explore terraces near your selected city.'},{id:'review-1',type:'review',restaurant:1,title:'How was Canal & Co.?',summary:'Rate your visit and share your photos.'},{id:'discount-collection',type:'discount',category:'0',title:'Good food, better offers',summary:'Discover discounts and cashback.'}];
 const items=()=>{resetOwner();bookingReminders(state.bookings).filter(n=>n.hours!==0).forEach(n=>reminders.set(n.id,{...n,type:'booking',title:n.hours===24?'Your booking is tomorrow':n.hours===3?'Your booking is in 3 hours':'Your booking is in 30 minutes',summary:restaurants[n.restaurant].name}));const d=recovery?.get();if(d&&['refund_pending','refunded','refund_failed'].includes(d.phase)){const id=d.id+'-'+d.phase;if(!recoveryNotices.has(id)){recoveryNotices.set(id,{id,type:'refund',recovery:true,recoveryId:d.id,phase:d.phase,refundAmount:d.refundAmount,restaurant:d.details.restaurant,title:d.phase==='refunded'?'Deposit refunded':d.phase==='refund_failed'?'Check your refund':'Refund requested',summary:`€${d.refundAmount} · ${restaurants[d.details.restaurant].name}`,sentAt:d.refundedAt||d.updatedAt});persist('recovery-refund-notices',[...recoveryNotices])}}const recoveryEvents=[...recoveryNotices.values()];return withTimes([...recoveryEvents,...bookingEvents(state.bookings).map(n=>{const b=state.bookings.find(b=>b.id===n.bookingId);return {...n,summary:n.type==='refund'?`€${b.refundAmount} returned · ${restaurants[n.restaurant].name}`:`${restaurants[n.restaurant].name}${b.refundStatus==='pending'?` · €${b.refundAmount} refund requested`:b.refundStatus==='not-refundable'?' · Deposit non-refundable':''}`}}),...reminders.values()].filter(n=>n.hours!==0).sort((a,b)=>b.sentAt-a.sentAt).concat(fixed.filter(n=>(n.type!=='review'||state.canReview(n.restaurant))&&json('profile-notifications',{})[n.type]!==false)))};
 function sync(){const count=items().filter(n=>notificationIsVisible(n,state.bookings,restaurants,json('notification-validity',{})[n.id])&&!readIds.has(n.id)).length,bell=screen.querySelector('[data-action="notifications"]');if(bell){bell.setAttribute('aria-label',`Notifications${count?`, ${count} unread`:''}`);const badge=bell.querySelector('sup');badge.textContent=count;badge.hidden=!count}}
 function mark(id){readIds.add(id);persist('notifications-read-v2',[...readIds]);sync()}
 function open(){if(page)return;prior=[...screen.children].map(n=>[n,n.inert]);origin=document.activeElement;prior.forEach(([n])=>n.inert=true);page=document.createElement('section');page.className='notifications-page';page.setAttribute('aria-label','Notifications');screen.append(page);active=null;topic=null;render()}
 function destroy(){if(!page)return;closeMap?.();closeMap=null;readObserver?.disconnect();positions.set(renderedKey,captureScroll(page));page.remove();page=null;prior.forEach(([n,v])=>{if(n.isConnected)n.inert=v});origin?.focus({preventScroll:true})}
 function back(){if(active){active=null;render()}else if(topic){topic=null;render()}else destroy()}
 const restaurantLink=i=>`<button class="notice-restaurant" data-notice-restaurant="${i}">${img(restaurants[i].photo)}<span><b>${esc(restaurants[i].name)}</b><small>${esc(restaurants[i].cuisine.replace(/,\s*/g,' · '))}</small></span>${img('02ed0.svg')}</button>`;
 const notificationRow=n=>{const unread=!readIds.has(n.id);const row=listItem({title:n.title,caption:n.summary,leadingHTML:icon(n.category!==undefined?'collection':n.type),chevron:false,unread,instance:'notification',notificationTime:notificationTime(n.sentAt),unreadCount:unread?1:0});return `<article class="notice-row ${unread?'unread':''}"><button class="notice-open" data-notice="${n.id}" aria-label="${unread?'Unread: ':''}${n.title}">${row}</button>${unread?`<button class="notice-mark" data-read="${n.id}" aria-label="Mark ${n.title} as read" title="Mark as read"></button>`:''}</article>`}
 const topicRow=group=>{const n=group.latest;const row=listItem({title:group.title,caption:n.title+(n.summary?' · '+n.summary:''),leadingHTML:icon(group.icon),chevron:false,unread:group.unread>0,instance:'notification',notificationTime:notificationTime(n.sentAt),unreadCount:group.unread});return `<article class="notice-row notice-topic"><button class="notice-open" data-notice-topic="${group.id}" aria-label="${group.title}${group.unread?', '+group.unread+' unread':''}">${row}</button></article>`};
 function messageMedia(n){
  if(!['discount','recommendation','collection'].includes(n.type)||staleNotification({...n,...json('notification-validity',{})[n.id]},restaurants))return '';
  const photo=n.restaurant!==undefined?restaurants[n.restaurant]?.photo:collectionCover(n.category);
  return photo?img(photo,'notice-message-media'):'';
 }
 function render(){
  if(page.querySelector('.detail-map-view'))return;
  if(page.firstChild)positions.set(renderedKey,captureScroll(page));
  readObserver?.disconnect();
  renderedKey=active||topic||'list';
  const allItems=items().filter(n=>notificationIsVisible(n,state.bookings,restaurants,json('notification-validity',{})[n.id])),topics=groupNotifications(allItems,readIds),selectedTopic=topics.find(group=>group.id===topic),rows=selectedTopic?selectedTopic.messages:allItems,item=allItems.find(n=>n.id===active),unread=rows.some(n=>!readIds.has(n.id));
  page.innerHTML=`${status()}<header class="notice-header"><button data-back aria-label="${item?'Back to '+(selectedTopic?.title||'notifications'):topic?'Back to notifications':'Back'}">${img('aea7e.svg')}</button><h1>${esc(selectedTopic?.title||'Notifications')}</h1>${!item?`<button class="notice-read-all" data-unread="${unread}" data-read-all aria-label="Mark all as read" title="Mark all as read">${icon('read')}</button>`:''}</header><div class="notice-scroll ${item?'notice-detail':selectedTopic?'notice-thread-scroll':''}">${item?detail(item):selectedTopic?notificationThread({messages:rows,detail,media:messageMedia}):`<div class="notice-group-list">${topics.map(topicRow).join('')}</div>`}</div>`;
  page.querySelector('[data-back]').onclick=back;
  page.querySelector('[data-read-all]')?.addEventListener('click',()=>{rows.forEach(n=>mark(n.id));render();toast(unread?'All notifications marked as read':'All notifications are already read',unread?'success':'info')});
  page.querySelectorAll('[data-notice-topic]').forEach(b=>b.onclick=()=>{topic=b.dataset.noticeTopic;render()});
  const bind=(container,n)=>{
   container.querySelectorAll('[data-notice-restaurant]').forEach(b=>b.onclick=()=>openRestaurant(Number(b.dataset.noticeRestaurant)));
   container.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>openCollection(b.dataset.category,b));
   container.querySelectorAll('[data-check-recovery]').forEach(b=>b.onclick=()=>onRecovery(b.dataset.checkRecovery));
   container.querySelector('[data-view-booking]')?.addEventListener('click',()=>onBooking(n.bookingId));
   container.querySelector('[data-cancel]')?.addEventListener('click',()=>onCancel(n.bookingId,()=>render()));
   container.querySelector('[data-booking-map]')?.addEventListener('click',()=>{const booking=state.bookings.find(b=>b.id===n.bookingId);if(booking)closeMap=onMap?.(booking,page)});
   container.querySelector('[data-booking-demo-call]')?.addEventListener('click',()=>toast('This restaurant uses a demo phone number.','info'));
   container.querySelector('[data-review]')?.addEventListener('click',()=>onReview(n.restaurant,()=>render()));
  };
  if(item)bind(page,item);
  page.querySelectorAll('[data-notice-message]').forEach(card=>bind(card,rows.find(n=>n.id===card.dataset.noticeMessage)));
  const saved=positions.get(renderedKey);
  restoreScroll(page,saved);
  const scroll=page.querySelector('.notice-scroll');
  if(selectedTopic&&!saved)scroll.scrollTop=scroll.scrollHeight;
  if(selectedTopic){
   const observedOwner=owner;
   readObserver=new IntersectionObserver(entries=>{
    if(!page?.isConnected||owner!==observedOwner)return;
    for(const entry of entries)if(entry.isIntersecting&&entry.intersectionRect.height>=Math.min(entry.boundingClientRect.height,scroll.clientHeight)/2&&!readIds.has(entry.target.dataset.noticeMessage))mark(entry.target.dataset.noticeMessage);
    const control=page.querySelector('[data-read-all]');if(control)control.dataset.unread=String(rows.some(n=>!readIds.has(n.id)));
   },{root:scroll,threshold:[0,.25,.5,.75,1]});
   page.querySelectorAll('[data-notice-message]').forEach(card=>readObserver.observe(card));
  }
 }

 function detail(n){return notificationMessage(n,{bookings:state.bookings,restaurants,review:state.review(n.restaurant),city:getCity(),refundDraft:recovery?.get()})}
 interval=setInterval(()=>{state.settleDueRefunds();sync();if(page)render()},15000);state.settleDueRefunds();state.subscribe(()=>{sync();if(page)render()});return {open,destroy,back,sync,get isOpen(){return !!page}};
}
