import {bindReviewCards, reviewCard, sampleReviews} from '../../review-card.js'
import {reviewModeration, reviewOwnerActions} from '../../review-actions.js'

const photos = [1, 2, 4, 6, 7].map(id => ({photo: `venue-${id}.jpg`}))
const [longReview, shortWithPhotos, shortReview] = sampleReviews(photos, 0)
const ratingOnly = {...shortReview, rating: 8, text: ''}
const examples = [
  {label: 'Restaurant · guest preview', review: longReview, preview: true},
  {label: 'Restaurant · author preview', review: longReview, preview: true, own: true},
  {label: 'All reviews · published', review: longReview},
  {label: 'All reviews · expanded', review: longReview, expanded: true},
  {label: 'All reviews · short, without photos', review: shortReview},
  {label: 'All reviews · author, with photos', review: shortWithPhotos, own: true},
  {label: 'All reviews · Under moderation', review: longReview, own: true, pending: true},
  {label: 'My reviews · long review collapsed', review: longReview, own: true, personal: true},
  {label: 'My reviews · long review expanded', review: longReview, own: true, personal: true, expanded: true},
  {label: 'My reviews · rating only', review: ratingOnly, own: true, personal: true},
  {label: 'My reviews · Under moderation', review: longReview, own: true, personal: true, pending: true},
  {label: 'My reviews · rating Under moderation', review: ratingOnly, own: true, personal: true, pending: true},
]

export function mountReviewCardCatalog(root) {
  const select = document.createElement('select')
  select.setAttribute('aria-label', 'Review card variant')
  for (const [index, {label}] of examples.entries()) {
    select.add(new Option(label, String(index)))
  }
  const controls = document.createElement('div')
  controls.className = 'catalog-settings'
  controls.append(select)
  const stage = document.createElement('div')
  stage.className = 'prototype catalog-review-stage'
  root.append(controls, stage)

  function render() {
    const {review, own, personal, pending, preview, expanded} = examples[select.selectedIndex]
    stage.classList.toggle('detail-review-strip', !!preview)
    const data = {...review, own, moderation: pending ? 'pending' : undefined}
    stage.innerHTML = reviewCard(data, {
      authorLabel: personal ? null : undefined,
      moderation: reviewModeration(data),
      actions: own ? reviewOwnerActions() : '',
      expandable: !preview,
      expanded,
    })
    bindReviewCards(stage, [data], () => {})
    for (const button of stage.querySelectorAll('.review-photo-row button, .review-owner-actions button')) {
      button.disabled = true
    }
  }

  select.addEventListener('change', render)
  render()
}
