import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]);R=[]
def ok(n,c):R.append((n,bool(c)))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':W,'height':900 if W>800 else 844},is_mobile=W<800,has_touch=W<800);setup(c);t=c.new_page()
  errs=[];t.on('pageerror',lambda e:errs.append(str(e)))
  D='.dlg:visible'
  def btn(l):t.locator(D).last.locator('button',has_text=l).last.click();t.wait_for_timeout(400)
  t.goto('http://localhost:8800/requests/index.html');t.wait_for_timeout(1300)
  nb=[e for e in t.query_selector_all('[data-newreq]') if e.is_visible()];nb[0].click();t.wait_for_timeout(400)
  t.fill(D+' [data-nc]','Jordan Lee');t.fill(D+' [data-nfrom]','TEB');t.fill(D+' [data-nto]','PBI');t.fill(D+' [data-nd]','2026-11-06');t.fill(D+' [data-nh]','09:00');t.fill(D+' [data-np]','8')
  btn('Add request');t.wait_for_timeout(600)
  blk=t.locator('[data-req^="man-"]').last
  ok('readiness empty',blk.locator('[data-mready]').inner_text().find('No aircraft chosen')>-1)
  blk.locator('[data-act="approve-and-send-quote"]').first.evaluate('b=>b.click()') if blk.locator('[data-act="approve-and-send-quote"]').count() else None
  t.wait_for_timeout(400)
  if t.locator(D).count():ok('approve guard','Choose the aircraft first' in t.locator(D).last.inner_text() or 'price first' in t.locator(D).last.inner_text());t.keyboard.press('Escape');t.wait_for_timeout(300)
  blk.locator('[data-pickac]').first.evaluate('b=>b.click()');t.wait_for_timeout(500)
  txt=t.locator(D).last.inner_text()
  ok('grounded unavailable',t.locator(D+' input[value=N92VT]').is_disabled())
  ok('busy N555EX unavailable',t.locator(D+' input[value=N555EX]').is_disabled())
  ok('small jet unavailable for 8',t.locator(D+' input[value=N415LJ]').is_disabled())
  ok('N27CJ docs',t.locator(D+' input[value=N27CJ]').is_disabled())
  ok('N50OR fits',not t.locator(D+' input[value=N50OR]').is_disabled())
  t.locator(D+' label.mrpick',has=t.locator('input[value=N50OR]')).click();btn('Use this aircraft');t.wait_for_timeout(400)
  rt=blk.locator('[data-mready]').inner_text()
  ok('readiness filled','N50OR' in rt and 'checks passed' in rt)
  ok('next step updated','N50OR chosen' in blk.locator('[data-next]').inner_text())
  ok('no errors',not errs)
  if errs:print(errs[:3])
  t.screenshot(path='/tmp/newreq_%d.png'%W)
  b.close()
f=[n for n,v in R if not v];print('%d/%d'%(len(R)-len(f),len(R)),'FAIL:',f)
