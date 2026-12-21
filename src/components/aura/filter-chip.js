export function filterChipMarkup({label,active,button,clear,trailing='',className=''}) {
  return `<div class="filter-chip ${className}${active?' chosen':''}">
    <button type="button" ${button}>${label}${trailing}</button>
    ${active?`<button type="button" ${clear}><span class="map-filter-cross" aria-hidden="true"></span></button>`:''}
  </div>`;
}
