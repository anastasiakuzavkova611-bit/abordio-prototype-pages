import {escapeHTML} from '../../product-state.js';
import {actionBarMarkup} from './action-bar.js';

export function depositExplanation({amount,cancellationHours,reason}){
 const refund=escapeHTML(String(amount));
 const hours=escapeHTML(String(cancellationHours));
 const unit=cancellationHours===1?'hour':'hours';
 const description=reason==='This restaurant requires a deposit for every booking.'
  ?'The restaurant requires a deposit to confirm your booking.'
  :`${reason} Your booking is confirmed after payment.`;
 return `<div class="filter-handle" aria-hidden="true"></div>
 <div class="aura-deposit-hero"><h2 id="deposit-explanation-title">Your deposit</h2><div class="aura-deposit-amount">€${refund}</div><p>${escapeHTML(description.trim())}</p></div>
 <dl class="aura-deposit-refunds" aria-label="Deposit refund conditions">
  <div><dt><strong>Full refund</strong><span>Cancel at least ${hours} ${unit} before</span></dt><dd>€${refund}</dd></div>
  <div><dt><strong>No refund</strong><span>Cancel less than ${hours} ${unit} before</span></dt><dd>€0</dd></div>
 </dl>
 <footer class="aura-deposit-footer">${actionBarMarkup({className:'page-action-component',actions:'<button type="button" class="primary" data-close-deposit>Got it</button>'})}</footer>`;
}
