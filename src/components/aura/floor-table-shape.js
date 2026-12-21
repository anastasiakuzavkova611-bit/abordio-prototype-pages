const top = x => [x, 4, 0];
const bottom = x => [x, 66, 180];
const left = y => [3, y, -90];
const right = y => [65, y, 90];

const layouts = {
  2: [left(33), right(33)],
  3: [top(34), left(33), right(33)],
  4: [top(34), right(33), bottom(34), left(33)],
  6: [top(23), top(45), right(33), bottom(23), bottom(45), left(33)],
  8: [top(23), top(45), right(23), right(42), bottom(23), bottom(45), left(23), left(42)],
};

const roundSix = [[34, 0, 0], [62.7, 16.5, 60], [62.7, 49.5, 120], [34, 66, 180], [5.6, 49.5, -120], [5.6, 16.5, -60]];
const chairImages = [
  new URL('../../assets/icons/floor-chairs/chair-0.svg', import.meta.url).href,
  new URL('../../assets/icons/floor-chairs/chair-1.svg', import.meta.url).href,
  new URL('../../assets/icons/floor-chairs/chair-2.svg', import.meta.url).href,
  new URL('../../assets/icons/floor-chairs/chair-3.svg', import.meta.url).href,
  new URL('../../assets/icons/floor-chairs/chair-4.svg', import.meta.url).href,
  new URL('../../assets/icons/floor-chairs/chair-5.svg', import.meta.url).href,
];

// Shape and seating geometry from Figma, “Shapes & seat counts” (956:220253).
export function floorTableShape({shape, seats}) {
  const hasChairImages = shape === 'round' && seats === 6;
  const chairs = hasChairImages ? roundSix
    : shape === 'round' && seats === 2 ? [top(34), bottom(34)]
    : layouts[seats] || layouts[4];
  return chairs.map(([x, y, angle], index) =>
    `<span aria-hidden="true" class="floor-seat" style="left:${x}px;top:${y}px;transform:rotate(${angle}deg)">${hasChairImages ? `<img src="${chairImages[index]}" alt="">` : '<i></i>'}</span>`
  ).join('') + `<span class="tabletop">${seats}</span>`;
}
