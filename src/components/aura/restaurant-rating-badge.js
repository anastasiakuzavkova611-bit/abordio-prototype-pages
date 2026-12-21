import {Badge} from './index.js'

export function restaurantRatingBadge(value) {
  const badge=Badge({variantId:'318:482',interactive:false})
  badge.classList.add('restaurant-rating-badge')
  badge.querySelector('p').textContent=value
  return badge.outerHTML
}
