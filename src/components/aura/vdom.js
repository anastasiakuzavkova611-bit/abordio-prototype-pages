// Minimal, framework-free tree factory used by the imported design templates.
export const Fragment = Symbol('Fragment')
export function h(tag, props, ...children) {
  children = children.flat(Infinity).filter(x => x !== false && x !== true && x != null)
  if (tag === Fragment) return children
  if (typeof tag === 'function') return tag({ ...props, children })
  return { tag, props: props || {}, children }
}
