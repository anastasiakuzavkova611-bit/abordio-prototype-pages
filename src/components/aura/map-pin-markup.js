import {createComponent} from './index.js'

// Preserve live restaurant imagery/data while sharing the complete Aura renderer.
export function mapPinMarkup({imageHTML,...props}){
  const media=document.createElement('template')
  media.innerHTML=imageHTML
  const imageUrl=media.content.querySelector('img')?.getAttribute('src')
  return createComponent('612:1124',{interactive:false,props:{...props,imageUrl}}).firstElementChild.outerHTML
}
