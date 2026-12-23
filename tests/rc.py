import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]);mob=W<800;R=[]
def ok(n,c):R.append((n,bool(c)))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':W,'height':900 if not mob else 844},is_mobile=mob,has_touch=mob,device_scale_factor=1);setup(c);t=c.new_page();E=[];t.on('pageerror',lambda e:E.append(str(e)))
  t.goto('http://localhost:8800/billing/index.html');t.wait_for_timeout(1300)
  t.click('[data-gpay]');t.wait_for_timeout(400);t.click('.cta:has-text("Replace the card")');t.wait_for_timeout(600)
  t.screenshot(path=f'/tmp/rc_{W}_1.png')
  t.fill('[data-k="num"]','4111 1111 1111 1112');t.click('.cta:has-text("Check the card")');t.wait_for_timeout(200);ok('luhn','isn’t valid' in t.inner_text('.derr'))
  t.fill('[data-k="num"]','');t.type('[data-k="num"]','5555555555554444');ok('format',t.input_value('[data-k="num"]')=='5555 5555 5555 4444');ok('brand',t.inner_text('[data-brand]')=='Mastercard')
  t.type('[data-k="exp"]','0925');t.click('.cta:has-text("Check the card")');t.wait_for_timeout(200);ok('expired','expired' in t.inner_text('.derr'))
  t.fill('[data-k="exp"]','');t.type('[data-k="exp"]','0829');t.fill('[data-k="cvc"]','12');t.click('.cta:has-text("Check the card")');t.wait_for_timeout(200);ok('cvc','3 digits' in t.inner_text('.derr'))
  t.fill('[data-k="cvc"]','123');t.fill('[data-k="name"]','Ross Avery');t.fill('[data-k="zip"]','33054')
  t.screenshot(path=f'/tmp/rc_{W}_1b.png')
  t.click('.cta:has-text("Check the card")');t.wait_for_timeout(700);t.screenshot(path=f'/tmp/rc_{W}_2.png');ok('checking','Checking the card' in t.inner_text('body'))
  t.wait_for_timeout(1700);t.screenshot(path=f'/tmp/rc_{W}_3.png');ok('done','New card on file' in t.inner_text('body'))
  ok('stored safely',t.evaluate("(()=>{const c=JSON.parse(sessionStorage.getItem('orby-bill')).card;return c.last4==='4444'&&c.brand==='Mastercard'&&Object.keys(c).length===3})()"))
  t.click('.cta:has-text("Done")');t.wait_for_timeout(300);t.click('[data-mtab="agree"]');t.wait_for_timeout(300);ok('agreement shows card','Mastercard •••• 4444' in t.inner_text('[data-sec="agree"]'))
  ok('no errors',not E)
  b.close()
f=[n for n,v in R if not v];print(W,'FAIL:',f or 'none','| passed',sum(v for n,v in R),'of',len(R),'| errors',E)
