let data
export async function mountMobileComponentCatalog(root,query=''){
 data||=fetch(new URL('./figma-mobile/components.json',import.meta.url)).then(r=>r.json())
 const rows=(await data).filter(c=>(c.name+' '+c.group).toLowerCase().includes(query.toLowerCase()))
 if(!root.isConnected)return
 root.replaceChildren()
 const intro=document.createElement('p');intro.textContent='Компоненты из сохранённых макетов B2C Mobile с согласованной типографикой приложения. Исходные Figma-референсы сохраняются отдельно.';root.append(intro)
 if(!rows.length){root.append(document.createTextNode('Ничего не найдено'));return}
 const layout=document.createElement('div');layout.className='catalog-layout'
 const side=document.createElement('aside');side.className='catalog-sidebar'
 const main=document.createElement('section');main.className='catalog-main';layout.append(side,main);root.append(layout)
 const names=[...new Set(rows.map(c=>c.name))].sort((a,b)=>a.localeCompare(b))
 let chosen=names[0]
 const draw=name=>{
  chosen=name;side.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)))
  const variants=rows.filter(c=>c.name===name);main.replaceChildren()
  const title=document.createElement('h2');title.textContent=name
  const select=document.createElement('select');select.setAttribute('aria-label','Вариант из макета B2C Mobile')
  variants.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v.group+' · '+v.screenId+' · '+v.id;select.append(o)})
  const detail=document.createElement('p'),frame=document.createElement('iframe');frame.title='Актуальный компонент '+name;frame.style.cssText='display:block;width:375px;height:220px;border:0;background:transparent;max-width:100%;'
  const load=i=>{const c=variants[i],url=new URL(location.href);url.search='?mode=mobile&screen='+encodeURIComponent(c.screenId)+'&qa=reference&component='+encodeURIComponent(c.id);url.searchParams.set('componentHeadings','app');url.searchParams.set('componentName',c.name);frame.src=url.href;detail.textContent='Источник: '+c.group+' / '+c.screenId+' · '+c.id}
  select.onchange=()=>load(Number(select.value));main.append(title,select,detail,frame);load(0)
  const resize=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==='mobile-component-size'){frame.style.height=Math.ceil(e.data.height+32)+'px';detail.textContent+=' · '+Math.round(e.data.width)+'×'+Math.round(e.data.height)}}
  window.addEventListener('message',resize)
 }
 for(const name of names){const b=document.createElement('button');b.type='button';b.className='catalog-group';b.textContent=name;b.onclick=()=>draw(name);side.append(b)}
 draw(chosen)
}
