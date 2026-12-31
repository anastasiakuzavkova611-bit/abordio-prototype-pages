import {illustrateModal} from './components/aura/illustrated-modal.js';
import {locationPermissionMarkup} from './components/aura/location-permission.js';
import {centerSheetTitle} from './components/aura/sheet-title.js';
import {platformServices} from './platform-services.js';
import {bindRestaurantSearchInput} from './components/aura/restaurant-search-input.js';
import {collectionPage} from './components/aura/collection-page.js';
import {visitSummary} from './components/aura/visit-summary.js';
import {sortHeaderAction} from './components/aura/sort-controls.js';
import {bookableForVisit,popularRestaurantIds} from './search-data.js';
import {bookingToday,todayBookingTimes,availableTodayBookingTimes} from './quick-booking.js';
import {accountId,json as accountRead,persist as accountWrite} from './product-state.js';
import {createBookingRecovery,recoveryCardState,recoveryRemaining,RECOVERY_KEY} from './booking-recovery.js';
import {escapeHTML as esc} from './product-state.js';
import {createBooking} from './Booking.js';
import {installPageBars} from './components/aura/page-bars.js';
import {installScrollbars} from './Scrollbars.js';
import {createProductState} from './product-state.js';
import {bookingFavoriteIcon} from './components/aura/booking-summary-card.js';
import {createAccount} from './Account.js';
import {bindInputClear} from './components/aura/input-clear.js';
import {createReviews} from './Reviews.js';
import {captureScroll,restoreScroll} from './scroll-memory.js';
import {createSearch} from './Search.js';
import {createHeroSearch} from './HeroSearch.js';
import {createRestaurant} from './Restaurant.js';
import {createNotifications} from './Notifications.js';
import {cityListHeading,cityListRow} from './components/aura/city-list-row.js';
import {TabBar,BookingRecoveryCard,createComponent} from './components/aura/index.js';
import {homeLimitedOffer} from './components/aura/home-limited-offer.js';
import {setCard} from './components/aura/set-card.js';
import {bindRestaurantPhotoCarousels} from './components/aura/restaurant-photo-carousel.js'; import {restaurantTimeChip} from './components/aura/restaurant-time-chip.js';
const asset = name => new URL(`./assets/prototype/${name}`, import.meta.url).href;
const img = (name, cls='') => `<img class="${cls}" src="${asset(name)}" alt="">`;
const cities = [['Alkmaar',32],['Almere',45],['Amersfoort',37],['Amstelveen',28],['Amsterdam',234],['Apeldoorn',29],['Arnhem',46],['Assen',17],['Breda',64],['Delft',38],['Den Bosch',51],['Den Haag',142],['Deventer',25],['Dordrecht',31],['Ede',18],['Eindhoven',89],['Enschede',43],['Gouda',22],['Groningen',76],['Haarlem',28],['Heerlen',2],['Helmond',14],['Hengelo',19],['Hilversum',45],['Hoorn',24],['Huizen',4],['Leeuwarden',33],['Leiden',58],['Lelystad',16],['Maastricht',67],['Nijmegen',52],['Rotterdam',126],['Schiedam',21],['Tilburg',49],['Utrecht',82],['Venlo',26],['Zaandam',35],['Zeist',18],['Zoetermeer',27],['Zwolle',41]].sort((a,b)=>a[0].localeCompare(b[0],'nl'));

