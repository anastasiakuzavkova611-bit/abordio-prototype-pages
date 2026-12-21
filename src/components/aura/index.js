import { registry } from './registry.js'
import { templates } from './templates.js'
import { icons as sourceIcons } from './icons-manifest.js'
import {dietaryIcons} from './dietary-icons.js'
const icons=[...sourceIcons,...dietaryIcons]
import { prepareSetCard } from './set-card.js'
import {prepareAddActions} from './add-action.js'
export { registry, icons }

let sequence = 0
let nodeSequence = 0
function renderTree(tree, prefix) {
  if (Array.isArray(tree)) {
    const fragment = document.createDocumentFragment()
    tree.forEach(child => fragment.append(renderTree(child, prefix)))
    return fragment
  }
  if (typeof tree !== 'object') return document.createTextNode(String(tree ?? ''))
  const el = document.createElement(tree.tag)
  for (const [key, value] of Object.entries(tree.props)) {
    if (value == null || value === false) continue
    if (key === 'className') el.className = value
    else if (key === 'style') {
      if (typeof value === 'string') el.style.cssText = value
      else Object.assign(el.style, value)
    }
    else if (key === 'id') { el.id = `${prefix}-${value}-${++nodeSequence}`; el.dataset.figmaNode = value }
    else el.setAttribute(key, value === true ? '' : String(value))
  }
  tree.children.forEach(child => el.append(renderTree(child, prefix)))
  return el
}

function findGroup(key) {
  if(key==='625:1072')key='955:115'
  const matches = registry.filter(g => g.id === key || g.name === key)
  if (matches.length !== 1) throw new Error(`Use a unique Aura component ID: ${key}`)
  return matches[0]
}

/** Original SVG artwork. Use an ID when names repeat; color uses a mask without modifying the SVG. */
export function Icon(key, { label, color, size } = {}) {
  const matches = icons.filter(i => i.id === key || i.name === key)
  if (matches.length !== 1) throw new Error(`Use a unique icon ID: ${key}`)
  const icon = matches[0]
  const url = new URL(`../../assets/icons/${icon.file}`, import.meta.url).href
  const el = document.createElement(color ? 'span' : 'img')
  el.className = 'aura-icon'
  const width = size ?? icon.width, height = size ? size * icon.height / icon.width : icon.height
  el.style.width = `${width}px`; el.style.height = `${height}px`
  if (color) { el.style.mask = `url("${url}") center / contain no-repeat`; el.style.backgroundColor = color }
  else { el.src = url; el.alt = label || ''; el.width = width; el.height = height }
  if (label) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', label) }
  else el.setAttribute('aria-hidden', 'true')
  el.dataset.figmaId = icon.id
  return el
}

/**
 * Create any imported Aura component. `variantId` addresses every original variant exactly.
 * `props` uses the Figma property names from registry.schema; `text` overrides text by node ID.
 * Call element.update({ props, value, label, ... }) to update a mounted instance.
 */
