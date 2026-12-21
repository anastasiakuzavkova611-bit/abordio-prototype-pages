import {h} from './vdom.js'
import {PinContent} from './pin-content.js'

const ids={'32-Default':'612:1125','44-Default':'612:1130','52-Default':'612:1135','32-Selected':'640:619','44-Selected':'640:628','52-Selected':'640:637'}

// Complete Aura pin. Its content owns imagery; this parent owns labels/selection.
export function MapPin({size='32',state='Default',name='Nordic Table Amsterdam',number='+4',numbers=true,imageUrl,stacked=false,width=88}={}){
  const px=[32,44,52].includes(Number(size))?Number(size):32
  const media=PinContent({size:px,stacked,imageUrl})
  if(state==='Selected')media.children.at(-1).props.style+='box-shadow:0 0 0 3px var(--aura-color-brand-primary,#ff6c53);'
  const labelStyle='display:block;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:16px;'
  return h('span',{
    id:`node-${ids[`${px}-${state}`].replace(':','_')}`,
    className:'aura-map-pin','data-name':'Restaurant map pin',
    style:`box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:8px;width:${width}px;background:transparent;padding:0;border:0;border-radius:0;font:700 12px/16px 'PT Root UI',sans-serif;letter-spacing:0;text-align:center;text-shadow:none;color:var(--aura-color-text-primary,#2f3337);`
  },media,h('span',{'data-name':'Label',style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;column-gap:4px;row-gap:0;width:88px;flex:none;overflow:hidden;'},
    h('span',{'data-name':'Restaurant name',title:name,style:labelStyle+`max-width:${px===52?70:88}px;`},name),
    numbers&&h('span',{'data-name':'Number',style:labelStyle+'color:var(--aura-color-text-secondary,#7d7e7f);'},number)))
}
