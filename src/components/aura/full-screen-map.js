import {mapLocationIcon} from './map-location-icon.js'
import {escapeHTML} from '../../product-state.js'

export function fullScreenMapChrome({status,img,backLabel,collection=false}) {
  return `<header>${status()}<button type="button" ${collection?'data-action="collection-map-back"':'data-map-close'} aria-label="${escapeHTML(backLabel)}">${img('aea7e.svg')}</button></header>${fullScreenMapControls({img,search:collection})}`
}

export function fullScreenMapControls({img,search=false}) {
  return `<div class="map-controls detail-map-controls">
      <button type="button" ${search?'data-map-zoom':'data-zoom'}="1" aria-label="Zoom in">${img('f96f8.svg')}</button>
      <button type="button" ${search?'data-map-zoom':'data-zoom'}="-1" aria-label="Zoom out">${img('21f75.svg')}</button>
      <button type="button" class="detail-map-center" ${search?'data-map-locate':''} aria-label="Use my location">${mapLocationIcon()}</button>
    </div>`
}
