from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import json,re,subprocess
S=ROOT + '/src/'
# data from the shared data files
js=r"""const fs=require('fs');const vm=require('vm');const ctx={};vm.createContext(ctx);
for(const f of ['crew-data.js','maint-data.js','business-data.js','finance-data.js'])vm.runInContext(fs.readFileSync(f,'utf8').replace(/^var /gm,'globalThis.'),ctx);
console.log(JSON.stringify({C:ctx.C,CL:ctx.CL,ORG:ctx.ORG,SQ:ctx.SQ,TR:ctx.TR}));"""
X=json.loads(subprocess.check_output(['node','-e',js],cwd=ROOT + '/tools'))
t=open(S+'assets/js/fleet.js').read()
D,_=json.JSONDecoder().raw_decode(t[t.find('var D={"now": "2026-11-06T08:00:00Z"')+6:])
i=t.find('IX=[');j=t.find('],act=-1',i);OLD=json.loads(t[i+3:j+1])
IX=[x for x in OLD if x['g'] in ('flight','req')]
ST={'N92VT':('Grounded · engine oil pressure fluctuation','crit'),'N415LJ':('On hold · owner request until Sun, Nov 8','warn'),'N10QR':('MEL deferral · expires Sun, Nov 15','warn'),'N27CJ':('Ready · not sellable, 2 documents missing','ok')}
for a in D['ac']:
  if a.get('off'):continue
  s,c=ST.get(a['reg'],('Ready','ok'))
  IX.append({'g':'ac','t':a['reg'],'s':a['model']+' · at '+a['loc']+' · '+s,'c':c,'k':a['model']+' '+a['loc']+' '+a['base'],'go':'fleet#'+a['reg']})
old_crew={x['t']:x for x in OLD if x['g']=='crew'}
for m in X['C']:
  o=old_crew.get(m['name'])
  IX.append({'g':'crew','t':m['name'],'s':(o['s'] if o else m['role']+' · '+m['base']),'c':(o.get('c') if o else None) or 'crew','k':m['role']+' '+m['base']+' '+m.get('email',''),'go':'crew#'+m['id']})
for c in X['CL']:
  IX.append({'g':'client','t':c['name'],'s':c['type']+' · '+c['src']+(' · home '+c['home'] if c.get('home') else ''),'k':c.get('email',''),'go':'clients#'+c['id']})
for o in X['ORG']:
  IX.append({'g':'client','t':o['name'],'s':o['status']+(' · '+o['contact'] if o.get('contact') else ''),'k':o.get('bill',''),'go':'clients#'+o['id']})
seen=set()
for tr in X['TR']:
  if not tr.get('inv') or tr['inv'] in seen:continue
  seen.add(tr['inv'])
  IX.append({'g':'inv','t':tr['inv'],'s':tr['ref']+' · '+tr['cl']+' · '+tr['rt'],'k':tr['ref']+' '+tr['cl']+' '+tr['rt']+' '+tr.get('tail',''),'go':'finance#'+tr['inv']})
for q in X['SQ']:
  IX.append({'g':'sq','t':q['text'],'s':q['id']+' · '+q['reg']+' · '+q['ata'],'k':q['id']+' '+q['reg']+' squawk','go':'maintenance#'+q['id']})
PAGES=[('Overview','overview#','What needs you today'),('Requests','requests#','Quotes, bookings and readiness'),('Messages','messages#','Client, crew and team conversations'),('Schedule','schedule#','Flights, crew and aircraft on a timeline'),('Fleet','fleet#','Aircraft, status, documents and rates'),('Crew','crew#','Roster, duty, approvals and travel'),
 ('Compliance','compliance#','Release, flight risk, permits and safety reports'),('Logbooks','logbooks#','Pilot and aircraft logs'),('Maintenance','maintenance#','Squawks, inspections, MEL and records'),('Damage and repairs','damage#','Damage reviews, repairs and charges'),('Finance','finance#','Payments, payouts, invoices and tax'),('Wallet','wallet#','Claim payouts from completed flights'),
 ('Incidentals','incidentals#','Extra trip costs after the flight'),('Clients','clients#','Contacts, organizations and pipeline'),('Pricing','pricing#','Profiles, rates, seasons and fees'),('Empty legs','empty-legs#','Return flights, listings and bookings'),('ORBY billing','billing#','Statements, subscriptions and payment method'),
 ('Team and roles','team#','Teammates, permissions and protected records'),('Profile','profile#','Your details, alerts, security and preferences'),('Settings','settings#','Company, operations, integrations and records')]
for n,g,s in PAGES:IX.append({'g':'page','t':n,'s':s,'go':g})
SET=[('comp','Company details'),('ver','Verification'),('ops','Operations'),('mile','Milestone alerts'),('crewapp','Crew app'),('apt','Airports'),('int','Integrations'),('ai','AI'),('api','API keys and webhooks'),('rec','Records and retention'),('audit','Audit log')]
for k,n in SET:IX.append({'g':'page','t':'Settings › '+n,'s':'Settings','k':'settings','go':'settings#'+k})
IX=[{k:v for k,v in x.items() if v is not None} for x in IX]
NEW=json.dumps(IX,ensure_ascii=False)
ICON={'client':'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17 8h4M19 6v4','inv':'M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21zM10 8h4M10 12h4','sq':'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z','page':'M4 5h16v14H4zM4 9h16M8 5v4'}
def svg(d):return '<svg width=\\"15\\" height=\\"15\\" viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.7\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" aria-hidden=\\"true\\"><path d=\\"'+d+'\\"/></svg>'
files=[S+'assets/js/'+f+'.js' for f in ['app','requests','messages','schedule','fleet']]
for p in files:
  s=open(p).read();i=s.find('IX=[');j=s.find('],act=-1',i);assert i>0 and j>0,p
  s=s[:i+3]+NEW+s[j+1:]
  a="var G={flight:'Flights today',ac:'Aircraft',crew:'Crew',req:'Requests'}"
  if a in s:s=s.replace(a,"var G={flight:'Flights today',ac:'Aircraft',crew:'Crew',req:'Requests',client:'Clients',inv:'Invoices',sq:'Maintenance',page:'Pages and settings'}")
  a="['flight','ac','crew','req'].forEach(function(g){var gr=res.filter(function(x){return x.g===g;}).slice(0,5);"
  if a in s:s=s.replace(a,"['page','flight','ac','crew','req','client','inv','sq'].forEach(function(g){var gr=res.filter(function(x){return x.g===g;}).slice(0,g==='page'?4:5);")
  s=s.replace('No flights, aircraft, crew or requests match','Nothing in ORBY Ops matches')
  m=re.search(r'ICO=\{"flight": ',s)
  if m and '"client":' not in s[m.start():m.start()+4000]:
    s=s[:m.end()-len('"flight": ')]+''.join('"%s": "%s", '%(k,svg(v)) for k,v in ICON.items())+s[m.end()-len('"flight": '):]
  open(p,'w').write(s);print(p.split('/')[-1],s.count('"g": "client"'),"page','flight'" in s,'Nothing in ORBY Ops' in s,'"inv": "<svg' in s)
print(len(IX),{g:sum(1 for x in IX if x['g']==g) for g in ['flight','ac','crew','req','client','inv','sq','page']})
