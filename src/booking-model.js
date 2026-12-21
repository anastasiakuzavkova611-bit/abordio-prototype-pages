import {bookingStatus,cancellationHours} from './product-state.js';
export const BOOKING_DURATION=2*3600000;
export const HOLD_DURATION=20*60000;
export const DEPOSIT_PAYMENT_DURATION=20*60000;
export const depositPaymentDeadline=(existing,now=Date.now())=>existing||now+DEPOSIT_PAYMENT_DURATION;
export const depositPaymentRemaining=(deadline,now=Date.now())=>Math.max(0,Math.ceil((deadline-now)/1000));
export function attendanceDepositProgress(bookings,now=Date.now()){
 let required=false,missed=0,completedVisits=0;
 // Read visit history chronologically; input lists may be sorted newest first.
 const visits=bookings.map((booking,index)=>({booking,index}))
  .sort((a,b)=>(Number.isFinite(a.booking.at)?a.booking.at:0)-(Number.isFinite(b.booking.at)?b.booking.at:0)||a.index-b.index);
 for(const {booking} of visits){
  const status=bookingStatus(booking,now);
  if(status==='missed'){
   if(required)completedVisits=0;
   else if(++missed===3){required=true;completedVisits=0;}
  }else if(status==='completed'&&required){
   if(++completedVisits===3){required=false;missed=0;}
  }
 }
 return {required,completedVisits,remainingVisits:required?3-completedVisits:0};
}
export const attendanceDepositRequired=(bookings,now=Date.now())=>attendanceDepositProgress(bookings,now).required;
export const depositPolicy=(restaurant,bookings,guests=1)=>{
 // The account restriction is a visual team demo; only venue policy affects checkout.
 const restaurantRequired=restaurant.depositRequired===true;
 return {required:restaurantRequired,amount:restaurantRequired?restaurant.price*Math.max(1,Number(guests)||1):0,averagePrice:restaurant.price,cancellationHours:cancellationHours(restaurant),reason:restaurantRequired?'This restaurant requires a deposit for every booking.':''};
};
export function amsterdamTimestamp(date,time){
 const base=Date.parse(`${date}T${time}:00Z`);if(!Number.isFinite(base))return NaN;
 let result=base;for(let i=0;i<3;i++){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(result).map(p=>[p.type,p.value]));result+=base-Date.parse(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:00Z`)}
 const check=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(result);
 return check===time?result:NaN;
}
export function tableIsBooked(bookings,restaurant,table,at,now=Date.now()){return bookings.some(b=>bookingStatus(b,now)==='confirmed'&&b.restaurant===restaurant&&String(b.table)===String(table)&&at<b.at+BOOKING_DURATION&&at+BOOKING_DURATION>b.at)}
// Positions, table shapes and chair layout adapted from B2B FloorMap 956:219883.
export const floorTables=[
 [1,40,66,6,'Window side'],[2,160,66,4,'Window side'],[3,280,66,8,'Window side'],[15,400,66,4,'Window side'],[4,520,66,6,'Window side'],
 [5,40,210,4,'Quiet corner'],[6,177,210,4,'Main hall'],[7,297,210,4,'Main hall'],[8,417,210,6,'Main hall','round'],[9,640,210,4,'Close to bar'],
 [10,40,357,2,'Quiet corner','round'],[11,180,357,4,'Near the kitchen'],[12,300,357,4,'Main hall'],[13,420,357,2,'Main hall','round'],[14,640,357,4,'Close to bar']
].map(([id,x,y,seats,description,shape])=>({id,x,y,seats,description,shape:shape||'square'}));

export function tableOccupied(bookings,restaurant,table,at,now=Date.now()){
 return [2,6,12].includes(table)||tableIsBooked(bookings,restaurant,table,at,now);
}
