from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import glob,sys
S=ROOT + '/src/'
n=0
for f in ['overview','requests','messages','schedule','fleet']:
  p=S+f+'/index.html';s=open(p).read();o=s
  s=s.replace('href="#" data-nav="Logbooks" class="nav "','href="../logbooks/index.html" data-nav="Logbooks" class="nav "')
  s=s.replace('href="#" class="nav " aria-current="false" aria-label="Logbooks"','href="../logbooks/index.html" class="nav " aria-current="false" aria-label="Logbooks"')
  if s!=o:open(p,'w').write(s);n+=1
for p in [S+'assets/js/'+x+'.js' for x in ['app','requests','messages','schedule','fleet']]+[ROOT + '/tools/navback.js']:
  s=open(p).read();o=s
  if "goTo('logbooks#')" not in s:
    s=s.replace("if(name==='Compliance'){goTo('compliance#');return;}","if(name==='Compliance'){goTo('compliance#');return;}if(name==='Logbooks'){goTo('logbooks#');return;}")
  if "logbooks:'Logbooks'" not in s:
    s=s.replace("compliance:'Compliance'}","compliance:'Compliance',logbooks:'Logbooks'}").replace("|crew|compliance)\\/","|crew|compliance|logbooks)\\/")
  if s!=o:open(p,'w').write(s);n+=1
print('changed',n)
