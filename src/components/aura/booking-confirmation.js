import {infoBadge} from './info-badge.js';
import {bookingHoldTimer} from './booking-hold-timer.js';
import {BOOKING_DURATION} from '../../booking-model.js';
import {bookingDate, bookingStatus, statusLabel, cancellationDeadline, escapeHTML} from '../../product-state.js';
import {searchDetails} from '../../search-data.js';
import {listItem} from './list-item.js';

const phoneIcon = new URL('../../assets/icons/phone_outline_24--8-2048.svg', import.meta.url).href;
const mapIcon = new URL('../../assets/icons/location_map_outline_24--8-2152.svg', import.meta.url).href;
const closeIcon = new URL('../../assets/icons/cancel_outline_24--8-2001.svg', import.meta.url).href;
const checking = {illustration: 'checking', color: 'blue'};
const outcomes = {
  confirmed: {title: 'Booking confirmed', illustration: 'confirmed', color: 'green', closeLabel: 'Close booking confirmation'},
  declined: {title: 'Payment declined', illustration: 'card', color: 'red'},
  payment_pending: {...checking, title: 'Checking your payment'},
  booking_pending: {...checking, title: 'Checking your booking', closeLabel: 'Close booking status'},
  refund_pending: {title: 'Booking not confirmed', illustration: 'refund-requested', color: 'orange'},
  refunded: {title: 'Deposit refunded', illustration: 'refunded', color: 'green'},
  refund_failed: {title: 'We need to check your refund', illustration: 'refund-check', color: 'orange'},
};

export function bookingOutcomeStatus(outcome, {timer = '', message = '', elapsed = ''} = {}) {
  const {title, illustration, color, closeLabel = 'Close payment result'} = outcomes[outcome];
  const illustrationUrl = new URL('../../assets/prototype/booking-result-' + illustration + '.png', import.meta.url).href;
  return `<section class="booking-outcome-status" data-booking-outcome="${outcome}" aria-labelledby="booking-outcome-title"
    style="--booking-outcome-accent:var(--aura-color-accent-${color})">
    <button type="button" class="booking-outcome-close" data-booking-outcome-close
      aria-label="${closeLabel}"
      style="--booking-outcome-close-icon:url('${closeIcon}')"></button>
    <img class="booking-outcome-mark" src="${illustrationUrl}" width="80" height="80" alt="">
    <h1 id="booking-outcome-title" class="aura-type-title-h3">${title}</h1>
    ${elapsed ? `<span class="booking-payment-elapsed" role="timer" aria-label="Time since payment was submitted"><span data-payment-check-time>${escapeHTML(elapsed)}</span> elapsed</span>` : ''}
    ${message ? `<p>${escapeHTML(message)}</p>` : ''}
    ${timer ? `<div class="booking-outcome-timer" data-payment-deadline>${bookingHoldTimer(timer)}</div>` : ''}
  </section>`;
}

export function bookingRestaurantPhone(restaurant) {
  const phone = restaurant.bookingPhone;
  if (!phone?.display) return '';

  const row = listItem({
    title: phone.display,
    caption: phone.demo ? 'Demo restaurant phone' : 'Restaurant phone',
    iconUrl: phoneIcon,
    chevron: Boolean(phone.dial),
    instance: 'booking-restaurant-phone',
  });
  return phone.dial
    ? `<a class="booking-checkout-row booking-restaurant-phone" href="tel:${escapeHTML(phone.dial)}">${row}</a>`
    : `<div class="booking-checkout-row booking-restaurant-phone">${row}</div>`;
}

function visitTime(booking) {
  const ends = new Date(booking.at + (booking.duration || BOOKING_DURATION)).toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit',
  });
  return `${bookingDate(booking)}–${ends}`;
}

function confirmationFact(label, value) {
  return `<div><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`;
}

function confirmationCallButton(phone) {
  if (!phone?.display) return '';
  const icon = `<span aria-hidden="true" style="--booking-contact-icon:url('${phoneIcon}')"></span>`;
  return phone.dial
    ? `<a class="booking-confirmation-action" href="tel:${escapeHTML(phone.dial)}" aria-label="Call restaurant">${icon}</a>`
    : `<button type="button" class="booking-confirmation-action" data-booking-demo-call aria-label="Call restaurant">${icon}</button>`;
}

export function bookingConfirmationDetails(booking, restaurant, {detail = false, showPhone = true, statusBadge = false, actions = ''} = {}) {
  const city = booking.city || 'Amsterdam';
  const area = searchDetails[booking.restaurant]?.area;
  const district = city === 'Amsterdam' && area === 'Center' ? 'Centrum' : area;
  const address = restaurant.address || [district, city].filter(Boolean).join(', ');
  const table = booking.tableDescription ? `${booking.table} · ${booking.tableDescription}` : booking.table;
  return `<section class="booking-confirmation-details booking-outcome-details" aria-label="Booking details">
    <div class="booking-confirmation-venue">
      <div>
        <h2>${escapeHTML(restaurant.name)}</h2>
        <p>${escapeHTML(address)}</p>
      </div>
      <div class="booking-confirmation-actions">
        ${showPhone ? confirmationCallButton(restaurant.bookingPhone) : ''}
        <button type="button" class="booking-confirmation-action" data-booking-map aria-label="Open restaurant map">
          <span aria-hidden="true" style="--booking-contact-icon:url('${mapIcon}')"></span>
        </button>
      </div>
    </div>
    <dl class="booking-confirmation-facts">
      ${confirmationFact('Date &amp; time', visitTime(booking))}
      ${confirmationFact('Guests', booking.guests)}
      ${confirmationFact('Table', table)}
      ${detail ? `<div><dt>Status</dt><dd>${statusBadge ? infoBadge(statusLabel(booking)) : `<span class="semantic-status ${bookingStatus(booking)}">${statusLabel(booking)}</span>`}</dd></div>` : ''}
      ${detail && booking.discount > 0 ? confirmationFact('Discount', `${booking.discount}%`) : ''}
    </dl>
    ${booking.deposit > 0 ? `<dl class="booking-confirmation-facts booking-confirmation-deposit">
      ${confirmationFact('Deposit', `€${booking.deposit}`)}
      ${!detail || bookingStatus(booking) === 'confirmed' ? confirmationFact('Full refund until', bookingDate({at:cancellationDeadline(booking)})) : ''}
      ${detail ? confirmationFact('Deposit status', booking.refundStatus === 'refunded' ? 'Refunded' : booking.refundStatus === 'pending' ? 'Refund requested' : booking.refundStatus === 'not-refundable' ? 'Non-refundable' : 'Paid') : ''}
    </dl>` : ''}
    ${actions ? `<div class="profile-actions">${actions}</div>` : ''}
  </section>`;
}
