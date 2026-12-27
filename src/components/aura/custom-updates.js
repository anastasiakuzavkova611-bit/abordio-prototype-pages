import {RestaurantCard} from './restaurant-card.js'
import {ReservationCard} from './reservation-card.js'
import {PhotoPagination,RestaurantPhotoCard} from './photo-pagination.js'
import {ReviewCardWithDate,ReviewSectionWithDate} from './review-date.js'
import { h } from './vdom.js'
import Button from './generated/2-115.js'
import { PinContent } from './pin-content.js'
import { MapPin } from './map-pin.js'
import {TopBarTemplate} from './top-bar.js'
import {Toast} from './toast.js'

const asset = file => new URL(`../../assets/prototype/${file}`, import.meta.url).href
const shell = (id, children, style = '') => h('div', { id: `node-${id.replace(':', '_')}`, style: `font-family:PT Root UI,Arial,sans-serif;box-sizing:border-box;${style}` }, children)
const image = (file, style) => h('img', { alt: '', src: asset(file), style })
const contentIds = { '607:885': { Text: '607:884', Photo: '607:883' }, '726:1583': { Text: '726:1584', Photo: '726:1586' } }
const nearbyIds = {
  '1-Default':'640:2260','1-Selected':'640:2321','2-Default':'640:2387','2-Selected':'640:2448','3-Default':'640:2514','3-Selected':'640:2575',
  '4-Default':'640:2641','4-Selected':'640:2702','5-Default':'640:2768','5-Selected':'640:2829','6-Default':'640:2895','6-Selected':'640:2956',
  '7-Default':'640:3022','7-Selected':'640:3083','8-Default':'640:3149','8-Selected':'640:3210','9-Default':'640:3276','9-Selected':'640:3337',
  '10-Default':'619:736','10-Selected':'640:3464'
}
const placeholderIds = { 'Something went wrong':'586:182','Sign in required':'586:181','Empty':'586:180','No internet connection':'586:179','No results found':'586:178' }

const cardMenu = () => shell('607:891', [
  image('nordic-table-new.png', 'width:100%;height:124px;object-fit:cover;border-radius:20px 20px 0 0'),
  h('div', { style:'padding:12px 16px;background:#fff;border-radius:0 0 20px 20px;display:grid;gap:4px' }, h('b', {}, 'Nordic Table'), h('span', { style:'font-size:14px;color:#7d7e7f' }, 'Modern European · €60'))
], 'width:361px;background:#fff;border-radius:20px;overflow:hidden')

const content = root => ({ type = 'Text' } = {}) => {
  const id = contentIds[root][type] || contentIds[root].Text
  const size = root === '726:1583' ? 64 : 148
  return shell(id, type === 'Photo' ? image('nordic-table-new.png', `width:${size}px;height:${size}px;object-fit:cover;border-radius:16px`) : h('div', { style:`width:${size}px;height:${size}px;padding:12px;border-radius:16px;background:#f5f7f9;display:grid;align-content:center;gap:4px` }, h('b', {}, 'Nordic Table'), h('span', { style:'font-size:12px;color:#7d7e7f' }, 'Restaurant')), `width:${size}px;height:${size}px`)
}

const mapPin = MapPin

const nearby = ({ count = '1', state = 'Default' } = {}) => {
  const id = nearbyIds[`${count}-${state}`] || nearbyIds['1-Default']
  const amount = Math.min(Number(count) || 1, 10)
  return shell(id, Array.from({length:amount},()=>MapPin({size:'52',state,numbers:false,width:72})), 'width:216px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 0;background:transparent')
}