export function createComponent(key, options = {}) {
  const group = findGroup(key)
  const host = document.createElement('div')
  host.className = 'aura-component'
  host.dataset.component = group.id
  const prefix = `aura-${++sequence}`
  let config = { ...options }
  let props, variant, root
  const emit = value => {
    config.value = value
    config.onChange?.(value)
    host.dispatchEvent(new CustomEvent('aura-change', { detail: value, bubbles: true }))
  }
  const changeProps = patch => {
    config = { ...config, variantId: undefined, props: { ...props, ...patch } }
    draw()
  }
  function activate(el, callback, { label, disabled = false, role = 'button', checked } = {}) {
    el.setAttribute('role', role)
    el.tabIndex = disabled ? -1 : 0
    if (label) el.setAttribute('aria-label', label)
    if (disabled) el.setAttribute('aria-disabled', 'true')
    if (checked !== undefined) el.setAttribute(role === 'button' ? 'aria-pressed' : 'aria-checked', String(checked))
    el.classList.add('aura-action')
    el.addEventListener('click', e => { if (!disabled) callback(e) })
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!disabled) callback(e) }
    })
  }
  function draw() {
    const fixed = config.variantId && group.variants.find(v => v.id === config.variantId)
    if (config.variantId && !fixed) throw new Error(`Unknown variant ${config.variantId} for ${group.name}`)
    props = { ...group.defaults, ...fixed?.props, ...config.props }
    variant = fixed || group.variants.find(v => Object.entries(v.props).every(([k,val]) => group.schema[k]?.type === 'boolean' && !['active','status','open','disabled','hover'].includes(k) || props[k] === val)) || group.variants[0]
    const tree = templates[fixed?.override || variant.override || group.id](props)
    root = renderTree(tree, prefix)
    host.replaceChildren(root)
    host.dataset.variant = fixed?.id || variant.id
    host.toggleAttribute('data-selected-control', props.state === 'Active' && ['Chips','Day Cells','Segment text'].includes(group.name))
    if (config.width) root.style.width = typeof config.width === 'number' ? `${config.width}px` : config.width
    if (config.exactSize) { root.style.width = `${variant.width}px`; root.style.minHeight = group.id === '612:1124' ? '' : `${variant.height}px` }
    if (group.id === '350:1805') prepareSetCard(root, {height:variant.height, radius:props.platform === 'Desktop' ? 24 : 16})
    if (config.text) for (const [node, value] of Object.entries(config.text)) {
      const target = [...root.querySelectorAll('[data-node-id],[data-figma-node]')].find(el => el.dataset.nodeId === node || el.dataset.figmaNode === `node-${node.replace(':','_')}`)
      if (target) target.textContent = String(value)
    }
    if (config.label !== undefined && ['Buttons','Button','Badge','Chips','Segment text','Tab Item','Day Cells'].includes(group.name)) {
      const text = root.querySelector('p'); if (text) text.textContent = config.label
    }
    if(group.id==='2:115'&&!/loading/i.test(props.state||''))prepareAddActions(root,true)
    if(group.name==='Toast'){
      if(config.label!==undefined)root.querySelector('.aura-toast__copy').textContent=config.label
      if(config.interactive!==false){
        if(props.action==='Link'){
          if(config.ariaLabel)root.setAttribute('aria-label',config.ariaLabel)
          root.addEventListener('click',e=>config.onClick?.(e))
        }else root.querySelector('.aura-toast__action').addEventListener('click',e=>{
          e.stopPropagation()
          if(config.onClose)config.onClose(e)
          else root.hidden=true
        })
      }
    }
    if(group.id==='882:619'){
      for(const [name,node] of Object.entries(config.slots||{})){
        const slot=root.querySelector(`[data-top-slot="${name}"]`)
        if(slot&&node)slot.replaceChildren(...(Array.isArray(node)?node:[node]))
      }
      for(const [name,fn] of Object.entries({back:config.onBack,action1:config.onAction1,action2:config.onAction2})){
        const button=root.querySelector(`[data-top-action="${name}"]`)
        if(button&&fn)button.addEventListener('click',fn)
      }
    }
    if (config.interactive === false) return
    const disabled = config.disabled === true || /disable|skeleton/i.test(props.state || '') || props.disabled === true || props.disabled === 'All'
    if (['Buttons','Button','Chips','Segment text','Day Cells','List item','Tab Item','Favourites'].includes(group.name)) {
      const toggle = ['Chips','Segment text','Tab Item','Favourites'].includes(group.name)
      activate(root, e => {
        if (toggle) {
          const next = !(props.active ?? props.state === 'Active')
          changeProps(group.name === 'Tab Item' ? { active: next } : { state: next ? 'Active' : 'Default' })
          emit(next)
          root.focus()
        }
        config.onClick?.(e)
      }, { label: config.ariaLabel || config.label || group.name, disabled: disabled || props.state === 'Icon/Loading', checked: toggle ? (props.active ?? props.state === 'Active') : undefined })
      if (props.state === 'Icon/Loading') root.setAttribute('aria-busy','true')
      if (!disabled && group.name === 'Buttons' && !config.variantId) {
        const normal = props.state
        const renderState = state => {
          const next = renderTree(templates[group.id]({ ...props, state }), prefix)
          root.className = next.className
          if (config.label !== undefined) next.querySelector('p')?.replaceChildren(config.label)
          root.replaceChildren(...next.childNodes)
        }
        root.addEventListener('pointerenter',()=>renderState('Hover'))
        root.addEventListener('pointerleave',()=>renderState(normal))
        root.addEventListener('pointerdown',()=>renderState('Press/Active'))
        root.addEventListener('pointerup',()=>renderState('Hover'))
      }
    } else if (group.id === '769:1212') {
      root.querySelector('button').addEventListener('click', e => config.onClick?.(e))
    } else if (['Toggle','Checkbox_item','Radio Buttons'].includes(group.name)) {
      const checked = config.checked ?? (group.name === 'Checkbox_item' ? ['on','disabled on','Only check'].includes(props.state) : group.name === 'Toggle' ? props.active : props.status)
      const input = document.createElement('input')
      input.type = group.name === 'Radio Buttons' ? 'radio' : 'checkbox'
      input.checked = checked; input.disabled = disabled
      input.name = config.name || prefix
      input.setAttribute('aria-label', config.ariaLabel || config.label || group.name)
      if (group.name === 'Toggle') input.setAttribute('role','switch')
      input.className = 'aura-native-check'
      host.style.position = 'relative'
      host.append(input)
      host._radioReset = () => { config.checked = false; changeProps({status:false}) }
      input.addEventListener('change', () => {
        const next = input.checked
        if (input.type === 'radio' && next) for (const sibling of document.querySelectorAll('[data-component="10:13558"]')) {
          const other = sibling.querySelector('input'); if (sibling !== host && other?.name === input.name) sibling._radioReset?.()
        }
        config.checked = next
        changeProps(group.name === 'Checkbox_item' ? {state:next?'on':'off'} : group.name === 'Toggle' ? {active:next} : {status:next})
        emit(next); host.querySelector('input')?.focus()
      })
    } else if (['Input','Input number','Input search','Text area'].includes(group.name)) {
      const paragraphs = [...root.querySelectorAll('p')].filter(p => !/helper|^\|$/i.test(p.textContent) && !p.className.includes('transparent'))
      const target = paragraphs.find(p=>/Новикова|^Н$/.test(p.textContent)) || paragraphs[0]
      if (target && !/Skeleton/.test(props.state)) {
        const input = document.createElement(group.name === 'Text area' ? 'textarea' : 'input')
        if (input.tagName === 'INPUT') input.type = config.inputType || (group.name === 'Input number' || props.type === 'Stepper' ? 'number' : props.type === 'Date' ? 'date' : props.type === 'Time' ? 'time' : group.name === 'Input search' ? 'search' : 'text')
        input.className = target.className + ' aura-native-input'
        input.placeholder = config.placeholder || target.textContent
        input.value = config.value ?? (/Filled/.test(props.state) ? target.textContent : '')
        input.disabled = disabled; input.name = config.name || group.name
        input.setAttribute('aria-label', config.ariaLabel || config.label || input.placeholder)
        input.setAttribute('aria-invalid', String(/Error/.test(props.state)))
        if (config.required) input.required = true
        if (config.min !== undefined) input.min = config.min
        if (config.max !== undefined) input.max = config.max
        input.addEventListener('input',()=>emit(input.value))
        target.replaceWith(input)
        host.classList.add('aura-field')
      }
    } else if (group.name === 'Stepper') {
      let value = Number(config.value ?? 1)
      const output = root.querySelector('p')
      const sync = () => { output.textContent = String(value); output.setAttribute('aria-live','polite') }
      sync()
      const controls = [root.firstElementChild,root.lastElementChild]
      controls.forEach((el,index)=>activate(el,()=>{
        value = Math.min(config.max ?? Infinity, Math.max(config.min ?? 0, value + (index ? 1 : -1) * (config.step ?? 1)))
        sync(); emit(value)
      },{label:index?'Увеличить':'Уменьшить',disabled:disabled || props.disabled === (index?'Right':'Left')}))
    } else if (group.name === 'Select') {
      const field = root.firstElementChild
      activate(field,()=>{ changeProps({open:!props.open,hover:true}); root.firstElementChild.focus() },{label:config.ariaLabel || config.label || props.type,disabled})
      field.setAttribute('aria-expanded',String(props.open)); field.setAttribute('aria-haspopup','dialog')
      root.addEventListener('keydown', e => { if(e.key==='Escape') {changeProps({open:false,hover:false});root.firstElementChild.focus()} })
      if (config.value !== undefined) { const p=field.querySelector('p');if(p)p.textContent=String(config.value) }
      if (props.open && !disabled) {
        const panel = root.lastElementChild
        const control = props.type === 'Data' ? createComponent('381:215',{value:config.value,onChange:choose}) : props.type === 'Time' ? createComponent('450:1489',{value:config.value,options:config.options,onChange:choose}) : createComponent('384:1135',{value:config.value,min:config.min,max:config.max,onChange:choose})
        function choose(value){emit(value);changeProps({open:false,state:'Filled',hover:false});root.firstElementChild.focus()}
        panel.replaceChildren(control)
      }
    } else if (group.name === 'Date picker') {
      const parsed = config.value ? new Date(`${config.value}T12:00:00`) : new Date()
      let month = Number.isNaN(parsed.getTime()) ? new Date() : parsed
      month = new Date(month.getFullYear(),month.getMonth(),1)
      const header = root.firstElementChild, body = root.lastElementChild
      const week = body.firstElementChild.cloneNode(true)
      function calendar(){
        header.querySelector('p').textContent = month.toLocaleDateString('ru-RU',{month:'long',year:'numeric'})
        body.replaceChildren(week)
        const count = new Date(month.getFullYear(),month.getMonth()+1,0).getDate()
        const start = month.getDay()
        let row
        for(let cell=0;cell<Math.ceil((start+count)/7)*7;cell++){
          if(cell%7===0){row=document.createElement('div');row.className='aura-calendar-row';body.append(row)}
          const day=cell-start+1
          const cellHost = document.createElement('div');cellHost.className='aura-calendar-cell';row.append(cellHost)
          if(day<1||day>count)continue
          const iso=[month.getFullYear(),String(month.getMonth()+1).padStart(2,'0'),String(day).padStart(2,'0')].join('-')
          cellHost.append(createComponent('366:763',{props:{type:'Basic',state:config.value===iso?'Active':'Default'},label:String(day),ariaLabel:iso,onClick:()=>{emit(iso);calendar()}}))
        }
      }
      activate(header.firstElementChild,()=>{month.setMonth(month.getMonth()-1);calendar()},{label:'Предыдущий месяц'})
      activate(header.lastElementChild,()=>{month.setMonth(month.getMonth()+1);calendar()},{label:'Следующий месяц'})
      calendar()
    } else if (group.name === 'Time slot picker') {
      const cells = [...root.querySelectorAll('p')]
      const selectedValue = config.value ?? config.options?.[4] ?? '11:00'
      cells.forEach((p,index)=>{
        const value = config.options?.[index] ?? `${String(10+Math.floor(index/4)).padStart(2,'0')}:${String(index%4*15).padStart(2,'0')}`
        p.textContent=value
        const cell=p.closest('[data-node-id],[data-figma-node]')?.parentElement || p.parentElement
        activate(cell,()=>{emit(value);draw()},{label:value,checked:selectedValue===value})
      })
    } else if (group.name === 'Time picker') {
      const value=String(config.value || '14:15').split(':').map(Number)
      const rows=[...root.children]
      const refresh=()=>rows.forEach((row,i)=>{const minutes=(value[0]*60+value[1]+(2-i)*15+1440)%1440;const ps=row.querySelectorAll('p');ps[0].textContent=String(Math.floor(minutes/60)).padStart(2,'0');ps[1].textContent=String(minutes%60).padStart(2,'0')})
      rows.forEach((row,i)=>activate(row,()=>{const minutes=(value[0]*60+value[1]+(2-i)*15+1440)%1440;emit(`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`);draw()},{label:`Сдвиг времени ${(2-i)*15} минут`}))
      refresh()
    } else if (['Segment control','Tab Bar'].includes(group.name)) {
      root.setAttribute('role','tablist')
      if(config.ariaLabel)root.setAttribute('aria-label',config.ariaLabel)
      const cells=[...root.children].filter(cell=>group.name!=='Segment control'||cell.dataset.name==='Segment text')
      cells.forEach((cell,index)=>{
        const selected=Number(config.value??0)===index
        if(group.name==='Segment control'){
          const label=cell.querySelector('p');
          if(label&&config.options?.[index]!=null)label.textContent=config.options[index];
          cell.style.background=selected?'var(--aura-color-text-primary,#2f3337)':'transparent';
          if(label)label.style.color=selected?'white':'var(--aura-color-text-primary,#2f3337)';
        }
        cell.setAttribute('role','tab');cell.setAttribute('aria-selected',String(selected));cell.tabIndex=selected?0:-1
        if(selected&&group.name!=='Segment control')cell.style.background='var(--aura-color-background-secondary)'
        const choose=()=>{emit(index);draw();root.children[index].focus()}
        cell.addEventListener('click',choose)
        cell.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?cells.length-1:(index+(e.key==='ArrowRight'?1:-1)+cells.length)%cells.length;emit(next);draw();root.children[next].focus()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();choose()}})
      })
    } else if (group.name === 'Card description') {
      const target=root.lastElementChild
      if(props.button)activate(target,()=>{changeProps({open:!props.open});emit(props.open)},{label:props.open?'Свернуть':'Развернуть'})
    }
    if (config.actions) for (const [label, fn] of Object.entries(config.actions)) {
      const el=[...root.querySelectorAll('p,[data-name]')].find(n=>n.textContent===label || n.dataset.name===label)
      if(el)activate(el,fn,{label})
    }
  }
  host.update = patch => { config={...config,...patch};draw();return host }
  draw()
  return host
}

