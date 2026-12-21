/** Local, source-derived geometry audit. Never reads Figma or changes the live prototype. */
export async function mountMobileAudit(root){
 const index=await fetch(new URL('./figma-mobile/index.json',import.meta.url)).then(r=>r.json())
 const selected=new URLSearchParams(location.search).get('ids')?.split(',')
 const queue=selected?index.filter(x=>selected.includes(x.id)):index
 root.innerHTML='<main style="padding:16px"><h1>Проверка сохранённых макетов</h1><p id="audit-progress">Подготовка</p><pre id="audit-result"></pre><div id="audit-frames" style="display:flex;gap:16px;align-items:flex-start"></div></main>'
 const stage=root.querySelector('#audit-frames'),progress=root.querySelector('#audit-progress'),out=root.querySelector('#audit-result'),rows=[]
 const load=(meta,mode)=>new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe');frame.style.cssText=`width:375px;height:${meta.height}px;border:0;flex:none;`;frame.title=mode+' '+meta.id
  frame.src='?mode=mobile&screen='+encodeURIComponent(meta.id)+'&qa='+mode
  stage.append(frame);const until=Date.now()+25000
  const check=()=>{try{if(frame.contentDocument?.querySelector('.fm-canvas[data-ready=true]'))return resolve(frame);if(Date.now()>until)return reject(Error('Screen timeout '+meta.id+' '+mode));setTimeout(check,40)}catch(error){reject(error)}};frame.onload=check
 })
 const measure=doc=>{
  const counts=new Map(),map=new Map(),canvas=doc.querySelector('.fm-canvas'),box=canvas.getBoundingClientRect()
  for(const n of canvas.querySelectorAll('[data-node-id],[id^="node-"]')){
   const id=n.getAttribute('data-node-id')||n.id,count=counts.get(id)||0;counts.set(id,count+1)
   const r=n.getBoundingClientRect(),s=doc.defaultView.getComputedStyle(n)
   map.set(id+'#'+count,{x:r.x-box.x,y:r.y-box.y,w:r.width,h:r.height,scroll:n.hasAttribute('data-fm-scroll'),visible:r.width>0&&r.height>0,font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,color:s.color,bg:s.backgroundColor,radius:s.borderRadius})
  }
  return map
 }
 for(const [i,meta]of queue.entries()){
  progress.textContent=`${i+1}/${queue.length} · ${meta.group} · ${meta.id}`
  let pair
  try{
   pair=await Promise.all([load(meta,'reference'),load(meta,'interactive')]);const a=measure(pair[0].contentDocument),b=measure(pair[1].contentDocument),issues=[]
   for(const[id,expected]of a){const got=b.get(id);if(!got){issues.push({id,missing:true});continue}if(!expected.visible&&!got.visible)continue
    const changed={};for(const k of ['x','y','w','h'])if(Math.abs(expected[k]-got[k])>.15&&!(got.scroll&&['w','h'].includes(k)))changed[k]=[Number(expected[k].toFixed(2)),Number(got[k].toFixed(2))]
    for(const k of ['font','size','weight','line','color','bg','radius'])if(expected[k]!==got[k])changed[k]=[expected[k],got[k]]
    if(Object.keys(changed).length)issues.push({id,...changed})
   }
   rows.push({id:meta.id,group:meta.group,nodes:a.size,issues})
  }catch(error){rows.push({id:meta.id,error:String(error)})}
  pair?.forEach(f=>f.remove());stage.replaceChildren()
  out.textContent=JSON.stringify({done:rows.length,total:queue.length,issues:rows.reduce((n,r)=>n+(r.issues?.length||0),0),rows},null,2)
 }
 progress.textContent='Проверка завершена';root.dataset.auditComplete='true'
}
