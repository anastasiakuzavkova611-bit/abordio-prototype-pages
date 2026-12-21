import { AuraButton } from './aura/index.js'

export function Button({ label, variant = 'primary', pressed, onClick }) {
  const element = AuraButton({ label, onClick, props: {
    type: { primary: 'Primary', secondary: 'Secondary', ghost: 'Text' }[variant],
    size: 'M', iconLeft: false, iconRight: false,
    state: pressed ? 'Press/Active' : 'Default',
  } })
  if (pressed !== undefined) element.firstElementChild.setAttribute('aria-pressed', String(pressed))
  return element
}