export const AuraButton = options => createComponent('2:115',options)
export const BookingRecoveryCard = options => createComponent('769:1212',options)
export const Badge = options => createComponent('339:2',options)
export const Checkbox = options => createComponent('94:53',options)
export const Radio = options => createComponent('10:13558',options)
export const Toggle = options => createComponent('10:13329',options)
export const Input = options => createComponent('4:609',options)
export const InputNumber = options => createComponent('76:813',options)
export const InputSearch = options => createComponent('365:557',options)
export const TextArea = options => createComponent('4:864',options)
export const Select = options => createComponent('464:1333',options)
export const Stepper = options => createComponent('384:1135',options)
export const DatePicker = options => createComponent('381:215',options)
export const TabBar = (options = {}) => {
  const props = { type:'Indicator', buttonsStacked:false, background:true, shadow:true, ...options.props }
  const variantId = props.type === 'Indicator' ? '759:475'
    : props.type === 'Tab Bar' ? '759:478'
      : props.buttonsStacked ? '759:548' : '759:522'
  return createComponent('759:474',{ ...options, variantId, props })
}
export const BottomBar = TabBar
export const TopBar = options => createComponent('882:619',options)

export const PhotoPagination = options => createComponent('808:5',options)
export const RestaurantPhotoCard = options => createComponent('808:15',options)
