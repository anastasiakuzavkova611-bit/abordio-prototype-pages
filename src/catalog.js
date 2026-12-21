import {bookingSummaryCatalog} from './components/aura/booking-summary-card.js'
import {mountReviewCardCatalog} from './components/aura/review-card-catalog.js'
import { registry, icons, createComponent, Icon } from './components/aura/index.js'
import { mountMobileComponentCatalog } from './MobileComponentCatalog.js'

function el(tag, className='', text='') {
  const n=document.createElement(tag);n.className=className;if(text)n.textContent=text;return n
}
export function mountCatalog(root) {
  const initialTab=new URLSearchParams(location.search).get('section')==='review-cards'?'review-cards':'components'
  const state={tab:initialTab,query:'',group:registry[0].id,variant:null,interactive:true,pinProps:{},photoProps:{showPagination:true},reservationProps:{badge:true,buttons:true}}
  const page=el('main','catalog')
  const header=el('header','catalog-header')
  const intro=el('div');intro.append(el('p','catalog-kicker','БИБЛИОТЕКА ПРОТОТИПОВ'),el('h1','','Aura DS'))
  const back=el('a','catalog-back','Вернуться к прототипу');back.href='/'
  header.append(intro,back)
  const variantCount=registry.reduce((sum,group)=>sum+group.variants.length,0)
  const stats=el('p','catalog-summary',`${registry.length} групп · ${variantCount} вариантов · ${icons.length} иконок`)
  const nav=el('nav','catalog-tabs');nav.setAttribute('aria-label','Библиотека')
  for(const [key,label]of [['components','Компоненты'],['booking-cards','Booking card'],['review-cards','Review card'],['mobile','B2C Mobile'],['icons','Иконки']]){
    const btn=el('button','',label);btn.type='button';btn.dataset.tab=key
    btn.onclick=()=>{state.tab=key;state.query='';search.value='';draw()};nav.append(btn)
  }
  const search=el('input','catalog-search');search.type='search';search.placeholder='Найти компонент или иконку';search.setAttribute('aria-label','Поиск в библиотеке')
  search.addEventListener('input',()=>{state.query=search.value.toLowerCase();draw()})
  const content=el('div','catalog-content')
  page.append(header,stats,nav,search,content);root.replaceChildren(page)
  function draw(){
    nav.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===state.tab)))
    content.replaceChildren()
    if(state.tab==='booking-cards'){const examples=el('div','booking-summary-catalog');examples.innerHTML=bookingSummaryCatalog();examples.querySelectorAll('button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-label','Preview only');});content.append(examples);return}
    if(state.tab==='review-cards'){mountReviewCardCatalog(content);return}
    if(state.tab==='mobile'){mountMobileComponentCatalog(content,state.query);return}
    if(state.tab==='icons'){
      const filtered=icons.filter(i=>i.name.toLowerCase().includes(state.query)||i.id.includes(state.query))
      content.append(el('p','catalog-count',`${filtered.length} иконок`))
      const grid=el('div','icon-grid')
      filtered.forEach(icon=>{
        const card=el('button','icon-card');card.type='button';card.setAttribute('aria-label',icon.name+' '+icon.id)
        const graphic=Icon(icon.id,{color:'var(--aura-color-icon-primary)'})
        card.append(graphic,el('span','',icon.name),el('small','',icon.id))
        card.onclick=()=>{
          const code=`Icon('${icon.id}', { color: 'var(--aura-color-icon-primary)' })`
          const old=content.querySelector('.catalog-code');old?.remove()
          const pre=el('pre','catalog-code',code);content.prepend(pre)
        };grid.append(card)
      });content.append(grid);return
    }
    const groups=registry.filter(g=>(g.name+' '+g.page).toLowerCase().includes(state.query))
    if(!groups.some(g=>g.id===state.group)){state.group=groups[0]?.id;state.variant=null}
    if(!groups.length){content.append(el('p','','Ничего не найдено'));return}
    const layout=el('div','catalog-layout'),sidebar=el('aside','catalog-sidebar'),main=el('section','catalog-main')
    for(const group of groups){
      const b=el('button','catalog-group',group.name);b.type='button';b.setAttribute('aria-pressed',String(group.id===state.group));b.append(el('small','',`${group.page} · ${group.variants.length}`))
      b.onclick=()=>{state.group=group.id;state.variant=null;draw()};sidebar.append(b)
    }
    const group=groups.find(g=>g.id===state.group)
    const selected=group.variants.find(v=>v.id===state.variant)||group.variants[0]
    const title=el('div','catalog-title');title.append(el('h2','',group.name),el('p','',`${group.page} / ${group.variants.length} вариантов`))
    const settings=el('div','catalog-settings')
    const label=el('label','','Вариант '),select=el('select');select.setAttribute('aria-label','Вариант компонента')
    group.variants.forEach(v=>{const o=el('option','',`${v.name} · ${v.width}×${v.height}`);o.value=v.id;o.selected=v.id===selected.id;select.append(o)})
    select.onchange=()=>{state.variant=select.value;draw()};label.append(select)
    const toggleLabel=el('label','catalog-check'),toggle=el('input');toggle.type='checkbox';toggle.checked=state.interactive
    toggle.onchange=()=>{state.interactive=toggle.checked;draw()};toggleLabel.append(toggle,document.createTextNode('Интерактивный пример'))
    settings.append(label,toggleLabel)
    if(group.id==='612:1124'){
      for(const [key,caption]of [['name','Название ресторана'],['number','Количество']]){
        const field=el('label','',caption),input=el('input')
        input.type='text';input.value=state.pinProps[key]??group.defaults[key]
        input.setAttribute('aria-label',caption)
        input.oninput=()=>{
          state.pinProps[key]=input.value
          canvas.firstElementChild.update({props:state.pinProps})
          variants.querySelectorAll('.aura-component').forEach(component=>component.update({props:state.pinProps}))
        }
        field.append(input);settings.append(field)
      }
      const field=el('label','catalog-check'),input=el('input')
      input.type='checkbox';input.checked=state.pinProps.numbers??group.defaults.numbers
      input.setAttribute('aria-label','Показывать количество')
      input.onchange=()=>{state.pinProps.numbers=input.checked;draw()}
      field.append(input,document.createTextNode('Показывать количество'));settings.append(field)
    }
    if(group.id==='808:15'){
      const field=el('label','catalog-check'),input=el('input');input.type='checkbox';input.checked=state.photoProps.showPagination;input.setAttribute('aria-label','Показывать индикатор фото');input.onchange=()=>{state.photoProps.showPagination=input.checked;draw()};field.append(input,document.createTextNode('Показывать индикатор фото'));settings.append(field)
    }
    if(group.id==='723:1138'){
      for(const [key,caption] of [['badge','Показывать статус брони'],['buttons','Показывать действие отзыва']]){
        const field=el('label','catalog-check'),input=el('input');input.type='checkbox';input.checked=state.reservationProps[key];input.setAttribute('aria-label',caption);input.onchange=()=>{state.reservationProps[key]=input.checked;draw()};field.append(input,document.createTextNode(caption));settings.append(field)
      }
    }
    if(group.id==='882:619'){
      state.topBarProps??={}
      for(const [key,caption] of [['background','Background'],['shadow','Shadow'],['statusBar','Status bar'],['showTitle','Show title'],['customHeader','Custom header'],['additionalContent','Content below'],['action1','Action 1'],['action2','Action 2']]){
        const field=el('label','catalog-check'),input=el('input');input.type='checkbox';input.checked=state.topBarProps[key]??group.defaults[key];input.onchange=()=>{state.topBarProps[key]=input.checked;draw()};field.append(input,document.createTextNode(caption));settings.append(field)
      }
    }
    if(group.id==='759:474'){
      state.tabBarProps??={}
      const field=el('label','catalog-check'),input=el('input');input.type='checkbox';input.checked=state.tabBarProps.rounded??selected.props.rounded;input.onchange=()=>{state.tabBarProps.rounded=input.checked;draw()};field.append(input,document.createTextNode('Rounded'));settings.append(field)
    }
    const canvas=el('div','catalog-canvas')
    const feedback=el('p','catalog-feedback',state.interactive?'Нажмите на компонент или используйте клавиатуру.':'Точный вариант из Figma.')
    feedback.setAttribute('aria-live','polite')
    const componentProps=group.id==='759:474'?state.tabBarProps:group.id==='882:619'?state.topBarProps:group.id==='612:1124'?state.pinProps:group.id==='808:15'?state.photoProps:group.id==='723:1138'?state.reservationProps:{}
    const demo=createComponent(group.id,{variantId:selected.id,props:componentProps,interactive:state.interactive,exactSize:!state.interactive,onChange:v=>{feedback.textContent=`Значение: ${v}`},onClick:()=>{feedback.textContent='Действие выполнено'}})
    if(group.id==='882:619'){
      const slots={}
      if(componentProps.customHeader)slots.header=createComponent('4:609',{placeholder:'Find a restaurant',value:'',props:{iconLeft:false,iconRight:false},width:'100%'})
      if(componentProps.additionalContent)slots.below=createComponent('4:609',{placeholder:'Search',value:'',props:{iconLeft:false,iconRight:false},width:'100%'})
      demo.update({slots})
    }
    canvas.append(demo)
    const code=el('pre','catalog-code',`createComponent('${group.id}', { variantId: '${selected.id}' })`)
    const details=el('details','catalog-variants'),summary=el('summary','',`Все варианты (${group.variants.length})`)
    const variants=el('div','variant-grid')
    details.append(summary,variants)
    details.addEventListener('toggle',()=>{
      if(!details.open||variants.children.length)return
      for(const v of group.variants){
        const card=el('article','variant-card'),stage=el('div','variant-stage')
        stage.append(createComponent(group.id,{variantId:v.id,props:componentProps,interactive:false,exactSize:true}))
        card.append(el('h3','',v.name),stage,el('small','',`${v.width} × ${v.height} · ${v.id}`));variants.append(card)
      }
    })
    main.append(title,settings,canvas,feedback,code,details)
    layout.append(sidebar,main);content.append(layout)
  }
  draw()
}
