import {json,persist,accountId} from './product-state.js'
import {digits,paymentError} from './payment-fields.js'
import {paymentWallets} from './platform-services.js'

export const dietaryGroups=[
 {label:null,options:[['glutenFree','Gluten free'],['dairyFree','Dairy free'],['lactoseFree','Lactose free'],['nutFree','Nut free'],['organic','Organic'],['pescatarian','Pescatarian'],['noPreservatives','No preservatives'],['vegan','Vegan'],['vegetarian','Vegetarian']]},
 {label:'High',direction:'up',options:[['highFiber','High fiber'],['highProtein','High protein']]},
 {label:'Low',direction:'down',options:[['lowCalorie','Low calorie'],['lowCarb','Low carb'],['lowCholesterol','Low cholesterol'],['lowFat','Low fat'],['lowSodium','Low sodium'],['lowSugar','Low sugar'],['lowTransFat','Low trans fat']]}
]
export const dietaryOptions=dietaryGroups.flatMap(group=>group.options)
export function savePreferences(kind,changes){const value={...json('profile-'+kind,{}),...changes};persist('profile-'+kind,value);return value}
export function paymentProfile(){const saved=json('profile-payment-methods',{methods:[],selected:null});return {methods:Array.isArray(saved.methods)?saved.methods:[],selected:saved.selected||null}}
export function savePaymentMethod(values){
 const profile=paymentProfile()
 const wallet=Object.hasOwn(paymentWallets, values.type) ? paymentWallets[values.type] : null
 if(wallet){
  const found=profile.methods.find(m=>m.type===wallet.type)
  if(found)return found
  const method={id:crypto.randomUUID(),type:wallet.type,name:wallet.name}
  persist('profile-payment-methods',{...profile,methods:[...profile.methods,method]});return method
 }
 const requiredAddress=Object.hasOwn(values,'addressLine')?['addressLine']:['street','house'];
 for(const field of ['card','expiry','cvc','country','city',...requiredAddress,'postalCode']){const error=paymentError(field,values[field]);if(error)throw Object.assign(Error(error),{field})}
 const number=digits(values.card)
 const addressKeys=Object.hasOwn(values,'addressLine')?['country','city','addressLine','postalCode']:['country','city','street','house','apartment','postalCode']
 const hasAddress=addressKeys.some(key=>key!=='country'&&key in values)
 const method={id:crypto.randomUUID(),type:'card',name:'Personal',last4:number.slice(-4),brand:/^4/.test(number)?'visa':/^(5[1-5]|2[2-7])/.test(number)?'mastercard':'card',country:values.country,...(hasAddress?{billingAddress:Object.fromEntries(addressKeys.map(key=>[key,String(values[key]||'').trim().slice(0,160)]))}:{})}
 // The prototype retains display metadata only. PAN and CVC stay in the form.
 persist('profile-payment-methods',{...profile,methods:[...profile.methods,method]});return method
}
export function selectPaymentMethod(id){const profile=paymentProfile();if(!profile.methods.some(m=>m.id===id))throw Error('payment-method-unavailable');persist('profile-payment-methods',{...profile,selected:id})}
export function removePaymentMethod(id){const profile=paymentProfile();persist('profile-payment-methods',{methods:profile.methods.filter(m=>m.id!==id),selected:profile.selected===id?null:profile.selected})}

// User-approved prototype rule: account deletion also removes its owned local data.
export function deleteProfileData(user,storage=localStorage){
 const owner=accountId(user),prefix='abordio-account:'+encodeURIComponent(owner)+':'
 const keys=Array.from({length:storage.length},(_,i)=>storage.key(i)).filter(Boolean)
 const owned=keys.filter(k=>k.startsWith(prefix)),legacy=[]
 for(const key of owned){const old='abordio-'+key.slice(prefix.length);if(storage.getItem(old)===storage.getItem(key))legacy.push(old)}
 for(const key of keys.filter(k=>k.startsWith('abordio-profile-identity:'))){try{if(accountId(JSON.parse(storage.getItem(key)))===owner)storage.removeItem(key)}catch{}}
 for(const key of [...owned,...legacy])storage.removeItem(key)
 try{if(JSON.parse(storage.getItem('abordio-auth-email'))===user.email)storage.removeItem('abordio-auth-email')}catch{}
 try{if(accountId(JSON.parse(storage.getItem('abordio-user')))===owner)storage.removeItem('abordio-user')}catch{}
}
