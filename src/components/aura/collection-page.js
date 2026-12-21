import {actionBarMarkup} from './action-bar.js'
import {escapeHTML as escape} from '../../product-state.js'
import {restaurantSearchInput} from './restaurant-search-input.js'
import {restaurantRatingBadge} from './restaurant-rating-badge.js'

const coverAsset = name => new URL(`../../assets/prototype/${name}`, import.meta.url).href

function collectionCoverVideo(video, poster) {
  const autoplay = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay'
  return `<video src="${coverAsset(video)}" poster="${coverAsset(poster)}" preload="none"${autoplay} muted loop playsinline></video>`
}

const icon = (img, name) => img('collection-' + name + '.svg')
const action = (img, name, label) =>
  `<button type="button" class="collection-toolbar-action" data-action="collection-${name}" aria-label="${label}">${icon(img,name)}</button>`

export function collectionMapListBar() {
  return actionBarMarkup({
    className:'collection-map-bar',
    background:false,
    before:`<button type="button" class="collection-pin-preview" hidden></button>`,
    actions:'<button type="button" class="collection-map-button" data-action="collection-map-list">Restaurant list</button>'
  })
}

export function restaurantMapPinPreview(restaurant,city,img) {
  return `<span class="map-preview-photo">${img(restaurant.photo)}</span>
    <span class="map-preview-info">
      <span class="map-preview-title"><strong>${escape(restaurant.name)}</strong>${restaurantRatingBadge(restaurant.rating)}</span>
      <span class="map-preview-meta">
        <span>${escape(restaurant.cuisine)}</span>
        <span>€${escape(restaurant.price)} average price</span>
        <span>${escape(city)} · ${escape(restaurant.distance)} km from old town</span>
      </span>
    </span>`
}

export function collectionPage({title, cover, video, popular, status, img, filters}) {
  return `${status()}<div class="collection-scroll">
    <header class="collection-title">${action(img,'back','Back')}<h1 title="${escape(title)}">${escape(title)}</h1>${action(img,'share','Share collection')}</header>
    <div class="collection-cover${popular ? ' collection-cover-popular' : ''}" aria-hidden="true"><div class="collection-cover-media">${video ? collectionCoverVideo(video, cover) : img(cover)}</div></div>
    <div class="collection-content">
      <div class="collection-criteria restaurant-search-toolbar">${restaurantSearchInput(img)}${filters}</div>
      <section class="collection-list"><h2 class="restaurant-list-heading" aria-live="polite" tabindex="-1"></h2><div class="collection-results"></div></section>
    </div>
  </div>${actionBarMarkup({
    className:'collection-map-bar',
    background:false,
    actions:`<button type="button" class="collection-map-button" data-action="collection-map">${icon(img,'map')}View map</button>`
  })}`
}
