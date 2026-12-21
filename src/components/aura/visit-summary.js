import {escapeHTML} from '../../product-state.js'

// Aura Top bar 883:930, Visit summary / selected source.
export function visitSummary({city, visit, img, collection=false}) {
  const date = visit?.date && new Date(visit.date + 'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})
  const description = visit
    ? `${date} · ${visit.time} · ${visit.guests} guest${visit.guests === 1 ? '' : 's'}`
    : 'Anytime'
  return `<button type="button" class="map-visit-summary${collection?' collection-visit-summary':''}" ${collection?'data-action="collection-visit"':'data-edit-visit'} aria-label="Edit search: ${escapeHTML(city+' · '+description)}">
    <span><b>${escapeHTML(city)}</b><small>${escapeHTML(description)}</small></span>${img('2794a.svg')}
  </button>`
}
