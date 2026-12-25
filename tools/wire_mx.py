from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S=ROOT + '/src/'
for f in ['overview','requests','messages','schedule','fleet']:
  p=S+f+'/index.html';s=open(p).read();o=s
  s=re.sub(r'href="#"( data-nav="Maintenance")? class="nav " aria-current="false" aria-label="Maintenance"',lambda m:'href="../maintenance/index.html"'+(m.group(1) or '')+' class="nav " aria-current="false" aria-label="Maintenance"',s)
  s=re.sub(r'href="#"( data-nav="Damage")? class="nav " aria-current="false" aria-label="Damage',lambda m:'href="../damage/index.html"'+(m.group(1) or '')+' class="nav " aria-current="false" aria-label="Damage',s)
  if s!=o:open(p,'w').write(s);print('html',f)
for p in [S+'assets/js/'+x+'.js' for x in ['app','requests','messages','schedule','fleet']]+[ROOT + '/tools/navback.js']:
  s=open(p).read();o=s
  if "goTo('maintenance#')" not in s:
    s=s.replace("if(name==='Logbooks'){goTo('logbooks#');return;}","if(name==='Logbooks'){goTo('logbooks#');return;}if(name==='Maintenance'){goTo('maintenance#');return;}if(name==='Damage'){goTo('damage#');return;}")
  if "maintenance:'Maintenance'" not in s:
    s=s.replace("logbooks:'Logbooks'}","logbooks:'Logbooks',maintenance:'Maintenance',damage:'Damage'}").replace("|logbooks)\\/","|logbooks|maintenance|damage)\\/")
  if s!=o:open(p,'w').write(s);print('js',p.split('/')[-1])
