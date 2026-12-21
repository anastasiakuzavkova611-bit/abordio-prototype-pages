import {createComponent} from './index.js'
import {addActionIcon} from './add-action.js'
import {listItem, profileListIcon} from './list-item.js'
import {escapeHTML as escape, json, persist} from '../../product-state.js'

import {savedCardPresentation} from './saved-payment-method.js'
const contactIcon = profileListIcon('e21cf.svg')
const tableDiscountIcon = new URL('../../assets/icons/table-discount-badge.svg', import.meta.url).href
const occasions = new Map([
  ['Birthday', 'cake_outline_24--8-731.svg'],
  ['Date night', 'like_outline_24--8-1937.svg'],
  ['Business meal', 'briefcase_outline_24--8-746.svg'],
  ['Anniversary', 'gift_outline_24--8-1954.svg'],
])
const paymentChoiceKey = 'profile-booking-payment-choice'

export function bookingContactRow({first, last, email}) {
  return listItem({
    title: [first, last].filter(Boolean).join(' ').trim() || 'Contact details',
    caption: email || undefined,
    size: 'M',
    iconUrl: contactIcon,
    instance: 'booking-checkout-contact',
  })
}

export function bookingVenueRow({name, visit, imageUrl, offer, chevron = true}) {
  const badge = offer ? `<img class="booking-checkout-discount" src="${tableDiscountIcon}" alt="Table discount">` : ''
  return listItem({
    title: name,
    caption: visit,
    leadingHTML: `<span class="booking-checkout-photo"><img src="${escape(imageUrl)}" alt="">${badge}</span>`,
    chevron,
    instance: 'booking-checkout-venue',
  })
}

export function bookingWishChips(bookings) {
  const recent = [...bookings].sort((a, b) => b.at - a.at)
    .map(booking => booking.contact?.comment?.trim())
    .filter(Boolean)
  const suggestions = [...new Set(recent)].filter(wish => !occasions.has(wish)).slice(0, 3)
  return [...occasions.keys(), ...suggestions].map(wish => {
    const occasion = occasions.has(wish) ? ' data-booking-occasion' : ''
    const chip = createComponent('10:13353', {
      label: wish, interactive: false,
      props: {type: 'Secondary', size: 'S', state: 'Default', iconLeft: true, iconRight: false, text: true},
    })
    const file=occasions.get(wish)??'history_backward_outline_24--8-2165.svg'
    const glyph=document.createElement('span')
    glyph.className='booking-wish-icon'
    glyph.setAttribute('aria-hidden','true')
    glyph.style.setProperty('--booking-wish-icon',`url("${new URL('../../assets/icons/'+file,import.meta.url).href}")`)
    chip.querySelector('img')?.replaceWith(glyph)
    chip.firstElementChild.insertAdjacentHTML('beforeend','<span class="booking-wish-cross map-filter-cross" aria-hidden="true"></span>')
    return `<button type="button" class="booking-wish-chip" aria-pressed="false" data-booking-wish="${escape(wish)}"${occasion}>${chip.outerHTML}</button>`
  }).join('')
}

export function bookingPaymentChoice({methods, selected}, wallet, current) {
  const available = methods.filter(method => method.type === 'card' || (wallet && method.type === wallet.type))
  const isAvailable = value => value === 'wallet' ? Boolean(wallet) :
    available.some(method => method.type === 'card' && method.id === value)
  if (isAvailable(current)) return current
  const last = json(paymentChoiceKey, null)
  if (last && isAvailable(last.choice) &&
      (last.choice !== 'wallet' || last.walletType === wallet.type)) return last.choice
  const saved = available.find(method => method.id === selected) ?? available.at(-1)
  if (saved?.type === 'card') return saved.id
  return wallet ? 'wallet' : 'new'
}

export function rememberBookingPaymentChoice(choice, walletType) {
  if (choice === 'new') return
  persist(paymentChoiceKey, {choice, ...(choice === 'wallet' ? {walletType} : {})})
}

export function bookingPaymentChoices(methods, wallet, selected, img) {
  const choices = [
    ...methods.filter(method => method.type === 'card').map(method => {
      const brand = savedCardPresentation(method.brand)
      return {
        value: method.id,
        title: '•••• ' + method.last4,
        label: (brand.name ? brand.name + ' card' : 'Card') + ' ending in ' + method.last4,
        icon: img('../profile-payment-2026-12-06/' + brand.checkoutAsset),
        logo: true,
      }
    }),
    ...(wallet ? [{value: 'wallet', title: wallet.name, label: wallet.name, icon: img(wallet.icon), apple: wallet.type === 'apple'}] : []),
  ]
  const selectedIndex = choices.findIndex(choice => choice.value === selected)
  if (selectedIndex > 0) choices.unshift(...choices.splice(selectedIndex, 1))
  const options = choices.map(choice => `
    <label class="booking-payment-option">
      <input type="radio" name="booking-payment-choice" value="${escape(choice.value)}"
        aria-label="${escape(choice.label ?? choice.title)}" ${choice.value === selected ? 'checked' : ''}>
      <span class="booking-payment-option-icon${choice.apple ? ' booking-payment-apple-icon' : choice.logo ? ' booking-payment-brand-logo' : ''}" aria-hidden="true">${choice.icon}</span>
      <span>${escape(choice.title)}</span>
    </label>`).join('')
  return `${options ? `<div class="booking-payment-choices" role="radiogroup" aria-labelledby="booking-checkout-methods">${options}</div>` : ''}
    <button type="button" class="booking-payment-option booking-payment-add" data-booking-payment-add aria-haspopup="dialog"${selected === 'new' ? ' data-payment-needed' : ''}>
      <span class="booking-payment-option-icon" aria-hidden="true">${addActionIcon()}</span>
      <span>Add payment method</span>
    </button>`
}
