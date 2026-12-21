import {createComponent} from './index.js'
import {restaurantPhotoMarkup} from './restaurant-photo-carousel.js'
import {restaurantTimeChip} from './restaurant-time-chip.js'

export function restaurantCard({restaurant, id, city, liked, img, plain, visit, favorite, times}) {
  const host = createComponent('817:1504', {
    variantId: plain ? '817:1505' : '813:1249',
    interactive: false,
  })
  const card = host.firstElementChild
  card.classList.add('restaurant')
  if (visit) card.classList.add('restaurant-visit-result')
  if (favorite) card.classList.add('favorite-restaurant-card')
  Object.assign(card.dataset, {restaurant: String(id), action: 'restaurant', id: String(id)})
  card.tabIndex = 0
  card.setAttribute('role', 'link')
  card.setAttribute('aria-label', 'Open ' + restaurant.name)
  card.querySelector('strong').textContent = restaurant.name
  card.querySelector('.restaurant-card-rating p').textContent = restaurant.rating
  card.querySelector('.restaurant-card-meta').textContent = restaurant.cuisine + ' · €' + restaurant.price + ' average price'
  const cityLabel = document.createElement('span')
  cityLabel.className = 'card-city'
  cityLabel.textContent = city
  card.querySelector('.restaurant-card-location').replaceChildren(cityLabel, ' • ' + restaurant.distance + ' km from old town')

  const photo = card.querySelector('.restaurant-photo')
  photo.innerHTML = restaurantPhotoMarkup(restaurant, img)
  const heart = document.createElement('button')
  heart.type = 'button'
  heart.className = 'heart'
  Object.assign(heart.dataset, {action: 'favorite', id: String(id)})
  heart.setAttribute('aria-pressed', String(liked))
  heart.setAttribute('aria-label', (liked ? 'Remove ' : 'Add ') + restaurant.name + (liked ? ' from' : ' to') + ' favorites')
  heart.innerHTML = img(liked ? '0d3ba.svg' : '0a5d4.svg')
  photo.append(heart)
  card.querySelector('.times').innerHTML = times.map(time => restaurantTimeChip({time, restaurantId: id})).join('')
  return card.outerHTML
}
