const actionPanels = '.page-action-host,.page-floating-actions,.aura-action-bar:not(.page-action-component)'
const scrollBodies = '.account-page>.account-scroll,.review-detail-scroll,.booking-flow-scroll,.booking-details-body,.hero-search-scroll,.filter-fields,.filter-choice-list,.profile-country-results,.reviews-results,.review-compose,.detail-view-scroll,.restaurant-detail-scroll,.floor-view'
const listBodies = '.booking-list,.profile-settings,.settings-content,.profile-payment-list,.dietary-groups,.hero-accordion-list,.collection-content,.collection-list,.collection-results,.home-body,.data-block:has(>.collection),.collection,.restaurant-detail-content,.map-result-list'
const tabContent = [
  ['.account-page[data-view=main]', '.account-scroll'],
  ['.favorites-page', '.favorites-scroll'],
  ['.search-page[data-navigation=tab]', '.map-sheet-scroll'],
]

function isVisible(element) {
  return element?.getBoundingClientRect().height > 0 && getComputedStyle(element).visibility !== 'hidden'
}

function previousContent(panel) {
  let content = panel.previousElementSibling
  while (content && !isVisible(content)) content = content.previousElementSibling
  return content
}

function lastContent(parent) {
  return [...parent.children].reduce((last, child) => {
    if (child.matches('.flow-error:empty,.hero-bottom,[hidden]') || !isVisible(child)) return last
    return !last || Number(getComputedStyle(child).order) >= Number(getComputedStyle(last).order) ? child : last
  }, null)
}

function contentEnd(surface) {
  let last = lastContent(surface) ?? surface
  while (last.matches(listBodies)) {
    const child = lastContent(last)
    if (!child) break
    last = child
  }
  return last
}

function surfaceEnd(tail) {
  const list = tail.parentElement
  if (tail.matches('.restaurant') && list?.matches('.home-body .collection,.favorites-scroll>.collection-results,.collection-list>.collection-results,.map-result-list')) return list
  return tail
}

function prepareListFlow(tail, surface) {
  for (let element = tail; element !== surface; element = element.parentElement) {
    const parent = element.parentElement
    if (parent.matches('.filter-choice-list,.profile-country-results')) continue
    if (parent.matches(listBodies)) parent.classList.add('bottom-gap-column')
  }
}

