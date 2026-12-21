import {h} from './vdom.js'

export const toastStates = {
  Success:{icon:'check_circle_outline_24--8-2420.svg',color:'green',message:'Booking confirmed'},
  Error:{icon:'error_circle_outline_24--8-2384.svg',color:'red',message:'Payment failed'},
  Warning:{icon:'warning_triangle_outline_24--8-2349.svg',color:'orange',message:'This time is no longer available'},
  Info:{icon:'info_circle_outline_24--8-2376.svg',color:'blue',message:'City changed to Alkmaar'}
}
const glyph = (file,className) => h('span',{'aria-hidden':'true',className,style:`mask:url("${new URL('../../assets/icons/'+file,import.meta.url).href}") center / contain no-repeat;-webkit-mask:url("${new URL('../../assets/icons/'+file,import.meta.url).href}") center / contain no-repeat`})

export function Toast({type='Success',action='Close',message}={}) {
  const state=toastStates[type]||toastStates.Info
  const link=action==='Link'
  const trailing=glyph(link?'chevron_right_outline_24--8-1231.svg':'cancel_outline_24--8-2001.svg','aura-toast__glyph')
  return h(link?'button':'div',{
    className:'aura-toast',type:link?'button':null,'data-toast-type':type,'data-toast-action':action,
    style:`--toast-accent:var(--aura-color-accent-${state.color})`
  },glyph(state.icon,'aura-toast__status'),
  h('span',{className:'aura-toast__copy'},message??state.message),
  link?h('span',{className:'aura-toast__action','aria-hidden':'true'},trailing):h('button',{className:'aura-toast__action',type:'button','aria-label':'Close notification'},trailing))
}
