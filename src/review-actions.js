import {isReviewPending} from './review-flow.js'
import {reviewEntry} from './components/aura/review-entry.js'
import {createComponent} from './components/aura/index.js'

export function reviewModeration(review) {
 if (!isReviewPending(review)) return ''
 const chip = createComponent('10:13353', {
  interactive:false, label:'Under moderation',
  props:{type:'Primary',size:'S',state:'Default',iconLeft:false,iconRight:false,text:true},
 })
 chip.classList.add('review-moderation')
 return chip.outerHTML
}

export function reviewOwnerActions() {
 return `<div class="review-owner-actions">${reviewEntry({editing:true,attribute:'data-edit-review'})}<button type="button" class="review-owner-menu" data-review-actions aria-label="Review actions" aria-haspopup="menu" aria-expanded="false"><span aria-hidden="true">•••</span></button></div>`
}

export function bindReviewOwnerActions(root,{edit,more}) {
 const editButton=root.querySelector('[data-edit-review]')
 if(editButton)editButton.onclick=edit
 const moreButton=root.querySelector('[data-review-actions]')
 if(moreButton)moreButton.onclick=()=>{
  moreButton.focus({preventScroll:true})
  more()
 }
}

export function bindReviewOpen(root,{open,edit,more}) {
 root.querySelectorAll('[data-review-front]').forEach(card=>{
  const id = Number(card.dataset.reviewFront)
  card.onclick = event=>{
   if (!event.target.closest('button')) open(id)
  }
  card.onkeydown = event=>{
   if (event.target!==card || !['Enter',' '].includes(event.key)) return
   event.preventDefault()
   open(id)
  }
  bindReviewOwnerActions(card,{edit:()=>edit(id),more:()=>more(id)})
 })
}
