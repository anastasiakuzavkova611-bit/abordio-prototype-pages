// One overlay indicator per vertical scroller. Native rails never reserve space.
export function installScrollbars(root){
 const bars=new Map();let frame,expiry;const observed=new Set();
 const excluded=el=>el.matches('.time-wheel,.floor-viewport');
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint)};
 function markIntent(event){
  if(event.type==='keydown'&&!['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))return;
  for(let el=event.target;el&&el!==root;el=el.parentElement){const record=bars.get(el);if(record)record.intentUntil=performance.now()+1800}
 }
 function scrolled(event){const record=bars.get(event.target);if(!record)return;
  const moved=Math.abs(record.top-event.target.scrollTop)>.5;record.top=event.target.scrollTop;
  if(moved&&record.intentUntil>performance.now()){record.until=performance.now()+800;record.intentUntil=performance.now()+1800}
  schedule();
 }
 function paint(){frame=0;clearTimeout(expiry);let next=Infinity;const now=performance.now();
  for(const el of root.querySelectorAll('*')){
   // Descendant size changes (e.g. filtered results or loaded images) can change
   // scrollHeight without resizing the scroller itself.
   if(!observed.has(el)){resize.observe(el);observed.add(el)}
   if(!bars.has(el)&&/^(auto|scroll)$/.test(getComputedStyle(el).overflowY)&&!excluded(el)){
    el.dataset.overlayScrollbar='';const bar=document.createElement('div');bar.className='prototype-scroll-indicator';bar.setAttribute('aria-hidden','true');bar.hidden=true;document.body.append(bar);bars.set(el,{bar,top:el.scrollTop,until:0,intentUntil:0});
   }
  }
  for(const el of observed)if(!el.isConnected){resize.unobserve(el);observed.delete(el)}
  for(const [el,record] of bars){const {bar}=record;
   if(!el.isConnected){bar.remove();bars.delete(el);continue}
   let visible=el.getClientRects().length>0&&!el.closest('[inert],[hidden]')&&el.scrollHeight-el.clientHeight>2&&/^(auto|scroll)$/.test(getComputedStyle(el).overflowY);
   const r=el.getBoundingClientRect();let top=r.top,bottom=r.bottom,right=r.right;
   for(let a=el;a;a=a.parentElement){const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none'||Number(c.opacity)===0)visible=false;if(a!==el&&/hidden|clip|auto|scroll/.test(c.overflowY)){const b=a.getBoundingClientRect();top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom);right=Math.min(right,b.right)}}
   const clip=el.closest('.phone')?.getBoundingClientRect()||{top:0,bottom:innerHeight,right:innerWidth};top=Math.max(top,clip.top+12);bottom=Math.min(bottom,clip.bottom-12);const height=bottom-top;
   visible=visible&&height>24;
   if(!visible){record.until=0;bar.hidden=true;continue}
   // Nothing appears on hover, initial rendering, scroll restoration or short lists.
   bar.hidden=record.until<=now;if(bar.hidden)continue;
   next=Math.min(next,record.until);
   const thumb=Math.min(height,Math.max(20,height*el.clientHeight/el.scrollHeight));const progress=Math.max(0,Math.min(1,el.scrollTop/(el.scrollHeight-el.clientHeight)));
   Object.assign(bar.style,{left:(Math.min(right,clip.right)-5)+'px',top:(top+(height-thumb)*progress)+'px',height:thumb+'px',opacity:'1'});
  }
  if(next<Infinity)expiry=setTimeout(schedule,Math.max(0,next-now)+10);
 }
 const resize=new ResizeObserver(schedule);resize.observe(root);
 const mutations=new MutationObserver(schedule);mutations.observe(root,{subtree:true,childList:true,attributes:true,characterData:true});
 const intentEvents=['wheel','touchstart','touchmove','pointerdown','keydown'];
 intentEvents.forEach(type=>root.addEventListener(type,markIntent,{capture:true,passive:true}));
 root.addEventListener('scroll',scrolled,true);root.addEventListener('input',schedule,true);root.addEventListener('load',schedule,true);window.addEventListener('resize',schedule);schedule();
 return ()=>{mutations.disconnect();resize.disconnect();root.removeEventListener('scroll',scrolled,true);intentEvents.forEach(type=>root.removeEventListener(type,markIntent,true));root.removeEventListener('input',schedule,true);root.removeEventListener('load',schedule,true);window.removeEventListener('resize',schedule);bars.forEach(({bar})=>bar.remove());cancelAnimationFrame(frame);clearTimeout(expiry)};
}
