export const restaurantUnavailable=r=>!r||r.available===false||r.onlineBooking===false;
export const liveDiscount=(r,table,now=Date.now())=>!table||restaurantUnavailable(r)||(r.discountExpiresAt&&now>=r.discountExpiresAt)?0:([1,5,10].includes(Number(table.id))?20:0);
export const staleNotification=(n,restaurants,now=Date.now())=>n.expiresAt&&now>=n.expiresAt?'expired':n.restaurant!==undefined&&(!restaurants[n.restaurant]||restaurants[n.restaurant].available===false)?'unavailable':null;

export const bookingTerms=q=>({required:!!q?.required,amount:Number(q?.amount)||0,cancellationHours:Number(q?.cancellationHours)||2});
export const bookingTermsChanged=(a,b)=>!!a&&JSON.stringify(bookingTerms(a))!==JSON.stringify(bookingTerms(b));
