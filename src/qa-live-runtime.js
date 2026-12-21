// Only imported by the explicitly selected isolated QA page, never the main app.
const config=JSON.parse(window.name);
const prefix='abordio-qa-live:'+encodeURIComponent(config.run)+':'+config.scenario+':';
const backing=parent.localStorage;
let failStorage=false,online=true;
const keys=()=>Array.from({length:backing.length},(_,i)=>backing.key(i)).filter(k=>k?.startsWith(prefix));
if(config.reset)for(const k of keys())backing.removeItem(k);
const storage={get length(){return keys().length},key:i=>keys()[i]?.slice(prefix.length)||null,getItem:k=>backing.getItem(prefix+k),setItem(k,v){if(failStorage&&/booking-recovery-v1|review-/.test(k))throw new DOMException('QA quota fault','QuotaExceededError');backing.setItem(prefix+k,String(v))},removeItem:k=>backing.removeItem(prefix+k),clear(){for(const k of keys())backing.removeItem(k)}};
Object.defineProperty(window,'localStorage',{value:storage});
Object.defineProperty(navigator,'onLine',{get:()=>online});
const user={id:'qa-errors',name:'QA Errors',firstName:'QA',lastName:'Errors',email:'qa-errors@example.com'};
const raw=(k,v)=>storage.setItem('abordio-'+k,JSON.stringify(v));
if(!storage.getItem('abordio-user')){raw('user',user);raw('accounts-isolated',true);raw('profile-identity:'+user.email,user);storage.setItem('abordio-city','Amsterdam');storage.setItem('abordio-permission','denied');raw('account:qa-errors:bookings-v2',[{id:'qa-visited',restaurant:1,city:'Amsterdam',at:Date.now()-86400000,status:'completed',guests:2,table:7}]);}
const {createApp}=await import('./App.js');
const {json,persist}=await import('./product-state.js');
const {amsterdamTimestamp}=await import('./booking-model.js');
const app=createApp(document.querySelector('#root'));
document.querySelector('.prototype').classList.add('mobile-mode');
const date=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
const details={restaurant:config.scenario==='table-free'?1:0,city:'Amsterdam',date,time:'18:00',guests:2};
function report(){const d=app.recovery.get();parent.postMessage({qaReport:{scenario:config.scenario,isolated:true,online,storageFault:failStorage,phase:app.recovery.phase(),deadline:d?.deadline,operation:d?.operation?.id,outcome:d?.operation?.outcome,bookingCount:app.state.bookings.length,refundAmount:d?.refundAmount,sessionExpired:app.state.user?.sessionExpired||false}},parent.location.origin)}
function show(){app.home();if(config.scenario==='reviews'){app.reviews.compose(1);return}if(config.scenario==='replacement'){app.account.open('bookings');app.account.showBooking('qa-replace');return}app.booking.resume({showPlan:['table','table-free'].includes(config.scenario)});}
// App splash uses its normal 2.2-second timer. Start QA only once Home is ready.
setTimeout(()=>{
 if(['table','table-free'].includes(config.scenario)&&!app.recovery.get())app.recovery.start(details);
 if(['payment','checkout'].includes(config.scenario)&&!app.recovery.get()){app.recovery.start(details);app.recovery.edit(details,3,{first:'QA',last:'Errors',email:user.email});if(config.scenario==='payment')app.recovery.hold({required:true,amount:120,cancellationHours:2});}
 if(config.scenario==='replacement'&&!app.state.bookings.some(b=>b.id==='qa-replace')){persist('bookings-v2',[...app.state.bookings,{id:'qa-replace',restaurant:0,city:'Amsterdam',at:amsterdamTimestamp(date,'18:00'),status:'confirmed',guests:2,table:7}]);app.state.sync();app.state.proposeReplacement('qa-replace',{id:8,seats:4});}
 show();report();
},2400);
window.addEventListener('message',e=>{
 if(e.source!==parent||e.origin!==parent.location.origin||!e.data?.qaCommand)return;
 const command=e.data.qaCommand;
 if(command==='offline'||command==='online'){online=command==='online';window.dispatchEvent(new Event(command));}
 if(command==='expire-session')app.state.expireSession();
 if(command==='storage-fail')failStorage=true;
 if(command==='storage-ok')failStorage=false;
 if(['pending','declined','paid-unavailable','success'].includes(command)){const original=app.recovery.submit;if(!app.recovery._qaSubmit){app.recovery._qaSubmit=original;app.recovery.submit=(payload,options)=>app.recovery._qaSubmit(payload,{...options,outcome:app.recovery._qaOutcome||'success'});}app.recovery._qaOutcome=command;if(app.recovery.phase()==='payment_pending')app.recovery.setOutcome(command);}
 if(command==='replacement-unknown'){persist('bookings-v2',app.state.bookings.map(b=>b.id==='qa-replace'?{...b,replacement:{...b.replacement,responseOutcome:'unknown'}}:b));app.state.sync();}
 if(command==='hold-last-seconds'){const d=app.recovery.get();if(d){app.booking.destroy();persist('booking-recovery-v1',{...d,deadline:Date.now()+5000});app.booking.resume();}}
 if(command==='expire-hold'){const d=app.recovery.get();if(d)persist('booking-recovery-v1',{...d,deadline:Date.now()-1});}
 if(command==='refund-failed'){const d=app.recovery.get();if(d?.phase==='refund_pending')persist('booking-recovery-v1',{...d,phase:'refund_failed'});}
 if(command==='replacement-conflict'){const b=app.state.bookings.find(b=>b.id==='qa-replace');if(b){persist('bookings-v2',[...app.state.bookings,{...b,id:'qa-conflict',table:8}]);app.state.sync();}}
 report();
});
setInterval(report,500);