const reservation = props => ReservationCard(props)
const placeholderAssets = {
  'Something went wrong':'placeholder-error.png',
  'Sign in required':'placeholder-sign-in.png',
  'Empty':'c9a12.png',
  'No internet connection':'placeholder-no-internet.png',
  'No results found':'2b9a7.png'
}
const placeholderIcon = ({ state = 'Sign in required' } = {}) => shell(
  placeholderIds[state] || placeholderIds['Sign in required'],
  image(placeholderAssets[state] || placeholderAssets['Sign in required'],'width:120px;height:120px;object-fit:contain'),
  'width:120px;height:120px'
)
const placeholder = () => shell('582:161', [
  placeholderIcon({state:'No results found'}),
  h('h2',{style:'margin:32px 16px 4px;font-size:24px;line-height:32px;text-align:center'},"We're not here yet"),
  h('p',{style:'margin:0 16px;font-size:16px;line-height:24px;text-align:center'},'But we’re constantly adding new locations. Maybe you’ll be able to book a spot here soon'),
  h('div',{style:'display:grid;gap:12px;padding-top:40px;width:100%'},...['Primary','Secondary'].map(type =>
    Button({iconLeft:false,iconRight:false,size:'L',state:'Default',type,label:'Btn name'})
  ))
], 'width:375px;display:flex;flex-direction:column;align-items:center;color:#2f3337')
const toast = Toast

const bottomBarTabs = [
  ['Home', '09c6c.svg', 'home'],
  ['Restaurant', '72111.svg', 'search-tab'],
  ['Favorites', '5aab1.svg', 'favorites'],
  ['Booking', '9bf8d.svg', 'bookings'],
  ['Profile', '5d4e1.svg', 'profile']
]

const homeIndicator = () => h('div', { className:'aura-bottom-bar__home-indicator', 'data-name':'Home Indicator' },
  h('div', { className:'aura-bottom-bar__line', 'data-name':'Line' })
)

const bottomBarButton = (type, label) => h('div', { className:`aura-bottom-bar__button aura-bottom-bar__button--${type.toLowerCase()}` },
  Button({ iconLeft:true, iconRight:true, size:'L', state:'Default', type, className:'aura-bottom-bar__button-control' })
)

const tabBar = ({ background = true, buttonsStacked = false, shadow = true, type = 'Indicator', rounded } = {}) => {
  if (type === 'Indicator') return h('div', {
    className:'aura-bottom-bar aura-bottom-bar--indicator',
    'data-node-id':'759:475',
    'data-name':'Type=Indicator, Buttons Stacked=Off'
  }, homeIndicator())

  const classes = [
    'aura-bottom-bar',
    `aura-bottom-bar--${type === 'Tab Bar' ? 'tabs' : 'buttons'}`,
    buttonsStacked ? 'is-stacked' : '',
    background && (rounded ?? type === 'Tab Bar') ? 'is-rounded' : '',
    background ? 'has-background' : '',
    shadow ? 'has-shadow' : ''
  ].filter(Boolean).join(' ')

  if (type === 'Tab Bar') return h('div', {
    className:classes,
    'data-node-id':'759:478',
    'data-name':'Type=Tab Bar, Buttons Stacked=Off'
  },
  h('nav', { className:'aura-bottom-bar__tabs', 'aria-label':'Main navigation' },
    ...bottomBarTabs.map(([label, file, action], index) => h('button', {
      className:index === 0 ? 'active' : '',
      type:'button',
      'data-action':action,
      'aria-current':index === 0 ? 'page' : null
    }, image(file, 'width:24px;height:24px'), h('span', {}, label)))
  ), homeIndicator())

  const primary = bottomBarButton('Primary', 'Btn name')
  const secondary = bottomBarButton('Secondary', 'Btn name')
  return h('div', {
    className:classes,
    'data-node-id':buttonsStacked ? '759:548' : '759:522',
    'data-name':`Type=Buttons, Buttons Stacked=${buttonsStacked ? 'On' : 'Off'}`
  }, h('div', { className:'aura-bottom-bar__actions' }, ...(buttonsStacked ? [primary, secondary] : [secondary, primary])), homeIndicator())
}

export const customTemplates = {
  '955:115': Toast,
  '882:619': TopBarTemplate,
  '817:1504': RestaurantCard,
  '490:1613': ReviewCardWithDate,
  '491:1656': ReviewSectionWithDate,
  '808:5': PhotoPagination,
  '808:15': RestaurantPhotoCard,
  '790:1315': PinContent,
  '607:891': cardMenu,
  '607:885': content('607:885'),
  '726:1583': content('726:1583'),
  '612:1124': mapPin,
  '640:3530': nearby,
  '723:1138': reservation,
  '582:161': placeholder,
  '586:183': placeholderIcon,
  '625:1072': toast,
  '759:474': tabBar
}
