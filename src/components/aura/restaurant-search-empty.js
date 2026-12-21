// Aura Placeholder 582:161 / Icon 586:178. Copy and actions belong to the controller.
export function restaurantSearchEmpty({img,title='No restaurants found',description,action}) {
  return `<div class="empty ds-placeholder filter-empty" data-figma-node="582:161">${img('2b9a7.png','empty-illustration')}<div class="placeholder-copy"><h2>${title}</h2>${description?`<p>${description}</p>`:''}</div><div class="placeholder-actions">${action}</div></div>`;
}
