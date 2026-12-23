import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
Q=[('N92VT','fleet/index.html#N92VT'),('Marcus','crew/index.html#hale'),('Voss','clients/index.html#c1'),('INV-31','finance/index.html#INV-31'),('oil pressure','maintenance/index.html#SQ-3318'),('audit log','settings/index.html#audit'),('team','team/index.html#'),('Caldwell','requests/')]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':int(sys.argv[1]),'height':900});setup(c);t=c.new_page()
  errs=[];t.on('pageerror',lambda e:errs.append(str(e)))
  for q,want in Q:
    t.goto('http://localhost:8800/billing/index.html');t.wait_for_timeout(900)
    si=[e for e in t.query_selector_all('header input[type=search], input[role=combobox]') if e.is_visible()]
    if not si:
      t.keyboard.press('Control+k');t.wait_for_timeout(300)
    else: si[0].click()
    t.keyboard.type(q);t.wait_for_timeout(400)
    first=t.evaluate("(()=>{const b=[...document.querySelectorAll('.sri')].find(x=>x.offsetParent);return b?b.innerText.replace(/\\s+/g,' '):null})()")
    t.keyboard.press('Enter');t.wait_for_timeout(1400)
    print(q,'|',first,'|',t.url.split('8800/')[1], 'OK' if want.split('#')[0] in t.url else 'XX')
  print('errors',errs[:3])
  b.close()
