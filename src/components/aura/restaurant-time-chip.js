import {createComponent} from './index.js'

/** Time action from Aura Rest card 407:1389: Chips / Primary / S / Default. */
export function createRestaurantTimeChip(time) {
  const host = createComponent('10:13353', {
    interactive:false, label:time,
    props:{type:'Primary',size:'S',state:'Default',iconLeft:false,iconRight:false,text:true}
  })
  host.classList.add('restaurant-time-chip')
  const source = host.firstElementChild
  const button = document.createElement('button')
  for (const attr of source.attributes) button.setAttribute(attr.name,attr.value)
  button.type = 'button'
  button.append(...source.childNodes)
  source.replaceWith(button)
  return host
}

export function restaurantTimeChip({time, restaurantId}) {
  const host = createRestaurantTimeChip(time)
  const button = host.querySelector('button')
  button.dataset.action = 'restaurant'
  button.dataset.id = String(restaurantId)
  button.dataset.time = time
  return host.outerHTML
}
