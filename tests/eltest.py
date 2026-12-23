import sys;sys.path.insert(0,'/tmp')
from withfont import setup
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 1440;mob=W<800
R=[]
def ok(n,c):R.append((n,bool(c)))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':W,'height':900},is_mobile=mob,has_touch=mob);setup(c);t=c.new_page();E=[];t.on('pageerror',lambda e:E.append(str(e)))
  t.goto('http://localhost:8800/empty-legs/index.html');t.wait_for_timeout(1500)
  cnt=lambda s:t.evaluate(f"document.querySelectorAll('{s}').length")
  ok('2 decisions',cnt('.eldec')==2)
  ok('3 listed',cnt('.elL .ltr.elr')==3)
  ok('nav active',t.evaluate("!!document.querySelector('a.nav.on[aria-label^=\"Empty legs\"]')") or mob)
  # plan with bad window
  t.click('[data-plan="d1"]');t.wait_for_timeout(500)
  t.fill('.eldlg [data-f="ld"]','2026-11-06');t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(200)
  ok('window validation',('after the earliest' in t.inner_text('.eldlg .derr')) or ('past' in t.inner_text('.eldlg .derr')))
  t.fill('.eldlg [data-f="ld"]','2026-11-08')
  t.select_option('.eldlg [data-f="mode"]','fixed');t.wait_for_timeout(100)
  ok('fixed box shows',t.is_visible('.eldlg [data-f="fixed"]') and not t.is_visible('.eldlg [data-f="disc"]'))
  t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(200);ok('fixed price required','fixed price' in t.inner_text('.eldlg .derr'))
  t.fill('.eldlg [data-f="fixed"]','14000');t.fill('.eldlg [data-f="floor"]','20000');t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(200)
  ok('floor above price blocked','above the empty-leg price' in t.inner_text('.eldlg .derr'))
  t.fill('.eldlg [data-f="floor"]','9000')
  for ch in ['mem','mkt','avi','cli']:
    el=t.query_selector(f'.eldlg [data-ch="{ch}"]')
    if el.is_checked():el.click()
  t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(200);ok('channel required','at least one' in t.inner_text('.eldlg .derr'))
  t.click('.eldlg [data-ch="mem"]');t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(600)
  ok('decision removed',cnt('.eldec')==1);ok('listed 4',cnt('.elL .ltr.elr')==4)
  ok('new listing priced',t.evaluate("[...document.querySelectorAll('.elL .ltr')].some(r=>/TEB.*OPF/.test(r.textContent)&&/\\$14,000/.test(r.textContent))"))
  # plan without selling
  t.click('[data-plan="d2"]');t.wait_for_timeout(500);t.click('.eldlg [data-f="sell"]');t.wait_for_timeout(100)
  ok('sell box hidden',not t.is_visible('.eldlg [data-f="mode"]'))
  t.click('.eldlg .cta:has-text("Save return")');t.wait_for_timeout(600)
  ok('no decisions',cnt('.eldec')==0 and 'Every aircraft is home' in t.inner_text('[data-sec="dec"]'))
  t.click('[data-mtab="ret"]');t.wait_for_timeout(300);ok('returning 2',cnt('.elR .ltr.elr')==2)
  # list from returning
  t.click('[data-list="e4"]');t.wait_for_timeout(500);ok('list opens with sell on',t.is_checked('.eldlg [data-f="sell"]'))
  t.click('.eldlg .cta:has-text("Save changes")');t.wait_for_timeout(500)
  t.click('[data-mtab="listed"]');t.wait_for_timeout(300);ok('listed 5',cnt('.elL .ltr.elr')==5)
  # open leg, withdraw, undo
  t.click('.elL [data-leg="e1"]');t.wait_for_timeout(500);ok('leg dialog requests',cnt('.eldlg .elreq')==2)
  t.click('.eldlg .cta-soft:has-text("Withdraw")');t.wait_for_timeout(500);t.click('.cta:has-text("Withdraw")');t.wait_for_timeout(500)
  ok('withdrawn',cnt('.elL .ltr.elr')==4)
  t.click('.toast button >> nth=-1');t.wait_for_timeout(400);ok('undo',cnt('.elL .ltr.elr')==5)
  ok('new badge cleared',t.evaluate("!document.querySelector('[data-leg=\"e1\"] .fpill')"))
  # defaults
  t.click('[data-edefs]');t.wait_for_timeout(400);t.fill('[data-d="max"]','20');t.click('.cta:has-text("Save defaults")');t.wait_for_timeout(200)
  ok('defaults validation','at least the default discount' in t.inner_text('.eldlg .derr'))
  t.fill('[data-d="max"]','75');t.click('.cta:has-text("Save defaults")');t.wait_for_timeout(400);ok('defaults saved',t.evaluate("JSON.parse(sessionStorage.getItem('orby-el')).defs.max")==75)
  # add empty leg
  t.click('[data-eadd]');t.wait_for_timeout(400);t.select_option('[data-f="ac"]','N92VT');t.click('.cta:has-text("Continue")');t.wait_for_timeout(300)
  ok('add blocks duplicate','already has a planned return' in t.inner_text('.derr'))
  t.select_option('[data-f="ac"]','N50OR');t.click('.cta:has-text("Continue")');t.wait_for_timeout(600);ok('add opens plan','Plan the return of N50OR' in t.inner_text('body'))
  t.keyboard.press('Escape');t.wait_for_timeout(400)
  # home base
  t.click('[data-mtab="bases"]');t.wait_for_timeout(300);t.select_option('[data-base="N27CJ"]','');t.wait_for_timeout(300)
  ok('base unset warning',cnt('.elwarn')==1)
  # tile jumps
  t.click('[data-jump="booked"] >> nth=0');t.wait_for_timeout(400);ok('tile switches tab',t.is_visible('[data-sec="booked"]'))
  t.reload();t.wait_for_timeout(1500);ok('persists',cnt('.eldec')==0)
  ok('no errors',not E);ok('no overflow',t.evaluate('document.scrollingElement.scrollWidth')<=W)
  b.close()
f=[n for n,v in R if not v];print(W,'FAIL:',f or 'none','| passed',sum(v for n,v in R),'of',len(R),'| errors',E)
