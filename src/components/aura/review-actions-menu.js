export function createReviewActionsMenu(screen) {
 let active;
 function close(restoreFocus=false) {
  if(!active)return;
  const {anchor,menu,cleanup}=active;
  active=null;
  cleanup();menu.remove();anchor.setAttribute('aria-expanded','false');
  anchor.removeAttribute('aria-controls');
  if(restoreFocus&&anchor.isConnected)anchor.focus({preventScroll:true});
 }
 function open(anchor,onDelete) {
  if(active?.anchor===anchor){close(true);return;}
  close();
  if(!anchor?.isConnected||!screen.contains(anchor))return;
  const menu=document.createElement('div');
  menu.className='review-actions-popover';menu.id='review-actions-popover';
  menu.setAttribute('role','menu');menu.setAttribute('aria-label','Review actions');
  menu.innerHTML='<button type="button" role="menuitem" data-delete-review><span class="review-delete-icon" aria-hidden="true"></span><span>Delete review</span></button>';
  screen.append(menu);
  anchor.setAttribute('aria-expanded','true');anchor.setAttribute('aria-controls',menu.id);
  const box=screen.getBoundingClientRect(),a=anchor.getBoundingClientRect();
  const scale=box.width/screen.offsetWidth||1,w=menu.offsetWidth,h=menu.offsetHeight;
  const x=Math.max(16,Math.min((a.right-box.left)/scale-w,screen.clientWidth-w-16));
  let y=(a.bottom-box.top)/scale+8;
  if(y+h>screen.clientHeight-34)y=(a.top-box.top)/scale-h-8;
  menu.style.left=x+'px';menu.style.top=Math.max(8,Math.min(y,screen.clientHeight-h-34))+'px';
  const item=menu.querySelector('button');
  const outside=e=>{if(!menu.contains(e.target)&&!anchor.contains(e.target))close();};
  const key=e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);}
   else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();item.focus();}
   else if(e.key==='Tab')close(true);
  };
  const dismiss=()=>close();
  const scrolled=e=>{if(e.target===screen||e.target instanceof Element&&e.target.contains(anchor))close();};
  const observer=new MutationObserver(()=>{if(!anchor.isConnected||anchor.closest('[inert],[hidden]'))close();});
  observer.observe(screen,{childList:true,subtree:true,attributes:true,attributeFilter:['inert','hidden']});
  document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',key,true);
  screen.addEventListener('scroll',scrolled,true);window.addEventListener('resize',dismiss);
  active={anchor,menu,cleanup:()=>{observer.disconnect();document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',key,true);screen.removeEventListener('scroll',scrolled,true);window.removeEventListener('resize',dismiss);}};
  item.onclick=()=>{close(true);onDelete();};
  item.focus({preventScroll:true});
 }
 return {open,close};
}
