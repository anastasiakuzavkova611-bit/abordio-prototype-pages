import {amsterdamTimestamp} from './booking-model.js';
import {bookableForVisit} from './search-data.js';
export const bookingToday=(now=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
export function todayBookingTimes(times,now=new Date()){
 const date=bookingToday(now);
 return times.filter(time=>amsterdamTimestamp(date,time)>now.getTime());
}

export function availableTodayBookingTimes(venue,id,{city='Amsterdam',guests=1,bookings=[],now=new Date(),limit=4}={}){
 const date=bookingToday(now),times=[];
 for(let minutes=0;minutes<24*60&&times.length<limit;minutes+=30){
  const time=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
  if(bookableForVisit(venue,id,{city,date,time,guests},bookings,now))times.push(time);
 }
 return times;
}
