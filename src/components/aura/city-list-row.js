import { listItem } from './list-item.js'

// Reuse Aura List item M (475:2228), including its current artwork and tokens.
// The surrounding city button continues to own selection and navigation.
export function cityListRow(name, caption) {
  return listItem({ title: name, caption, chevron: false })
}

export function cityListHeading() {
  return '<h3 class="city-list-heading">Recommended cities</h3>'
}
