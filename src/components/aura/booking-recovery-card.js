import { h } from './vdom.js'
import Button from './generated/2-115.js'

const defaultImage = new URL('../../assets/prototype/venue-1.jpg', import.meta.url).href

/** Aura Card 769:1212. Presentation only; the booking controller owns recovery. */
export default function bookingRecoveryCard({ state = 'Incomplete', timeRemaining = '12:48', imageUrl = defaultImage } = {}) {
  const payment = state === 'Awaiting payment'
  const action = Button({ size:'S', state:'Default', type:'Primary', iconLeft:false, iconRight:false })
  action.tag = 'button'
  action.props = { ...action.props, type:'button', 'data-action':'resume-booking', className:action.props.className + ' aura-booking-recovery-card__action' }
  action.children.find(child => child.tag === 'p').children = [payment ? 'Pay deposit' : 'Continue']
  return h('section', {
    className:'aura-booking-recovery-card',
    'data-node-id':payment ? '769:1236' : '769:1213',
    'data-state':state,
    'aria-label':payment ? 'Awaiting payment' : 'Booking unfinished'
  }, h('img', { className:'aura-booking-recovery-card__image', src:imageUrl, alt:'' }),
  h('div', { className:'aura-booking-recovery-card__content' },
    h('div', { className:'aura-booking-recovery-card__status' },
      h('span', {}, payment ? 'Awaiting payment' : 'Booking unfinished'),
      payment ? h('span', { 'data-recovery-time':'' }, timeRemaining) : null),
    action))
}
