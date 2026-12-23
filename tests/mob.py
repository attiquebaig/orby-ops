import sys,json;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
PG=['overview','requests','messages','schedule','fleet','crew','compliance','logbooks','maintenance','damage','finance','wallet','incidentals','clients','pricing','empty-legs','billing','team','profile','settings']+['settings#'+x for x in ['comp','ver','ops','mile','crewapp','apt','int','ai','api','rec','audit']]+['team#roles','team#records','profile#notifications','profile#security','profile#preferences']
W=int(sys.argv[1]) if len(sys.argv)>1 else 390
shots='shots' in sys.argv
JS=r"""(W)=>{const out={clip:[],tabs:[],sw:document.scrollingElement.scrollWidth};
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
document.querySelectorAll('main *, header.top *').forEach(e=>{if(!vis(e))return;const s=getComputedStyle(e);
 const hasText=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);if(!hasText)return;
 if(e.scrollWidth>e.clientWidth+2&&(s.overflowX!=='visible'||s.textOverflow==='ellipsis')&&!/(auto|scroll)/.test(s.overflowX))out.clip.push((e.tagName+'.'+(e.className.baseVal===undefined?e.className:'')).slice(0,40)+' «'+e.textContent.trim().slice(0,40)+'»');
 if(s.webkitLineClamp&&s.webkitLineClamp!=='none'&&e.scrollHeight>e.clientHeight+2)out.clip.push('clamp '+e.tagName+'.'+String(e.className).slice(0,30)+' «'+e.textContent.trim().slice(0,30)+'»');});
document.querySelectorAll('[role=tablist]').forEach(t=>{if(!vis(t))return;const b=[...t.children].filter(vis);if(b.length<2)return;const tops=new Set(b.map(x=>Math.round(x.getBoundingClientRect().top)));
 if(tops.size>1)out.tabs.push(String(t.className).slice(0,40)+' rows='+tops.size+' n='+b.length);
 const sc=getComputedStyle(t).overflowX;b.forEach(x=>{if(x.scrollWidth>x.clientWidth+2)out.tabs.push('btnclip «'+x.textContent.trim().slice(0,20)+'»')});});
return out;}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':W,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1);setup(c);t=c.new_page()
  t.add_init_script("addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='.rv{opacity:1!important;animation:none!important;transform:none!important}';document.head.appendChild(s)})")
  for pg in PG:
    t.goto('http://localhost:8800/'+(pg.split('#')[0])+'/index.html'+('#'+pg.split('#')[1] if '#' in pg else ''));t.wait_for_timeout(1300)
    r=t.evaluate(JS,W)
    if r['clip'] or r['tabs'] or r['sw']>W:print(pg,json.dumps({k:(v[:8] if isinstance(v,list) else v) for k,v in r.items()}))
    if shots:t.screenshot(path=f'/tmp/mb_{W}_{pg}.png',full_page=True)
  b.close()
