// Fictional address suggestions authorized for the clickable prototype.
// These are local examples, not geocoding results or verified addresses.
export const demoBillingAddresses = [
 ['Portugal','Lisboa','Rua das Flores','12','1200-195'],
 ['Portugal','Lisboa','Avenida do Jardim','24','1000-001'],
 ['Portugal','Porto','Rua das Flores','8','4050-265'],
 ['Netherlands','Amsterdam','Canal Street','12A','1011 AB'],
 ['Netherlands','Amsterdam','Garden Street','24','1012 CD'],
 ['Netherlands','Rotterdam','Garden Street','8','3011 AB'],
 ['France','Paris','Rue des Fleurs','12','75001'],
 ['France','Lyon','Rue du Jardin','24','69001'],
 ['Germany','Berlin','Gartenstraße','12','10115'],
 ['Germany','Hamburg','Blumenstraße','24','20095'],
 ['Spain','Madrid','Calle de las Flores','12','28001'],
 ['Spain','Barcelona','Calle del Jardín','24','08001'],
 ['United Kingdom','London','Garden Street','12','SW1A 1AA'],
 ['United Kingdom','Manchester','Flower Street','24','M1 1AE']
].map(([country,city,street,house,postalCode])=>({country,city,street,house,postalCode}));

const normalized=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLocaleLowerCase();
export function billingSuggestions(country,field,query,city=''){
 if(field==='addressLine')field='street';
 const words=normalized(query).split(/\s+/);
 if(normalized(query).length<2||!['city','street'].includes(field))return [];
 const candidates=demoBillingAddresses.filter(a=>a.country===country);
 if(field==='city')return [...new Set(candidates.map(a=>a.city))]
  .filter(name=>words.every(word=>normalized(name).includes(word)))
  .slice(0,5).map(name=>({city:name}));
 return candidates.filter(a=>(!city||normalized(a.city)===normalized(city))&&
  words.every(word=>normalized([a.street,a.house,a.city,a.postalCode].join(' ')).includes(word))).slice(0,5);
}

export function billingAddressLine({street='',house='',apartment=''}={}){
 const streetAndHouse=[street,house].map(value=>String(value).trim()).filter(Boolean).join(' ');
 return [streetAndHouse,String(apartment).trim()].filter(Boolean).join(', ');
}