const cats = [['Discounts and cashback','ca76d.png','discounts-and-cashback.mp4'],['Popular now','3ec55.png'],['Best terraces','67e1f.png'],['New location','d7c5d.png'],['Amazing view','1e4d1.png'],['Family dinners','78617.png']];
// Fictional restaurant fixtures for the clickable prototype.
const restaurants = [
 {name:'Nordic Table',depositRequired:true,cancellationHours:2,photo:'6f06a.png',cuisine:'Modern European, Fusion',rating:'8,6',price:60,distance:'0.9',times:['14:00','17:00','18:00','19:30']},
 {name:'Canal & Co.',photo:'venue-1.jpg',cuisine:'Dutch, Seasonal',rating:'9,1',price:38,distance:'0.4',times:['12:30','15:00','18:30','20:00']},
 {name:'Casa Oliva',photo:'venue-4.jpg',cuisine:'Italian, Mediterranean',rating:'8,8',price:42,distance:'1.2',times:['13:00','17:30','19:00','20:30']},
 {name:'Garden Room',photo:'venue-6.jpg',cuisine:'Vegetarian, European',rating:'9,3',price:35,distance:'0.7',times:['12:00','14:30','18:00','19:00']},
 {name:'Maison Amber',depositRequired:true,cancellationHours:4,photo:'venue-2.jpg',cuisine:'French, Contemporary',rating:'8,9',price:55,distance:'1.8',times:['13:30','17:00','19:30','21:00']},
 {name:'Sunday Kitchen',photo:'venue-8.jpg',cuisine:'European, Brunch',rating:'8,7',price:28,distance:'0.6',times:['10:00','11:30','13:00','14:30']},
 {name:'Blue Hour',photo:'venue-7.jpg',cuisine:'Seafood, Mediterranean',rating:'9,2',price:48,distance:'2.1',times:['16:00','18:00','19:30','21:00']},
 {name:'Atlantic Empire',photo:'venue-5.jpg',cuisine:'Italian, Spanish',rating:'8,5',price:35,distance:'1.5',times:['12:30','16:30','18:30','20:00']}
];
// Authorized demo galleries: keep each cover, reuse existing prototype photographs.
restaurants.forEach((restaurant,index)=>{
  restaurant.photos=[restaurant.photo,`real-restaurant-${index+1}.jpg`,`real-restaurant-${(index+1)%8+1}.jpg`];
  // Use the reserved, nonworking 555-0100–0199 range for prototype contacts.
  restaurant.bookingPhone={display:`+1 202 555 ${String(100+index).padStart(4,'0')}`,demo:true};
});
const categoryRestaurants = [[1,2,5,7],popularRestaurantIds,[3,6,1,7],[4,2,7,5],[6,7,3,0],[5,2,1,3]];
const read = key => {try{return localStorage.getItem('abordio-'+key)}catch{return null}};
const save = (key,val) => {try{localStorage.setItem('abordio-'+key,val)}catch{}};
export function createApp(root) {
  bindInputClear(root);
  installScrollbars(root);installPageBars(root);bindRestaurantPhotoCarousels(root);
  const productState=createProductState();
  const availableTimes=id=>availableTodayBookingTimes(restaurants[id],id,{city:cities.some(([name])=>name===city)?city:'Amsterdam',bookings:productState.bookings});
  const recovery=createBookingRecovery({changed:()=>queueMicrotask(renderRecoveryCard)});
  let city=read('city')||'Paris', timers=[], generation=0, previousFocus;
  const mode=new URLSearchParams(location.search).get('mode');
  root.innerHTML=`<main class="prototype ${mode==='mobile'?'mobile-mode':''} ${new URLSearchParams(location.search).get('frame')==='1'?'figma-frame':''}"><div class="phone"><div class="screen"></div><div class="modal-host"></div><div class="toast" role="status"></div><div class="screen-home-indicator" aria-hidden="true"><div class="indicator"></div></div></div></main>`;
  const screen=root.querySelector('.screen'), host=root.querySelector('.modal-host');
  const fit=()=>root.querySelector('.phone').style.zoom=(innerWidth>640&&mode!=='mobile')?Math.min(1,(innerHeight-32)/830):1; fit(); window.addEventListener('resize',fit);
  const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
  const status=(tone='dark')=>`<div class="status" data-tone="${tone}"><span>${img('7a8be.svg')}</span><i>${img('5ba8b.svg')}</i>${img('acb93.svg')}</div>`;
  const search=()=>`<button class="search-button" data-action="search">${img('b4dc7.svg')}<b>Find a restaurant or a city</b>${img('60fb5.svg')}</button>`;
  const favorites=new Set((()=>{try{const saved=accountRead('favorites',[]);return Array.isArray(saved)?saved.filter(i=>Number.isInteger(i)&&restaurants[i]):[]}catch{return []}})());
  let favoritesOpen=false, toastTimer, favoritesPosition;
  function setTab(active){screen.querySelectorAll('.tabs button').forEach(b=>{const selected=b.dataset.action===active;b.classList.toggle('active',selected);if(selected)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');if(b.dataset.action==='home')b.querySelector('img').src=asset(selected?'09c6c.svg':'68db9.svg');if(b.dataset.action==='search-tab')b.querySelector('img').src=asset(selected?'486ef.svg':'72111.svg');if(b.dataset.action==='favorites')b.querySelector('img').src=asset(selected?'3d43e.svg':'5aab1.svg')})}
  function renderFavorites(){const page=screen.querySelector('.favorites-page');if(!page)return;const scroll=page.querySelector('.favorites-scroll')?.scrollTop??favoritesPosition??0;page.innerHTML=`${status()}<div class="favorites-scroll ${favorites.size?'':'is-empty'}"><header class="flow-header" data-filter-context="favorites"><h1>Favorites</h1>${sortHeaderAction({button:'data-action="restaurant-sort" data-map-sort',label:'Sort favorites'})}</header>${favorites.size?`<div class="collection-results">${searchUI.results('favorites',[...favorites]).map(i=>card(i,city,null,false,true)).join('')||searchUI.empty('favorites')}</div>`:`<div class="favorites-empty"><div class="empty ds-placeholder">${img('c9a12.png','empty-illustration')}<div class="placeholder-copy"><h2>There are no selected restaurants yet</h2><p>Find your place in our selection</p></div><div class="placeholder-actions"><button data-action="collection" data-category="city">View the selection</button></div></div></div>`}</div>`;page.querySelector('.favorites-scroll').scrollTop=scroll}
  function openFavorites(){accountUI.destroy();closeSearch();hideToast();closeCollection();if(!favoritesOpen){favoritesOpen=true;const page=document.createElement('section');page.className='favorites-page';page.setAttribute('aria-label','Favorites');screen.appendChild(page)}screen.querySelector('.home-scroll').inert=true;screen.querySelector('.pinned-header').inert=true;setTab('favorites');renderFavorites()}
  function closeFavorites(){if(favoritesOpen)favoritesPosition=screen.querySelector('.favorites-scroll')?.scrollTop||0;favoritesOpen=false;screen.querySelector('.favorites-page')?.remove();screen.querySelector('.home-scroll').inert=false;const pinned=screen.querySelector('.pinned-header');pinned.inert=false;pinned.setAttribute('aria-hidden','false');setTab('home')}

  const card=(id,place=city,visit=null,plain=false,favorite=false,hideTimes=false)=>restaurantCard({
    restaurant:restaurants[id],id,city:place,liked:favorites.has(id),img,plain,visit,favorite,
    times:visit||hideTimes?[]:availableTimes(id)
  });
  const collection=(offset=0)=>`<section class="collection"><header><h2>In your city</h2><button data-action="collection" data-category="city">More ${img('2794a.svg')}</button></header>${[0,1,2,3].map(i=>card(i+offset)).join('')}</section>`;
  let collectionOrigin=null, collectionIds=[], searchOpen=false;
  const searchUI=createSearch({screen,host,restaurants,img,card,status,modal,close,toast,requestLocation:permission,getBookings:()=>productState.bookings,getQuery:key=>key==='collection'?collectionQuery():'',editVisit:value=>heroSearch.open(value),onChange:key=>{
    if(key==='favorites'&&favoritesOpen)renderFavorites();
    if(key==='collection')renderCollection();
  }});
  function closeSearch(){if(!searchOpen)return;searchOpen=false;searchUI.destroy();screen.querySelector('.home-scroll').inert=false;const pinned=screen.querySelector('.pinned-header');pinned.inert=pinned.getAttribute('aria-hidden')==='true'}
  function openSearch(options,recordHistory=true){const newFlow=!!options&&!history.state?.abordioHomeSearch;if(options&&recordHistory)history[newFlow?'pushState':'replaceState']({...history.state,abordioHomeSearch:options},'');accountUI.destroy();hideToast();closeCollection();closeFavorites();if(options&&searchOpen)closeSearch();if(!searchOpen){searchOpen=true;searchUI.open(options)}screen.querySelector('.home-scroll').inert=true;screen.querySelector('.pinned-header').inert=true;setTab('search-tab')}
  window.addEventListener('popstate',event=>{if(collectionMapButton&&!event.state?.abordioCollectionMap){restaurantUI.destroy();bookingUI.destroy();closeCollectionMap();return}if(event.state?.abordioCollectionMap){const button=screen.querySelector('[data-action=collection-map]');if(button)openCollectionMap(button,false);return}if(event.state?.abordioHomeSearch){openSearch(event.state.abordioHomeSearch,false)}else if(searchUI.isFlow){restaurantUI.destroy();bookingUI.destroy();heroSearch.destroy();close();closeSearch();setTab('home');screen.querySelector('.pinned-header .search-button')?.focus({preventScroll:true})}});
  const heroSearch=createHeroSearch({screen,host,restaurants,cities,img,status,modal,close,getCity:()=>city,onResults:details=>details.restaurant==null?openSearch(details):bookingUI.open(details)});
  const restaurantUI=createRestaurant({screen,restaurants,img,status,modal,close,host,getBookings:()=>productState.bookings,isFavorite:id=>favorites.has(id),canReview:id=>productState.canReview(id),getReview:id=>productState.review(id),onReview:(id,done)=>reviewsUI.compose(id,done),onAllReviews:id=>reviewsUI.list(id),onEdit:details=>startRestaurantBooking(details),onDetails:(details,done)=>heroSearch.editDetails(details,done),requestLocation:permission,onBook:details=>bookingUI.open(details),onViewReview:id=>reviewsUI.detail(id),onReviewActions:id=>reviewsUI.showReviewActions(id),onReviewPhoto:(photos,index)=>reviewsUI.photo(photos,index),subscribe:fn=>productState.subscribe(fn),toast});
  const openRestaurant=id=>restaurantUI.open({restaurant:id,city,date:'',time:'',guests:1,browse:true});
  const openVisitMap=(booking,container)=>restaurantUI.openMap({details:booking,container,backLabel:'Back to booking details'});
  const accountUI=createAccount({onMap:openVisitMap,isFavorite:id=>favorites.has(id),screen,status,img,restaurants,state:productState,toast,modal,close,host,openRestaurant,openReview:(id,done)=>reviewsUI.detail(id,done),openReviewPhoto:(photos,index)=>reviewsUI.photo(photos,index),editReview:(id,done,options)=>reviewsUI.compose(id,done,options),openReviewActions:id=>reviewsUI.showReviewActions(id),onExplore:()=>openSearch(),onBookings:()=>openAccount('bookings')});
  const reviewsUI=createReviews({onMap:openVisitMap,screen,status,img,restaurants,state:productState,toast,modal,close,host,ensureLogin:fn=>accountUI.ensureLogin(fn)});
  function startRestaurantBooking(value,options={}){const details={...value,source:'restaurant'};heroSearch.editDetails(details,chosen=>bookingUI.open(chosen),{submitLabel:'Choose a table',...options})}
  const bookingUI=createBooking({recovery,onMap:(booking,container,backLabel='Back to booking confirmation')=>restaurantUI.openMap({details:booking,container,backLabel}),onBooked:value=>{restoreHome();restaurantUI.open({...value,browse:true})},onHome:restoreHome,onSupport:()=>{restoreHome();openAccount('profile');accountUI.showSupport()},screen,status,img,restaurants,state:productState,toast,onBack:value=>value.source==='map-search'?undefined:value.source==='restaurant'?startRestaurantBooking(value):heroSearch.open(value),ensureLogin:fn=>accountUI.ensureLogin(fn),editDetails:(details,done)=>heroSearch.editDetails(details,done),modal,close,host,onBookings:id=>{restaurantUI.destroy();openAccount('bookings');accountUI.showBooking(id)}});
  const notificationsUI=createNotifications({onMap:openVisitMap,recovery,onRecovery:id=>{if(recovery.get()?.id!==id)return;notificationsUI.destroy();bookingUI.resume()},screen,status,img,restaurants,state:productState,toast,openRestaurant,openCollection,onReview:(id,done)=>productState.review(id)?reviewsUI.detail(id,done):reviewsUI.compose(id,done),onCancel:(id,done)=>accountUI.cancel(id,done),onBooking:id=>{notificationsUI.destroy();openAccount('bookings');accountUI.showBooking(id)},getCity:()=>city,collectionCover:category=>cats[Number(category)]?.[1]});
  function openAccount(which){closeSearch();closeCollection();closeFavorites();hideToast();accountUI.open(which);screen.querySelector('.home-scroll').inert=true;screen.querySelector('.pinned-header').inert=true;setTab(which==='profile'?'profile':'bookings');}

  function restoreHome(){restaurantUI.destroy();heroSearch.destroy();notificationsUI.destroy();accountUI.destroy();closeSearch();closeCollection();closeFavorites();setTab('home');renderRecoveryCard()}
  function renderRecoveryCard(){const slot=screen.querySelector('[data-recovery-slot]');if(!slot)return;const d=recovery.get(),state=recoveryCardState(d);if(!state){slot.innerHTML='';slot.dataset.key='';return}const r=restaurants[d.details.restaurant];if(!r)return;

      const key=[state,d.id,r.photo].join(':');
      if(slot.dataset.key!==key){
        slot.dataset.key=key;
        const card=BookingRecoveryCard({interactive:false,props:{state,imageUrl:asset(r.photo)}}).firstElementChild;
        card.classList.add('home-booking-recovery');
        card.querySelector('button').setAttribute('aria-label',`${state==='Awaiting payment'?'Pay deposit':'Continue booking'} · ${r.name}`);
        slot.replaceChildren(card);
      }
      const timer=slot.querySelector('[data-recovery-time]');if(timer){const left=recoveryRemaining(d);timer.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
  }
  let activeAccount=accountId(productState.user);
  productState.subscribe(()=>{refreshBookingTimes(true);const next=accountId(productState.user);if(next!==activeAccount){const wasGuest=activeAccount==='guest';activeAccount=next;if(!wasGuest){reviewsUI.destroy();bookingUI.destroy(false)}notificationsUI.destroy();favorites.clear();accountRead('favorites',[]).forEach(id=>favorites.add(id));screen.querySelectorAll('[data-action="favorite"]').forEach(button=>{const id=Number(button.dataset.id),liked=favorites.has(id);button.setAttribute('aria-pressed',String(liked));button.innerHTML=button.classList.contains('booking-summary-favorite')?bookingFavoriteIcon(liked):img(liked?'0d3ba.svg':'0a5d4.svg')});renderFavorites();renderRecoveryCard();}});
  let bookingMinute=-1;
  function refreshBookingTimes(force=false){const minute=Math.floor(Date.now()/60000);if(!force&&minute===bookingMinute)return;bookingMinute=minute;for(const list of screen.querySelectorAll('.restaurant:not(.restaurant-visit-result) .times')){const id=Number(list.closest('[data-restaurant]').dataset.restaurant),times=availableTimes(id);if([...list.querySelectorAll('[data-time]')].map(b=>b.dataset.time).join('|')!==times.join('|'))list.innerHTML=times.map(time=>restaurantTimeChip({time,restaurantId:id})).join('')}}
  function reconcile(){refreshBookingTimes();if(navigator.onLine&&productState.user&&!bookingUI.isOpen){recovery.resolve(productState);recovery.settleRefund()}renderRecoveryCard();notificationsUI.sync()}
  setInterval(reconcile,1000);window.addEventListener('focus',()=>{productState.sync();reconcile()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){productState.sync();reconcile()}});window.addEventListener('online',reconcile);window.addEventListener('offline',renderRecoveryCard);window.addEventListener('storage',e=>{if(e.key?.startsWith('abordio-')){productState.sync();reconcile()}});

  function filterContext(button){return button.closest('[data-filter-context]')?.dataset.filterContext||'search'}

  let collectionPrior=[],collectionKey,collectionMapButton,collectionMapScroll,collectionMapListRequested=false;
  const collectionPositions=new Map(),collectionVisits=new Map(),collectionQueries=new Map();
  const collectionQuery=()=>collectionQueries.get(collectionKey)||'';
  const currentCollectionVisit=()=>collectionVisits.get(collectionKey);
  function collectionCandidates(){
    const visit=currentCollectionVisit();
    return visit?collectionIds.filter(id=>bookableForVisit(restaurants[id],id,visit,productState.bookings)):collectionIds;
  }
  const collectionResults=()=>searchUI.results('collection',collectionCandidates(),collectionQuery());
  const collectionFilters=()=>searchUI.chips('collection');
  const collectionSummary=()=>visitSummary({city:currentCollectionVisit()?.city||city,visit:currentCollectionVisit(),img,collection:true});
  function renderCollection(){
    const page=screen.querySelector('.collection-page');
    if(!page)return;
    const scroller=page.querySelector('.collection-scroll');
    const scroll=scroller.scrollTop;
    const visit=currentCollectionVisit(),place=visit?.city||city,ids=collectionResults();
    const filters=page.querySelector('.map-filter-bar');
    const filterMarkup=collectionFilters();
    if(filters.outerHTML!==filterMarkup)filters.outerHTML=filterMarkup;
    page.querySelector('.collection-list h2').textContent=ids.length+' restaurant'+(ids.length===1?'':'s');
    page.querySelector('.collection-results').innerHTML=ids.map(id=>card(id,place,visit)).join('')||searchUI.empty('collection',!!collectionQuery());
    scroller.scrollTop=scroll;
  }
  function editCollectionVisit(){
    const initial=currentCollectionVisit()||{city,restaurant:null,date:'',time:'',guests:1};
    heroSearch.open(initial,{onSubmit:details=>{
      collectionVisits.set(collectionKey,details);
      renderCollection();
      screen.querySelector('.collection-visit-summary')?.focus({preventScroll:true});
    }});
  }
  async function shareCollection(button){
    const url=new URL(location.href);
    url.search='';
    url.hash='';
    url.searchParams.set('collection',collectionKey);
    const title=button.closest('.collection-page').getAttribute('aria-label');
    try{
      if(navigator.share){await navigator.share({title,url:url.href});return}
    }catch(error){if(error.name==='AbortError')return}
    try{await navigator.clipboard.writeText(url.href);toast('Link copied','success')}catch{toast('Could not copy the collection link','error')}
  }
  function restoreSharedCollection(){
    const key=new URLSearchParams(location.search).get('collection');
    if(!key||!/^([0-5]|city|limited)$/.test(key))return;
    const origin=screen.querySelector('[data-action="collection"][data-category="'+key+'"]');
    if(origin)openCollection(key,origin);
  }
  function openCollectionMap(button,recordHistory=true){
    if(collectionMapButton)return;
    collectionMapButton=button;
    collectionMapListRequested=false;
    const collection=button.closest('.collection-page');
    collectionMapScroll=captureScroll(collection);
    collection.inert=true;
    searchOpen=true;
    if(recordHistory)history.pushState({...history.state,abordioCollectionMap:true},'');
    const visit=currentCollectionVisit(),place=visit?.city||city;
    const matching=new Set(collectionResults());
    searchUI.open(null,{ids:collectionCandidates().filter(id=>matching.has(id)),city:place,visit,onSelect:id=>{
      restaurantUI.open({date:'',time:'',guests:1,...(visit?{...visit,source:'map-search'}:{}),restaurant:id,city:place,browse:true});
    }});
  }
  function closeCollectionMap(){
    if(!collectionMapButton)return;
    searchUI.destroy();
    searchOpen=false;
    const button=collectionMapButton;
    collectionMapButton=null;
    const collection=button.closest('.collection-page');
    collection.inert=false;
    restoreScroll(collection,collectionMapScroll);
    collectionMapScroll=null;
    if(collectionMapListRequested){
      const scroll=collection.querySelector('.collection-scroll');
      const list=collection.querySelector('.collection-list');
      const scale=scroll.getBoundingClientRect().width/scroll.clientWidth||1;
      const inset=parseFloat(getComputedStyle(list).scrollMarginBlockStart)||0;
      scroll.scrollTop+=(list.getBoundingClientRect().top-scroll.getBoundingClientRect().top)/scale-inset;
      list.querySelector('h2').focus({preventScroll:true});
    }else button.focus({preventScroll:true});
    collectionMapListRequested=false;
  }
  function openCollection(category,origin){
    if(screen.querySelector('.collection-page'))return;
    const isCity=category==='city',isLimited=category==='limited',popular=category==='1';
    const title=isCity?'In your city':isLimited?'Limited seats':popular?'Popular':cats[Number(category)][0];
    const ids=isCity?restaurants.map((_,i)=>i):isLimited?[7,4,6,0]:categoryRestaurants[Number(category)];
    const cover=popular?'collection-popular-cover.png':isCity?'81e6d.png':isLimited?'edefe.png':cats[Number(category)][1];
    collectionKey=category;collectionPrior=[...screen.children].map(n=>[n,n.inert]);
    collectionIds=ids;collectionOrigin=origin.matches('button')?origin:origin.querySelector('button');
    for(const child of screen.children)child.inert=true;
    const page=document.createElement('section');page.className='collection-page';page.setAttribute('aria-label',title);
    page.innerHTML=collectionPage({title,cover,video:cats[Number(category)]?.[2],popular,status,img,visitSummary:collectionSummary(),filters:collectionFilters()});
    screen.appendChild(page);
    bindRestaurantSearchInput(page.querySelector('.map-search-input'),{value:collectionQuery(),onChange:value=>{collectionQueries.set(collectionKey,value);renderCollection()}});
    renderCollection();restoreScroll(page,collectionPositions.get(collectionKey));page.querySelector('[data-action="collection-back"]').focus({preventScroll:true});
  }
  function closeCollection(){const page=screen.querySelector('.collection-page');if(!page)return;collectionPositions.set(collectionKey,captureScroll(page));page.remove();for(const [n,inert] of collectionPrior)if(n.isConnected)n.inert=inert;collectionPrior=[];collectionOrigin?.focus({preventScroll:true});collectionOrigin=null;}
  function loadCards(){const token=++generation;screen.querySelectorAll('.data-block').forEach((el,i)=>{el.classList.add('loading');el.setAttribute('aria-busy','true');later(()=>{if(token!==generation)return;el.classList.remove('loading');el.setAttribute('aria-busy','false')},1400+i*350)})}
  function home(){screen.innerHTML=`<div class="home-scroll"><div class="hero-media">${img('81e6d.png')}</div><div class="hero-photo">${status()}<nav class="home-nav"><button data-action="city">${img('8cc0b.svg')}<span class="city-label">${city}</span></button><button data-action="notifications" aria-label="Notifications">${img('../figma-mobile/06704.svg')}<sup hidden></sup></button></nav><h1>Book a table in Seatly</h1></div><div class="sticky-search" aria-hidden="true"></div><div class="home-body"><div data-recovery-slot></div><section class="categories data-block">${cats.map(([label,image],index)=>setCard({label,image,category:index,size:index<2?'M':'S'})).join('')}</section><div class="gift-wrap data-block"><div class="gift">${img('discount-calendar.png')}<b>10% discount on the first booking</b><button class="gift-trigger" data-action="discount" aria-label="10% discount on the first booking" aria-haspopup="dialog"></button></div></div><div class="data-block">${collection()}</div>${homeLimitedOffer(img)}<div class="data-block">${collection(4)}</div></div></div><div class="pinned-header" aria-hidden="false">${status()}${search()}</div><div data-bottom-bar-mount></div>`;
    const tabBar=TabBar({props:{type:'Tab Bar',buttonsStacked:false,background:true,shadow:true},interactive:false});
    tabBar.classList.add('tabs');
    screen.querySelector('[data-bottom-bar-mount]').replaceWith(tabBar);
    const heroSearch=screen.querySelector('.sticky-search');
    heroSearch.innerHTML=search();
    heroSearch.setAttribute('aria-hidden','false');
    const scroll=screen.querySelector('.home-scroll'), pinned=screen.querySelector('.pinned-header');
    let scheduled=false;
    const updateHeader=()=>{
      const anchor=screen.querySelector('.sticky-search');
      const dock=parseFloat(getComputedStyle(pinned).getPropertyValue('--search-dock-top'))||0;
      const distance=Math.max(0,anchor.offsetTop-scroll.scrollTop-dock);
      const raw=Math.max(0,Math.min(1,1-distance/140));
      const progress=raw**3*(raw*(raw*6-15)+10);
      screen.style.setProperty('--header-reveal',progress);
      pinned.style.setProperty('--search-offset',distance+'px');
      pinned.style.setProperty('--search-inset',(24*(1-progress))+'px');
      pinned.classList.toggle('is-docked',distance===0);
      pinned.inert=favoritesOpen||searchOpen||!!screen.querySelector('.collection-page');
      pinned.setAttribute('aria-hidden',String(pinned.inert));scheduled=false;
    };
    scroll.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateHeader)}},{passive:true});window.addEventListener('resize',()=>{if(scroll.isConnected)updateHeader()});updateHeader();loadCards();notificationsUI.sync();renderRecoveryCard();
  }
  function close(){host.innerHTML='';screen.inert=false;previousFocus?.focus({preventScroll:true});}
  function modal(html,cls='sheet',illustration){
    previousFocus=document.activeElement;screen.inert=true;
    host.innerHTML=`<div class="shade" data-dismiss="true"><section class="${cls}" role="dialog" aria-modal="true">${html}</section></div>`;
    const dialog=host.querySelector('[role=dialog]');
    if(!dialog.matches('.location-permission,.filter-sheet,.booking-details-sheet')){
      dialog.classList.add('standard-sheet');
      let handle=dialog.querySelector('.filter-handle,.handle,.discount-handle');
      if(!handle)handle=document.createElement('div');
      handle.classList.remove('handle','discount-handle');handle.classList.add('filter-handle');dialog.prepend(handle);
      handle.setAttribute('aria-hidden','true');
      // Bottom sheets use a title and actions; fullscreen navigation keeps Back.
      dialog.querySelectorAll('header').forEach(header=>{
        if(!header.querySelector('h1,h2'))return;
        header.querySelectorAll('button').forEach(button=>{
          if(button.querySelector('img[src$="/aea7e.svg"]')||button.dataset.topAction==='back')button.remove();
        });
      });
    }
    if(illustration)illustrateModal(dialog,illustration);
    centerSheetTitle(dialog);
    dialog.classList.toggle('indicator-only-sheet',dialog.classList.contains('standard-sheet')&&!dialog.querySelector('.notice-actions,.hero-time-actions,form>.primary,.payment-method-choices,.discount-content>button,footer,:scope>button.primary,:scope>button.hero-secondary'));
    if(dialog.classList.contains('indicator-only-sheet')){
      dialog.querySelectorAll(':scope>.hero-bottom,:scope>.modal-home-space').forEach(node=>node.remove());
    }else if(!dialog.querySelector('.indicator,.aura-action-bar')&&!dialog.classList.contains('location-permission'))dialog.insertAdjacentHTML('beforeend','<div class="modal-home-space" aria-hidden="true"></div>');
    host.querySelector('button, input')?.focus({preventScroll:dialog.classList.contains('standard-sheet')});
  }
  function discount(){modal(`<div class="discount-art"><span class="discount-handle"></span>${img('eeed2.svg','discount-glow glow-one')}${img('41fd6.svg','discount-glow glow-two')}${img('01829.svg','discount-glow glow-three')}${img('discount-calendar.png','discount-present')}</div><div class="discount-content"><div class="discount-copy"><h2 id="discount-title">10% discount on the first booking</h2><p id="discount-description">Choose a table, and we will apply the discount automatically when you pay the bill at the restaurant.</p></div><button data-action="close">Got it</button></div><div class="discount-bottom"><div class="indicator"></div></div>`,'discount-sheet');const dialog=host.querySelector('[role="dialog"]');dialog.setAttribute('aria-labelledby','discount-title');dialog.setAttribute('aria-describedby','discount-description');host.firstChild.classList.add('discount-shade');}
  function chooseCity(name){city=name;save('city',city);screen.querySelectorAll('.city-label,.card-city').forEach(el=>el.textContent=city);close();loadCards();toast(`City changed to ${city}`,'info')}
  function citySheet(){
    modal(`<div class="city-heading"><div class="city-input"><label><span>Choose a city</span><input type="text" role="searchbox" inputmode="search" aria-label="Choose a city" placeholder="Choose a city" autocomplete="off" spellcheck="false"></label><button class="input-clear" data-action="clear-city" aria-label="Clear city search" hidden>${img('3b564.svg')}</button></div></div><div class="city-list" aria-live="polite"></div>`,'sheet city-sheet');
    const list=host.querySelector('.city-list'),input=host.querySelector('input'),field=host.querySelector('.city-input'),clear=host.querySelector('.input-clear');
    const render=q=>{const query=q.trim().toLocaleLowerCase('nl');const found=cities.filter(([n])=>n.toLocaleLowerCase('nl').includes(query));list.classList.toggle('is-empty',found.length===0);
      list.innerHTML=found.length?cityListHeading()+found.map(([n,count])=>`<button class="city-row" data-city="${n}">${cityListRow(n,`${count} restaurants`)}</button>`).join(''):`<div class="empty ds-placeholder" data-figma-node="582:161">${img('2b9a7.png','empty-illustration')}<div class="placeholder-copy"><h2>City not found</h2><p>Check the spelling or try a nearby city.</p></div><div class="placeholder-actions"><button data-action="clear-city">Clear search</button></div></div>`;
    };
    let debounce;render('');
    input.addEventListener('input',()=>{clearTimeout(debounce);const q=input.value;field.classList.toggle('has-value',!!q);clear.hidden=!q;list.scrollTop=0;list.classList.remove('is-empty');list.innerHTML='<div class="city-skeleton"></div><div class="city-skeleton"></div><div class="city-skeleton"></div>';debounce=setTimeout(()=>{if(input.isConnected)render(q)},200)});
    clear.addEventListener('pointerdown',e=>e.preventDefault());
    input.focus();
  }
  let locationCallback=null;
  function permission(callback){
    locationCallback=typeof callback==='function'?callback:null;
    const {platform}=platformServices();
    modal(locationPermissionMarkup(platform,img),`location-permission ${platform}-permission`);
    const dialog=host.querySelector('.location-permission');
    dialog.setAttribute('aria-labelledby','location-permission-title');
    if(platform==='ios')dialog.setAttribute('aria-describedby','location-permission-description');
  }
  function acceptLocation(){const callback=locationCallback;locationCallback=null;if(callback){close();callback([52.3668,4.902])}else chooseCity('Amsterdam')}
  function hideToast(){clearTimeout(toastTimer);root.querySelector('.toast').classList.remove('visible');root.querySelector('.toast').inert=true}
  function openSavedReview(id){reviewsUI.destroy();restaurantUI.destroy();bookingUI.destroy();heroSearch.destroy();notificationsUI.destroy();close();openAccount('profile');accountUI.showReviews('mine');if(Number.isInteger(id)&&productState.review(id))reviewsUI.detail(id,()=>accountUI.showReviews('mine'))}
  function toast(message,kind='info',restaurant){
    clearTimeout(toastTimer)
    const el=root.querySelector('.toast'),link=kind==='favorite'||kind==='review'
    const type=link||kind==='welcome'?'Success':({success:'Success',error:'Error',warning:'Warning',info:'Info'}[kind]||'Info')
    el.className='toast'
    el.toggleAttribute('data-toast-link',link)
    el.setAttribute('role',type==='Error'?'alert':'status')
    el.setAttribute('aria-live',type==='Error'?'assertive':'polite')
    const component=createComponent('Toast',{props:{type,action:link?'Link':'Close'},label:message,width:'100%',
      ariaLabel:kind==='review'?'Open your saved review':kind==='favorite'?'Open Favorites':undefined,
      onClose:hideToast,onClick:hideToast})
    if(link){
      const button=component.querySelector('.aura-toast')
      button.dataset.action=kind==='review'?'profile-reviews':'favorites'
      if(kind==='review')button.dataset.reviewRestaurant=Number.isInteger(restaurant)?restaurant:''
    }
    el.replaceChildren(component)
    el.inert=false
    el.classList.add('visible')
    toastTimer=setTimeout(hideToast,4000)
  }
  function start(){timers.forEach(clearTimeout);timers=[];generation++;close();screen.classList.remove('scrolled');screen.style.setProperty('--header-reveal',0);if(root.classList.contains('fm-legacy')){home();restoreSharedCollection();return}screen.innerHTML=`<div class="splash">${status()}${img('70837.svg','splash-logo')}<div class="indicator"></div></div>`;later(()=>{home();restoreSharedCollection();if(!screen.querySelector('.collection-page')&&!read('permission')&&!recovery.get())later(permission,1100)},2200)}
  root.addEventListener('click',e=>{if(e.target.matches('[data-dismiss]')&&!host.querySelector('.location-permission')){close();return}const b=e.target.closest('[data-action],[data-city]');if(!b)return;if(b.dataset.city){chooseCity(b.dataset.city);return}switch(b.dataset.action){case'resume-booking':bookingUI.resume();break;case'profile':openAccount('profile');break;case'profile-reviews':openSavedReview(b.dataset.reviewRestaurant===''?null:Number(b.dataset.reviewRestaurant));break;case'bookings':openAccount('bookings');break;case'notifications':notificationsUI.open();break;case'restaurant':{const visit=b.closest('.search-page')?searchUI.visit:b.closest('.collection-page')?currentCollectionVisit():null;const details={restaurant:Number(b.dataset.id),city:b.closest('.restaurant')?.querySelector('.card-city')?.textContent||city,date:'',time:'',guests:1,browse:true,...(visit?{...visit,restaurant:Number(b.dataset.id),source:'map-search'}:{})};if(b.dataset.time){if(!visit&&!todayBookingTimes([b.dataset.time]).length){refreshBookingTimes(true);toast('This time is no longer available. Choose another time.','warning');break}startRestaurantBooking({...details,date:visit?.date||bookingToday(),time:b.dataset.time},{initialSection:'guests'})}else restaurantUI.open(details);break}case'discount':discount();break;case'collection':openCollection(b.dataset.category,b);break;case'collection-back':closeCollection();break;case'collection-visit':editCollectionVisit();break;case'collection-share':void shareCollection(b);break;case'collection-map':openCollectionMap(b);break;case'collection-map-list':collectionMapListRequested=true;history.back();break;case'collection-map-back':history.back();break;case'replay':save('permission','');save('city','');city='Paris';start();break;case'city':citySheet();break;case'close':close();break;case'locate':permission();break;case'allow':save('permission','allowed');acceptLocation();break;case'allow-once':acceptLocation();break;case'deny':save('permission','denied');locationCallback=null;close();break;case'clear-city':host.querySelector('input').value='';host.querySelector('input').dispatchEvent(new Event('input'));host.querySelector('input').focus();break;case'home-search-back':if(searchUI.isFlow)history.back();break;case'search-tab':openSearch();break;case'restaurant-sort':searchUI.openSort(filterContext(b));break;case'filters':{const key=filterContext(b);searchUI.openFilters(key,key==='collection'?collectionCandidates():undefined,b.dataset.focus==='price');break}case'filter-clear':{const key=filterContext(b);if(key==='collection'&&collectionQuery()){const input=screen.querySelector('.collection-page .map-search-input input');input.value='';input.dispatchEvent(new Event('input'));input.focus()}else searchUI.reset(key);break}case'favorites':openFavorites();break;case'home':accountUI.destroy();closeSearch();closeCollection();closeFavorites();break;case'favorite':{const id=Number(b.dataset.id),liked=!favorites.has(id),next=new Set(favorites);if(liked)next.add(id);else next.delete(id);try{accountWrite('favorites',[...next])}catch{toast('Your favorites could not be updated. Please try again.','error');break}if(liked)favorites.add(id);else favorites.delete(id);screen.querySelectorAll(`[data-action="favorite"][data-id="${id}"]`).forEach(button=>{button.setAttribute('aria-pressed',String(liked));button.setAttribute('aria-label',`${liked?'Remove':'Add'} ${restaurants[id].name} ${liked?'from':'to'} favorites`);button.innerHTML=button.classList.contains('booking-summary-favorite')?bookingFavoriteIcon(liked):img(liked?'0d3ba.svg':'0a5d4.svg')});if(favoritesOpen)renderFavorites();if(searchOpen)searchUI.refresh();toast(liked?'Restaurant added to Favorites':'Removed from favorites',liked?'favorite':'success');break}case'search':heroSearch.open();break;case'scope':toast('This feature is currently unavailable.','warning');break;}});
  root.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=link][data-action=restaurant]')){e.preventDefault();e.target.click();return}if(e.key==='Escape'){if(accountUI.isAuthOpen)accountUI.closeAuth();else if(host.firstChild)close();else if(reviewsUI.isOpen)reviewsUI.back();else if(bookingUI.isOpen)bookingUI.destroy();else if(heroSearch.isOpen)heroSearch.destroy();else if(restaurantUI.isOpen)restaurantUI.destroy();else if(collectionMapButton)history.back();else if(screen.querySelector('.collection-page'))closeCollection();else if(notificationsUI.isOpen)notificationsUI.back();}if(e.key==='Tab'&&host.firstChild){const nodes=[...host.querySelectorAll('button:not(:disabled),input,textarea,select,a')];if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0]?.focus()}}});start();return {state:productState,recovery,booking:bookingUI,account:accountUI,reviews:reviewsUI,home:restoreHome};
}
import {restaurantCard} from './components/aura/restaurant-card-runtime.js';
