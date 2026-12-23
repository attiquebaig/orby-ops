import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]);R=[]
def ok(n,c):R.append((n,bool(c)))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':W,'height':900 if W>800 else 844},is_mobile=W<800,has_touch=W<800,accept_downloads=True);setup(c);t=c.new_page()
  errs=[];t.on('pageerror',lambda e:errs.append(str(e)))
  U='http://localhost:8800/';D='.dlg:visible'
  def btn(l):t.locator(D).last.locator('button',has_text=l).last.click();t.wait_for_timeout(350)
  def derr():return t.locator(D).last.locator('.derr').inner_text()
  # finance payout account
  t.goto(U+'finance/index.html');t.wait_for_timeout(1200)
  t.evaluate("document.querySelector('[data-nset]').click()");t.wait_for_timeout(500)
  t.locator(D+' [data-chbank]').click();t.wait_for_timeout(400)
  t.fill(D+' [data-br]','123456789');t.fill(D+' [data-ba]','000123456789');t.fill(D+' [data-ba2]','000123456789');btn('Send test deposits');ok('aba check','routing number' in derr())
  t.fill(D+' [data-br]','021000021');t.fill(D+' [data-ba2]','000123456788');btn('Send test deposits');ok('acct match','don’t match' in derr())
  t.fill(D+' [data-br]','121000248');t.fill(D+' [data-ba2]','000123456789');btn('Send test deposits')
  ok('pending shown',t.locator(D+' .fzbank.pend').count()==1 and 'Wells Fargo' in t.locator(D+' .fzbank.pend').inner_text())
  t.locator(D+' [data-bverify]').click();t.wait_for_timeout(400);t.fill(D+' [data-d1]','3');btn('Confirm account');ok('cents check','cents' in derr())
  t.fill(D+' [data-d1]','0.32');t.fill(D+' [data-d2]','0.45');btn('Confirm account');t.wait_for_timeout(300)
  ok('bank switched','Wells Fargo' in t.locator(D+' .fzbank').first.inner_text() and '6789' in t.locator(D+' .fzbank').first.inner_text() and t.locator(D+' .fzbank.pend').count()==0)
  ok('no full number stored','000123456789' not in t.evaluate("JSON.stringify(sessionStorage)"))
  # billing pdf
  t.goto(U+'billing/index.html');t.wait_for_timeout(1200)
  t.locator('[data-stm]').first.click() if t.locator('[data-stm]').count() else t.locator('.gS .ltr').first.click()
  t.wait_for_timeout(500)
  with t.expect_download() as dl:btn('Download PDF')
  f=dl.value;path='/tmp/stm_%d.pdf'%W;f.save_as(path)
  ok('pdf downloaded',open(path,'rb').read(5)==b'%PDF-')
  # fleet photos
  t.goto(U+'fleet/index.html#N50OR');t.wait_for_timeout(1300)
  t.locator('[role=tab]',has_text='Documents').first.click();t.wait_for_timeout(400)
  n0=t.locator('.fcard h3',has_text='Photos').inner_text()
  t.locator('button[data-addphotos]').first.click();t.wait_for_timeout(400)
  btn('Add photos');ok('photos need file','at least one' in t.locator(D).last.locator('[data-perr]').inner_text())
  import base64
  png=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==')
  t.locator(D+' [data-pfiles]').set_input_files([{'name':'cabin.png','mimeType':'image/png','buffer':png},{'name':'galley.png','mimeType':'image/png','buffer':png}]);t.wait_for_timeout(300)
  ok('previews',t.locator(D+' .fpick img').count()==2)
  btn('Add photos');t.wait_for_timeout(400)
  n1=t.locator('.fcard h3',has_text='Photos').inner_text()
  ok('photos added',n0!=n1 and t.locator('.fphotos span.has').count()==2)
  print('photos',n0.split('Add')[0],'→',n1.split('Add')[0])
  # maintenance CAMP
  t.goto(U+'maintenance/index.html');t.wait_for_timeout(1200)
  cb=t.locator('[data-mgoto="settings#int"]')
  if cb.count()==0:
    for tab in ['Inspections due','Aircraft records']:
      x=t.locator('[role=tab]',has_text=tab).first
      if x.count():x.click();t.wait_for_timeout(400)
      if cb.count():break
  ok('camp button',cb.count()>0)
  if cb.count():cb.first.click();t.wait_for_timeout(1200);ok('camp to settings','settings/index.html#int' in t.url)
  ok('no errors',not errs)
  if errs:print(errs[:3])
  b.close()
f=[n for n,v in R if not v];print('%d/%d'%(len(R)-len(f),len(R)),'FAIL:',f)
