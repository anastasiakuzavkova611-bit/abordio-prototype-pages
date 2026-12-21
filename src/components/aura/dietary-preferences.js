import {createComponent} from './index.js'
import {dietaryGroups} from '../../profile-model.js'
import {dietaryIconUrl} from './dietary-icons.js'


export function dietaryChip(key,label,checked=false,size='M'){
 const host=createComponent('10:13353',{interactive:false,label,props:{type:'Secondary',size,state:'Default',iconLeft:true,iconRight:false,text:true}})
 host.classList.add('dietary-chip-skin')
 const image=host.querySelector('img')
 const glyph=document.createElement('span');glyph.className='dietary-chip-icon';glyph.setAttribute('aria-hidden','true');glyph.style.setProperty('--dietary-icon',`url("${dietaryIconUrl(key)}")`)
 image?.replaceWith(glyph)
 host.firstElementChild.insertAdjacentHTML('beforeend','<span class="dietary-chip-cross" aria-hidden="true"></span>')
 return `<label class="dietary-choice"><input type="checkbox" name="${key}" aria-label="${label}" ${checked?'checked':''}>${host.outerHTML}</label>`
}

export function dietaryPreferences(saved={}, {size='M'}={}){
 return `<div class="dietary-groups" data-chip-size="${size}">${dietaryGroups.map(group=>`<div class="dietary-group-surface"><fieldset class="dietary-group"><legend>${group.label||'Food preferences'}</legend><div class="dietary-chips">${group.options.map(([key,label])=>dietaryChip(key,label,saved[key]===true,size)).join('')}</div></fieldset></div>`).join('')}</div>`
}

export const hasDietarySelection=form=>!!form?.querySelector('.dietary-choice input:checked')
export const dietarySelectionChanged=form=>[...form.querySelectorAll('.dietary-choice input')].some(input=>input.checked!==input.defaultChecked)

// Shared by profile and signup; selection remains a draft until the existing submit.
export function bindDietaryPreferences(form,header){
 if(!form)return
 const action=form.querySelector('button.primary')
 const groups=[...form.querySelectorAll('.dietary-chips')].map(group=>({
  group, choices:[...group.querySelectorAll('.dietary-choice')]
 }))
 const update=()=>{
  const focused=form.contains(document.activeElement)?document.activeElement:null
  for(const {group,choices} of groups){
   const selected=choices.filter(choice=>choice.querySelector('input').checked)
   const unselected=choices.filter(choice=>!choice.querySelector('input').checked)
   const ordered=[...selected,...unselected]
   ordered.forEach((choice,index)=>{
    if(group.children[index]!==choice)group.insertBefore(choice,group.children[index])
   })
  }
  focused?.focus({preventScroll:true})
  const any=hasDietarySelection(form)
  action.disabled=form.matches('[data-preferences]')?!dietarySelectionChanged(form):!any
 }
 form.addEventListener('change',update)
 if(header){
  const clear=document.createElement('button');clear.type='button';clear.className='dietary-clear';clear.textContent='Clear'
  clear.addEventListener('click',()=>{form.querySelectorAll('.dietary-choice input').forEach(input=>input.checked=false);update();form.querySelector('.dietary-choice input')?.focus({preventScroll:true})})
  header.append(clear)
 }
 update()
}
