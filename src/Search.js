import {restaurantSearchInput,bindRestaurantSearchInput} from './components/aura/restaurant-search-input.js';
import {collectionMapListBar,restaurantMapPinPreview} from './components/aura/collection-page.js';
import {fullScreenMapChrome,fullScreenMapControls} from './components/aura/full-screen-map.js';
import {visitSummary} from './components/aura/visit-summary.js';
import {listItem} from './components/aura/list-item.js';
import {mapFilterBar} from './components/aura/map-filter-bar.js';
import {sortOptionsMarkup,sortRadioList} from './components/aura/sort-controls.js';
import {mapPinMarkup} from './components/aura/map-pin-markup.js';
import {showLocation} from './map-location.js';
import {restaurantSearchEmpty} from './components/aura/restaurant-search-empty.js';
import {captureScroll,restoreScroll} from './scroll-memory.js';
import {syncMapSheetPreview} from './map-sheet-preview.js';
import {defaultFilters,filterSelection,matchingIds,searchLocation,bookableForVisit,cityCenters,sortRestaurantIds} from './search-data.js';

const mapSortOptions=[
  ['popular','Popular'],
  ['price','Lowest price'],['price-high','Highest price'],
  ['rating','Highest rated'],['rating-low','Lowest rated']
];
const cuisineOptions=['Italian','Dutch','European','French','Mediterranean','Vegetarian','Seafood','Brunch'];
const showRestaurants='Show restaurants';

let leafletPromise;
export function loadLeaflet(){
  if(window.L)return Promise.resolve(window.L);
  if(!leafletPromise)leafletPromise=new Promise((resolve,reject)=>{
    const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./vendor/leaflet/leaflet.css',import.meta.url).href;document.head.append(css);
    const js=document.createElement('script');js.src=new URL('./vendor/leaflet/leaflet.js',import.meta.url).href;
    js.onload=()=>resolve(window.L);js.onerror=()=>{js.remove();leafletPromise=null;reject(new Error('Map unavailable'))};document.head.append(js);
  });
  return leafletPromise;
}

