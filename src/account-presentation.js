import {escapeHTML as esc} from './product-state.js'
import {platformServices} from './platform-services.js'
import {inputClearButton} from './components/aura/input-clear.js'
import {listItem} from './components/aura/list-item.js'

export function emailVerificationCaption(id='') {
  return `<p class="flow-caption"${id?` id="${esc(id)}"`:''}>If you change your email, we will ask you to verify the new address.</p>`
}

// B2C Mobile: 78:7072, 132:10714, 147:27679, 147:27835.
// These functions only render the existing account controller's values/actions.
export function accountField({name,label,aria=label,value='',type='text',autocomplete='',maxlength=60,required=true}) {
  return `<label class="auth-ds-input ${value?'has-value':'placeholder-only'}" data-value-label><span class="account-field-label">${label}</span><input aria-label="${aria}" placeholder="${label}" name="${name}" value="${esc(value)}" type="${type}" ${autocomplete?`autocomplete="${autocomplete}"`:''} ${maxlength?`maxlength="${maxlength}"`:''} ${required?'required':''}>${inputClearButton(aria.toLowerCase(),value)}</label>`
}
export function authProviderIcon(img,name,icon) {return `<span class="auth-provider-icon" data-provider="${name}"><span>${img(icon)}</span></span>`}
function authChoice({title,media,attribute}) {
  return `<button type="button" ${attribute}>${listItem({title,iconHTML:media,chevron:false,instance:'auth-choice'})}</button>`
}
function authProviderButtons(img, {signIn, wallet}) {
  return [[signIn,wallet.icon],['Facebook','42436.png']].map(([name,icon]) =>
    authChoice({title:`Continue with ${name}`,media:authProviderIcon(img,name,icon),attribute:`data-social="${name}"`})
  ).join('')
}
export function authSocial(img, services = platformServices()) {
  return `<div class="auth-divider"><span>or</span></div><div class="auth-social auth-entry-options auth-provider-options">${authProviderButtons(img,services)}</div>`
}
export function authFooter({signup=false,editingIdentity=false}={}) {
  if(editingIdentity)return ''
  const changeIntent=signup
    ? 'Already have an account? <button type="button" data-auth-login>Log in</button>'
    : 'Don’t have an account? <button type="button" data-auth-signup>Sign up</button>'
  return `<footer class="auth-legal-footer"><p>${changeIntent}</p><p class="auth-terms">By ${signup?'creating an account':'logging in'}, you agree to our <button type="button" data-auth-info="Terms of Service">Terms of Service</button> and <button type="button" data-auth-info="Privacy Policy">Privacy Policy</button></p></footer>`
}
export function authLanding(img,{signup=false, services=platformServices()}={}) {
  return `<div class="auth-entry-hero">${img('../figma-mobile/auth-hero.png').replace('alt=""','alt="FIND YOUR TABLE, SAVOUR THE MOMENT. YOUR JOURNEY STARTS WITH ONE TAP"')}</div><div class="auth-entry-panel"><h2>${signup?'Sign up':'Log in'} to Abordio</h2><div class="auth-entry-options">${authChoice({title:'Continue with Email',media:img('../figma-mobile/39e05.svg'),attribute:'data-auth-email'})}${authProviderButtons(img,services)}</div><p class="auth-entry-signup">${signup?'Already have an account? <button type="button" data-auth-login>Log in!</button>':'Don’t have an account? <button type="button" data-auth-signup>Sign up!</button>'}</p></div>`
}
