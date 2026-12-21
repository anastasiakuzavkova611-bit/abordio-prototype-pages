// B2C mobile 137:6735. Keep the existing restaurant and collection actions.
export function homeLimitedOffer(img) {
  return `<div class="offer-wrap data-block">
    <section class="offer" data-action="collection" data-category="limited">
      <div class="offer-content">
        <h2>Limited number of seats<br>for the evening — hurry up</h2>
        <div class="offer-stack">
          <div class="offer-card" data-action="restaurant" data-id="7" role="link" tabindex="0" aria-label="Open Atlantic Empire">
            <div class="offer-photo">${img('edefe.png')}</div>
            <div class="offer-details">
              <div class="offer-summary">
                <span class="offer-count">2 tables left</span>
                <div class="offer-restaurant"><b>Atlantic Empire</b><p class="muted">Italian, spanish</p></div>
              </div>
              <p class="offer-price">€35 average price</p>
            </div>
          </div>
        </div>
      </div>
      <button type="button" data-action="collection" data-category="limited">Choose restaurant</button>
    </section>
  </div>`
}
