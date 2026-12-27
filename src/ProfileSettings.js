import {choiceSearch,bindChoiceSearch} from './components/aura/choice-search.js';
import { selectedRadioIcon } from './components/aura/selection-controls.js'
import {addActionLabel} from './components/aura/add-action.js'
import {createPaymentMethodEditor} from './payment-method-editor.js'
import {platformServices} from './platform-services.js'
import {savedPaymentMethod} from './components/aura/saved-payment-method.js'
import {json,persist,escapeHTML as esc} from './product-state.js'
import {paymentProfile,removePaymentMethod,savePreferences,deleteProfileData} from './profile-model.js'
import {profileLanguages} from './profile-options.js'
import {privacyParagraphs,termsParagraphs} from './profile-documents.js'

export function bindProfileChanges(form,hasChanges){
 const save=[...form.elements].find(control=>control.matches('button.primary'))
 const update=()=>{save.disabled=!hasChanges()}
 form.addEventListener('input',update)
 form.addEventListener('change',update)
 update()
}

// Current source states: profile 106:27450 / 88:10498 / 88:11551 /
// 98:1710 / 99:2206 / 104:22281 / 111:28827. No external service calls.
export function createProfileSettings({img,header,modal,close,host,state,status,toast,render,navigate,onLogout}){
 const art=name=>img('../figma-mobile/'+name)
 const paymentArt=name=>img('../profile-payment-2026-12-06/'+name)
 const {wallet}=platformServices()
 const paymentEditor=createPaymentMethodEditor({img,modal,close,host,status,toast,onSaved:()=>render()})
 const switchRow=(key,label,value,kind='settings')=>`<label class="profile-toggle-row"><span>${label}</span><input type="checkbox" role="switch" aria-label="${label}" data-profile-toggle="${key}" data-kind="${kind}" ${value?'checked':''}><span class="switch-art">${art('dfe1a.svg').replace('class=""','class="off"')}${art('9b38d.svg').replace('class=""','class="on"')}${art('0fda9.svg').replace('class=""','class="switch-thumb"')}</span></label>`
 const link=(key,label)=>`<button class="profile-simple-row" data-profile-link="${key}"><span>${label}</span>${art('b4844.svg')}</button>`
 function settings(){
  const saved=json('profile-settings',{}),notifications=json('profile-notifications',{})
  const sections=[
   ['Language',link('language','Choose a language')],
   ['Emails',switchRow('newsletter','Receive Abordio newsletter',saved.newsletter===true)],
   ['Push notification',switchRow('discount','Receive special offers and news',notifications.discount!==false,'notifications')+switchRow('bookingInformation','Receive booking information',saved.bookingInformation===true)+switchRow('review','Receive review reminders',notifications.review!==false,'notifications')],
   ['Privacy settings',link('privacy','Privacy Policy')+link('terms','Terms of service')]
  ]
  return header('Settings')+`<div class="account-content settings-content">${sections.map(([title,rows])=>`<section class="profile-content-surface"><h2>${title}</h2><div class="profile-settings-rows">${rows}</div></section>`).join('')}${state.user?'<div class="profile-actions settings-inline-actions"><button class="hero-secondary" data-profile-logout>Log out</button><button class="profile-text-action" data-profile-delete>Delete the account</button></div>':''}</div>`
 }
 function language(){const selected=json('profile-settings',{}).language;return header('Language')+`<form class="account-content profile-language" data-profile-language><div class="profile-content-surface">${choiceSearch(img,'languages')}<div class="profile-language-options">${profileLanguages.map(language=>`<label data-choice-label><span>${language}</span><input type="radio" name="language" value="${language}" ${selected===language?'checked':''}><span class="profile-radio">${art('edda8.svg')}${selectedRadioIcon()}</span></label>`).join('')}</div></div><button class="primary" disabled>Save</button></form>`}
 function payment(){
  const profile=paymentProfile();
  const methods=profile.methods.filter(method=>method.type==='card'||method.type===wallet.type);
  const groups=[['cards','Cards',methods.filter(m=>m.type==='card')],['other','Other payment methods',methods.filter(m=>m.type!=='card')]];
  const surfaces=groups.filter(([, ,rows])=>rows.length).map(([kind,title,rows])=>`<section class="profile-content-surface profile-payment-group" data-payment-group="${kind}"><h2>${title}</h2><div class="profile-payment-rows">${rows.map(m=>savedPaymentMethod({id:m.id,title:m.type==='card'?'•••• '+m.last4:wallet.name,media:paymentEditor.media(m)})).join('')}</div></section>`).join('');
  return header('Payment methods')+(methods.length?`<div class="account-content profile-payment-list">${surfaces}</div><footer class="profile-actions"><button class="primary" data-payment-add>${addActionLabel('Add payment method')}</button></footer>`:`<div class="flow-empty profile-payment-empty">${paymentArt('c9a12.png')}<h2>No payment methods yet</h2><p>Add a payment method to use when a booking requires a deposit</p><button class="primary" data-payment-add>${addActionLabel('Add payment method')}</button></div>`)
 }
 function deletePayment(id){modal(`<div class="filter-handle"></div><div class="profile-confirm-copy"><h2>Delete this payment method?</h2><p>This payment method will be removed from your profile.</p></div><div class="notice-actions"><button class="primary" data-payment-keep>Keep payment method</button><button class="hero-secondary" data-payment-confirm-delete>Delete this payment method</button></div><div class="hero-bottom"><div class="indicator"></div></div>`,'profile-confirm-sheet','delete-method');host.querySelector('[data-payment-keep]').onclick=close;host.querySelector('[data-payment-confirm-delete]').onclick=()=>{try{removePaymentMethod(id)}catch{toast('This payment method could not be removed. Please try again.','error');return}close();render();toast('The payment method has been removed','success')}}
 function documentView(kind){return header(kind==='privacy'?'Language':'Terms of service')+`<article class="account-content profile-document profile-content-surface">${(kind==='privacy'?privacyParagraphs:termsParagraphs).map(text=>/^\d+\./.test(text)?`<h2>${esc(text)}</h2>`:`<p>${esc(text)}</p>`).join('')}</article>`}
 function bind(page){
  page.querySelectorAll('[data-profile-link]').forEach(button=>button.onclick=()=>navigate(button.dataset.profileLink))
  page.querySelectorAll('[data-profile-toggle]').forEach(input=>input.onchange=()=>{savePreferences(input.dataset.kind,{[input.dataset.profileToggle]:input.checked});state.notify()})
  const languageForm=page.querySelector('[data-profile-language]')
  if(languageForm){
   bindChoiceSearch(languageForm)
   const initial=json('profile-settings',{}).language
   const selected=()=>languageForm.querySelector('[name=language]:checked')?.value
   bindProfileChanges(languageForm,()=>!!selected()&&selected()!==initial)
   languageForm.addEventListener('submit',e=>{
    e.preventDefault()
    if(!selected()||selected()===initial)return
    try{savePreferences('settings',{language:selected()})}catch{toast('Your language preference could not be saved. Please try again.','error');return}
    navigate('settings')
    toast('Language preference saved','success')
   })
  }
  page.querySelector('[data-profile-logout]')?.addEventListener('click',onLogout)
  page.querySelector('[data-profile-delete]')?.addEventListener('click',()=>{modal(`<div class="filter-handle"></div><div class="profile-confirm-copy"><h2>Delete your account?</h2><p>Are you sure you want to delete your Abordio account?</p></div><div class="notice-actions"><button class="primary" data-account-keep>Keep account</button><button class="hero-secondary" data-account-delete-confirm>Delete account</button></div><div class="hero-bottom"><div class="indicator"></div></div>`,'profile-confirm-sheet','delete-account');host.querySelector('[data-account-keep]').onclick=close;host.querySelector('[data-account-delete-confirm]').onclick=()=>{const user=state.user;if(!user)return;deleteProfileData(user);state.logout();close();navigate('main');toast('Account deleted','success')}})
  page.querySelector('[data-payment-add]')?.addEventListener('click',event=>paymentEditor.open(event.currentTarget))
  page.querySelectorAll('[data-payment-delete]').forEach(button=>button.onclick=()=>deletePayment(button.dataset.paymentDelete))

 }
 return {settings,payment,language,document:documentView,bind,reset(){}}
}
