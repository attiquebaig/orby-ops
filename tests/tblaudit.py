import sys,json;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]);PG=sys.argv[2].split(',') if len(sys.argv)>2 else ['overview','requests','messages','schedule','fleet','crew','compliance','logbooks','maintenance','damage','finance','wallet','incidentals','clients','pricing','empty-legs','billing','team','profile','settings']
AUD=r"""()=>{const out=[];const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
const right=c=>{const s=getComputedStyle(c);if(/right|end/.test(s.textAlign))return 'R';if(s.display.includes('flex')){if(s.flexDirection.startsWith('column')&&/end/.test(s.alignItems))return 'R';if(!s.flexDirection.startsWith('column')&&/end/.test(s.justifyContent))return 'R';if(/center/.test(s.justifyContent)&&!s.flexDirection.startsWith('column'))return 'C';}if(/center/.test(s.textAlign))return 'C';if(/end/.test(s.justifySelf))return 'R';return 'L'};
document.querySelectorAll('.ltbl').forEach((T,ti)=>{if(!vis(T))return;const H=[...T.children].find(x=>x.classList.contains('lth'));if(!H||!vis(H))return;const hs=[...H.children];const rows=[...T.children].filter(x=>x.classList.contains('ltr')&&vis(x)).slice(0,8);if(!rows.length)return;
 const name=(T.className||'').replace(/ltbl|fzt/g,'').trim()||('#'+ti);const iss=[];
 if(T.scrollWidth>T.clientWidth+4&&!/(auto|scroll)/.test(getComputedStyle(T).overflowX))iss.push('table wider than its box by '+(T.scrollWidth-T.clientWidth));
 hs.forEach((h,i)=>{const lab=h.textContent.trim();if(!lab)return;const cells=rows.map(r=>r.children[i]).filter(c=>c&&c.textContent.trim()&&!c.querySelector('button,select,input')||c&&c.querySelector('.fpill'));
   if(!cells.length)return;const al=cells.map(right);const R=al.filter(a=>a==='R').length,C=al.filter(a=>a==='C').length;const want=R>cells.length/2?'R':(C>cells.length/2?'C':'L');const ha=right(h);
   if(ha!==want)iss.push('header '+lab+' is '+ha+', cells '+want);
   const hr=h.getBoundingClientRect();cells.forEach(c=>{const rg=document.createRange();rg.selectNodeContents(c);const cr=rg.getBoundingClientRect(),b=c.getBoundingClientRect();if(cr.right>b.right+3||cr.left<b.left-3)iss.push('overflow in '+lab+' «'+c.textContent.trim().slice(0,18)+'»');});
   const cb=cells[0].getBoundingClientRect();if(Math.abs((hr.left+hr.right)/2-(cb.left+cb.right)/2)>Math.max(hr.width,cb.width))iss.push('header '+lab+' not over its column');});
 if(H.children.length!==rows[0].children.length)iss.push('header has '+H.children.length+' cols, rows '+rows[0].children.length);
 if(iss.length)out.push([name,[...new Set(iss)].slice(0,6)]);});
document.querySelectorAll('main table').forEach((T,ti)=>{if(!vis(T))return;const ths=[...T.querySelectorAll('thead th')];const tr=T.querySelector('tbody tr');if(!ths.length||!tr)return;const iss=[];
 ths.forEach((h,i)=>{const c=tr.children[i];if(!c)return;const a=getComputedStyle(h).textAlign,b=getComputedStyle(c).textAlign;const n=x=>/right|end/.test(x)?'R':(/center/.test(x)?'C':'L');if(n(a)!==n(b)&&h.textContent.trim())iss.push('th '+h.textContent.trim().slice(0,20)+' '+n(a)+' vs td '+n(b));});
 if(iss.length)out.push(['table#'+ti,iss.slice(0,6)]);});
return out}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':W,'height':900});setup(c);t=c.new_page()
  for pg in PG:
    u=pg.split('@');t.goto('http://localhost:8800/'+u[0]+'/index.html'+('#'+u[1] if len(u)>1 else ''));t.wait_for_timeout(1100)
    seen={}
    def run(tag):
      for n,iss in t.evaluate(AUD):
        k=n+'|'+'|'.join(iss)
        if k not in seen:seen[k]=1;print(pg,tag,n,iss)
    run('-')
    tabs=t.evaluate("[...document.querySelectorAll('main [role=tablist]')].filter(x=>x.offsetParent).map((tl,i)=>[...tl.querySelectorAll('[role=tab]')].map((b,j)=>i+':'+j))")
    for group in tabs[:3]:
      for key in group[:10]:
        i,j=map(int,key.split(':'))
        try:
          t.evaluate("([i,j])=>{const tl=[...document.querySelectorAll('main [role=tablist]')].filter(x=>x.offsetParent)[i];if(tl){const b=tl.querySelectorAll('[role=tab]')[j];if(b)b.click()}}",[i,j]);t.wait_for_timeout(350)
          run(key)
        except Exception as e:pass
  b.close()
