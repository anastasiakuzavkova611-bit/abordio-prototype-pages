import {listItem} from './list-item.js'
import {escapeHTML as esc} from '../../product-state.js'

const deleteIcon=new URL('../../assets/icons/delete_outline_24--8-1968.svg',import.meta.url).href

const cardBrands = new Map([
 ['visa', {name: 'Visa', asset: '8339f.png', checkoutAsset: '8339f-checkout.png'}],
 ['mastercard', {name: 'Mastercard', asset: 'b8b74.png', checkoutAsset: 'b8b74-checkout.png'}],
])

// Keep the existing profile artwork for saved records without a supported brand.
export function savedCardPresentation(brand) {
 return cardBrands.get(brand) ?? {...cardBrands.get('visa'), name: null}
}

// Saved methods keep the payment model's identity and expose its existing
// removal action; the logo slot is shared with checkout and the card editor.
export function savedPaymentMethod({id,title,media}){
 const remove=`<button type="button" class="profile-payment-remove" data-payment-delete="${esc(id)}" aria-label="${esc('Delete '+title)}"><span aria-hidden="true" style="--payment-delete-icon:url('${deleteIcon}')"></span></button>`
 return `<div class="profile-saved-payment" data-payment-row="${esc(id)}">${listItem({title,leadingHTML:media,chevron:false,instance:'payment-saved',trailingHTML:remove})}</div>`
}
