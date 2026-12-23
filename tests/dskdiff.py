from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
PG=['overview','requests','messages','schedule','fleet','crew','compliance','logbooks','maintenance','damage','finance','wallet','incidentals','clients','pricing','empty-legs','billing']
res=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-gpu'])
  for W,H in [(1280,800),(1366,768),(1918,1000),(900,1000)]:
    for port in (8801,8800):
      c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce');t=c.new_page()
      for pg in PG:
        t.goto(f'http://localhost:{port}/{pg}/index.html');t.wait_for_timeout(1600)
        t.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}')
        t.wait_for_timeout(200);t.screenshot(path=f'/tmp/dd_{port}_{W}_{pg}.png',full_page=True)
      c.close()
    for pg in PG:
      a=Image.open(f'/tmp/dd_8801_{W}_{pg}.png').convert('RGB');b2=Image.open(f'/tmp/dd_8800_{W}_{pg}.png').convert('RGB')
      if a.size!=b2.size: res.append((W,pg,'SIZE',a.size,b2.size));continue
      bb=ImageChops.difference(a,b2).getbbox()
      if bb: res.append((W,pg,'DIFF',bb))
  b.close()
print(res or 'desktop identical')
