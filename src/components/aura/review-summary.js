import {escapeHTML} from '../../product-state.js';

// User-selected rating summary; keeps the prototype's rating labels and live data.
export function reviewSummary({rating,count,action=''}) {
  const value=Number(String(rating).replace(',','.'));
  const label=value>=9?'Excellent':value>=7?'Good':'Rated';
  const summary=`<h2 class="review-summary__score">${escapeHTML(rating)}<small>/ 10</small></h2><div class="review-summary__description"><strong>${label}</strong><p><span>${count} ${count===1?'review':'reviews'}</span></p></div>`;
  return `<div class="reviews-summary${action?' has-review-action':''}">${action?`<div class="review-summary__row">${summary}</div>${action}`:summary}</div>`;
}
