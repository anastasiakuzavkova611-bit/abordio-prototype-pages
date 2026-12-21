import {escapeHTML as esc} from './product-state.js';
export function sampleReviews(restaurants,id){
 const images=[...new Set([...(restaurants[id].photos||[restaurants[id].photo]),...restaurants.map(r=>r.photo)])].slice(0,5).map(name=>new URL('./assets/prototype/'+name,import.meta.url).href);
 return [
 {name:'Olivia Brooks',rating:9.3,text:'Absolutely amazing place! The atmosphere is cozy yet elegant, and the staff made us feel welcome from the moment we walked in. The food was fresh, beautifully presented, and full of flavor. We enjoyed the whole evening and would love to come back with friends.',at:Date.UTC(2026,9,22),photos:images},
 {name:'Liam Anderson',rating:8.1,text:'A wonderful dinner. Booking was easy and our table was ready on time. We especially enjoyed the seasonal menu.',at:Date.UTC(2026,9,18),photos:images.slice(1,3)},
 {name:'Sophie de Vries',rating:9,text:'A lovely evening with friends. Delicious seasonal dishes and a perfect table by the window. We would happily come back.',at:Date.UTC(2026,9,14),photos:[]}
 ];
}
export function reviewCard(r,{openId,moderation='',actions='',expanded=false,expandable=true,authorLabel=r.own?'Your review':r.name||'You'}={}){
 const date=Number.isFinite(Number(r.at))?new Date(r.at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
 const open = openId===undefined?'':` data-review-front="${openId}" tabindex="0" role="button" aria-label="Open your review"`;
 return `<article class="review-card unified-review full-review"${open}>${moderation}<header><span class="rating">${Number(r.rating).toFixed(1).replace('.',',')}</span><b>${r.rating>=9?'Excellently':r.rating>=7?'Good':'Rated'}</b>${date?`<small class="review-date">${date}</small>`:''}</header>${r.photos?.length?`<div class="review-photo-row">${r.photos.slice(0,5).map((src,i)=>`<button data-review-photo="${i}" aria-label="Open review photo ${i+1}"><img src="${esc(src)}" alt="Photo from the review"><span hidden></span></button>`).join('')}</div>`:''}<div class="review-content"><div class="review-body">${authorLabel?`<div class="review-author"><b>${esc(authorLabel)}</b></div>`:''}<p class="review-copy${expanded?' expanded':''}">${esc(r.text||'Rated the visit')}</p></div>${expandable?`<button class="text-action review-expand" ${expanded?'':'hidden '}aria-expanded="${expanded}">${expanded?'Show less':'Read more'}</button>`:''}</div>${actions}</article>`;
}
export function photoLayout(width,total){const visible=Math.min(total,Math.max(1,Math.floor((width+8)/72)));return {visible,hidden:total-visible};}
export function bindReviewCards(root,rows,onPhoto){
 root.querySelectorAll('.unified-review').forEach((card,index)=>{
  const row=card.querySelector('.review-photo-row'),buttons=[...card.querySelectorAll('[data-review-photo]')];
  buttons.forEach(b=>b.onclick=e=>{e.stopPropagation();onPhoto(rows[index].photos,Number(b.dataset.reviewPhoto))});
  const text=card.querySelector('.review-copy'),more=card.querySelector('.review-expand');
  const update=()=>{if(row){const layout=photoLayout(row.clientWidth,buttons.length);buttons.forEach((b,i)=>{b.hidden=i>=layout.visible;const label=b.querySelector('span');label.hidden=!(i===layout.visible-1&&layout.hidden>0);label.textContent='+'+layout.hidden})}if(more&&more.getAttribute('aria-expanded')!=='true')more.hidden=text.scrollHeight<=text.clientHeight+1};
  if(more)more.onclick=e=>{e.stopPropagation();const expanded=more.getAttribute('aria-expanded')!=='true';more.setAttribute('aria-expanded',String(expanded));text.classList.toggle('expanded',expanded);more.textContent=expanded?'Show less':'Read more'};
  const observer=new ResizeObserver(()=>{if(!card.isConnected){observer.disconnect();return}update()});observer.observe(card);update();
 });
}
