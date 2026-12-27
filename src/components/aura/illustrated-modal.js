// Aura Modal / Illustration (1081:28). The controller owns the content slot
// and the live actions. Only the decorative image is added here.
export function illustrateModal(dialog, artwork) {
  const image = document.createElement('img')
  image.className = 'aura-modal-illustration'
  image.alt = ''
  image.width = image.height = 120
  image.src = new URL(`../../assets/modals/${artwork}.png`, import.meta.url).href
  dialog.classList.add('aura-illustrated-modal')
  dialog.querySelector(':scope > .filter-handle').after(image)
}
