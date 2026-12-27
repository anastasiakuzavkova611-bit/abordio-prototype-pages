import {savedCardPresentation} from './components/aura/saved-payment-method.js'
import {listItem,profileListIcon} from './components/aura/list-item.js'
import {billingSuggestions,billingAddressLine} from './billing-address.js'
import {platformServices} from './platform-services.js'
import {escapeHTML as esc} from './product-state.js'
import {bindPaymentFormatting,paymentError} from './payment-fields.js'
import {paymentProfile,savePaymentMethod} from './profile-model.js'
import {billingCountries} from './profile-options.js'
import {bindInputCompletion} from './components/aura/input-completion.js'
import {captureScroll,restoreScroll} from './scroll-memory.js'

export function createPaymentMethodEditor({img,modal,close,host,status,onSaved,toast}){
 let country='Portugal',sheet,origin
 const {wallet}=platformServices()
 const paymentArt=name=>img('../profile-payment-2026-12-06/'+name)
 const paymentMedia=m=>{
  if(m.type==='apple')return `<span class="payment-apple-media">${paymentArt('86eb4.png')}</span>`
  if(m.type==='google')return `<span class="payment-wallet-icon google">${img(wallet.icon)}</span>`
  return paymentArt(savedCardPresentation(m.brand).asset)
 }
 function addPayment(trigger){
  origin=trigger;
  trigger.focus({preventScroll:true});
  const canAddWallet=wallet&&!paymentProfile().methods.some(m=>m.type===wallet.type);
  const card=listItem({title:'Credit or debit card',iconUrl:profileListIcon('61ad1.svg'),instance:'payment-option-card'});
  const walletOption=canAddWallet?listItem({title:wallet.name,leadingHTML:paymentMedia(wallet),trailingHTML:'<span class="payment-method-external" aria-hidden="true"></span>',instance:'payment-option-wallet'}):'';
  modal(`${status()}<header class="filter-title"><button type="button" data-payment-method-back aria-label="Back from payment methods">${img('aea7e.svg')}</button><h2 id="payment-editor-title">Add payment method</h2></header><div class="payment-method-content"><div class="payment-method-choices profile-content-surface"><button type="button" data-add-card>${card}</button>${canAddWallet?`<button type="button" data-add-wallet>${walletOption}</button>`:''}</div><p class="flow-error" role="alert" hidden></p></div><div class="hero-bottom"><div class="indicator"></div></div>`,'filter-sheet profile-method-sheet');
  sheet=host.querySelector('.profile-method-sheet');
  sheet.setAttribute('aria-labelledby','payment-editor-title');
  sheet.querySelector('[data-payment-method-back]').onclick=close;
  sheet.querySelector('[data-add-card]').onclick=()=>{close();addCard()};
  sheet.querySelector('[data-add-wallet]')?.addEventListener('click',()=>{
   let method;
   try{method=savePaymentMethod({type:wallet.type})}catch(error){
    const alert=sheet.querySelector('.flow-error');
    alert.hidden=false;
    alert.textContent='Your payment method could not be saved. Please try again.';
    return;
   }
   close();
   onSaved(method);
   toast?.('Payment method added','success');
  });
 }
 function addCard(){
  const field=(name,label,placeholder,limit)=>`<label class="profile-card-input profile-card-input--with-icon"><span>${label}</span><input name="${name}" aria-label="${label}" placeholder="${placeholder}" inputmode="numeric" autocomplete="off" maxlength="${limit}" ${name==='cvc'?'type="password"':''}></label>`
  const addressField=(name,label,autocomplete)=>`<label class="profile-card-input" data-address-field="${name}"><span>${label}</span><input name="${name}" aria-label="${label}" autocomplete="${autocomplete==='off'?'off':'billing '+autocomplete}" maxlength="160"></label>`
  modal(`${status()}<header class="filter-title"><button type="button" data-card-back aria-label="Back to payment methods">${img('aea7e.svg')}</button><h2 id="payment-editor-title">Add card</h2></header><form data-profile-card novalidate><section class="profile-content-surface"><h3>Card information</h3>${field('card','Card number','0000 0000 0000 0000',23)}<div class="profile-card-pair">${field('expiry','Expiry date','MM/YY',5)}${field('cvc','Security code','CVC',4)}</div></section><section class="profile-content-surface"><h3>Billing address</h3><button type="button" class="profile-card-input profile-card-country" data-card-country><span>Country or region</span><b data-card-country-value>${esc(country)}</b>${paymentArt('8d263.svg')}</button>${addressField('city','City','address-level2')}${addressField('addressLine','Street, house, apartment','street-address')}${addressField('postalCode','Postal code','postal-code')}</section><p class="flow-error" role="alert"></p><button class="primary" type="submit" disabled>Save</button></form><div class="hero-bottom"><div class="indicator"></div></div>`,'filter-sheet profile-card-sheet')
  sheet=host.querySelector('.profile-card-sheet')
  sheet.setAttribute('aria-labelledby','payment-editor-title')
  const form=sheet.querySelector('[data-profile-card]')
  const initialCountry=country,cardSheet=sheet,cardShade=sheet.parentElement;
  const leave=()=>{country=initialCountry;close();addPayment(origin)};
  const requestLeave=()=>{
   if(![...form.querySelectorAll('input')].some(input=>input.value.trim())&&country===initialCountry){leave();return}
   const focus=document.activeElement,position=captureScroll(cardSheet);cardSheet.inert=true;
   modal(`<div class="profile-confirm-copy"><h2 id="discard-card-title">Discard changes?</h2><p>Your card details have not been saved.</p></div><div class="notice-actions"><button type="button" class="primary" data-card-keep>Keep editing</button><button type="button" class="hero-secondary" data-card-discard>Discard changes</button></div>`,'profile-confirm-sheet','discard-card');
   const confirm=host.firstElementChild;confirm.querySelector('[role=dialog]').setAttribute('aria-labelledby','discard-card-title');
   const keep=()=>{host.replaceChildren(cardShade);cardSheet.inert=false;restoreScroll(cardSheet,position);if(focus?.isConnected)focus.focus({preventScroll:true})};
   confirm.querySelector('[data-card-keep]').onclick=keep;
   confirm.querySelector('[data-card-discard]').onclick=leave;
   confirm.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();keep()}});
   confirm.addEventListener('click',e=>{if(e.target===confirm){e.preventDefault();e.stopPropagation();keep()}},true);
   restoreScroll(confirm);confirm.querySelector('[data-card-keep]').focus({preventScroll:true});
  };
  sheet.querySelector('[data-card-back]').onclick=requestLeave;
  cardShade.addEventListener('keydown',e=>{if(e.key==='Escape'&&!host.querySelector('.profile-country-picker')){e.preventDefault();e.stopPropagation();requestLeave()}});
  cardShade.addEventListener('click',e=>{if(e.target===cardShade){e.preventDefault();e.stopPropagation();requestLeave()}},true);
  form.querySelectorAll('input').forEach(input=>input.required=true);
  for(const input of form.querySelectorAll('input')){if(['card','expiry','cvc'].includes(input.name))bindPaymentFormatting(input);input.addEventListener('input',()=>{form.querySelector('[type=submit]').disabled=[...form.querySelectorAll('input')].some(i=>paymentError(i.name,i.value));form.querySelector('.flow-error').textContent=''})}
  for(const input of form.querySelectorAll('input'))bindInputCompletion(input,value=>!paymentError(input.name,value))
  bindAddressSuggestions(form)
  form.querySelector('[data-card-country]').onclick=()=>countryPicker(form)
  form.onsubmit=e=>{
   e.preventDefault();
   const values=Object.fromEntries(new FormData(form));
   let method;
   try{method=savePaymentMethod({...values,country})}catch(error){
    form.querySelector('.flow-error').textContent=error.field?paymentError(error.field,values[error.field]):'Your payment method could not be saved. Please try again.';
    form.elements[error.field]?.focus();
    return;
   }
   close();
   onSaved(method);
   toast?.('Payment method added','success');
  }
 }
 function bindAddressSuggestions(form){
  for(const field of ['city','addressLine']){
   const input=form.querySelector(`[name="${field}"]`),box=input.closest('label'),list=document.createElement('div');let suggestions=[],active=-1;
   const id='billing-'+field+'-suggestions';list.id=id;list.className='profile-address-suggestions';list.setAttribute('role','listbox');list.setAttribute('aria-label',field==='city'?'City suggestions':'Address suggestions');list.hidden=true;box.append(list);
   input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',id);input.setAttribute('aria-expanded','false');
   const hide=()=>{list.hidden=true;active=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')};
   const choose=index=>{const address=suggestions[index];if(!address)return;for(const key of field==='city'?['city']:['city','addressLine','postalCode']){const target=form.querySelector(`[name="${key}"]`);target.value=key==='addressLine'?billingAddressLine(address):address[key];target.dispatchEvent(new Event('input',{bubbles:true}))}hide();input.focus()};
   const paint=()=>{if(document.activeElement!==input){hide();return}suggestions=billingSuggestions(country,field,input.value,field==='addressLine'?form.querySelector('[name=city]').value:'');active=-1;input.removeAttribute('aria-activedescendant');list.replaceChildren();for(const [index,address] of suggestions.entries()){const option=document.createElement('button');option.type='button';option.id=id+'-'+index;option.setAttribute('role','option');option.setAttribute('aria-selected','false');option.innerHTML=listItem({title:field==='city'?address.city:address.street+' '+address.house,caption:field==='addressLine'?address.city+' · '+address.postalCode:undefined,size:'M',leading:false,chevron:false,instance:'billing-suggestion'});option.onpointerdown=e=>e.preventDefault();option.onclick=()=>choose(index);list.append(option)}list.hidden=!suggestions.length;input.setAttribute('aria-expanded',String(!!suggestions.length))};
   input.addEventListener('input',paint);input.addEventListener('focus',paint);
   box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))hide()});
   input.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();hide()}else if(['ArrowDown','ArrowUp'].includes(e.key)&&suggestions.length){e.preventDefault();active=Math.max(0,Math.min(suggestions.length-1,active+(e.key==='ArrowDown'?1:-1)));for(const [index,option] of [...list.children].entries())option.setAttribute('aria-selected',String(index===active));list.hidden=false;input.setAttribute('aria-expanded','true');input.setAttribute('aria-activedescendant',list.children[active].id);list.children[active].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'&&!list.hidden&&active>=0){e.preventDefault();choose(active)}});
  }
 }
 function countryPicker(form){
  const sheet=document.createElement('section'),parent=host.querySelector('.profile-card-sheet');let selected=country;
  sheet.className='profile-country-picker';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','Country or region');
  sheet.innerHTML=`${status()}<header class="flow-header"><button data-country-back aria-label="Back to card">${img('aea7e.svg')}</button><h2>Country or region</h2><button class="aura-top-bar__text-action" data-country-reset>Reset</button></header><label class="profile-country-search">${paymentArt('27c25.svg')}<input type="search" placeholder="Search" aria-label="Search countries"></label><div class="profile-country-results">${billingCountries.map(name=>`<label data-country-name="${esc(name.toLowerCase())}">${listItem({title:name,size:'S',leading:false,chevron:false,instance:'payment-country',trailingHTML:`<input type="radio" name="country" value="${esc(name)}" ${country===name?'checked':''}><span class="profile-country-check" aria-hidden="true"></span>`})}</label>`).join('')}</div><footer class="profile-country-footer"><button class="primary" data-country-apply>Apply</button></footer>`;
  parent.inert=true;parent.parentElement.append(sheet);
  const dismiss=()=>{parent.inert=false;sheet.remove();form.querySelector('[data-card-country]').focus()};
  const paint=()=>{sheet.querySelector('[data-country-apply]').disabled=!selected||selected===country};
  sheet.querySelector('[data-country-back]').onclick=dismiss;
  sheet.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss()}};
  sheet.querySelector('[data-country-reset]').onclick=()=>{selected='';sheet.querySelector('input[type=search]').value='';sheet.querySelectorAll('[name=country]').forEach(i=>i.checked=false);sheet.querySelectorAll('[data-country-name]').forEach(row=>row.hidden=false);paint()};
  sheet.querySelector('input[type=search]').oninput=e=>sheet.querySelectorAll('[data-country-name]').forEach(row=>row.hidden=!row.dataset.countryName.includes(e.target.value.trim().toLowerCase()));
  sheet.querySelectorAll('[name=country]').forEach(i=>i.onchange=()=>{selected=i.value;paint()});
  sheet.querySelector('[data-country-apply]').onclick=()=>{if(selected){country=selected;form.querySelector('[data-card-country-value]').textContent=country}dismiss()};
  paint();sheet.querySelector('[data-country-back]').focus();
 }
 return {open:addPayment,media:paymentMedia,get isOpen(){return Boolean(sheet?.isConnected)}}
}
