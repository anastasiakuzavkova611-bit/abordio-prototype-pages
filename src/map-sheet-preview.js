export function syncMapSheetPreview(page) {
  const sheet = page.querySelector('.map-sheet')
  const scroll = sheet.querySelector('.map-sheet-scroll')
  const list = scroll.querySelector('.map-result-list')
  const count = scroll.querySelector('.map-list-toggle')
  const cards = [...list.querySelectorAll(':scope > .restaurant')]
  const mode = page.dataset.sheet
  const single = page.dataset.selection === 'single'
  let mapHeight = 0
  if (single) {
    const header = page.querySelector('.map-search-header')
    const controls = page.querySelector('.detail-map-controls')
    const spacing = parseFloat(getComputedStyle(page).getPropertyValue('--aura-spacing-8'))
    mapHeight = header.offsetHeight + controls.offsetHeight + 2 * spacing
    page.style.setProperty('--selected-map-min-height', `${mapHeight}px`)
  } else {
    page.style.removeProperty('--selected-map-min-height')
  }
  let shown = mode === 'full' ? cards.length : 0

  if (mode !== 'full' && cards.length) {
    const scale = page.getBoundingClientRect().width / page.clientWidth || 1
    const origin = scroll.getBoundingClientRect().top
    const edgeOf = (element, edge) => (element.getBoundingClientRect()[edge] - origin) / scale + scroll.scrollTop
    const underlap = parseFloat(getComputedStyle(scroll).marginBottom) || 0
    let height = edgeOf(cards[0], 'top')
    if (mode === 'half') {
      const limit = page.querySelector('.map-preview-limit').clientHeight - underlap
      const resultsEnd = edgeOf(list, 'bottom')
      const ends = cards.map(card => edgeOf(card, 'bottom'))
      const budget = single ? Math.min(page.clientHeight - mapHeight - underlap, Math.max(limit, resultsEnd)) : limit
      shown = ends.filter(end => end <= budget + 0.1).length
      const nextCard = cards[shown]
      height = nextCard ? edgeOf(nextCard, 'top') : resultsEnd <= budget ? resultsEnd : ends.at(-1)
    }
    page.style.setProperty('--map-preview-height', `${Math.floor((height + underlap) * 64) / 64}px`)
    scroll.scrollTop = 0
  } else {
    page.style.removeProperty('--map-preview-height')
  }
  for (const [index, card] of cards.entries()) card.inert = index >= shown
  page.dataset.previewCards = String(shown)
  count.setAttribute('aria-expanded', String(mode === 'full' || mode === 'half' && (!cards.length || shown > 0)))
}
