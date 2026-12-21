export const digits=value=>String(value).replace(/\D/g,'');
export const formatCard=value=>digits(value).slice(0,19).replace(/(.{4})(?=.)/g,'$1 ');
export const formatExpiry=value=>{const d=digits(value).slice(0,4);return d.length>=2?d.slice(0,2)+'/'+d.slice(2):d;};
export function paymentError(name,value,now=new Date()){
 const required={country:'Choose a country or region.',city:'Enter your city.',addressLine:'Enter your street, house and apartment.',street:'Enter your street.',house:'Enter your house number.',postalCode:'Enter your postal code.'};
 if(Object.hasOwn(required,name))return String(value??'').trim()?'':required[name];
 const d=digits(value);
 if(name==='card'){
  if(!d)return 'Enter your card number.';
  if(d.length<13||d.length>19)return 'Enter a complete card number.';
  return ''; // Prototype accepts any complete numeric card number; no real payment is made.
 }
 if(name==='expiry'){
  if(!d)return 'Enter the expiry date.';
  if(d.length!==4)return 'Enter the date as MM/YY.';
  const month=Number(d.slice(0,2)),year=2000+Number(d.slice(2));
  if(month<1||month>12)return 'Enter a month from 01 to 12.';
  return year<now.getFullYear()||(year===now.getFullYear()&&month<now.getMonth()+1)?'This card has expired.':'';
 }
 if(name==='cvc')return /^\d{3,4}$/.test(String(value))?'':d?'Enter 3 or 4 digits.':'Enter the security code.';
 return '';
}
export function bindPaymentFormatting(input){
 const format=input.name==='card'?formatCard:input.name==='expiry'?formatExpiry:v=>digits(v).slice(0,4);
 input.addEventListener('beforeinput',event=>{
  const pos=input.selectionStart;
  if(event.inputType==='deleteContentBackward'&&pos===input.selectionEnd&&pos>0&&/\D/.test(input.value[pos-1])){
   event.preventDefault();input.setRangeText('',Math.max(0,pos-2),pos,'end');input.dispatchEvent(new Event('input',{bubbles:true}));
  }
 });
 input.addEventListener('input',()=>{
  const raw=input.value,pos=input.selectionStart??raw.length,count=digits(raw.slice(0,pos)).length;
  const result=format(raw);input.value=result;
  let caret=0,seen=0;while(caret<result.length&&seen<count){if(/\d/.test(result[caret]))seen++;caret++;}
  if(pos===raw.length)caret=result.length;
  input.setSelectionRange(caret,caret);
 });
}