export function trackBottomGaps(root) {
  const joins = new Map()
  let frame = 0

  function clearAlignment(tail) {
    tail.style.removeProperty('--bottom-gap-alignment')
    tail.classList.remove('bottom-gap-aligned')
  }

  function align() {
    frame = 0
    const screen = root.querySelector('.screen')
    const scale = screen?.clientWidth ? screen.getBoundingClientRect().width / screen.clientWidth : 1
    for (const [panel, { scroll, tail }] of joins) {
      if (!panel.isConnected || !tail.isConnected) {
        clearAlignment(tail)
        joins.delete(panel)
        continue
      }
      if (!isVisible(panel) || !isVisible(tail)) continue
      const current = Number.parseFloat(tail.style.getPropertyValue('--bottom-gap-alignment')) || 0
      const atEnd = !scroll || scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop <= 0.75
      const gap = (panel.getBoundingClientRect().top - tail.getBoundingClientRect().bottom) / (scale || 1)
      const requestedGap = Number.parseFloat(getComputedStyle(panel).getPropertyValue('--bottom-panel-gap'))
      const endGap = scroll?.matches('.floor-view') ? 0 : Number.parseFloat(getComputedStyle(panel).getPropertyValue('--bottom-content-gap')) || 0
      const target = (Number.isFinite(requestedGap) ? requestedGap : 0) + endGap
      const correction = current + gap - target
      // Scrolling can end on a device-pixel boundary between two CSS pixels.
      // Correct that rounding without changing scroll height or scrollTop.
      const next = atEnd && Math.abs(correction) <= 1 && Math.abs(correction) >= 0.01 ? correction : 0
      if (Math.abs(next - current) < 0.001) continue
      if (!next) {
        clearAlignment(tail)
        continue
      }
      tail.style.setProperty('--bottom-gap-alignment', `${next}px`)
      tail.classList.add('bottom-gap-aligned')
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(align)
  }

  function register(panel, tail, scroll) {
    const previous = joins.get(panel)
    if (previous && previous.tail !== tail) {
      clearAlignment(previous.tail)
      previous.tail.classList.remove('bottom-gap-edge')
    }
    tail.classList.add('bottom-gap-edge')
    joins.set(panel, { scroll, tail })
  }

  function refresh() {
    const screen = root.querySelector('.screen')
    const tabs = screen?.querySelector(':scope > .tabs')
    if (isVisible(tabs)) {
      const active = tabContent.find(([selector]) => isVisible(screen.querySelector(`:scope > ${selector}`)))
      const scroll = active
        ? screen.querySelector(`:scope > ${active[0]} ${active[1]}`)
        : screen.querySelector(':scope > .home-scroll')
      if (isVisible(scroll)) {
        if (!scroll.matches('.home-scroll')) scroll.classList.add('tab-content-underlap')
        const tail = contentEnd(scroll)
        if (scroll.matches('.account-page:not([data-tab="profile"]) .account-scroll,.favorites-scroll') || tail.matches('.map-result-list > .restaurant')) {
          scroll.classList.add('bottom-gap-column')
          prepareListFlow(tail, scroll)
        }
        register(tabs, surfaceEnd(tail), scroll)
      }
    }

    for (const panel of root.querySelectorAll(actionPanels)) {
      if (!isVisible(panel) || panel.closest('.collection-map-screen,.aura-illustrated-modal')) continue
      const content = previousContent(panel)
      if (!content) continue
      const parent = panel.parentElement
      if (panel.querySelector('.collection-map-bar')) {
        if (content.matches('.collection-scroll')) {
          const tail = contentEnd(content)
          content.classList.add('bottom-gap-column')
          prepareListFlow(tail, content)
          register(panel, surfaceEnd(tail), content)
        }
        continue
      }

      const scroll = content.matches(scrollBodies)
        ? content
        : parent.closest('.account-scroll,.auth-content,.profile-card-sheet,.review-detail-scroll,.standard-sheet')
      const separateContent = content.matches(scrollBodies)
      const wholeSurface = content.matches('.floor-view,.profile-country-results,.filter-choice-list')
      const groupedContent = content.matches(listBodies)
      const tail = (separateContent && !wholeSurface) || groupedContent ? contentEnd(content) : content
      const parentStyle = getComputedStyle(parent)
      const rowGap = parentStyle.display.includes('flex') || parentStyle.display.includes('grid')
        ? Number.parseFloat(parentStyle.rowGap) || 0
        : 0
      panel.style.setProperty('--bottom-gap-parent-spacing', `${rowGap}px`)
      panel.classList.add('bottom-gap-panel')
      content.classList.add('bottom-gap-before-panel')
      if (separateContent) {
        const underlap = !content.matches('.floor-view')
        panel.classList.toggle('bottom-panel-underlap', underlap)
        content.classList.toggle('bottom-scroll-underlap', underlap)
        content.classList.add('bottom-gap-scroll')
        if (!wholeSurface) content.classList.add('bottom-gap-column')
        prepareListFlow(tail, content)
      } else {
        if (groupedContent) {
          content.classList.add('bottom-gap-scroll')
          prepareListFlow(tail, content)
        }
        if (parent.matches('.has-page-actions') && parent.parentElement.matches('.account-scroll,.auth-content')) {
          parent.classList.add('bottom-gap-fill')
        }
        if (scroll === parent) scroll.classList.add('bottom-gap-own-scroll')
      }
      register(panel, tail, scroll)
    }
    schedule()
  }

  root.addEventListener('scroll', schedule, true)
  window.addEventListener('resize', refresh)
  return {
    refresh,
    disconnect() {
      cancelAnimationFrame(frame)
      root.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', refresh)
      for (const { tail } of joins.values()) clearAlignment(tail)
      joins.clear()
    },
  }
}
