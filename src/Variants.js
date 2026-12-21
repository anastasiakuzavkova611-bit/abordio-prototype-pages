import { createComponent } from './components/aura/index.js'

const aura = (key, options = {}) => createComponent(key, { interactive: false, ...options })

function title(text, eyebrow) {
  const block = document.createElement('header')
  block.className = 'variant-heading'
  block.innerHTML = `${eyebrow ? `<p>${eyebrow}</p>` : ''}<h1>${text}</h1>`
  return block
}

function sectionTitle(text, action = '') {
  const row = document.createElement('div')
  row.className = 'variant-section-title'
  row.innerHTML = `<h2>${text}</h2>${action ? `<span>${action}</span>` : ''}`
  return row
}

function chip(label, active = false) {
  return aura('10:13353', {
    label,
    props: {
      iconLeft: false,
      iconRight: false,
      size: 'S',
      state: active ? 'Active' : 'Default',
      text: true,
      type: 'Secondary'
    }
  })
}

function searchField(placeholder = 'Restaurant or cuisine') {
  return aura('365:557', {
    placeholder,
    props: { state: 'Default', type: 'Search' }
  })
}

function primaryButton(label) {
  return aura('2:115', {
    label,
    width: 343,
    props: {
      iconLeft: false,
      iconRight: false,
      size: 'L',
      state: 'Default',
      type: 'Primary'
    }
  })
}

function restCard(style = 'Outlined') {
  return aura('341:129', { props: { platform: 'Modile', style } })
}

function phone(name, note, variant) {
  const article = document.createElement('article')
  article.className = 'variant-option'
  article.dataset.variant = variant

  const caption = document.createElement('div')
  caption.className = 'variant-caption'
  caption.innerHTML = `<span>${variant}</span><div><h2>${name}</h2><p>${note}</p></div>`

  const frame = document.createElement('div')
  frame.className = 'variant-phone'
  const screen = document.createElement('div')
  screen.className = 'variant-screen'
  screen.append(aura('344:1303'))

  const content = document.createElement('main')
  content.className = 'variant-content'
  screen.append(content)
  screen.append(aura('344:1060'))
  frame.append(screen)
  article.append(caption, frame)
  return { article, content }
}

function searchFirst() {
  const { article, content } = phone('Поиск первым', 'Быстрый переход к свободному столику', '01')
  content.append(title('Find a table', 'Amsterdam'))
  content.append(searchField())
  const chips = document.createElement('div')
  chips.className = 'variant-chips'
  chips.append(chip('Today', true), chip('19:00'), chip('2 guests'))
  content.append(chips, primaryButton('Show available tables'))
  content.append(sectionTitle('Available tonight', 'View all'))
  const card = restCard('Plain')
  card.classList.add('variant-main-card')
  content.append(card)
  return article
}

function collectionsFirst() {
  const { article, content } = phone('Подборки первым', 'Вдохновение до выбора параметров', '02')
  content.append(title('Where shall we go?', 'Amsterdam'))
  content.append(searchField('Search restaurants'))
  content.append(sectionTitle('Made for tonight', 'View all'))
  const feature = aura('350:1805', { props: { platform: 'Mobile', size: 'M' } })
  feature.classList.add('variant-feature-card')
  content.append(feature)
  content.append(sectionTitle('Popular collections'))
  const mini = document.createElement('div')
  mini.className = 'variant-mini-grid'
  mini.append(
    aura('350:1805', { props: { platform: 'Mobile', size: 'S' } }),
    aura('350:1805', { props: { platform: 'Mobile', size: 'S' } })
  )
  content.append(mini)
  return article
}

function availabilityFirst() {
  const { article, content } = phone('Свободные столики первым', 'Сразу показывает доступность на выбранное время', '03')
  content.append(title('Available tables', 'Amsterdam · Today'))
  const segment = aura('10:13244', { props: { badge: false, number: '3', platform: 'Mobile' } })
  segment.classList.add('variant-segment')
  content.append(segment)
  const chips = document.createElement('div')
  chips.className = 'variant-chips'
  chips.append(chip('18:00'), chip('19:00', true), chip('20:00'))
  content.append(chips)
  content.append(searchField('Filter restaurants'))
  content.append(sectionTitle('12 restaurants found', 'Map'))
  const card = restCard('Outlined')
  card.classList.add('variant-main-card')
  content.append(card)
  return article
}

export function mountVariants(root) {
  document.body.classList.add('variants-page')
  root.innerHTML = '<div class="variants-shell"><header class="variants-intro"><p>Aura design system · Abordio</p><h1>Three home-screen directions</h1></header><section class="variants-grid"></section></div>'
  root.querySelector('.variants-grid').append(searchFirst(), collectionsFirst(), availabilityFirst())
}
