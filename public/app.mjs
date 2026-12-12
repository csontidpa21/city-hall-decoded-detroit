import {projects,demo} from './catalog.mjs';
const $=s=>document.getElementById(s);
const node=(tag,value)=>{const e=document.createElement(tag);if(value)e.textContent=value;return e;};
let selected='renovation', seq=0;
function choose(id){
 selected=id; ++seq; $('build').disabled=false;
 for(const b of $('choices').children)b.setAttribute('aria-pressed',String(b.dataset.id===id));
 render(id,demo(id));
}
for(const [id,p] of Object.entries(projects)){
 const b=node('button',p.label);b.type='button';b.className='choice';b.dataset.id=id;
 b.append(node('small',p.tagline));b.addEventListener('click',()=>choose(id));$('choices').append(b);
}
function render(id,data,msg){
 $('result-title').textContent=projects[id].label;
 $('mode').textContent=data.mode==='live'?'Live · sourced':'Guided demo';
 $('notice').textContent=msg??(data.mode==='live'?'Tavily located official pages; Claude drafted the checklist. Verify details in the linked guidance.':'Demo checklist based on official city pages.');
 $('steps').replaceChildren();
 data.steps.forEach((step,i)=>{
  const item=node('div');item.className='step';
  const c=node('input');c.type='checkbox';c.id='step-'+i;
  const section=node('div'), label=node('label',step.title);label.htmlFor=c.id;
  section.append(label,node('p',step.detail));
  for(const j of step.sources){ const s=data.sources[j]; if(!s)continue;
   try{const u=new URL(s.url);if(u.protocol!=='https:'||u.hostname!=='detroitmi.gov')continue;
    const link=node('a',s.title);link.href=u.href;link.target='_blank';link.rel='noopener noreferrer';section.append(link,node('br'));
   }catch{}
  }
  item.append(c,section);$('steps').append(item);
 });
}
$('build').addEventListener('click',async()=>{
 const id=selected, ticket=++seq; $('build').disabled=true;$('notice').textContent='Checking for a live checklist…';
 try{
  const r=await fetch('./api/checklist',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({project:id})});
  if(!r.ok)throw Error();const data=await r.json();if(ticket!==seq)return;
  render(id,data,data.mode==='demo'?(data.reason==='unconfigured'?'Live keys aren’t configured. Showing the sourced demo.':'Live lookup unavailable. Showing the sourced demo.'):undefined);
 }catch{if(ticket===seq)render(id,demo(id),'Showing the sourced demo. Live lookup is available from the configured local app.');}
 finally{if(ticket===seq)$('build').disabled=false;}
});
choose(selected);
