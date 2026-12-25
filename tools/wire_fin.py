from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S=ROOT + '/src/'
LINKS=[('finance','Finance'),('wallet','Wallet, 4 new'),('incidentals','Incidentals, 1 new')]
for f in ['overview','requests','messages','schedule','fleet']:
  p=S+f+'/index.html';s=open(p).read();o=s
  for pg,lab in LINKS:
    s=re.sub(r'href="#"( data-nav="[^"]*")? class="nav " aria-current="false" aria-label="'+re.escape(lab)+'"',lambda m:'href="../'+pg+'/index.html"'+(m.group(1) or '')+' class="nav " aria-current="false" aria-label="'+lab+'"',s)
  if s!=o:open(p,'w').write(s);print('html',f)
for p in [S+'assets/js/'+x+'.js' for x in ['app','requests','messages','schedule','fleet']]+[ROOT + '/tools/navback.js']:
  s=open(p).read();o=s
  if "goTo('finance#')" not in s:
    s=s.replace("if(name==='Damage'){goTo('damage#');return;}","if(name==='Damage'){goTo('damage#');return;}if(name==='Finance'){goTo('finance#');return;}if(name==='Owner statements'){goTo('finance#owners');return;}if(name==='Wallet'){goTo('wallet#');return;}if(name==='Incidentals'){goTo('incidentals#');return;}")
  if "finance:'Finance'" not in s:
    s=s.replace("maintenance:'Maintenance',damage:'Damage'}","maintenance:'Maintenance',damage:'Damage',finance:'Finance',wallet:'Wallet',incidentals:'Incidentals'}").replace("|maintenance|damage)\\/","|maintenance|damage|finance|wallet|incidentals)\\/")
  if s!=o:open(p,'w').write(s);print('js',p.split('/')[-1], s.count("goTo('finance#')"), s.count("finance:'Finance'"))
