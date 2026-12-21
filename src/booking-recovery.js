// Local service adapter for the prototype. A production API must own deadlines,
// inventory locks, idempotency keys and provider reconciliation across devices.
import {json,persist,accountId} from './product-state.js';
import {DEPOSIT_PAYMENT_DURATION,HOLD_DURATION,amsterdamTimestamp} from './booking-model.js';
export const RECOVERY_KEY='booking-recovery-v1';
// Navigation metadata and object key order do not change the reserved visit.
export const sameBookingDetails=(a,b)=>['restaurant','city','date','time','guests','selectedDiscount'].every(key=>a?.[key]===b?.[key]);
export const recoveryRemaining=(draft,now=Date.now())=>Math.max(0,Math.ceil(((draft?.deadline||0)-now)/1000));
export function recoveryPhase(draft,now=Date.now()){
 if(!draft)return 'none';
 if(['payment_pending','confirmed','refund_pending','refunded','refund_failed'].includes(draft.phase))return draft.phase;
 if(draft.deadline&&now>=draft.deadline)return 'expired';
 if(amsterdamTimestamp(draft.details.date,draft.details.time)<=now)return 'past';
 return draft.phase;
}
function cleanContact(contact){
 const clean=Object.fromEntries(['first','last','email','comment'].filter(key=>typeof contact?.[key]==='string').map(key=>[key,contact[key]]));
 if(Array.isArray(contact?.occasions)){
  const occasions=contact.occasions.filter(value=>typeof value==='string'&&value);
  if(occasions.length)clean.occasions=occasions;
 }
 return clean;
}
// Home only offers actions for an unfinished visit before its deadline.
export function recoveryCardState(draft,now=Date.now()){
 const phase=recoveryPhase(draft,now);
 if(phase==='draft')return 'Incomplete';
 if(phase==='held')return draft.quote?.required?'Awaiting payment':'Incomplete';
 return null;
}
export function createBookingRecovery({read=()=>json(RECOVERY_KEY,null),write=d=>persist(RECOVERY_KEY,d),now=Date.now,id=()=>crypto.randomUUID(),changed=()=>{}}={}){
 let memory=null,failed=false,owner=accountId(json('user',null));
 const scope=()=>{const next=accountId(json('user',null));if(next!==owner){owner=next;memory=null;failed=false}};
 const save=d=>{scope();try{write(d);failed=false;memory=null}catch{memory=d;failed=true}changed();return d;};
 const get=()=>{scope();return failed?memory:read()};
 const update=patch=>{const d=get();return d?save({...d,...patch,updatedAt:now()}):null;};
 return {get,get storageFailed(){scope();return failed},retrySave(){const d=get();save(d);return !failed},phase:()=>recoveryPhase(get(),now()),
  start(details){const current=get();if(current&&['payment_pending','refund_pending','refund_failed'].includes(recoveryPhase(current,now())))throw new Error('unresolved-payment');return save({id:id(),details:{...details},contact:{},table:null,phase:'draft',deadline:0,updatedAt:now()});},
  edit(details,table,contact){const d=get();if(!d||['payment_pending','confirmed','refund_pending','refunded','refund_failed'].includes(d.phase))return d;const changedDetails=!sameBookingDetails(d.details,details)||d.table!==table;return update({details:{...details},table,contact:cleanContact(contact),...(changedDetails?{deadline:0,phase:'draft',quote:null,operation:null,paymentError:false}:{} )});},
  hold(quote){const d=get();if(!d?.table)throw new Error('table');const phase=recoveryPhase(d,now());if(phase==='expired'||phase==='past')throw new Error('expired');if(d.phase==='payment_pending')throw new Error('pending');return update({phase:'held',deadline:d.deadline||now()+(quote.required?DEPOSIT_PAYMENT_DURATION:HOLD_DURATION),quote:{...quote}});},
  acceptQuote(quote){const d=get();if(!d||d.phase==='payment_pending')throw new Error('pending');return update({quote:{...quote}})},
  recheck(){const d=get();if(d?.phase==='payment_pending')throw new Error('pending');return update({phase:'draft',deadline:0,table:null,quote:null,operation:null,paymentError:false});},
  submit(payload,{outcome='success',delay=900}={}){
   const d=get();
   if(d?.phase==='payment_pending')return d;
   if(!d||recoveryPhase(d,now())!=='held')throw new Error('expired');
   save(d);
   if(failed)throw new Error('storage');
   const method=payload.paid&&payload.paymentMethod;
   const operation={id:id(),submittedAt:now(),readyAt:now()+delay,outcome,payload:{
    restaurant:payload.restaurant,city:payload.city,at:payload.at,guests:payload.guests,table:payload.table,
    tableDescription:payload.tableDescription,duration:payload.duration,discount:payload.discount,contact:cleanContact(payload.contact),
    deposit:payload.deposit,depositRequired:payload.depositRequired,cancellationHours:payload.cancellationHours,paid:payload.paid,
    ...(method?{paymentMethod:{type:method.type,...(method.id?{id:method.id}:{})}}:{})
   }};
   const submitted=update({phase:'payment_pending',operation,paymentError:false});
   if(failed){memory=d;throw new Error('storage')}
   return submitted;
  },
  resolve(state){const d=get();if(!d||d.phase!=='payment_pending')return d;const op=d.operation;if(!op||now()<op.readyAt||op.outcome==='pending')return d;
   if(op.outcome==='declined')return update({phase:'held',operation:null,paymentError:true});
   const existing=state.bookings.find(b=>b.requestId===op.id);if(existing)return update({phase:'confirmed',bookingId:existing.id});
   try{if(op.outcome==='paid-unavailable')throw new Error('conflict');const b=state.addBooking({...op.payload,requestId:op.id,holdUntil:Math.max(d.deadline,now()+1000)});return update({phase:'confirmed',bookingId:b.id});}
   catch(error){if(error.message==='login')return d;if(op.payload.paid)return update({phase:'refund_pending',refundAmount:op.payload.deposit,refundReadyAt:now()+5000,refundReason:'booking-failed'});return update({phase:'expired',deadline:now(),operation:null});}
  },
  settleRefund(){const d=get();if(d?.phase==='refund_pending'&&now()>=d.refundReadyAt)return update({phase:'refunded',refundedAt:now()});return d;},
  dismiss(){const d=get();if(d&&['payment_pending','refund_pending','refund_failed'].includes(recoveryPhase(d,now())))return false;save(null);return true;},
  setOutcome(outcome){const d=get();if(d?.phase==='payment_pending')return update({operation:{...d.operation,outcome,readyAt:now()}});return d;}
 };
}
