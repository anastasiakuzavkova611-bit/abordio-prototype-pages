import {actionBarMarkup} from './components/aura/action-bar.js';
import {amsterdamTimestamp} from './booking-model.js';
import {cityListHeading,cityListRow} from './components/aura/city-list-row.js';
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function createHeroSearch({screen,host,restaurants,cities,img,status,modal,close,getCity,onResults}){
  let page,step='where',details,month,origin,prior=[],restaurantLocked=false,submit=onResults;
  const today=new Date();today.setHours(0,0,0,0);
  const dateLabel=()=>details.date?new Date(details.date+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric'}):'Date';
  function destroy(){page?.remove();page=null;for(const [c,inert] of prior)if(c.isConnected)c.inert=inert;origin?.focus({preventScroll:true})}
  function open(initial,{onSubmit=onResults}={}){if(page)return;submit=onSubmit;origin=document.activeElement;restaurantLocked=initial?.restaurant!=null;details=initial?{...initial}:{city:cities.some(([name])=>name===getCity())?getCity():'Amsterdam',restaurant:null,date:'',time:'',guests:1};month=details.date?new Date(details.date.slice(0,7)+'-01T12:00:00'):new Date(today.getFullYear(),today.getMonth(),1);step=initial?.restaurant!=null?'date':'where';prior=[...screen.children].map(c=>[c,c.inert]);for(const c of screen.children)c.inert=true;page=document.createElement('section');page.className='hero-search-page';page.setAttribute('aria-label','Plan your restaurant visit');screen.append(page);render();page.querySelector('[data-hero-close]').focus({preventScroll:true})}
  function field(label,value,icon,action){return `<button class="hero-field" data-hero-picker="${action}">${img(icon)}<span>${value?`<small>${label}</small><span class="hero-visit-value">${escapeHTML(value)}</span>`:`<span class="muted">${label}</span>`}</span></button>`}
  function calendar(){const first=new Date(month.getFullYear(),month.getMonth(),1),days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();return `<div class="hero-calendar"><div class="calendar-month"><button data-month="-1" aria-label="Previous month" ${month<=today?'disabled':''}>${img('d64d8.svg')}</button><b>${month.toLocaleDateString('en-US',{month:'long',year:month.getFullYear()===today.getFullYear()?undefined:'numeric'})}</b><button data-month="1" aria-label="Next month">${img('bb50a.svg')}</button></div><div class="calendar-grid">${['sun','mon','tue','wed','thu','fri','sat'].map(d=>`<span class="weekday">${d}</span>`).join('')}${Array(first.getDay()).fill('<span></span>').join('')}${Array.from({length:days},(_,i)=>{const d=new Date(month.getFullYear(),month.getMonth(),i+1),key=dateKey(d);return `<button data-date="${key}" aria-label="${d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}" aria-pressed="${details.date===key}" class="${key===dateKey(today)?'today':''}" ${d<today?'disabled':''}>${i+1}</button>`}).join('')}</div></div>`}
  function panel(key,title,{value,placeholder},content){
    const active=step===key;
    const summary=value?`<span class="hero-visit-value">${escapeHTML(value)}</span>`:`<span><em>${placeholder}</em></span>`;
    return `<section class="hero-accordion ${active?'expanded':''}"><button class="hero-section-title" data-step="${key}" aria-expanded="${active}"><b>${active&&key==='where'?'Where will you be relaxing?':title}</b>${active?'':summary}</button>${active?`<div class="hero-panel">${content}</div>`:''}</section>`;
  }
  function render(){
    const scroll=page.querySelector('.hero-search-scroll')?.scrollTop||0;
    const where=field('City',details.city,'a511e.svg','city');
    const times=Array.from({length:16},(_,i)=>`${String(10+Math.floor(i/2)).padStart(2,'0')}:${i%2?'30':'00'}`);
    const time=`<button class="hero-custom-time" data-custom-time>${img('c6e78.svg')}Choose a time</button><div class="hero-time-grid">${times.map(t=>`<button data-time="${t}" aria-pressed="${details.time===t}">${t}</button>`).join('')}</div>`;
    const guests=`<div class="hero-stepper"><button data-guests="-1" aria-label="Fewer guests" ${details.guests<=1?'disabled':''}>${img(details.guests<=1?'edc8c.svg':'21f75.svg')}</button><output aria-live="polite">${details.guests}</output><button data-guests="1" aria-label="More guests">${img('f96f8.svg')}</button></div>`;
    page.innerHTML=`${status()}<div class="hero-search-scroll"><header class="flow-header booking-entry-header"><button data-hero-close aria-label="${restaurantLocked?'Back to restaurant':'Close search'}">${img('aea7e.svg')}</button><h1>${restaurantLocked?'Booking':'Find a restaurant'}</h1></header><div class="hero-accordion-list">${restaurantLocked?'':panel('where','Where',{value:details.city,placeholder:'City'},where)}${panel('date','When',{value:details.date&&dateLabel(),placeholder:'Date'},calendar())}${panel('time','Time',{value:details.time,placeholder:'Time'},time)}${panel('guests','Guests',{value:`${details.guests} guest${details.guests===1?'':'s'}`},guests)}</div></div>${actionBarMarkup({background:false,className:'hero-search-footer',actions:`${step!=='where'?'<button data-hero-reset class="hero-secondary">Reset</button>':''}<button data-hero-next class="primary">${step==='guests'?(restaurantLocked?'Show tables':'Show restaurants'):'Continue'}</button>`})}`;
    page.querySelector('.hero-search-scroll').scrollTop=scroll;
    page.querySelector('[data-hero-close]').onclick=destroy;
    page.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>advance(b.dataset.step));
    page.querySelectorAll('[data-hero-picker]').forEach(b=>b.onclick=()=>picker(b.dataset.heroPicker));
    page.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{details.date=b.dataset.date;advance('time')});
    page.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{month.setMonth(month.getMonth()+Number(b.dataset.month));render()});
    page.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{details.time=b.dataset.time;advance('guests')});
    page.querySelectorAll('[data-guests]').forEach(button=>{
      const change=()=>{if(!button.isConnected||button.disabled)return;details.guests=Math.max(1,details.guests+Number(button.dataset.guests));page.querySelector('.hero-stepper output').textContent=details.guests;const minus=page.querySelector('[data-guests="-1"]');minus.disabled=details.guests===1;minus.innerHTML=img(details.guests===1?'edc8c.svg':'21f75.svg')};
      button.onclick=()=>{change()};
    });
    page.querySelector('[data-custom-time]')?.addEventListener('click',timePicker);
    page.querySelector('[data-hero-reset]')?.addEventListener('click',()=>{details={city:details.city,restaurant:restaurantLocked?details.restaurant:null,date:'',time:'',guests:1};month=new Date(today.getFullYear(),today.getMonth(),1);advance(restaurantLocked?'date':'where')});
    page.querySelector('[data-hero-next]').onclick=()=>{if(!details.city){advance('where');picker();return}if(!details.date){advance('date');return}if(!details.time){advance('time');return}if(step!=='guests'){advance('guests');return}const when=amsterdamTimestamp(details.date,details.time);if(!Number.isFinite(when)||when<=Date.now()){advance('time');page.querySelector('.hero-panel').insertAdjacentHTML('afterbegin','<p class="flow-error" role="alert">Choose a future date and time.</p>');return}const value={...details};destroy();submit(value)};
  }
  function advance(next){step=next;render();requestAnimationFrame(()=>{if(!page)return;const scroller=page.querySelector('.hero-search-scroll'),panel=page.querySelector('.hero-accordion.expanded');const bounds=scroller.getBoundingClientRect(),rect=panel.getBoundingClientRect();const delta=rect.bottom>bounds.bottom?rect.bottom-bounds.bottom:rect.top<bounds.top?rect.top-bounds.top:0;if(delta)scroller.scrollBy({top:delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}
  function picker(kind){
    const label='Choose a city';
    modal(`<div class="city-heading"><div class="city-input"><label><span>${label}</span><input aria-label="${label}" placeholder="${label}" autocomplete="off"></label><button class="input-clear" aria-label="Clear city search" hidden>${img('3b564.svg')}</button></div></div><div class="city-list"></div>`,'sheet city-sheet hero-picker');
    const input=host.querySelector('input'),list=host.querySelector('.city-list'),clear=host.querySelector('.input-clear');
    function update(){const q=input.value.trim().toLowerCase();clear.hidden=!input.value;input.closest('.city-input').classList.toggle('has-value',!!input.value);const items=cities.map(([name,count])=>({name,sub:`${count} restaurants`,value:name}));const found=items.filter(x=>x.name.toLowerCase().includes(q));list.classList.toggle('is-empty',!found.length);list.innerHTML=found.length?`${cityListHeading()}${found.map(x=>`<button class="city-row" data-choice="${escapeHTML(x.value)}">${cityListRow(x.name,x.sub)}</button>`).join('')}`:`<div class="empty ds-placeholder">${img('2b9a7.png','empty-illustration')}<div class="placeholder-copy"><h2>City not found</h2><p>Check the spelling or try another city.</p></div><div class="placeholder-actions"><button data-picker-clear>Clear search</button></div></div>`;list.querySelector('[data-picker-clear]')?.addEventListener('click',()=>{input.value='';update();input.focus()});list.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{details.city=b.dataset.choice;close();advance('date')})}
    input.oninput=update;clear.onpointerdown=e=>e.preventDefault();clear.onclick=()=>{input.value='';update();input.focus()};update();input.focus();
  }
  function timePicker(onDone,onCancel){
    const [hour,minute]=(details.time||'14:15').split(':');
    const wheel=(label,count)=>`<div class="time-wheel" role="listbox" tabindex="0" aria-label="${label}">${Array.from({length:count*5},(_,i)=>`<button type="button" role="option" tabindex="-1" id="wheel-${label}-${i}" data-value="${i}" aria-selected="false">${String(i%count).padStart(2,'0')}</button>`).join('')}</div>`;
    modal(`<div class="filter-handle"></div><h2>Choose time</h2><div class="hero-drum">${wheel('Hours',24)}${wheel('Minutes',60)}</div>${actionBarMarkup({background:true,actionsClassName:'hero-time-actions',actions:'<button data-time-cancel class="hero-secondary">Cancel</button><button data-time-done class="primary">Done</button>'})}`,'hero-time-sheet');
    const wheels=[...host.querySelectorAll('.time-wheel')];
    const mod=(n,size)=>(n%size+size)%size;
    const controls=[];
    wheels.forEach((column,index)=>{
      const options=[...column.querySelectorAll('[data-value]')],count=options.length,cycle=index?60:24;let moved=false,drag=null,last=2*cycle+Number(index?minute:hour),timer;
      column.dataset.cycle=cycle;
      const selected=()=>Math.max(0,Math.min(count-1,Math.round(column.scrollTop/40)));
      const paint=()=>{const value=selected();if(index===1){const carry=Math.floor(value/cycle)-Math.floor(last/cycle);if(carry)controls[0].shift(carry)}last=value;column.setAttribute('aria-activedescendant',options[value].id);options.forEach((option,i)=>{option.setAttribute('aria-selected',String(i===value));option.style.setProperty('--distance',Math.min(2,Math.abs(i-column.scrollTop/40)))});};
      const go=(value,smooth=true)=>column.scrollTo({top:Math.max(0,Math.min(count-1,value))*40,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
      const recenter=()=>{if(drag||!column.isConnected)return;const value=selected(),center=2*cycle+mod(value,cycle);if(value!==center){last=center;go(center,false)}};
      column.addEventListener('scroll',()=>{paint();clearTimeout(timer);timer=setTimeout(recenter,180)},{passive:true});
      controls[index]={shift:delta=>{const next=2*cycle+mod(selected()+delta,cycle);last=next;go(next,false);paint()}};
      column.onkeydown=e=>{let next=selected();if(e.key==='ArrowDown')next++;else if(e.key==='ArrowUp')next--;else if(e.key==='Home')next=Math.floor(next/cycle)*cycle;else if(e.key==='End')next=Math.floor(next/cycle)*cycle+cycle-1;else return;e.preventDefault();go(next)};
      column.onclick=e=>{if(moved){moved=false;return}const option=e.target.closest('[data-value]');if(option)go(Number(option.dataset.value))};
      column.onpointerdown=e=>{if(e.pointerType!=='mouse')return;drag={y:e.clientY,top:column.scrollTop,value:e.target.closest('[data-value]')?.dataset.value};moved=false;column.classList.add('dragging');column.setPointerCapture(e.pointerId);e.preventDefault()};
      column.onpointermove=e=>{if(!drag)return;const distance=drag.y-e.clientY;if(Math.abs(distance)>3)moved=true;column.scrollTop=drag.top+distance};
      column.onpointerup=()=>{if(!drag)return;const value=!moved&&drag.value!==undefined?Number(drag.value):selected();drag=null;column.classList.remove('dragging');go(value)};
      column.onpointercancel=()=>{drag=null;column.classList.remove('dragging');go(selected())};
      go(last,false);paint();
    });
    host.querySelector('[data-time-cancel]').onclick=()=>{close();if(typeof onCancel==='function')onCancel()};
    host.querySelector('[data-time-done]').onclick=()=>{details.time=wheels.map(c=>String(mod(Math.round(c.scrollTop/40),Number(c.dataset.cycle))).padStart(2,'0')).join(':');close();if(typeof onDone==='function')onDone();else advance('guests')};
  }
  function editDetails(initial,onDone,options={}){
    details={...initial};month=details.date?new Date(details.date+'T12:00:00'):new Date(today);month.setDate(1);let expanded=['date','time','guests'].includes(options.initialSection)?options.initialSection:'date';
    function draw(){
      const times=Array.from({length:16},(_,i)=>`${String(10+Math.floor(i/2)).padStart(2,'0')}:${i%2?'30':'00'}`);
      const content={date:calendar(),time:`<button class="hero-custom-time" data-book-custom-time>${img('c6e78.svg')}Choose a time</button><div class="hero-time-grid">${times.map(t=>`<button data-book-time="${t}" aria-pressed="${details.time===t}">${t}</button>`).join('')}</div>`,guests:`<div class="hero-stepper"><button data-book-guests="-1" aria-label="Fewer guests" ${details.guests===1?'disabled':''}>${img('21f75.svg')}</button><output>${details.guests}</output><button data-book-guests="1" aria-label="More guests">${img('f96f8.svg')}</button></div>`};
      modal(`${status()}<header class="flow-header"><button data-book-cancel aria-label="Back from booking details">${img('aea7e.svg')}</button><h1>Booking details</h1></header><div class="booking-details-body">${[['date',details.date&&dateLabel(),'Date'],['time',details.time,'Time'],['guests',details.guests+' guest'+(details.guests===1?'':'s')]].map(([key,value,placeholder])=>`<div class="booking-select"><button class="ds-select-trigger filled" data-book-select="${key}" aria-expanded="${expanded===key}"><b>${key==='date'?'When':key==='time'?'Time':'Guests'}</b>${expanded===key?'':`<span class="${value?'hero-visit-value':'hero-visit-placeholder'}">${escapeHTML(value||placeholder)}</span>`}</button>${expanded===key?`<div class="booking-options">${content[key]}</div>`:''}</div>`).join('')}</div>${actionBarMarkup({background:false,className:'booking-modal-footer',actionsClassName:'hero-time-actions',before:'<p class="flow-error" role="alert"></p>',actions:`<button data-book-cancel class="hero-secondary">Cancel</button><button data-book-done class="primary">${options.submitLabel||'Done'}</button>`})}`,'booking-details-sheet');
      host.querySelectorAll('[data-book-select]').forEach(b=>b.onclick=()=>{expanded=expanded===b.dataset.bookSelect?null:b.dataset.bookSelect;draw();host.querySelector(`[data-book-select="${b.dataset.bookSelect}"]`).focus()});
      host.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{details.date=b.dataset.date;expanded=details.time?null:'time';draw()});
      host.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{month.setMonth(month.getMonth()+Number(b.dataset.month));draw()});
      host.querySelectorAll('[data-book-time]').forEach(b=>b.onclick=()=>{details.time=b.dataset.bookTime;expanded='guests';draw()});
      host.querySelectorAll('[data-book-guests]').forEach(b=>b.onclick=()=>{details.guests=Math.max(1,details.guests+Number(b.dataset.bookGuests));draw()});
      host.querySelector('[data-book-custom-time]')?.addEventListener('click',()=>timePicker(()=>{expanded='guests';draw()},draw));
      host.querySelectorAll('[data-book-cancel]').forEach(button=>button.onclick=close);
      host.querySelector('[data-book-done]').onclick=()=>{const when=amsterdamTimestamp(details.date,details.time);if(!details.date||!details.time||!Number.isFinite(when)||when<=Date.now()){host.querySelector('.flow-error').textContent='Choose a future date and time.';return}const result={...details};close();onDone(result)};
    }
    draw();
  }
  return {open,editDetails,destroy,get isOpen(){return !!page}};
}
