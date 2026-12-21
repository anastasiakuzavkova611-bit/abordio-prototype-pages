import {createComponent} from './index.js'
import {restaurantPhotoMarkup} from './restaurant-photo-carousel.js'
import {restaurantTimeChip} from './restaurant-time-chip.js'

// Aura Rest card, matching Favorites mobile 91:1025, with live data/actions.
export function favoriteRestaurantCard({r,id,city,liked,img,times:availableTimes}) {
 const host=createComponent('341:129',{variantId:'341:128',width:'100%',interactive:false})
 host.classList.add('restaurant','favorite-restaurant-card')
 Object.assign(host.dataset,{restaurant:String(id),action:'restaurant',id:String(id)})
 host.tabIndex=0;host.setAttribute('role','link');host.setAttribute('aria-label','Open '+r.name)
 const slot=node=>host.querySelector('[data-figma-node="node-'+node+'"]')
 for(const [node,text] of [['317_325',r.cuisine],['317_326',r.name],['317_331','€'+r.price+' average price']])slot(node).textContent=text
 const cityLine=slot('317_329')
 const cityLabel=document.createElement('span')
 cityLabel.className='card-city';cityLabel.textContent=city
 cityLine.classList.add('card-city-line')
 cityLine.replaceChildren(cityLabel,' • '+r.distance+' km from old town')
 host.querySelector('[data-node-id="318:482"] p').textContent=r.rating
 const photo=slot('317_318')
 photo.classList.add('restaurant-photo')
 photo.innerHTML=restaurantPhotoMarkup(r,img)
 const heart=document.createElement('button')
 heart.className='heart';Object.assign(heart.dataset,{action:'favorite',id:String(id)})
 heart.setAttribute('aria-pressed',String(liked));heart.setAttribute('aria-label',(liked?'Remove ':'Add ')+r.name+(liked?' from':' to')+' favorites')
 heart.innerHTML=img(liked?'0d3ba.svg':'0a5d4.svg');photo.append(heart)
 const timeRow=slot('317_332');timeRow.classList.add('times')
 timeRow.innerHTML=availableTimes.map(time=>restaurantTimeChip({time,restaurantId:id})).join('')
 return host.outerHTML
}
