import {fullScreenMapChrome} from './components/aura/full-screen-map.js';
import {bindRestaurantHeader} from './components/aura/restaurant-header.js';
import {photoPaginationMarkup} from './components/aura/photo-pagination.js';
import {listItem} from './components/aura/list-item.js';
import {mapPinMarkup} from './components/aura/map-pin-markup.js';
import {bindPartialContent} from './partial-content.js';
import {sampleReviews,reviewCard,bindReviewCards} from './review-card.js';
import {reviewEntry} from './components/aura/review-entry.js';
import {isReviewPending} from './review-flow.js';
import {bindReviewOpen,reviewOwnerActions} from './review-actions.js';
import {depositPolicy} from './booking-model.js';
import {showLocation} from './map-location.js';
import {captureScroll,restoreScroll} from './scroll-memory.js';
import {loadLeaflet} from './Search.js';
import {searchLocation} from './search-data.js';

export function createRestaurant({screen,restaurants,img,status,modal,close,host,getBookings=()=>[],isFavorite,canReview,getReview,onReview,onAllReviews,onEdit,onDetails,onBook,onViewReview,onReviewPhoto,onReviewActions,requestLocation,subscribe,toast}){
  let page,map,closeRestaurantMap,current,origin,prior=[],version=0,photoIndex=0;
  const positions=new Map(),viewerPositions=new Map(),mapPositions=new Map();
  const photos=()=>restaurants[current.restaurant].photos?.length?restaurants[current.restaurant].photos:[restaurants[current.restaurant].photo];
  const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const featureIcon=name=>`<span class="detail-feature-icon" aria-hidden="true" style="--feature-icon:url('${new URL('./assets/'+(name.includes('--8-')?'icons/':'prototype/')+name,import.meta.url).href}')"></span>`;
  const defaultMenuPages=[1,2,3].map(n=>new URL(`./assets/prototype/menu/page-${n}.png`,import.meta.url).href);
  const menuPages=()=>restaurants[current.restaurant].menuPages||defaultMenuPages;
  const menuPdf=new URL('./assets/prototype/menu/menu.pdf',import.meta.url).href;
  const reviewRows=()=>{const own=getReview(current.restaurant);return [...(own&&!isReviewPending(own)?[{...own,own:true}]:[]),...sampleReviews(restaurants,current.restaurant)]};
  const reviewCards=()=>reviewRows().map(r=>reviewCard(r,{
    expandable:false,
    ...(r.own?{openId:current.restaurant,actions:reviewOwnerActions()}:{}),
  })).join('');
  function bindReviewStrip(strip){
    bindReviewCards(strip,reviewRows(),onReviewPhoto);
    bindReviewOpen(strip,{open:onViewReview,edit:id=>onReview(id,refreshReviewEntry),more:onReviewActions});
  }
  function viewer(type,index=0){
    const view=document.createElement('section'),source=document.activeElement,viewerKey=current.restaurant+':'+type;
    const items=type==='menu'?menuPages():photos().map(photo=>new URL('./assets/prototype/'+photo,import.meta.url).href);
    view.className='detail-viewer '+(type==='menu'?'menu-viewer':'photo-viewer');view.setAttribute('aria-label',type==='menu'?'Menu preview':'Restaurant photos');
    const slides=items.map((url,i)=>`<div class="viewer-image-slot"><img src="${url}" alt="${type==='menu'?'Menu page':'Restaurant photo'} ${i+1}" draggable="false"></div>`).join('');
    view.innerHTML=`${status('dark')}<header><button data-view-close aria-label="Close preview">${img('aea7e.svg')}</button>${type==='menu'?'<h1>Menu</h1>':`<div class="viewer-photo-pagination" data-photo-count>${photoPaginationMarkup({count:items.length,index,showSingle:true})}</div>`}<span></span></header><div class="${type==='menu'?'menu-page-feed':'restaurant-photo-track'}">${type==='menu'?`<div class="menu-pages-surface">${slides}</div>`:slides}</div><div class="hero-bottom"><div class="indicator"></div></div>`;
    for(const c of page.children)c.inert=true;page.append(view);
    const feed=view.querySelector(type==='menu'?'.menu-page-feed':'.restaurant-photo-track');
    view.querySelectorAll('.viewer-image-slot').forEach(slot=>bindPartialContent(slot,{kind:type==='menu'?'Menu page':'Photo',failed:()=>!!restaurants[current.restaurant].contentErrors?.[type==='menu'?'menu':'photos']}));
    if(type==='menu'){
      if(index===0)restoreScroll(view,viewerPositions.get(viewerKey));
      else{
        restoreScroll(view);
        const slide=feed.querySelector('.menu-pages-surface').children[index];
        const move=()=>{feed.scrollTop=slide.offsetTop};
        move();slide.querySelector('img')?.addEventListener('load',move,{once:true});
      }
    }
    else {feed.scrollLeft=index*feed.clientWidth;feed.onscroll=()=>{index=Math.round(feed.scrollLeft/feed.clientWidth);view.querySelector('[data-photo-count]').innerHTML=photoPaginationMarkup({count:items.length,index,showSingle:true})};feed.tabIndex=0;feed.setAttribute('aria-label','Restaurant photo gallery');feed.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();feed.scrollBy({left:(e.key==='ArrowRight'?1:-1)*feed.clientWidth,behavior:'smooth'})}};}
    view.querySelector('[data-view-close]').onclick=()=>{viewerPositions.set(viewerKey,captureScroll(view));view.remove();for(const c of page.children)c.inert=false;if(type==='photo'){photoIndex=index;const carousel=page.querySelector('.detail-photo-carousel');carousel.scrollLeft=index*carousel.clientWidth;carousel.dispatchEvent(new Event('scroll'))}source?.focus({preventScroll:true})};
    view.querySelector('[data-view-close]').focus({preventScroll:true});view.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();view.querySelector('[data-view-close]').click()}};
  }

  function openMap({details=current,container=page,backLabel='Back to restaurant'}={}){
    let largeMap;
    const mapKey=details.restaurant+':'+details.city;
    const view=document.createElement('section');view.className='detail-map-view';view.setAttribute('aria-label','Restaurant map');const source=document.activeElement;
    view.innerHTML=`<div class="detail-large-map"></div>${fullScreenMapChrome({status,img,backLabel})}<div class="hero-bottom"><div class="indicator"></div></div>`;
    const previous=[...container.children].map(child=>[child,child.inert]);
    previous.forEach(([child])=>child.inert=true);container.append(view);
    const dismiss=()=>{
      if(!view.isConnected)return;
      if(largeMap)mapPositions.set(mapKey,{center:largeMap.getCenter(),zoom:largeMap.getZoom()});
      largeMap?.remove();largeMap=null;view.remove();
      previous.forEach(([child,inert])=>{if(child.isConnected)child.inert=inert});
      source?.focus({preventScroll:true});
    };
    view.querySelector('[data-map-close]').onclick=dismiss;view.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();dismiss()}};view.querySelector('[data-map-close]').focus({preventScroll:true});
    loadLeaflet().then(L=>{
      if(!view.isConnected)return;
      const meta=searchLocation(details.restaurant,details.city);
      const restaurant=restaurants[details.restaurant],center=[meta.lat,meta.lng];
      const position=mapPositions.get(mapKey);
      largeMap=L.map(view.querySelector('.detail-large-map'),{zoomControl:false,zoomAnimation:false,minZoom:3,maxZoom:19}).setView(position?.center||center,position?.zoom||16);
      largeMap.attributionControl.setPrefix(false);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(largeMap);
      const pin=document.createElement('button');
      pin.type='button';
      pin.className='map-pin';
      pin.setAttribute('aria-label',restaurant.name);
      let selected=true;
      const paintPin=()=>{
        pin.setAttribute('aria-pressed',String(selected));
        pin.innerHTML=mapPinMarkup({size:'52',state:selected?'Selected':'Default',name:restaurant.name,numbers:false,width:72,imageHTML:img(restaurant.photo)});
      };
      pin.onclick=event=>{event.stopPropagation();selected=!selected;paintPin()};
      paintPin();
      L.marker(center,{icon:L.divIcon({className:'detail-map-pin',html:pin,iconSize:[72,76],iconAnchor:[36,26]}),keyboard:false}).addTo(largeMap);
      view.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>largeMap?.setZoom(largeMap.getZoom()+Number(b.dataset.zoom)));
      const locateButton=view.querySelector('.detail-map-center');
      locateButton.onclick=()=>requestLocation(point=>{
        if(largeMap&&view.isConnected)showLocation(L,largeMap,point,locateButton);
      });
    }).catch(()=>{if(view.isConnected)toast('Map unavailable. Please try again.','error')});
    return dismiss;
  }
  function destroy(){if(page)positions.set(current.restaurant,{scroll:captureScroll(page),expanded:page.querySelector('.detail-description').classList.contains('expanded')});version++;closeRestaurantMap?.();closeRestaurantMap=null;map?.remove();map=null;page?.remove();page=null;for(const [child,inert] of prior)if(child.isConnected)child.inert=inert;origin?.focus({preventScroll:true});origin=null}
  function open(details){
    if(page)destroy();origin=document.activeElement;photoIndex=0;current={...details};
    const r=restaurants[details.restaurant],meta=searchLocation(details.restaurant,details.city);
    prior=[...screen.children].map(child=>[child,child.inert]);for(const [child] of prior)child.inert=true;
    page=document.createElement('section');page.className='restaurant-detail-page'+(details.browse?' restaurant-browse':'');page.setAttribute('aria-label',r.name);
    
    const hours=meta.hours.map(h=>`${String(h%24).padStart(2,'0')}:00`).join('–');
    page.innerHTML=`<header class="restaurant-scroll-header">${status('light')}<div class="restaurant-detail-toolbar"><button data-detail-back aria-label="Back to search">${img('76def.svg')}</button><span class="restaurant-header-title" hidden>${escapeHTML(r.name)}</span><div><button data-detail-share aria-label="Share restaurant">${img('7f873.svg')}</button><button class="heart" data-action="favorite" data-id="${details.restaurant}" aria-pressed="${isFavorite(details.restaurant)}" aria-label="${isFavorite(details.restaurant)?'Remove':'Add'} ${r.name} ${isFavorite(details.restaurant)?'from':'to'} favorites">${img(isFavorite(details.restaurant)?'0d3ba.svg':'0a5d4.svg')}</button></div></div></header><div class="restaurant-detail-scroll"><div class="restaurant-detail-photo"><div class="detail-photo-carousel" role="group" aria-label="Restaurant photos">${photos().map((photo,i)=>`<button class="detail-photo-open" data-detail-photo="${i}" aria-label="View restaurant photo ${i+1}">${img(photo)}</button>`).join('')}</div><div class="detail-photo-pagination">${photoPaginationMarkup({count:photos().length,index:photoIndex,visible:r.showPhotoPagination!==false,showSingle:true})}</div></div><div class="restaurant-detail-content"><section class="restaurant-basic"><div class="restaurant-basic-copy"><div class="restaurant-basic-heading"><div class="restaurant-detail-name"><h1>${r.name}</h1>${restaurantRatingBadge(r.rating)}</div><div class="restaurant-detail-cuisine">${listItem({title:r.cuisine,size:'S',chevron:false,leadingHTML:featureIcon('c49fc.svg'),instance:'restaurant-inline'})}<span class="restaurant-detail-price">· ${r.price>=50?'€€€':r.price>=30?'€€':'€'}</span></div></div><p class="muted">${details.city} · ${r.distance} km from city center</p></div><div class="restaurant-detail-map" aria-label="Restaurant location on map"></div></section><section class="restaurant-detail-section detail-hours"><h2>Opening hours</h2><div><div><b>Open</b><p><span>Mon–Fri:</span> <em>${hours}</em></p><p><span>Sat–Sun:</span> <em>${hours}</em></p></div><div><b>Break</b><p><em>${!meta.breaks?'No break':'13:00–14:00'}</em></p><p><em>${!meta.breaks?'No break':'13:00–14:00'}</em></p></div></div></section><section class="restaurant-menu"><h2>Menu</h2><div class="detail-menu-strip">${menuPages().slice(0,6).map((url,i)=>`<button data-menu-page="${i}" aria-label="${i===5?'View menu':`Open menu page ${i+1}`}"><img src="${url}" alt="Menu page ${i+1}">${i===5?'<span>View menu</span>':''}</button>`).join('')}</div></section><section class="restaurant-detail-section detail-reviews"><header><div><h2>${reviewRows().length} reviews</h2><small>Excellent ${r.rating}</small></div><button data-detail-reviews>All reviews ${img('02ed0.svg')}</button></header><div class="detail-review-strip">${reviewCards()}</div>${canReview(details.restaurant)&&!getReview(details.restaurant)?reviewEntry({attribute:'data-detail-write-review'}):''}</section><section class="restaurant-detail-section detail-description"><h2>Description</h2><p id="restaurant-description-text">Contemporary dishes rooted in seasonal ingredients and local traditions. A relaxed atmosphere with modern interiors, warm service and carefully selected wines. Select your preferred table on the interactive map. Walk-ins are welcome, but reservations are recommended.</p><button data-description-toggle aria-expanded="false" aria-controls="restaurant-description-text"><span>More</span> ${img('99f13.svg')}</button></section><section class="restaurant-detail-section detail-features"><h2>Restaurant features</h2>${[['f6594.svg',r.cuisine+' cuisine'],...(depositPolicy(r,getBookings()).required?[["payment_card_outline_24--8-1402.svg",'Deposit required']]:[]),['35c61.svg','Quiet atmosphere / Zoned seating'],['75a96.svg','Terrace available'],['fee41.svg','Non-smoking policy (outdoor)'],['79cce.svg','Pet-friendly'],['53ee5.svg','Bike parking nearby'],['be755.svg','Baby zone']].map(([icon,label])=>listItem({title:label,size:'S',leadingHTML:featureIcon(icon),chevron:false,instance:'restaurant-feature'})).join('')}</section></div></div><footer class="restaurant-detail-footer">${details.browse&&details.source!=='map-search'?'<button class="primary" data-detail-book>Book a table</button>':'<span class="detail-availability">Few spots left</span><button class="primary" data-detail-table>Choose a table</button><button class="hero-secondary" data-detail-edit>Booking details</button>'}<div class="hero-bottom"><div class="indicator"></div></div></footer>`;
    screen.append(page);bindReviewStrip(page.querySelector('.detail-review-strip'));
    const bindMenu=()=>page.querySelectorAll('[data-menu-page]').forEach(b=>b.onclick=()=>viewer('menu',Number(b.dataset.menuPage)));
    const partial=()=>{const strip=page.querySelector('.detail-review-strip');bindPartialContent(page.querySelector('.detail-menu-strip'),{kind:'Menu',failed:()=>!!r.contentErrors?.menu,rebind:bindMenu});bindPartialContent(strip,{kind:'Reviews',failed:()=>!!r.contentErrors?.reviews,rebind:()=>bindReviewStrip(strip)})};
    partial();
    const saved=positions.get(details.restaurant);
    const description=page.querySelector(".detail-description"),descriptionToggle=page.querySelector("[data-description-toggle]");
    const expandDescription=expanded=>{description.classList.toggle("expanded",expanded);descriptionToggle.setAttribute("aria-expanded",String(expanded));descriptionToggle.querySelector("span").textContent=expanded?"Less":"More"};
    expandDescription(!!saved?.expanded);
    restoreScroll(page,saved?.scroll);
    bindRestaurantHeader(page);
    page.querySelector('[data-detail-back]').setAttribute('aria-label',details.browse?'Back to restaurants':'Back to search');
    page.querySelector('[data-detail-back]').onclick=()=>{const value={...current};destroy();if(!value.browse)onEdit(value)};
    page.querySelector('[data-detail-edit]')?.addEventListener('click',()=>onDetails({...current},value=>{current=value;toast('Booking details updated','success')}));
    page.querySelector('[data-detail-book]')?.addEventListener('click',()=>current.source==='map-search'?onBook({...current}):onEdit({...current,browse:false}));
    page.querySelector('[data-detail-table]')?.addEventListener('click',()=>onBook({...current}));
    const carousel=page.querySelector('.detail-photo-carousel');
    const paintPhoto=()=>{photoIndex=Math.max(0,Math.min(photos().length-1,Math.round(carousel.scrollLeft/carousel.clientWidth)));page.querySelector('.detail-photo-pagination').innerHTML=photoPaginationMarkup({count:photos().length,index:photoIndex,visible:r.showPhotoPagination!==false,showSingle:true})};
    carousel.onscroll=paintPhoto;carousel.tabIndex=0;
    carousel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();carousel.scrollBy({left:(e.key==='ArrowRight'?1:-1)*carousel.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}};
    page.querySelectorAll('[data-detail-photo]').forEach(button=>button.onclick=()=>viewer('photo',Number(button.dataset.detailPhoto)));
    requestAnimationFrame(()=>{if(carousel.isConnected){carousel.scrollLeft=photoIndex*carousel.clientWidth;paintPhoto()}});
    page.querySelectorAll('[data-menu-page]').forEach(b=>b.onclick=()=>viewer('menu',Number(b.dataset.menuPage)));
    page.querySelector('[data-detail-reviews]').onclick=()=>onAllReviews(current.restaurant);
    refreshReviewEntry();
    descriptionToggle.onclick=()=>expandDescription(descriptionToggle.getAttribute("aria-expanded")!=="true");
    page.querySelector('[data-detail-share]').onclick=async()=>{try{await navigator.clipboard.writeText(`${r.name} — ${details.city}`);toast('Restaurant details copied','success')}catch{toast('Could not copy restaurant details. Try again.','error')}};
    const mini=page.querySelector('.restaurant-detail-map');mini.setAttribute('role','button');mini.tabIndex=0;mini.setAttribute('aria-label','Open restaurant map');mini.onclick=()=>{closeRestaurantMap=openMap()};mini.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();closeRestaurantMap=openMap()}};
    const token=++version;
    loadLeaflet().then(L=>{if(token!==version||!page?.isConnected)return;map=L.map(page.querySelector('.restaurant-detail-map'),{zoomControl:false,scrollWheelZoom:false,dragging:false,doubleClickZoom:false,touchZoom:false,keyboard:false,attributionControl:true}).setView([meta.lat,meta.lng],16);map.attributionControl.setPrefix(false);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);L.circleMarker([meta.lat,meta.lng],{radius:7,color:'#ffffff',weight:2,fillColor:'#ff6c53',fillOpacity:1}).addTo(map)}).catch(()=>{if(page){page.querySelector('.restaurant-detail-map').textContent='Map unavailable'}});
    page.querySelector('[data-detail-back]').focus({preventScroll:true});
  }
  function refreshReviewEntry(){
    if(!page)return;
    const section=page.querySelector('.detail-reviews');
    let button=section.querySelector('[data-detail-write-review]');
    if(!canReview(current.restaurant)||getReview(current.restaurant)){button?.remove();return}
    if(!button){
      section.insertAdjacentHTML('beforeend',reviewEntry({attribute:'data-detail-write-review'}));
      button=section.querySelector('[data-detail-write-review]');
    }
    button.onclick=()=>onReview(current.restaurant,refreshReviewEntry);
  }
  subscribe(()=>{if(!page)return;const strip=page.querySelector('.detail-review-strip');if(strip){strip.innerHTML=reviewCards();bindReviewStrip(strip);bindPartialContent(strip,{kind:'Reviews',failed:()=>!!restaurants[current.restaurant].contentErrors?.reviews,rebind:()=>bindReviewStrip(strip)})};const count=page.querySelector('.detail-reviews h2');if(count)count.textContent=reviewRows().length+' reviews';refreshReviewEntry()});
  return {open,openMap,destroy,get isOpen(){return !!page}};
}
import {restaurantRatingBadge} from './components/aura/restaurant-rating-badge.js';
