import {escapeHTML} from '../../product-state.js';

// Shares the booking deadline with the controller; this is presentation only.
export function bookingButtonCountdown(time) {
 return `<span class="booking-button-countdown" data-hold-countdown>&nbsp;·&nbsp;<span data-payment-time role="timer" aria-live="off" aria-label="Time remaining to complete booking">${escapeHTML(time)}</span></span>`;
}
