import {h} from './vdom.js'

const photo=new URL('../../assets/figma/402-1209/78617.png',import.meta.url).href
const ids={'32-false':'606:84','44-false':'790:1316','52-false':'606:85','32-true':'610:95','44-true':'610:100'}

// Pin-only image sizes and stacks. Selection belongs to the owning map pin.
export function PinContent({size='32',stacked=false,imageUrl=photo}={}){
  const px=[32,44,52].includes(Number(size))?Number(size):32
  const stack=(stacked===true||stacked==='On')&&px!==52
  const radius=px===32?10:16
  const step=px===32?2:3
  const base='position:absolute;box-sizing:border-box;'
  const back=offset=>h('span',{'data-name':'Back card',style:base+`left:${offset*step}px;top:${offset*step}px;width:${px}px;height:${px}px;border-radius:${radius}px;background:#c8ccd0;border:.5px solid #7d7e7f;`})
  return h('span',{'data-name':'Restaurant map pin / Content','data-node-id':ids[`${px}-${stack}`],style:`display:block;position:relative;flex:none;width:${px}px;height:${px}px;`},
    ...(stack?[back(2),back(1)]:[]),
    h('img',{alt:'',src:imageUrl,'data-name':'Image',style:`position:relative;display:block;box-sizing:border-box;width:${px}px;height:${px}px;object-fit:cover;border-radius:${radius}px;${stack?'border:.5px solid #7d7e7f;':''}`}))
}
