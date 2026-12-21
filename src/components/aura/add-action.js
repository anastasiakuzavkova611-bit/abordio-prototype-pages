// Existing Aura plus, also used by Add photos. Mask follows the button text color.
const plus=new URL('../../assets/prototype/f96f8.svg',import.meta.url).href;
export const addActionIcon=()=>`<span class="aura-add-icon" aria-hidden="true" style="--aura-add-icon:url('${plus}')"></span>`;
export const addActionLabel=label=>`<span class="aura-add-label">${addActionIcon()}<span>${label}</span></span>`;

export function prepareAddActions(root,includeRoot=false){
  const candidates=[...(includeRoot?[root]:[]),...root.querySelectorAll('[data-name="Buttons"],[data-fm-component="Button"]')];
  for(const button of candidates){
    const text=button.querySelector('p');
    if(!text||! /\badd\b/i.test(text.textContent)||button.querySelector('.aura-add-icon'))continue;
    const owner=text.closest('[data-name="Buttons"],[data-fm-component="Button"]');
    if(owner&&owner!==button)continue;
    const glyph=document.createElement('span');glyph.className='aura-add-icon';glyph.setAttribute('aria-hidden','true');glyph.style.setProperty('--aura-add-icon',`url('${plus}')`);
    const image=button.querySelector('img');
    if(image&&(image.compareDocumentPosition(text)&Node.DOCUMENT_POSITION_FOLLOWING)){
      const wrapper=image.parentElement;image.replaceWith(glyph);Object.assign(wrapper.style,{width:'20px',height:'20px',display:'flex',alignItems:'center',justifyContent:'center'});
    }else button.insertBefore(glyph,button.firstChild);
  }
}
