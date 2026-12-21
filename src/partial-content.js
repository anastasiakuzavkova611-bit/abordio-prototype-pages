import {escapeHTML} from './product-state.js';
export function bindPartialContent(slot,{kind,failed=()=>false,rebind=()=>{}}){
 if(!slot)return;const initial=slot.innerHTML;
 const show=()=>{slot.innerHTML=`<section class="partial-content-error" role="status"><h3>${escapeHTML(kind)} couldn’t load</h3><p>The rest of the restaurant page is still available.</p><button class="text-action" type="button">Try again</button></section>`;slot.querySelector('button').onclick=e=>{e.stopPropagation();if(!navigator.onLine||failed())return;slot.innerHTML=initial;watch();rebind()}};
 const watch=()=>slot.querySelectorAll('img').forEach(img=>{img.addEventListener('error',show,{once:true});if(img.complete&&img.naturalWidth===0)show()});
 if(failed())show();else watch();
}
