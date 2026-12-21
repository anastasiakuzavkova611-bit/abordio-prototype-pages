import {TabBar} from './index.js'

// Existing controller-owned actions in the shared Aura Buttons surface.
export function actionBarMarkup({className='',actionsClassName='',actions='',before='',background=true,rounded=true}) {
  const component=TabBar({props:{type:'Buttons',buttonsStacked:false,background,rounded,shadow:false},interactive:false})
  component.classList.add('aura-action-bar')
  const bar=component.querySelector('.aura-bottom-bar--buttons')
  bar.classList.add(...className.split(' ').filter(Boolean))
  const row=bar.querySelector('.aura-bottom-bar__actions')
  row.classList.add(...actionsClassName.split(' ').filter(Boolean))
  row.innerHTML=actions
  if(before)row.insertAdjacentHTML('beforebegin',before)
  // The phone owns the single home indicator; retain this action bar's safe area.
  bar.querySelector('.aura-bottom-bar__home-indicator').replaceChildren()
  return component.outerHTML
}
