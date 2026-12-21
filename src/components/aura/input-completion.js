const check=new URL('../../assets/icons/check_circle_outline_24--8-2420.svg',import.meta.url).href

export function bindInputCompletion(input,isComplete){
 const field=input.closest('label'),icon=document.createElement('span')
 icon.className='aura-input-completion'
 icon.setAttribute('aria-hidden','true')
 icon.style.setProperty('--completion-icon',`url('${check}')`)
 field.append(icon)
 const update=()=>{
  const complete=Boolean(input.value.trim())&&isComplete(input.value)
  icon.hidden=!complete
  field.classList.toggle('has-input-completion',complete)
 }
 input.addEventListener('input',update)
 input.addEventListener('change',update)
 update()
}
