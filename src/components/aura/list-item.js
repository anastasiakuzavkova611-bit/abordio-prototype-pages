import { createComponent } from './index.js'

// Compose the actual Aura template. Owners retain their buttons, inputs and
// handlers; these slots correspond to overrides in the b2c mobile instances.
export function listItem({ title, caption, size = 'M', iconUrl, imageUrl,
  leadingHTML, iconHTML, leading = true, chevron = true, trailingHTML, unread = false, instance = '', notificationTime = '', unreadCount }) {
  const resolvedTrailingHTML = trailingHTML ?? (unread ? '<span class="list-item-unread" aria-hidden="true"></span>' : null)
  const host = createComponent('475:2235', {
    interactive: false, width: '100%',
    ...(instance === 'notification' ? {variantId:unread?'802:98':'802:107'} : {}),
    props: { size, state: instance === 'notification' ? (unread ? 'Notification unread' : 'Notification read') : 'Default', caption: caption != null, icon: chevron && resolvedTrailingHTML == null, notificationTime, unreadCount },
  })
  host.classList.add('app-list-item')
  host.dataset.listSize = size
  if (unread) host.dataset.listUnread = 'true'
  if (instance) host.dataset.listInstance = instance
  const root = host.firstElementChild
  const content = root.querySelector('[data-name="Content"]')
  const layout = root.querySelector('[data-name="Layout"]')
  layout.children[0].classList.add('list-item-title')
  layout.children[0].textContent = title
  if (caption != null && layout.children[1]) {
    layout.children[1].classList.add('list-item-caption')
    layout.children[1].textContent = caption
  }
  if (!leading) content.remove()
  else if (iconHTML != null) {
    content.innerHTML = iconHTML
    if (size === 'M') Object.assign(content.style, {boxSizing:'border-box',width:'44px',height:'44px',padding:'10px',flex:'0 0 44px'})
  }
  else if (imageUrl || leadingHTML != null) {
    content.classList.add('list-item-media')
    content.replaceChildren()
    if (imageUrl) {
      const image = document.createElement('img'); image.src = imageUrl; image.alt = ''
      content.append(image)
    } else content.innerHTML = leadingHTML
  } else if (iconUrl) content.querySelector('img').src = iconUrl
  if (resolvedTrailingHTML != null && instance !== 'notification') {
    const trailing = document.createElement('span')
    trailing.className = 'list-item-trailing'; trailing.innerHTML = resolvedTrailingHTML
    root.append(trailing)
  }
  return host.outerHTML
}

export const profileListIcon = name => new URL(`../../assets/list-items-2026-12-06/${name}`, import.meta.url).href
