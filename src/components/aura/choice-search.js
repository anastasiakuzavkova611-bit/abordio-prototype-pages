import {escapeHTML} from '../../product-state.js'

export function choiceSearch(img, label) {
  return `<label class="filter-choice-search">${img('72111.svg')}<input type="search" aria-label="Search ${escapeHTML(label)}" placeholder="Search"></label>`
}

export function bindChoiceSearch(container) {
  const search = container.querySelector('.filter-choice-search input')
  const rows = container.querySelectorAll('[data-choice-label]')
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase()
    for (const row of rows) row.hidden = !row.textContent.toLowerCase().includes(query)
  })
}
