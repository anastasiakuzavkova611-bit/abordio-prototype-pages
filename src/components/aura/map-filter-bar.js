export function mapFilterBar({filters, sort, defaultSort, context, img}) {
  const anyActive=Object.values(filters).some(value=>Array.isArray(value)?value.length:Boolean(value));
  return `<div class="map-filter-bar" data-filter-context="${context}">
    <button type="button" class="map-filter-icon ${anyActive||sort!==defaultSort?'chosen':''}" data-action="filters" aria-label="Filters and sorting" aria-haspopup="dialog">${img('4fce6.svg')}</button>
  </div>`;
}
