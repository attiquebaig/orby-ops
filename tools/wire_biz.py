from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S=ROOT + '/src/'
for f in ['overview','requests','messages','schedule','fleet']:
  p=S+f+'/index.html';s=open(p).read();o=s
  for pg,lab in [('clients','Clients'),('pricing','Pricing')]:
    s=re.sub(r'href="#"( data-nav="'+lab+'")? class="nav " aria-current="false" aria-label="'+lab+'"','href="../'+pg+'/index.html" class="nav " aria-current="false" aria-label="'+lab+'"',s)
  if s!=o:open(p,'w').write(s);print('html',f)
for p in [S+'assets/js/'+x+'.js' for x in ['app','requests','messages','schedule','fleet']]+[ROOT + '/tools/navback.js']:
  s=open(p).read();o=s
  if "goTo('clients#')" not in s:
    s=s.replace("if(name==='Incidentals'){goTo('incidentals#');return;}","if(name==='Incidentals'){goTo('incidentals#');return;}if(name==='Clients'){goTo('clients#');return;}if(name==='Pricing'){goTo('pricing#');return;}")
  if "clients:'Clients'" not in s:
    s=s.replace("finance:'Finance',wallet:'Wallet',incidentals:'Incidentals'}","finance:'Finance',wallet:'Wallet',incidentals:'Incidentals',clients:'Clients',pricing:'Pricing'}").replace("|finance|wallet|incidentals)\\/","|finance|wallet|incidentals|clients|pricing)\\/")
  if s!=o:open(p,'w').write(s);print('js',p.split('/')[-1],s.count("goTo('clients#')"),s.count("clients:'Clients'"))
