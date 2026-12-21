// Developer-only driver. It mounts the real app in a separate storage namespace.
export function mountLiveQA(root) {
  const run = new URLSearchParams(location.search).get('run') || 'payment-audit-v1';
  root.innerHTML = `<main style="padding:16px;font:14px system-ui"><h1>Abordio · isolated QA</h1><p>Local demo responses only. No payment provider. Separate test storage.</p><label>Scenario <select id="qa-case"><option value="payment">Deposit</option><option value="checkout">Checkout start</option><option value="table">Table hold</option><option value="table-free">Table hold without deposit</option><option value="reviews">Review errors</option><option value="replacement">Replacement conflict</option></select></label><button id="qa-start">Reset scenario</button><button id="qa-reload">Reload app</button><label>App width <select id="qa-width"><option>375</option><option>320</option></select></label><label>App height <select id="qa-height"><option>812</option><option>480</option></select></label><div id="qa-controls"></div><pre id="qa-report" aria-live="polite"></pre><iframe title="Isolated Abordio prototype" style="width:375px;height:812px;border:1px solid #ccc;box-sizing:content-box;display:block"></iframe></main>`;
  const actions = ['offline','online','expire-session','storage-fail','storage-ok','pending','declined','paid-unavailable','success','expire-hold','refund-failed','replacement-conflict','replacement-unknown','hold-last-seconds'];
  for (const action of actions) { const b=document.createElement('button');b.textContent=action;b.onclick=()=>frame.contentWindow.postMessage({qaCommand:action},location.origin);root.querySelector('#qa-controls').append(b); }
  let frame=root.querySelector('iframe');
  root.querySelector('#qa-width').onchange=e=>frame.style.width=e.target.value+'px';root.querySelector('#qa-height').onchange=e=>frame.style.height=e.target.value+'px';
  const load=(reset=false)=>{
    const config={run,scenario:root.querySelector('#qa-case').value,reset};
    const next=document.createElement('iframe');next.title=frame.title;next.style.cssText=frame.style.cssText;next.name=JSON.stringify(config);
    const links=[...document.querySelectorAll('head link[rel=stylesheet]')].map(e=>`<link rel="stylesheet" href="${e.href}">`).join('');
    next.srcdoc=`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">${links}<div id="root"></div><script type="module" src="${new URL('./qa-live-runtime.js',import.meta.url).href}"></script>`;
    frame.replaceWith(next);frame=next;
  };
  root.querySelector('#qa-start').onclick=()=>load(true);root.querySelector('#qa-reload').onclick=()=>load(false);
  window.addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data?.qaReport)root.querySelector('#qa-report').textContent=JSON.stringify(e.data.qaReport,null,2)});
  load();
}
