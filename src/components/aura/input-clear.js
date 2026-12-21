import {escapeHTML as escape} from '../../product-state.js'

const clearIcon = new URL('../../assets/figma-mobile/14f06.svg', import.meta.url).href

export function inputClearButton(label, value) {
  return `<button type="button" class="aura-input-clear" data-input-clear aria-label="Clear ${escape(label)}" ${value ? '' : 'hidden'}><img src="${clearIcon}" alt=""></button>`
}

export function bindInputClear(root) {
  root.addEventListener('input', ({target}) => {
    if (!(target instanceof HTMLInputElement)) return
    const field = target.parentElement
    const clear = field.querySelector(':scope > [data-input-clear]')
    if (!clear) return
    clear.hidden = !target.value
    if (field.hasAttribute('data-value-label')) field.classList.toggle('has-value', !!target.value)
  })
  root.addEventListener('pointerdown', event => {
    if (event.target.closest('[data-input-clear]')) event.preventDefault()
  })
  root.addEventListener('click', event => {
    const clear = event.target.closest('[data-input-clear]')
    if (!clear) return
    event.preventDefault()
    const input = clear.parentElement.querySelector(':scope > input')
    input.value = ''
    input.focus({preventScroll:true})
    input.dispatchEvent(new Event('input', {bubbles:true}))
  })
}
