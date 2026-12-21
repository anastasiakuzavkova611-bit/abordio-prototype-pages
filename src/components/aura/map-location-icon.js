// Aura location and location-cross icons share the map control's size and silhouette.
const inactiveSource = new URL('../../assets/icons/location-cross_outline_24--108-71.svg', import.meta.url).href;
const activeSource = new URL('../../assets/icons/location_outline_24--8-2150.svg', import.meta.url).href;

export function mapLocationIcon(enabled = false) {
  const source = enabled ? activeSource : inactiveSource;
  const name = enabled ? 'location_outline_24' : 'location-cross_outline_24';
  const color = enabled ? 'var(--aura-color-text-primary)' : 'var(--aura-color-text-secondary)';
  return `<span aria-hidden="true" data-icon="${name}" style="display:block;width:24px;height:24px;flex:none;background:${color};mask:url('${source}') center/24px 24px no-repeat;-webkit-mask:url('${source}') center/24px 24px no-repeat"></span>`;
}
