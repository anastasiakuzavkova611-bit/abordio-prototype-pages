import { reviewCard } from '../../review-card.js'
import {reviewModeration,reviewOwnerActions} from '../../review-actions.js'
import { escapeHTML as esc } from '../../product-state.js'
import {reviewBookingRow} from './review-booking-row.js'

// Profile mobile 104:22810. Compose shared controls with live review/visit data.
export function ownReviewCard(review, booking, restaurant) {
  return `<div class="own-review-card" data-review-front="${booking.restaurant}" tabindex="0" role="button" aria-label="Open your review for ${esc(restaurant.name)}">
    <div class="booking-checkout-row">${reviewBookingRow(restaurant,booking)}</div>
    ${reviewCard(review,{moderation:reviewModeration(review),actions:reviewOwnerActions(),authorLabel:null})}
  </div>`
}
