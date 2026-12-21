import {notificationTimeline,notificationClock} from '../../notification-topics.js';
import {escapeHTML as esc} from '../../product-state.js';

// Message content/actions stay owned by the notification controller.
export function notificationThread({messages,detail,media}){
 return `<div class="notice-thread" role="feed">${notificationTimeline(messages).map(day=>`<section class="notice-day" ${day.label?`aria-label="${esc(day.label)}"`:''}>${day.label?`<div class="notice-day-label">${esc(day.label)}</div>`:''}${day.messages.map(n=>`<article class="notice-message" data-notice-message="${esc(n.id)}" aria-label="${esc(n.title)}">${media(n)}${detail(n)}<time class="notice-message-time" ${n.sentAt?`datetime="${new Date(n.sentAt).toISOString()}"`:''}>${notificationClock(n.sentAt)}</time></article>`).join('')}</section>`).join('')}</div>`;
}
