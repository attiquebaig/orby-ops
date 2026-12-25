from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S=ROOT + '/src/'
for f in ['overview','requests','messages','schedule','fleet']:
  p=S+f+'/index.html';s=open(p).read();o=s
  s=re.sub(r'href="#"( data-nav="Empty legs")? class="nav " aria-current="false" aria-label="Empty legs, 3 new"','href="../empty-legs/index.html" class="nav " aria-current="false" aria-label="Empty legs, 3 new"',s)
  if s!=o:open(p,'w').write(s);print('html',f)
for p in [S+'assets/js/'+x+'.js' for x in ['app','requests','messages','schedule','fleet']]+[ROOT + '/tools/navback.js']:
  s=open(p).read();o=s
  if "goTo('empty-legs#')" not in s:
    s=s.replace("if(name==='Pricing'){goTo('pricing#');return;}","if(name==='Pricing'){goTo('pricing#');return;}if(name==='Empty legs'){goTo('empty-legs#');return;}")
  if "'empty-legs':'Empty legs'" not in s:
    s=s.replace("clients:'Clients',pricing:'Pricing'}","clients:'Clients',pricing:'Pricing','empty-legs':'Empty legs'}").replace("|clients|pricing)\\/","|clients|pricing|empty-legs)\\/")
  if s!=o:open(p,'w').write(s)
  print('js',p.split('/')[-1],s.count("goTo('empty-legs#')"),s.count("'empty-legs':'Empty legs'"),s.count("|empty-legs)"))
