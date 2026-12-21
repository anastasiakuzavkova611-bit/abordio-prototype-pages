import {AuraButton} from './index.js'

// Restaurant mobile 98:906 / 491:1715: Secondary M, pen at the right.
export function reviewEntry({editing=false,attribute='data-compose'}={}) {
 const control=AuraButton({interactive:false,width:'100%',label:editing?'Edit review':'Leave a review',
  props:{type:'Secondary',size:'M',state:'Default',iconLeft:false,iconRight:true}})
 control.querySelector('img').src=new URL('../../assets/figma-mobile/56759.svg',import.meta.url).href
 return `<button type="button" class="review-entry" data-review-editing="${editing}" ${attribute}>${control.outerHTML}</button>`
}
