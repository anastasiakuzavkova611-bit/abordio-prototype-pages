import {escapeHTML as esc} from '../../product-state.js'

const prototypeAsset = name => new URL(`../../assets/prototype/${name}`, import.meta.url).href
const figmaAsset = name => new URL(`../../assets/figma-mobile/${name}`, import.meta.url).href

export function progressiveBlurSlices(photo) {
  return Array.from({length: 24}, (_, i) => {
    const progress = ((i + .5) / 24 + .03508772) / 1.03508772
    return `<span class="aura-set-card__blur-band" style="clip-path:inset(${i * 2.5}px 0 ${60 - (i + 1) * 2.5}px)"><span class="aura-set-card__blur-sample" style="filter:blur(${(6 * progress).toFixed(4)}px)"><img src="${photo}" alt=""><span class="aura-set-card__shade"></span></span></span>`
  }).join('')
}

/** Preserve imported Figma geometry/assets, adding the same progressive effect as the app. */
export function prepareSetCard(root, {height, radius = 16} = {}) {
  root.classList.add('aura-set-card')
  root.style.borderRadius = `${radius}px`
  root.style.clipPath = `inset(0 round ${radius}px)`
  const slot = root.querySelector(':scope > [data-name="Blur"]')
  if (!slot || slot.dataset.progressiveBlur) return root
  const photo = root.querySelector(':scope > [aria-hidden] > img')
  const tint = slot.querySelector('img')
  if (!photo || !tint) return root
  root.style.setProperty('--set-card-height', `${height || parseFloat(getComputedStyle(root).height)}px`)
  slot.classList.add('aura-set-card__blur-slot')
  slot.style.backdropFilter = 'none'
  slot.style.clipPath = 'inset(0 round 16px)'
  slot.dataset.progressiveBlur = 'true'
  slot.setAttribute('aria-hidden', 'true')
  tint.classList.add('aura-set-card__blur')
  slot.insertAdjacentHTML('afterbegin', progressiveBlurSlices(photo.src))
  return root
}

// b2c mobile Set card instances on 70:1224. The button keeps the product
// action/category data while the exact visual layer order stays centralized.
export function setCard({label, image, category, size = 'M'}) {
  const small = size === 'S'
  const blur = figmaAsset(small ? 'fe19b.svg' : '109a8.svg')
  const photo = prototypeAsset(image)
  // Figma's native effect is PROGRESSIVE (0 → 12), lost in its SVG export.
  // Independent photo samples avoid stacking/compounding backdrop filters.
  const slices = progressiveBlurSlices(photo)
  return `<button class="category aura-set-card${small ? '' : ' wide'}" data-action="collection" data-category="${esc(category)}" data-set-card-size="${size}"><span class="aura-set-card__media" aria-hidden="true"><img class="aura-set-card__image" src="${photo}" alt=""><span class="aura-set-card__shade"></span></span><span class="aura-set-card__blur-slot" aria-hidden="true">${slices}<img class="category-blur aura-set-card__blur" src="${blur}" alt=""></span><b>${esc(label)}</b></button>`
}
