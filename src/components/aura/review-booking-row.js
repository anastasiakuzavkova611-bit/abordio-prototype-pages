import {bookingVenueRow} from './booking-checkout.js'
import {reviewVisitCaption} from '../../review-flow.js'

export function reviewBookingRow(restaurant, booking, {chevron=!!booking}={}) {
 return bookingVenueRow({
  name:restaurant.name,
  imageUrl:new URL('../../assets/prototype/'+restaurant.photo,import.meta.url).href,
  visit:booking?reviewVisitCaption(booking,{bookingDetails:true}):undefined,
  chevron,
 })
}
