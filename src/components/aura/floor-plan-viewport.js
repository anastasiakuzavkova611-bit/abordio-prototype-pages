export const FLOOR_PLAN_WIDTH = 800
export const FLOOR_PLAN_HEIGHT = 520

// Open at the component's original scale, with a real table in view rather
// than the empty corner of the shared room coordinates.
export function floorFocusPosition({target, width, height, zoom = 1}) {
 if ((target.left + target.width) * zoom <= width && (target.top + target.height) * zoom <= height) {
  return {left:0,top:0}
 }
 const axis = (centre, extent, plan) => Math.max(0, Math.min(
  centre * zoom - extent / 2,
  plan * zoom - extent,
 ))
 return {
  left:axis(target.left + target.width / 2,width,FLOOR_PLAN_WIDTH),
  top:axis(target.top + target.height / 2,height,FLOOR_PLAN_HEIGHT),
 }
}

// Keep the plan point under the viewport centre in place while zooming.
// Clamp at the walls so reducing the scale never leaves an empty scroll range.
export function floorZoomPosition({left, top, width, height, from, to}) {
 const axis = (offset, extent, plan) => Math.max(0, Math.min(
  (offset + extent / 2) / from * to - extent / 2,
  plan * to - extent,
 ))
 return {left:axis(left,width,FLOOR_PLAN_WIDTH),top:axis(top,height,FLOOR_PLAN_HEIGHT)}
}
