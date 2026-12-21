import { createApp } from './App.js'
import { mountCatalog } from './catalog.js'
import { mountVariants } from './Variants.js'
import { mountFigmaMobile } from './FigmaMobile.js'
import { mountMobileAudit } from './MobileAudit.js'

const root = document.querySelector('#root')

if (!root) throw new Error('Не найден корневой элемент #root')

const view = new URLSearchParams(location.search).get('view')
if (view === 'qa-live') { const {mountLiveQA}=await import('./qa-live.js'); mountLiveQA(root) }
else if (view === 'audit') mountMobileAudit(root)
else if (view === 'library') mountCatalog(root)
else if (view === 'variants') mountVariants(root)
else if (view === 'figma' || new URLSearchParams(location.search).has('qa')) mountFigmaMobile(root)
else {
  createApp(root)
  const id=new URLSearchParams(location.search).get('screen')
  const route={'127:3651':'profile','78:7072':'profile','87:10062':'profile','88:11551':'profile','106:27450':'profile','103:21918':'profile','132:10714':'profile','125:3592':'search-tab','44:988':'favorites','128:6036':'bookings','98:895':'restaurant'}[id]
  if(route){const observer=new MutationObserver(()=>{const selector=route==='restaurant'?'[data-action="restaurant"][data-id="0"]':`.tabs [data-action="${route}"]`;const button=root.querySelector(selector);if(button){observer.disconnect();button.click()}});observer.observe(root,{childList:true,subtree:true})}
}
