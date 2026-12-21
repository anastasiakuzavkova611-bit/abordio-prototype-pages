import {h} from './vdom.js'
import Badge from './generated/339-2.js'
import Chips from './generated/10-13353.js'

const preview = new URL('../../assets/prototype/aura-restaurant-card-preview.png', import.meta.url).href
const heart = new URL('../../assets/prototype/0a5d4.svg', import.meta.url).href
const sampleTimes = ['12:30', '15:00', '18:30', '20:00']

export function RestaurantCard({layout = 'Compact'} = {}) {
  const plain = layout === 'Plain'
  const rating = Badge({type: 'Rate', size: 'M', color: 'Green'})
  rating.props.className += ' aura-component'
  rating.children.find(child => child.tag === 'p').children = ['9,1']
  return h('article', {
    className: 'aura-restaurant-card',
    'data-text-layout': plain ? 'plain' : 'padded',
    'data-node-id': plain ? '817:1505' : '813:1249',
  }, [
    h('div', {className: 'restaurant-photo'}, [
      h('img', {src: preview, alt: ''}),
      h('span', {className: 'heart'}, h('img', {src: heart, alt: ''})),
    ]),
    h('div', {className: 'restaurant-info'}, [
      h('div', {className: 'restaurant-card-title'}, [
        h('strong', {}, 'Canal & Co. Riverside Kitchen'),
        h('span', {className: 'restaurant-card-rating'}, rating),
      ]),
      h('p', {className: 'restaurant-card-meta'}, 'Dutch, Seasonal · €38 average price'),
      h('p', {className: 'restaurant-card-meta restaurant-card-location'}, 'Amsterdam • 0.4 km from old town'),
      h('div', {className: 'times'}, sampleTimes.map(time => {
        const chip = Chips({type: 'Primary', size: 'S', state: 'Default', iconLeft: false, iconRight: false, text: true})
        const label = chip.children.find(child => child.tag === 'p')
        if (label) label.children = [time]
        chip.props.className += ' restaurant-card-sample-time'
        return chip
      })),
    ]),
  ])
}
