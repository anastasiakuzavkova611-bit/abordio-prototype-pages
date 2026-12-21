import {bookingStatus} from './product-state.js'
import {BOOKING_DURATION} from './booking-model.js'

export function reviewCanSave(draft,original,{busy=false,failedPhotos=0}={}) {
 return !busy&&!failedPhotos&&!!Number(draft?.rating)&&reviewHasChanges(draft,original)
}

export function reviewHasChanges(draft,original) {
 const photos=draft.photos||[],before=original?.photos||[]
 return Number(draft.rating||0)!==Number(original?.rating||0)||
  (draft.text||'')!==(original?.text||'')||
  photos.length!==before.length||photos.some((photo,index)=>photo!==before[index])
}

export function reviewVisitCaption(booking,{bookingDetails=false}={}) {
 const date=new Date(booking.at),timeZone='Europe/Amsterdam'
 const day=date.toLocaleDateString('en-GB',{timeZone,day:'numeric',month:'short'})
 const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'})
 const start=timeFormat.format(date)
 const time=bookingDetails?`${start}–${timeFormat.format(new Date(date.getTime()+BOOKING_DURATION))}`:start
 const guests=booking.guests+' guest'+(booking.guests===1?'':'s')
 return [day,time,guests,...(bookingDetails&&booking.table!=null?['Table '+booking.table]:[])].join(' · ')
}

// The existing model stores one review per restaurant; use its latest completed visit.
export function reviewVisits(bookings) {
 const visits=new Map()
 for(const booking of bookings) {
  if(bookingStatus(booking)!=='completed')continue
  const previous=visits.get(booking.restaurant)
  if(!previous||booking.at>previous.at)visits.set(booking.restaurant,booking)
 }
 return [...visits.values()].sort((a,b)=>b.at-a.at)
}

export const isReviewPending = review => review?.moderation === 'pending'

export function saveReviewAndReturn({state,restaurant,draft,underModeration=false,close,onReturn,toast}) {
 const existing = state.review(restaurant)
 const pending = existing ? isReviewPending(existing) : underModeration
 const {rating,text,photos} = draft
 state.saveReview(restaurant,{rating,text,photos,...(pending?{moderation:'pending'}:{})})
 close()
 onReturn({saved:true,restaurant})
 toast(existing?'Review updated':pending?'Review submitted':'Review added','review',restaurant)
}
