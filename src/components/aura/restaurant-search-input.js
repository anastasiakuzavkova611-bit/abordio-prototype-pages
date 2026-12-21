// Shared by the restaurant map and collection lists.
export const restaurantSearchInput = img => `<div class="map-search-input">${img('0f401.svg')}<label><span>Find a restaurant</span><input aria-label="Find a restaurant" placeholder="Find a restaurant" value=""></label><button type="button" aria-label="Clear search" class="map-clear" hidden>${img('3b564.svg')}</button></div>`

export function bindRestaurantSearchInput(field, {value = '', onChange} = {}) {
  const input = field.querySelector('input'), clear = field.querySelector('.map-clear')
  input.value = value
  const sync = () => {
    clear.hidden = !input.value
    field.classList.toggle('has-value', !!input.value)
  }
  input.addEventListener('input', () => { sync(); onChange?.(input.value) })
  clear.onclick = () => { input.value = ''; input.dispatchEvent(new Event('input')); input.focus() }
  sync()
  return input
}