export function createSearch({screen,host,restaurants,img,card,status,modal,close,toast,requestLocation,onChange,getBookings,editVisit,getQuery=()=>''}){
  const states=new Map();
  const sortModes=new Map();
  const savedViews=new Map();
  let map,markers,page,reservation=null,collectionMap=null,query='',selected=[],selectionScroll=0,sequence=0,resizeObserver,previewObserver;
  let filterBarMarkup='';
  const all=()=>collectionMap?.ids??restaurants.map((_,i)=>i);
  const state=key=>{if(!states.has(key))states.set(key,defaultFilters());return states.get(key)};
  const visitIds=ids=>reservation?ids.filter(i=>bookableForVisit(restaurants[i],i,reservation,getBookings())):ids;
  const defaultSort=key=>key==='favorites'?'saved':'popular';
  const sortFor=key=>sortModes.get(key)??defaultSort(key);
  const results=(key,ids=all(),q='')=>{
    if(key==='favorites')return sortRestaurantIds(ids,restaurants,sortFor(key));
    const matches=matchingIds(key==='search'?visitIds(ids):ids,restaurants,state(key),q);
    return key==='search'?matches:sortRestaurantIds(matches,restaurants,sortFor(key));
  };
  const chips=key=>mapFilterBar({filters:state(key),sort:sortFor(key),defaultSort:defaultSort(key),context:key,img});
  const focusControl=(key,selector)=>screen.querySelector(`[data-filter-context="${key}"] ${selector}`)?.focus({preventScroll:true});
  const searchPlaceholder=options=>restaurantSearchEmpty({img,...options});
  const empty=(key,hasQuery=false)=>searchPlaceholder({
    description:hasQuery?'Check the spelling or try another name.':'Try changing your filters to see more restaurants.',
    action:`<button data-action="filter-clear" data-filter-context="${key}">${hasQuery?'Clear search':'Reset filters'}</button>`,
  });
  function notify(key,fit=true){if(key==='search')refresh(fit);onChange(key)}
  function reset(key){if(key==='search'&&query){query='';const input=page?.querySelector('input');if(input){input.value='';input.dispatchEvent(new Event('input'))}return}states.set(key,defaultFilters());notify(key)}
  function openSort(key){
    const options=key==='favorites'?[['saved','Saved order'],...mapSortOptions.slice(1)]:mapSortOptions;
    modal(sortOptionsMarkup({options,selected:sortFor(key),img}),'booking-option-sheet');
    host.querySelector('[role="dialog"]').setAttribute('aria-labelledby','sort-dialog-heading');
    host.querySelectorAll('[name="map-sort"]').forEach(input=>input.onchange=()=>{
      sortModes.set(key,input.value);
      close();
      if(key==='search')refresh();
      onChange(key);
      focusControl(key,'[data-map-sort]');
    });
  }
  function openFilters(key,ids=all(),focusPrice=false){
    const initial=state(key);
    const initialSort=sortFor(key);
    const sortLabel=sort=>mapSortOptions.find(([value])=>value===sort)?.[1];
    let draft={...initial};
    let draftSort=initialSort;
    const filtersChanged=()=>JSON.stringify(draft)!==JSON.stringify(initial);
    const switches=[
      ['only','Only restaurants'],
      ...(key!=='search'||!reservation?[['tomorrow','Tomorrow']]:[]),
      ['open','Open now'],['continuous','No evening breaks'],['late','Works until late']
    ];
    const matchingCount=filters=>matchingIds(key==='search'?visitIds(ids):ids,restaurants,filters,key==='search'?query:getQuery(key)).length;
    function applyFilters(){
      states.set(key,draft);
      sortModes.set(key,draftSort);
      close();
      notify(key,filtersChanged());
      focusControl(key,'[data-action="filters"]');
    }
    const select=(name,label,items,value)=>{
      const values=filterSelection(value),serialized=values.join('|');
      return `<div class="filter-field">${listItem({title:label,leading:false,chevron:false,instance:'filter-heading'})}<div class="ds-select" data-select="${name}"><input type="hidden" name="${name}" value="${serialized}"><button type="button" class="ds-select-trigger ${values.length?'filled':''}" aria-label="${label}" aria-haspopup="dialog"><span>${values.join(', ')||'Any'}</span>${img('99f13.svg')}</button><button type="button" class="filter-category-clear" aria-label="Clear ${label}" hidden>Clear</button><div class="ds-select-options" role="listbox" aria-label="${label}" hidden>${['',...items].map(v=>`<button type="button" role="option" aria-selected="${values.includes(v)}" data-option="${v}">${v||'Any'}</button>`).join('')}</div></div></div>`;
    };
    function content(){
      const sort=`<button type="button" class="filter-sort" aria-haspopup="dialog" aria-labelledby="filter-sort-heading filter-sort-value"><span class="filter-sort-copy"><span id="filter-sort-heading">Sort by</span><span id="filter-sort-value" class="filter-sort-value">${sortLabel(draftSort)}</span></span>${img('99f13.svg')}</button>`;
      const price=`<fieldset><legend>Price, €</legend><div class="price-fields"><input name="min" aria-label="Price from" placeholder="From" type="number" min="0" step="any" inputmode="decimal" value="${draft.min}"><input name="max" aria-label="Price to" placeholder="To" type="number" min="0" step="any" inputmode="decimal" value="${draft.max}"></div><p class="price-error" hidden>Maximum price must be at least the minimum.</p></fieldset>`;
      const cuisine=select('cuisine','Cuisine',cuisineOptions,draft.cuisine);
      const rating=`<fieldset><legend>Rating</legend><div class="rating-options">${[6,7,8,9].map(n=>`<button type="button" data-rating="${n}" aria-pressed="${draft.rating===n}">${n}+</button>`).join('')}</div></fieldset>`;
      const details=select('feature','Features',['Pet friendly','Terrace','Accessible'],draft.feature);
      const area=select('area','City area',['Center','East','South'],draft.area);
      const hours=`<div class="filter-switches">${switches.map(([key,label])=>`<label><span>${label}</span><input type="checkbox" role="switch" name="${key}" ${draft[key]?'checked':''}><span class="switch-art">${img('26c17.svg','off')}${img('2267d.svg','on')}${img('71f4e.svg','switch-thumb')}</span></label>`).join('')}</div>`;
      return `${status()}<header class="filter-title"><button data-action="close" aria-label="Close filters">${img('aea7e.svg')}</button><h2 id="restaurant-refine-heading">Filters and sorting</h2><button class="aura-top-bar__text-action" data-filter-reset>Reset</button></header><form class="filter-form"><div class="filter-fields" data-overlay-scrollbar><section class="filter-sort-section" aria-labelledby="filter-sort-heading">${sort}</section><section class="filter-options-section" aria-labelledby="filter-options-heading"><h3 id="filter-options-heading">Filters</h3>${price}${cuisine}${details}${area}${rating}${hours}</section></div><footer class="filter-footer"><button type="submit" class="filter-apply"></button><div class="indicator"></div></footer></form>`;
    }
    modal(content(),'filter-sheet');
    host.querySelector('[role="dialog"]').setAttribute('aria-labelledby','restaurant-refine-heading');
    const form=host.querySelector('form');
    const collapseSelect=box=>{box.querySelector('.ds-select-options').hidden=true;box.querySelector('.ds-select-trigger').setAttribute('aria-expanded','false')};
    form.querySelectorAll('.ds-select').forEach(box=>{
      const trigger=box.querySelector('button'),list=box.querySelector('[role="listbox"]'),input=box.querySelector('input');
      trigger.onclick=()=>{const open=list.hidden;form.querySelectorAll('.ds-select').forEach(collapseSelect);list.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open)list.querySelector('[aria-selected="true"]').focus({preventScroll:true})};
      list.onclick=e=>{const option=e.target.closest('[data-option]');if(!option)return;input.value=option.dataset.option;syncSelects();collapseSelect(box);trigger.focus({preventScroll:true});update()};
      box.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();collapseSelect(box);trigger.focus({preventScroll:true})}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();if(list.hidden){trigger.click();return}const options=[...list.children],index=options.indexOf(document.activeElement);options[e.key==='Home'?0:e.key==='End'?options.length-1:Math.max(0,Math.min(options.length-1,index+(e.key==='ArrowDown'?1:-1)))].focus({preventScroll:true})}};
      box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))collapseSelect(box)});
    });
    function openChoicePage(trigger,label,body){
      const parent=host.querySelector('.filter-sheet');
      const overlay=document.createElement('section');
      overlay.className='filter-subpage';
      overlay.setAttribute('role','dialog');
      overlay.setAttribute('aria-labelledby','filter-choice-heading');
      overlay.innerHTML=`${status()}<header class="filter-title"><button type="button" data-choice-back aria-label="Back to filters">${img('aea7e.svg')}</button><h2 id="filter-choice-heading" tabindex="-1">${label}</h2><button type="button" class="aura-top-bar__text-action" data-choice-reset>Reset</button></header>${body}<footer class="filter-choice-footer"><button type="button" class="primary" data-choice-apply>Apply</button><div class="hero-bottom"><div class="indicator"></div></div></footer>`;
      for(const child of parent.children)child.inert=true;
      parent.append(overlay);
      const dismiss=()=>{
        overlay.remove();
        for(const child of parent.children)child.inert=false;
        trigger.focus({preventScroll:true});
      };
      overlay.querySelector('[data-choice-back]').onclick=dismiss;
      overlay.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dismiss()}};
      overlay.querySelector('h2').focus({preventScroll:true});
      return {overlay,dismiss};
    }
    const sortTrigger=form.querySelector('.filter-sort');
    sortTrigger.onclick=()=>{
      const list=sortRadioList({options:mapSortOptions,selected:draftSort,img,name:'filter-sort',labelledBy:'filter-choice-heading'});
      const {overlay,dismiss}=openChoicePage(sortTrigger,'Sort by',`<div class="filter-choice-list filter-sort-list" data-overlay-scrollbar>${list}</div>`);
      const apply=overlay.querySelector('[data-choice-apply]');
      const checked=()=>overlay.querySelector('[name="filter-sort"]:checked');
      const paint=()=>{apply.disabled=checked().value===draftSort};
      overlay.onchange=paint;
      overlay.querySelector('[data-choice-reset]').onclick=()=>{
        overlay.querySelector(`[name="filter-sort"][value="${defaultSort(key)}"]`).checked=true;
        paint();
      };
      apply.onclick=()=>{draftSort=checked().value;update();dismiss()};
      paint();
    };
    function openFilterChoices(box){
      const input=box.querySelector('input');
      const label=box.querySelector('.ds-select-trigger').getAttribute('aria-label');
      const choices=[...box.querySelectorAll('[data-option]')].map(option=>option.dataset.option).filter(Boolean);
      const initialSelection=new Set(filterSelection(input.value));
      const selected=new Set(initialSelection);
      const body=`<label class="filter-choice-search">${img('72111.svg')}<input type="search" aria-label="Search ${label}" placeholder="Search"></label><div class="filter-choice-list">${choices.map(value=>`<label data-choice-label>${listItem({title:value,size:'S',leading:false,instance:'filter-choice',trailingHTML:`<input type="checkbox" value="${value}" ${selected.has(value)?'checked':''}>`})}</label>`).join('')}</div>`;
      const {overlay,dismiss}=openChoicePage(box.querySelector('button'),label,body);
      const paint=()=>{
        overlay.querySelectorAll('[data-choice-label] input').forEach(i=>i.checked=selected.has(i.value));
        const unchanged=selected.size===initialSelection.size&&[...selected].every(value=>initialSelection.has(value));
        const action=overlay.querySelector('[data-choice-apply]');
        action.disabled=unchanged;
      };
      overlay.querySelectorAll('[data-choice-label] input').forEach(i=>i.onchange=()=>{if(i.checked)selected.add(i.value);else selected.delete(i.value);paint()});
      overlay.querySelector('[data-choice-reset]').onclick=()=>{selected.clear();paint()};
      overlay.querySelector('input[type=search]').oninput=e=>overlay.querySelectorAll('[data-choice-label]').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()));
      overlay.querySelector('[data-choice-apply]').onclick=()=>{
        input.value=[...selected].join('|');syncSelects();update();dismiss();
      };
      paint();
    }
    form.querySelectorAll('.ds-select').forEach(box=>{
      const trigger=box.querySelector('.ds-select-trigger');
      trigger.onclick=()=>openFilterChoices(box);
      box.querySelector('.filter-category-clear').onclick=()=>{
        box.querySelector('input').value='';
        syncSelects();
        update();
        trigger.focus({preventScroll:true});
      };
      box.closest('.filter-field').querySelector('.list-item-title').insertAdjacentHTML('beforeend',
        '<span class="filter-selection-count" aria-hidden="true" hidden></span>');
    });
    function syncSelects(){
      for(const box of form.querySelectorAll('.ds-select')){
        const values=filterSelection(box.querySelector('input').value);
        const trigger=box.querySelector('button');
        const count=box.closest('.filter-field').querySelector('.filter-selection-count');
        count.hidden=values.length===0;
        box.querySelector('.filter-category-clear').hidden=values.length===0;
        count.textContent=` • ${values.length}`;
        if(values.length)trigger.setAttribute('aria-description',`${values.length} selected`);
        else trigger.removeAttribute('aria-description');
        trigger.querySelector('span').textContent=values.join(', ')||'Any';
        trigger.classList.toggle('filled',values.length>0);
        box.querySelectorAll('[data-option]').forEach(option=>option.setAttribute('aria-selected',String(values.includes(option.dataset.option))));
      }
    }
    syncSelects();
    function update(){
      const data=new FormData(form);
      form.querySelector('.filter-sort-value').textContent=sortLabel(draftSort);
      for(const field of ['min','max'])if(data.has(field))draft[field]=String(data.get(field));
      for(const field of ['cuisine','feature','area'])if(data.has(field))draft[field]=filterSelection(data.get(field));
      for(const [field] of switches)draft[field]=data.has(field);
      if(draft.open)draft.tomorrow=false;
      const invalid=draft.min!==''&&Number(draft.min)<0||draft.max!==''&&Number(draft.max)<0||
        draft.min!==''&&draft.max!==''&&Number(draft.min)>Number(draft.max);
      const priceError=form.querySelector('.price-error');
      if(priceError)priceError.hidden=!invalid;
      const count=invalid?0:matchingCount(draft);
      const apply=form.querySelector('.filter-apply');
      const selected=Object.values(draft).some(value=>Array.isArray(value)?value.length>0:!!value);
      apply.textContent=selected||filtersChanged()||draftSort!==initialSort?showRestaurants:'Close';
      apply.disabled=invalid||(selected&&count===0);
      form.querySelectorAll('[data-rating]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rating)===draft.rating)));
    }
    form.addEventListener('input',update);form.addEventListener('change',update);
    form.addEventListener('click',e=>{const b=e.target.closest('[data-rating]');if(b){draft.rating=draft.rating===Number(b.dataset.rating)?0:Number(b.dataset.rating);update()}});
    host.querySelector('[data-filter-reset]').onclick=()=>{
      draft=defaultFilters();
      draftSort=defaultSort(key);
      form.querySelectorAll('input').forEach(input=>{
        if(input.type==='checkbox')input.checked=false;
        else input.value='';
      });
      syncSelects();form.querySelectorAll('.ds-select').forEach(collapseSelect);update();
    };
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!form.querySelector('.filter-apply').disabled)applyFilters();
    });
    update();
    if(focusPrice)form.querySelector('[name="min"]').focus();
  }
  let expandedSelection=new Set();
  function expandSelectedGroup(){
    if(!map||selected.length<2||selected.every(id=>expandedSelection.has(id)))return;
    expandedSelection=new Set(selected);
    const bounds=window.L.latLngBounds(selected.map(id=>{const {lat,lng}=locationFor(id);return [lat,lng]}));
    map.fitBounds(bounds,{paddingTopLeft:[64,160],paddingBottomRight:[64,160],maxZoom:17,animate:false});
    refresh();
  }
  function setSheet(mode){
    if(!page||collectionMap)return;
    page.dataset.sheet=mode;
    syncMapSheetPreview(page);
    if(mode!=='full')expandSelectedGroup();
  }

  const locationFor=id=>searchLocation(id,reservation?.city??collectionMap?.city);
  const mapResults=()=>collectionMap?matchingIds(all(),restaurants,defaultFilters(),query):results('search',all(),query);
  function selectRestaurants(ids){
    const list=page.querySelector('.map-sheet-scroll');
    if(!selected.length)selectionScroll=list.scrollTop;
    expandedSelection=new Set();
    selected=ids;
    setSheet(ids.length>1?'full':'half');
    refresh();
    if(ids.length===1){
      if(page.dataset.previewCards==='0')setSheet('full');
      keepSelectedPinVisible(ids[0],page.querySelector('.map-sheet'));
    }
    list.scrollTop=0;
  }
  function clearSelection(){
    if(!selected.length)return false;
    selected=[];
    setSheet('half');
    refresh();
    page.querySelector('.map-sheet-scroll').scrollTop=selectionScroll;
    return true;
  }
  function refresh(fit=false){
    if(!page)return;
    const ids=mapResults();
    if(collectionMap){
      if(fit&&map&&ids.length)map.fitBounds(ids.map(i=>[locationFor(i).lat,locationFor(i).lng]),{paddingTopLeft:[32,104],paddingBottomRight:[64,110],maxZoom:16,animate:false});
      renderMarkers(ids);
      return;
    }
    const scroll=captureScroll(page);
    if(fit&&page.dataset.sheet==='full'){page.dataset.sheet='half';map?.invalidateSize({pan:false});}
    const markup=chips('search');
    if(markup!==filterBarMarkup){
      page.querySelector('.map-filter-slot').innerHTML=markup;
      filterBarMarkup=markup;
    }
    if(fit)selected=[];
    if(fit&&map&&ids.length)map.fitBounds(ids.map(i=>[locationFor(i).lat,locationFor(i).lng]),{paddingTopLeft:[48,170],paddingBottomRight:[48,48],maxZoom:16,animate:false});
    const bounds=map?.getBounds();
    const visible=bounds?ids.filter(i=>{const {lat,lng}=locationFor(i);return bounds.contains([lat,lng])}):ids;
    selected=selected.filter(i=>ids.includes(i));
    const shown=sortRestaurantIds(selected.length?selected:visible,restaurants,sortFor('search'));
    page.querySelector('.map-result-count').textContent=`${shown.length} restaurant${shown.length===1?'':'s'}`;
    page.dataset.single=String(shown.length<=1);
    page.dataset.selection=selected.length>1?'group':selected.length?'single':'none';
    const back=page.querySelector('.map-flow-back');
    back.hidden=!reservation&&selected.length!==1;
    back.setAttribute('aria-label',reservation?'Back to Home':'Clear restaurant selection');
    const list=page.querySelector('.map-result-list');
    if(shown.length)list.innerHTML=shown.map(i=>card(i,reservation?.city||'Amsterdam',reservation,false,false,page.dataset.navigation==='flow')).join('');
    else if(reservation)list.innerHTML=searchPlaceholder({title:'No restaurants available',description:'Try another city, date, time or group size.',action:'<button type="button" class="primary" data-edit-visit>Change search</button>'});
    else if(ids.length)list.innerHTML=searchPlaceholder({action:'<button type="button" class="map-reset-view">Show all restaurants on map</button>'});
    else list.innerHTML=empty('search',!!query);
    page.querySelector('.map-sheet').classList.toggle('empty-results',!shown.length);
    page.dataset.emptyVisit=String(!!reservation&&!shown.length);
    syncMapSheetPreview(page);
    const listToggle=page.querySelector('.map-list-toggle');
    if(reservation&&!shown.length)listToggle.setAttribute('aria-label','Expand or collapse restaurant list');
    else listToggle.removeAttribute('aria-label');
    renderMarkers(ids);
    if(!fit)restoreScroll(page,scroll);
  }
  function setCollectionPin(id){
    if(selected[0]===id)return;
    selected=id===undefined?[]:[id];
    renderPinPreview(id);
    renderMarkers(mapResults());
    if(id!==undefined)keepSelectedPinVisible(id,page.querySelector('.collection-pin-preview'));
  }
  function keepSelectedPinVisible(id,panel){
    if(!map)return;
    const viewport=map.getContainer();
    const bounds=viewport.getBoundingClientRect();
    const scale=bounds.width/viewport.clientWidth||1;
    const lastVisibleY=(panel.getBoundingClientRect().top-bounds.top)/scale-20;
    const headerEdge=page.querySelector('header').offsetHeight;
    const {lat,lng}=locationFor(id);
    const point=map.latLngToContainerPoint([lat,lng]);
    if(lastVisibleY>headerEdge+12&&point.y>lastVisibleY){
      map.panBy([0,Math.ceil(point.y-lastVisibleY)],{animate:false});
    }
  }
  function renderPinPreview(id){
    const preview=page.querySelector('.collection-pin-preview');
    if(id===undefined){
      preview.hidden=true;
      delete preview.dataset.id;
      preview.replaceChildren();
      return;
    }
    const city=collectionMap.city??'Amsterdam';
    if(id===Number(preview.dataset.id)&&city===preview.dataset.cityLabel)return;
    const restaurant=restaurants[id];
    preview.dataset.id=String(id);
    preview.dataset.cityLabel=city;
    preview.hidden=false;
    preview.innerHTML=restaurantMapPinPreview(restaurant,city,img);
    preview.setAttribute('aria-label',`Open ${restaurant.name}, rating ${restaurant.rating}`);
  }
  function renderMarkers(ids){
    if(!map||!markers)return;markers.clearLayers();const L=window.L,zoom=map.getZoom();
    const groups=[];
    for(const i of ids){const d=locationFor(i),point=map.latLngToLayerPoint([d.lat,d.lng]);const separate=expandedSelection.has(i);const group=groups.find(g=>g.separate===separate&&point.distanceTo(g.point)<(zoom>=17?66:82));if(group)group.ids.push(i);else groups.push({point,ids:[i],separate})}
    groups.forEach(group=>{
      const d=locationFor(group.ids[0]),expanded=group.separate||zoom>=17;
      const size=expanded?52:zoom>=16?44:32;
      const tiles=expanded?group.ids:[group.ids.find(i=>selected.includes(i))??group.ids[0]],columns=Math.min(3,tiles.length),width=expanded?columns*72:88;
      const html=`<div class="map-pin-group ${expanded?'expanded':''}" style="grid-template-columns:repeat(${columns},${expanded?72:88}px)">${tiles.map(i=>`<button class="map-pin ${selected.includes(i)?'selected':''} ${!expanded&&group.ids.length>1?'stacked':''}" data-map-id="${i}" aria-pressed="${selected.includes(i)}" aria-label="${restaurants[i].name}${!expanded&&group.ids.length>1?', '+group.ids.length+' restaurants':''}">${mapPinMarkup({size,state:selected.includes(i)?'Selected':'Default',name:restaurants[i].name,number:'+'+(group.ids.length-1),numbers:!expanded&&group.ids.length>1,stacked:!expanded&&group.ids.length>1,width:expanded?72:88,imageHTML:img(restaurants[i].photo)})}</button>`).join('')}</div>`;
      const height=expanded?Math.ceil(tiles.length/3)*84-8:size+8+(group.ids.length>1&&size!==52?32:16);
      const marker=L.marker([d.lat,d.lng],{icon:L.divIcon({className:'restaurant-map-marker',html,iconSize:[width,height],iconAnchor:[width/2,size/2]}),keyboard:false}).addTo(markers);
      marker.getElement().querySelectorAll('button').forEach(button=>{button.onclick=e=>{
        e.stopPropagation();
        const stacked=!expanded&&group.ids.length>1;
        const id=Number(button.dataset.mapId);
        const restoreFocus=document.activeElement===button;
        if(collectionMap){
          if(stacked&&!selected.includes(id)){
            setCollectionPin();
            map.setView([d.lat,d.lng],Math.max(17,zoom+1));
          }else{
            setCollectionPin(selected.includes(id)?undefined:id);
            if(restoreFocus)page.querySelector(`[data-map-id="${id}"]`)?.focus({preventScroll:true});
          }
          return;
        }
        if(selected.includes(id)){
          if(stacked||selected.length===1)clearSelection();
          else{
            selected=selected.filter(selectedId=>selectedId!==id);
            if(selected.length===1)setSheet('half');
            refresh();
          }
        }else selectRestaurants(stacked?group.ids:[id]);
        if(restoreFocus)page.querySelector(`[data-map-id="${id}"]`)?.focus({preventScroll:true});
      }});
    });
  }
  async function open(options,scope=null){
    collectionMap=scope;
    expandedSelection=new Set();
    filterBarMarkup='';
    const restored=!options&&!scope?savedViews.get('tab'):null;
    expandedSelection=new Set(restored?.expandedSelection??[]);
    reservation=options||null;
    if(reservation)state('search').tomorrow=false;
    const token=++sequence;page=document.createElement('section');page.className=scope?'search-page detail-map-view collection-map-screen':'search-page';page.dataset.navigation=scope?'collection':options?'flow':'tab';if(!scope)page.dataset.sheet=restored?.sheet||'half';page.setAttribute('aria-label',scope?'Collection restaurant map':'Restaurant search');
    const back=`<button type="button" class="map-flow-back" data-action="home-search-back" aria-label="Back to Home" ${options?'':'hidden'}>${img('aea7e.svg')}</button>`;
    const mapSurface='<div class="restaurant-map" aria-label="Restaurant map"></div><div class="map-message" hidden><p>Unable to load the map</p><button type="button" data-map-retry>Try again</button></div>';
    page.innerHTML=mapSurface+(scope
      ? fullScreenMapChrome({status,img,backLabel:'Back to collection',collection:true})+collectionMapListBar()
      : `<header class="map-search-header">${status()}<div class="map-input-wrap restaurant-search-toolbar">${back}${restaurantSearchInput(img)}<div class="map-filter-slot"></div></div></header><div class="map-preview-limit" aria-hidden="true"></div><div class="map-sheet">${fullScreenMapControls({img,search:true})}<div class="map-sheet-scroll"><div class="map-list-heading"><h1 class="restaurant-list-heading"><button type="button" class="map-list-toggle" aria-expanded="true"><span class="map-result-count"></span></button></h1></div><div class="map-result-list"></div></div></div>`);
    screen.append(page);query=reservation?.restaurant!=null?restaurants[reservation.restaurant].name:restored?.query||'';selected=restored?.selected??[];selectionScroll=restored?.selectionScroll??0;
    if(scope){
      page.querySelector('header>button').focus({preventScroll:true});
      page.querySelector('.collection-pin-preview').onclick=()=>scope.onSelect(selected[0]);
    }else bindSearchInputAndSheet();
    function bindSearchInputAndSheet(){
      const input=bindRestaurantSearchInput(page.querySelector('.map-search-input'),{value:query,onChange:value=>{query=value;setSheet('half');refresh(true)}});
      if(reservation){
        page.querySelector('.map-search-input').hidden=true;
        page.querySelector('.map-filter-slot').insertAdjacentHTML('beforebegin',visitSummary({city:reservation.city,visit:reservation,img}));
        page.addEventListener('click',e=>{if(e.target.closest('[data-edit-visit]'))editVisit({...reservation})});
      }
      const handle=page.querySelector('.map-list-toggle');let startY=0,moved=false;
      setSheet(page.dataset.sheet);
      previewObserver=new ResizeObserver(()=>{if(page&&!collectionMap)syncMapSheetPreview(page)});
      previewObserver.observe(page.querySelector('.map-preview-limit'));
      previewObserver.observe(page.querySelector('.map-result-list'));
      page.querySelector('.map-flow-back').addEventListener('click',event=>{
        if(reservation||!clearSelection())return;
        event.stopPropagation();
        if(event.currentTarget.hidden)handle.focus({preventScroll:true});
      });
      handle.onclick=event=>{
        const clickAfterDrag=moved&&event.detail>0;
        moved=false;
        if(clickAfterDrag)return;
        if(page.dataset.sheet!=='collapsed'){setSheet(page.dataset.sheet==='half'?'full':'collapsed');return}
        setSheet('half');
        if(handle.getAttribute('aria-expanded')==='false')setSheet('full');
      };
      handle.onpointerdown=e=>{moved=false;startY=e.clientY;handle.setPointerCapture(e.pointerId)};
      handle.onpointerup=e=>{const delta=e.clientY-startY;if(Math.abs(delta)>25){moved=true;setSheet(delta>0?'collapsed':'full')}};
      const list=page.querySelector('.map-sheet-scroll');let touchStart=null;
      list.addEventListener('wheel',e=>{if(e.deltaY>0&&page.dataset.sheet!=='full'){e.preventDefault();setSheet('full')}else if(e.deltaY<0&&list.scrollTop===0&&page.dataset.sheet==='full'){e.preventDefault();setSheet('half')}},{passive:false});
      list.addEventListener('touchstart',e=>{touchStart={y:e.touches[0].clientY,top:list.scrollTop}},{passive:true});
      list.addEventListener('touchmove',e=>{if(!touchStart)return;const delta=touchStart.y-e.touches[0].clientY;if(delta>20&&page.dataset.sheet!=='full'){e.preventDefault();setSheet('full');touchStart=null}else if(delta< -40&&touchStart.top===0&&list.scrollTop===0&&page.dataset.sheet==='full'){e.preventDefault();setSheet('half');touchStart=null}},{passive:false});
      list.addEventListener('touchend',()=>{touchStart=null},{passive:true});
      list.addEventListener('click',event=>{if(event.target.closest('.map-reset-view'))refresh(true)});
    }
    page.querySelectorAll('[data-map-zoom]').forEach(b=>b.onclick=()=>{
      if(!map)return;
      if(page.dataset.sheet==='collapsed')setSheet('half');
      if(Number(b.dataset.mapZoom)>0)map.zoomIn();else map.zoomOut();
    });
    const locateButton=page.querySelector('[data-map-locate]');
    locateButton.onclick=()=>requestLocation(point=>{
      if(!map||!locateButton.isConnected)return;
      if(page.dataset.sheet==='collapsed')setSheet('half');
      showLocation(window.L,map,point,locateButton);
    });
    refresh();
    async function initialize(){
      try{const L=await loadLeaflet();if(token!==sequence||!page?.isConnected)return;
        page.querySelector('.map-message').hidden=true;
        map=L.map(page.querySelector('.restaurant-map'),{zoomControl:false,zoomAnimation:false,attributionControl:true,minZoom:3,maxZoom:19}).setView(cityCenters[reservation?.city??scope?.city]||cityCenters.Amsterdam,15);
        map.attributionControl.setPrefix(false);
        const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
        let errors=0;tiles.on('tileerror',()=>{if(++errors>=3&&page)page.querySelector('.map-message').hidden=false});tiles.on('tileload',()=>{errors=0;if(page)page.querySelector('.map-message').hidden=true});
        markers=L.layerGroup().addTo(map);map.on('moveend zoomend',()=>refresh());
        if(scope)map.on('click',()=>setCollectionPin());
        else{
          map.on('dragstart',()=>{clearSelection();setSheet('collapsed')});
          map.on('click',()=>{expandSelectedGroup();clearSelection();setSheet('collapsed')});
        }
        resizeObserver=new ResizeObserver(()=>{if(map){map.invalidateSize({pan:false});refresh()}});resizeObserver.observe(page.querySelector('.restaurant-map'));
        if(restored){map.setView(restored.center,restored.zoom,{animate:false});refresh();restoreScroll(page,restored.scroll)}else refresh(true);
      }catch{if(page)page.querySelector('.map-message').hidden=false}
    }
    page.querySelector('[data-map-retry]').onclick=()=>{if(map){map.eachLayer(layer=>{if(layer.redraw)layer.redraw()})}else initialize()};
    await initialize();
  }
  function destroy(){if(page)savedViews.set(page.dataset.navigation,{reservation,sheet:page.dataset.sheet,query,selected,expandedSelection:[...expandedSelection],selectionScroll,center:map?.getCenter()||[52.3675,4.902],zoom:map?.getZoom()||15,scroll:captureScroll(page)});sequence++;resizeObserver?.disconnect();previewObserver?.disconnect();map?.remove();map=null;markers=null;page?.remove();page=null;collectionMap=null}
  return {get visit(){return reservation??collectionMap?.visit},get isFlow(){return page?.dataset.navigation==='flow'},open,destroy,results,chips,empty,openFilters,openSort,reset,refresh,state};
}
