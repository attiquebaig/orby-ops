import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1])
V=['payments','payouts','invoices','owners','cancellations','tax','disputes','expenses']
JS=r"""()=>{const T=[...document.querySelectorAll('.fzt')].find(t=>t.offsetParent);if(!T)return null;const H=T.querySelector('.lth');if(!H||getComputedStyle(H).display==='none')return {phone:true};
 const hs=[...H.children],rows=[...T.querySelectorAll('.ltr')].slice(0,6),bad=[];
 hs.forEach((h,i)=>{if(!h.textContent.trim())return;const hr=h.getBoundingClientRect(),hal=getComputedStyle(h).textAlign;
   rows.forEach(r=>{const c=r.children[i];if(!c||!c.textContent.trim())return;const rg=document.createRange();rg.selectNodeContents(c);const cr=rg.getBoundingClientRect(),box=c.getBoundingClientRect();
     const right=/right|end/.test(getComputedStyle(c).textAlign)||getComputedStyle(c).alignItems==='flex-end';
     if(right&&!/right|end/.test(hal))bad.push('header not right: '+h.textContent);
     if(!right&&/right|end/.test(hal))bad.push('header right, cell left: '+h.textContent);
     if(cr.right>box.right+2)bad.push('overflow '+h.textContent+' «'+c.textContent.trim().slice(0,20)+'»');});});
 const tops=rows.map(r=>{const first=[...r.children].filter(c=>c.textContent.trim()&&!c.querySelector('button')).map(c=>{const rg=document.createRange();const t=[...c.querySelectorAll('*')].concat([c]).find(x=>[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));rg.selectNodeContents(t||c);return Math.round(rg.getClientRects()[0]?rg.getClientRects()[0].top:0)});return Math.max(...first)-Math.min(...first)});
 return {wide:T.scrollWidth>T.clientWidth+2||[...T.querySelectorAll('.ltr')].some(r=>r.scrollWidth>r.clientWidth+2),cols:hs.length,bad:[...new Set(bad)].slice(0,6),firstLineSpread:tops}}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':W,'height':1000},is_mobile=W<800,has_touch=W<800);setup(c);t=c.new_page()
  errs=[];t.on('pageerror',lambda e:errs.append(str(e)))
  for v in V:
    t.goto('http://localhost:8800/finance/index.html#'+v);t.wait_for_timeout(1100)
    print(v,t.evaluate(JS))
    if len(sys.argv)>2:
      el=t.evaluate("(()=>{const T=[...document.querySelectorAll('.fzt')].find(t=>t.offsetParent);if(!T)return null;T.scrollIntoView({block:'start'});const r=T.getBoundingClientRect();return [r.x,r.y,r.width,Math.min(r.height,520)]})()")
      t.wait_for_timeout(300)
      if el:
        el=t.evaluate("(()=>{const T=[...document.querySelectorAll('.fzt')].find(t=>t.offsetParent);const r=T.getBoundingClientRect();return [r.x,Math.max(0,r.y-50),r.width,Math.min(r.height+50,560)]})()")
        t.screenshot(path='/tmp/ft_%s_%d.png'%(v,W),clip={'x':max(0,el[0]-8),'y':el[1],'width':el[2]+16,'height':el[3]})
  print('errors',errs)
  b.close()
