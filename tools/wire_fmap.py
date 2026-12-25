from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S=ROOT + '/src/'
def ins(path,snip,start,end,anchor,before=True):
  t=open(path).read();s=open(snip).read().rstrip()+'\n'
  if start in t:
    i=t.index(start);j=t.index(end,i)+len(end);t=t[:i]+t[j:].lstrip('\n')
  k=t.index(anchor)
  t=t[:k]+s+t[k:]
  open(path,'w').write(t)
js=S+'assets/js/fleet.js';t=open(js).read()
i=t.index('/* fleet page */');a=t.index('function fromHash(){',i)
ins(js,ROOT + '/tools/fleet-map.js','/* fleet map (phone) */','/* end fleet map */','function fromHash(){var h=decodeURIComponent')
css=S+'assets/css/fleet.css'
t=open(css).read()
ins(css,ROOT + '/tools/fleet-map.css','/* fleet map (phone) */','/* end fleet map css */','/* orby-type-scale-v1 */')
print('ok')
