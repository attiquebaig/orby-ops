/* account pages: settings, profile, team and roles */
(function(){
var PG=document.querySelector('[data-tpage]')?'team':(document.querySelector('[data-mpage]')?'profile':(document.querySelector('[data-spage]')?'settings':null));if(!PG)return;
var root=document.querySelector({team:'[data-tpage]',profile:'[data-mpage]',settings:'[data-spage]'}[PG]);
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',check:'M20 6 9 17l-5-5',arrow:'M5 12h14M13 6l6 6-6 6',back:'M19 12H5M11 18l-6-6 6-6',chev:'M9 6l6 6-6 6',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',
 users:'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8',
 user:'M19 20v-1.5A3.5 3.5 0 0 0 15.5 15h-7A3.5 3.5 0 0 0 5 18.5V20M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',lock:'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',key:'M15 7a4 4 0 1 0-3.9 5L4 19v2h3l1-1v-2h2l1.6-1.6A4 4 0 0 0 15 7zM16 7h.01',
 badge:'M12 3l2.5 2 3.2-.2.7 3.1 2.6 1.9-1.3 2.9 1.3 2.9-2.6 1.9-.7 3.1-3.2-.2L12 21l-2.5-2-3.2.2-.7-3.1L3 14.2l1.3-2.9L3 8.4l2.6-1.9.7-3.1 3.2.2z',
 grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',bell:'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 21a1.9 1.9 0 0 0 3.4 0',sliders:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4',
 build:'M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01',ok:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.7 2.7L16 9.8',plane:'M10.2 13.8 3 11l1.5-1.5 8.3.7 4.7-4.7a2 2 0 0 1 2.8 2.8l-4.7 4.7.7 8.3L14.8 23 12 15.8M7 18l-3 3',
 flag:'M5 21V4M5 4h11l-2 4 2 4H5',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
 code:'M8 7l-5 5 5 5M16 7l5 5-5 5',archive:'M3 5h18v4H3zM5 9v10h14V9M10 13h4',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',copy:'M9 9h11v11H9zM5 15H4V4h11v1',out:'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4',
 mail:'M3 6h18v12H3zM3 7l9 6 9-6',x:'M6 6l12 12M18 6 6 18',eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',up:'M12 16V4M7 9l5-5 5 5M4 20h16'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo,soon=window.__orbySoon;
/*@@DATA@@*/
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var WDS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var p2=function(n){return (n<10?'0':'')+n;};
var NOWT=Date.parse(NOW_ISO);
var when=function(iso){if(!iso)return 'Never';var d=new Date(iso);return MO[d.getUTCMonth()]+' '+d.getUTCDate()+' · '+p2(d.getUTCHours())+':'+p2(d.getUTCMinutes())+' UTC';};
var dlong=function(iso){var d=new Date(iso);return WDS[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate()+', '+d.getUTCFullYear();};
var ago=function(m){return new Date(NOWT-m*60000).toISOString();};
var initials=function(n){return n.split(/\s+/).filter(Boolean).map(function(w){return w[0];}).slice(0,2).join('').toUpperCase();};
var tog=function(on,attrs,label,dis){return '<button type="button" class="ftog" role="switch" aria-checked="'+(!!on)+'" '+(attrs||'')+' aria-label="'+esc(label)+'"'+(dis?' disabled':'')+'></button>';};
var fld=function(label,inner,hint,req,cls){return '<label class="dlab axf'+(cls?' '+cls:'')+'"><span>'+label+(req?' <i class="req">*</i>':'')+'</span>'+inner+(hint?'<small class="axhint">'+hint+'</small>':'')+'</label>';};
var inp=function(k,v,ph,attrs){return '<input class="dfield" data-f="'+k+'" value="'+esc(v)+'"'+(ph?' placeholder="'+esc(ph)+'"':'')+(attrs||'')+'>';};
var sel=function(k,v,opts,attrs){return '<select class="dfield" data-f="'+k+'"'+(attrs||'')+'>'+opts.map(function(o){o=[].concat(o);var val=o[0],lab=o.length>1?o[1]:o[0];return '<option value="'+esc(val)+'"'+(String(val)===String(v)?' selected':'')+'>'+esc(lab)+'</option>';}).join('')+'</select>';};
var EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- roles and what each can do (as in ORBY Ops › Settings › Team and roles) ---------- */
var ROLES=[['do','Director of Operations'],['cp','Chief Pilot'],['disp','Dispatcher'],['acct','Accountant'],['dom','Director of Maintenance',1],['amt','Mechanic (A&P)',1],['rs','Repair station',1],['dos','Director of Safety'],['ae','Accountable Executive'],['crew','Crew']];
var RN={};ROLES.forEach(function(r){RN[r[0]]=r[1];});
var CERTD=function(k){var r=ROLES.find(function(x){return x[0]===k;});return !!(r&&r[2]);};
var MATRIX=ROLES.filter(function(r){return r[0]!=='crew';});
var CAPS=[['rel','Release flights'],['frat','Approve high-risk FRAT'],['ovr','Override company duty policy'],['rts','Sign return to service',1],['mel','Defer squawks (MEL)',1],['fratp','Approve FRAT parameters'],['ff','Flight following'],['alerts','Manual compliance alerts'],['sync','Resolve sync conflicts']];
var DEFP={do:['rel','frat','ovr','ff','alerts','sync'],cp:['rel','frat','ff','alerts','sync'],disp:['rel','ff'],acct:[],dom:['rts','mel','alerts'],amt:['rts','mel'],rs:['rts','mel'],dos:['frat','fratp','alerts'],ae:['fratp','alerts']};
var PROT_ROLES=['do','dos','cp','disp','acct'];
var PROT=[['trip','Client trip status'],['ft','Crew flight time'],['cond','Condition evidence'],['month','Monthly records'],['pay','Crew pay'],['haz','Hazard access log']];
var PROT_OPT=[['none','No access'],['view','View'],['export','View and export']];
var CERTS=['ATP','Commercial pilot','Dispatcher','A&P','A&P with IA','Repair station'];
var CERT_FOR={dom:['A&P','A&P with IA'],amt:['A&P','A&P with IA'],rs:['Repair station']};

/* ---------- people (sample workspace) ---------- */
var OFFICE=[
 {id:'ellery',name:'Morgan Ellery',role:'do',email:'morgan.ellery@exampleair.com',mobile:'+1 305 555 0142',base:'OPF',certs:[{t:'ATP',n:'6789',v:0},{t:'Dispatcher',n:'4471',v:1}],last:ago(2),tfa:0,me:1},
 {id:'avery',name:'Ross Avery',role:'ae',owner:1,email:'ross.avery@exampleair.com',base:'OPF',certs:[],last:ago(640),tfa:1},
 {id:'lindgren',name:'Peter Lindgren',role:'cp',email:'peter.lindgren@exampleair.com',base:'TEB',certs:[{t:'ATP',n:'2214',v:1}],last:ago(35),tfa:1},
 {id:'park',name:'Leah Park',role:'dos',email:'leah.park@exampleair.com',base:'TEB',certs:[],last:ago(190),tfa:1},
 {id:'ortega',name:'Sam Ortega',role:'disp',email:'sam.ortega@exampleair.com',base:'OPF',certs:[{t:'Dispatcher',n:'5120',v:1}],last:ago(12),tfa:1},
 {id:'dubois',name:'Claire Dubois',role:'acct',email:'claire.dubois@exampleair.com',base:'OPF',certs:[],last:ago(1460),tfa:0},
 {id:'hayes',name:'Victor Hayes',role:'dom',email:'victor.hayes@exampleair.com',base:'DAL',certs:[{t:'A&P with IA',n:'3310',v:1}],last:ago(95),tfa:1},
 {id:'dunn',name:'Ray Dunn',role:'amt',email:'ray.dunn@exampleair.com',base:'DAL',certs:[{t:'A&P',n:'2207',v:1}],last:ago(4310),tfa:0}];
var LAST=[48,220,9,1500,75,3,700,2900,130,410,60,880];
var CREW=(typeof C!=='undefined'?C:[]).filter(function(c){return c.id!=='lindgren';}).map(function(c,i){var pc=(c.docs||[]).find(function(d){return d.t==='Pilot certificate';});var t=pc?(/^ATP/.test(pc.sub)?'ATP':'Commercial pilot'):'';
  return {id:c.id,name:c.name,role:'crew',crewRole:c.role,email:c.email,mobile:c.mobile,base:c.base,certs:t?[{t:t,n:String(4100+i*37).slice(-4),v:1}]:[],last:ago(LAST[i%LAST.length]),tfa:i%3!==1};});

var KEY='orby-acct',A;try{A=JSON.parse(sessionStorage.getItem(KEY)||'null');}catch(e){A=null;}
A=A||{};A.ppl=A.ppl||{};A.added=A.added||[];A.perms=A.perms||null;A.prot=A.prot||null;A.audit=A.audit||[];A.set=A.set||{};A.prof=A.prof||{};A.notif=A.notif||null;A.prefs=A.prefs||null;
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(A));}catch(e){}};
var perms=function(){if(!A.perms){A.perms={};MATRIX.forEach(function(r){A.perms[r[0]]=(DEFP[r[0]]||[]).slice();});}return A.perms;};
var prot=function(){if(!A.prot){A.prot={};PROT_ROLES.forEach(function(r){A.prot[r]={};PROT.forEach(function(p){A.prot[r][p[0]]='none';});});}return A.prot;};
var people=function(){return OFFICE.concat(CREW).concat(A.added).map(function(p){var o=A.ppl[p.id]||{};var x={};for(var k in p)x[k]=p[k];for(var j in o)x[j]=o[j];return x;});};
var person=function(id){return people().find(function(p){return p.id===id;});};
var ME=function(){return person('ellery');};
var setP=function(id,patch){var o=A.ppl[id]||(A.ppl[id]={});for(var k in patch)o[k]=patch[k];save();};
var log=function(change,rec){A.audit.unshift({t:new Date(NOWT+A.audit.length*60000).toISOString(),who:ME().name,c:change,r:rec});save();};
var can=function(role,cap){return (perms()[role]||[]).indexOf(cap)>-1;};
var certTxt=function(p){if(!p.certs||!p.certs.length)return '<span class="axmute">Not on file</span>';return p.certs.map(function(c){return '<span class="axcert">'+esc(c.t)+' •••• '+esc(c.n)+' · <em class="'+(c.v?'ok':'warn')+'">'+(c.v?'verified':'not verified')+'</em></span>';}).join('');};
var roleName=function(p){return p.role==='crew'?(p.crewRole?'Crew · '+p.crewRole:'Crew'):RN[p.role];};
var av=function(p,cls){return '<span class="axav'+(cls?' '+cls:'')+'" aria-hidden="true">'+esc(initials(p.name))+'</span>';};

/* save bar shared by all three pages */
var bar=null,barSave=null,barDiscard=null;
function saveBar(text,onSave,onDiscard){if(!bar){bar=document.createElement('div');bar.className='bsavebar axbar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Unsaved changes');
  bar.innerHTML='<span><b>Unsaved changes</b><small data-axbt></small></span><button class="cta-soft sm" data-axdis>Discard</button><button class="cta sm" data-axsave>Save</button>';(document.querySelector('.orby')||document.body).appendChild(bar);
  bar.addEventListener('click',function(e){if(e.target.closest('[data-axsave]')&&barSave)barSave();if(e.target.closest('[data-axdis]')&&barDiscard)barDiscard();});}
  if(!text){bar.classList.remove('on');barSave=barDiscard=null;return;}
  one('[data-axbt]',bar).textContent=text;barSave=onSave;barDiscard=onDiscard;bar.classList.add('on');}

/* ---------- team and roles page ---------- */
if(PG==='team')(function(){
var ws=one('[data-tws]',root),F={grp:'all',q:''},DP=null,DR=null;
var clone=function(o){return JSON.parse(JSON.stringify(o));};
var GRP=[['all','All'],['office','Office'],['crew','Crew'],['mx','Maintenance']];
var inGrp=function(p,g){if(g==='all')return true;if(g==='crew')return p.role==='crew';if(g==='mx')return CERTD(p.role);return p.role!=='crew'&&!CERTD(p.role);};
function tiles(){var L=people().filter(function(p){return p.status!=='off';}),n=L.length,tf=L.filter(function(p){return p.tfa;}).length,uv=0;L.forEach(function(p){(p.certs||[]).forEach(function(c){if(!c.v)uv++;});});
  var office=L.filter(function(p){return p.role!=='crew';}).length;
  var t=function(k,l,v,s,i,cls){return '<button class="ztile'+(cls?' '+cls:'')+'" data-jump="'+k+'"><span class="ztl">'+ic(i,15)+l+'</span><b class="ztv">'+v+'</b><span class="zts">'+s+'</span></button>';};
  return '<div class="ztiles bz">'+t('team','Teammates',n,office+' office · '+(n-office)+' crew','users')
   +t('team','Two-step verification',tf+' of '+n,tf<n?(n-tf)+' still sign in with a password only':'Everyone has it on','shield',tf<n?'warn':'ok')
   +t('team','Certificates to verify',uv,uv?'Checked against the FAA registry':'All certificates verified','badge',uv?'accent':'')
   +t('roles','Office roles',MATRIX.length,'What each can do is set per role','grid')+'</div>';}
function teamHtml(){var L=people().filter(function(p){return inGrp(p,F.grp)&&(!F.q||(p.name+' '+p.email+' '+roleName(p)).toLowerCase().indexOf(F.q)>-1);});
  L.sort(function(a,b){return (b.me||0)-(a.me||0)||(a.role==='crew')-(b.role==='crew')||(b.owner||0)-(a.owner||0)||a.name.localeCompare(b.name);});
  var rows=L.map(function(p){var off=p.status==='off';return '<button type="button" class="ltr axrow'+(off?' axoff':'')+'" role="row" data-person="'+p.id+'"><span role="cell" class="axwho">'+av(p)+'<span><b>'+esc(p.name)+(p.me?' <em class="axyou">You</em>':'')+(p.owner?' <em class="axyou">Account owner</em>':'')+'</b><small>'+esc(p.email)+'</small></span></span>'
    +'<span role="cell" data-l="Role">'+esc(roleName(p))+'</span><span role="cell" data-l="Certificate" class="axcerts">'+certTxt(p)+'</span><span role="cell" data-l="Last active">'+esc(when(p.last))+'</span>'
    +'<span role="cell" data-l="Status">'+(off?pill('Sign-in off','mute'):pill('Active','ok'))+(p.tfa?'':' <span class="axtfa" title="Two-step verification is off">'+ic('lock',12,2)+'2-step off</span>')+'</span><span role="cell" class="axgo">'+ic('chev',16,2)+'</span></button>';}).join('');
  return '<div class="bhd"><div><h2>Your team</h2><p>Everyone signs in with their own work email and password, plus two-step verification once they turn it on in Profile › Security. What they can do comes from their role.</p></div></div>'
   +'<div class="axtools"><div class="kseg axchips" role="tablist" aria-label="Filter teammates">'+GRP.map(function(g){var c=people().filter(function(p){return inGrp(p,g[0]);}).length;return '<button type="button" role="tab" data-grp="'+g[0]+'" aria-selected="'+(F.grp===g[0])+'">'+g[1]+' <i>'+c+'</i></button>';}).join('')+'</div>'
   +'<label class="ssearch">'+'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/></svg><input type="search" data-tq placeholder="Name, email or role" aria-label="Search teammates" value="'+esc(F.q)+'"></label></div>'
   +'<div class="ltbl fzt axtbl axT" role="table"><div class="lth" role="row"><span>Teammate</span><span>Role</span><span>Certificate</span><span>Last active</span><span>Status</span><span></span></div>'+(rows||'<div class="axempty">No teammates match.</div>')+'</div>';}
function rolesHtml(){var P=DP||perms();
  var head='<div class="axmh" role="row"><span>Role</span>'+CAPS.map(function(c){return '<span>'+esc(c[1])+'</span>';}).join('')+'</div>';
  var rows=MATRIX.map(function(r){return '<div class="axmr" role="row"><span class="axmrole"><b>'+esc(r[1])+'</b>'+(r[2]?'<small>Certificated role</small>':'')+'</span>'
    +CAPS.map(function(c){var lock=c[2]&&!r[2];return '<span class="axmc">'+tog(P[r[0]].indexOf(c[0])>-1,'data-cap="'+c[0]+'" data-role="'+r[0]+'"',r[1]+': '+c[1],lock)+'</span>';}).join('')+'</div>';}).join('');
  var cards=MATRIX.map(function(r){var on=P[r[0]].length;return '<details class="axrc"><summary><span><b>'+esc(r[1])+'</b><small>'+(r[2]?'Certificated role · ':'')+on+' of '+CAPS.length+' allowed</small></span>'+ic('chev',16,2)+'</summary><div>'
    +CAPS.map(function(c){var lock=c[2]&&!r[2];return '<label class="axrcl'+(lock?' lock':'')+'"><span>'+esc(c[1])+(lock?'<small>Certificated roles only</small>':'')+'</span>'+tog(P[r[0]].indexOf(c[0])>-1,'data-cap="'+c[0]+'" data-role="'+r[0]+'"',r[1]+': '+c[1],lock)+'</label>';}).join('')+'</div></details>';}).join('');
  return '<div class="bhd"><div><h2>What each role can do</h2><p>Sign return to service and Defer squawks (MEL) can only be held by a certificated role (A&amp;P mechanic, Director of Maintenance or repair station), signing in their own session. A FRAT parameter version is activated only by someone acting as Director of Safety, never by its proposer; when the Director of Safety proposes one, the Accountable Executive approves it. Flight following is checked whenever someone changes an ETA.</p></div></div>'
   +'<div class="axmatrix" role="table" aria-label="What each role can do">'+head+rows+'</div><div class="axcards">'+cards+'</div>'
   +'<div class="axnotes"><p class="dnote">Ops can place a hold on an aircraft; only the maintenance return-to-service workflow can clear a grounding.</p><p class="dnote">Approve high-risk FRAT: any one of the Director of Safety, Chief Pilot or Director of Operations can approve or decline. All three are alerted at once and the first to decide closes the request. This must match the risk-acceptance authority in the SMS manual and the GOM.</p></div>';}
function protHtml(){var P=DR||prot();
  var head='<div class="axph" role="row"><span>Role</span>'+PROT.map(function(c){return '<span>'+esc(c[1])+'</span>';}).join('')+'</div>';
  var rows=PROT_ROLES.map(function(r){return '<div class="axpr" role="row"><span class="axmrole"><b>'+esc(RN[r])+'</b></span>'+PROT.map(function(c){return '<span class="axpc"><select class="dfield axps" data-prole="'+r+'" data-prec="'+c[0]+'" aria-label="'+esc(RN[r]+': '+c[1])+'">'+PROT_OPT.map(function(o){return '<option value="'+o[0]+'"'+(P[r][c[0]]===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></span>';}).join('')+'</div>';}).join('');
  var cards=PROT_ROLES.map(function(r){var n=PROT.filter(function(c){return P[r][c[0]]!=='none';}).length;return '<details class="axrc"><summary><span><b>'+esc(RN[r])+'</b><small>'+(n?n+' of '+PROT.length+' records open':'No access to protected records')+'</small></span>'+ic('chev',16,2)+'</summary><div>'
    +PROT.map(function(c){return '<label class="axrcl"><span>'+esc(c[1])+'</span><select class="dfield axps" data-prole="'+r+'" data-prec="'+c[0]+'">'+PROT_OPT.map(function(o){return '<option value="'+o[0]+'"'+(P[r][c[0]]===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></label>';}).join('')+'</div></details>';}).join('');
  return '<div class="bhd"><div><h2>Protected records</h2><p>Who can open each kind of protected record. Every view and export is logged.</p></div></div><div class="axmatrix axprot" role="table" aria-label="Protected records">'+head+rows+'</div><div class="axcards">'+cards+'</div>';}

function shell(){ws.innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="team"></section><section class="bcard rv" data-sec="roles"></section><section class="bcard rv" data-sec="prot"></section>';}
var W=function(k){return one('[data-sec="'+k+'"]',ws);};
function render(k){if(!k||k==='tiles')W('tiles').innerHTML=tiles();if(!k||k==='team')W('team').innerHTML=teamHtml();if(!k||k==='roles')keepOpen('roles',rolesHtml);if(!k||k==='prot')keepOpen('prot',protHtml);}
function keepOpen(k,fn){var el=W(k),open=all('details[open] b',el).map(function(b){return b.textContent;});el.innerHTML=fn();all('details',el).forEach(function(d){if(open.indexOf(one('b',d).textContent)>-1)d.open=true;});}
var same=function(a,b){return JSON.stringify(a)===JSON.stringify(b);};
function dirty(){var t=[];if(DP&&!same(DP,perms()))t.push('role permissions');if(DR&&!same(DR,prot()))t.push('protected records');
  if(!t.length){DP=DR=null;saveBar(null);return;}
  saveBar('Changes to '+t.join(' and '),function(){var msg=[];if(DP&&!same(DP,perms())){MATRIX.forEach(function(r){var a=perms()[r[0]],b=DP[r[0]];CAPS.forEach(function(c){var x=a.indexOf(c[0])>-1,y=b.indexOf(c[0])>-1;if(x!==y)log((y?'allowed':'removed')+' · '+c[1],RN[r[0]]);});});A.perms=DP;msg.push('Role permissions');}
    if(DR&&!same(DR,prot())){PROT_ROLES.forEach(function(r){PROT.forEach(function(c){if(prot()[r][c[0]]!==DR[r][c[0]])log('protected record · '+c[1]+' · '+PROT_OPT.find(function(o){return o[0]===DR[r][c[0]];})[1],RN[r]);});});A.prot=DR;msg.push('Protected records');}
    DP=DR=null;save();saveBar(null);render();toast(msg.join(' and ')+' saved. Everyone on those roles gets the change at their next action.');},
   function(){DP=DR=null;saveBar(null);render();toast('Changes discarded.');});}

/* teammate dialog: role, certificates, temporary password, sign-in */
function personDialog(id){var p=person(id);if(!p)return;var certs=clone(p.certs||[]);
  var certRows=function(){return certs.length?certs.map(function(c,i){return '<div class="axcrow"><span><b>'+esc(c.t)+' •••• '+esc(c.n)+'</b><small class="'+(c.v?'ok':'warn')+'">'+(c.v?'Verified with the FAA registry':'Not verified yet')+'</small></span><button type="button" class="gghost" data-crm="'+i+'">Remove</button></div>';}).join(''):'<p class="axmute">None on file.</p>';};
  var locked=p.me||p.owner;
  var d=dialog({title:'Role · '+p.name,sub:'What they can do comes from their role (What each role can do, on this page).',
   body:'<div class="axdhead">'+av(p,'lg')+'<span><b>'+esc(p.name)+'</b><small>'+esc(p.email)+' · last active '+esc(when(p.last))+'</small></span></div>'
    +fld('Role',sel('role',p.role,ROLES.map(function(r){return [r[0],r[1]+(r[2]?' · certificated':'')];}),locked?' disabled':''),p.me?'You can’t change your own role. Another Director of Operations or the account owner can.':(p.owner?'The account owner’s role is changed by ORBY support.':''))
    +'<h4 class="axh4">Certificates</h4><div data-certs>'+certRows()+'</div>'
    +'<div class="dgrid">'+fld('Add certificate',sel('ct','',[['','Choose…']].concat(CERTS.map(function(c){return [c,c];}))))+fld('Certificate number','<input class="dfield" data-f="cn" inputmode="text" autocomplete="off" placeholder="e.g. 3456789">','Stored encrypted; only the last four show.')+'</div>'
    +'<h4 class="axh4">Sign-in</h4>'+fld('Set a temporary password','<input class="dfield" type="password" data-f="pw" autocomplete="new-password" placeholder="At least 8 characters">','Only the account owner or the Director of Operations can. Share it with them directly; they can change it with Forgot password.')
    +(locked?'':'<div class="axoffrow"><span><b>'+(p.status==='off'?'Sign-in is off':'Turn off sign-in')+'</b><small>'+(p.status==='off'?'They can’t sign in to ORBY Ops or the crew app. Their records stay.':'For someone who has left. Their records, signatures and logbook entries stay.')+'</small></span><button type="button" class="cta-soft sm'+(p.status==='off'?'':' axbad')+'" data-soff>'+(p.status==='off'?'Turn sign-in back on':'Turn off sign-in')+'</button></div>')
    +'<p class="derr" role="alert"></p>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){
     var role=one('[data-f="role"]',el).value,ct=one('[data-f="ct"]',el).value,cn=one('[data-f="cn"]',el).value.replace(/\s/g,''),pw=one('[data-f="pw"]',el).value;
     if(ct||cn){if(!ct)return err(el,'Choose the certificate type, or clear the number.');if(cn.length<4)return err(el,'Enter the full certificate number.');certs.push({t:ct,n:cn.slice(-4),v:0});}
     if(CERT_FOR[role]&&!certs.some(function(c){return CERT_FOR[role].indexOf(c.t)>-1;}))return err(el,RN[role]+' is a certificated role. Add their '+CERT_FOR[role].join(' or ')+' certificate first.');
     if(pw&&pw.length<8)return err(el,'The temporary password needs at least 8 characters.');
     var ch=[];if(role!==p.role){log('role · '+RN[p.role]+' → '+RN[role],p.name);ch.push('role is now '+RN[role]);}
     if(!same(certs,p.certs||[])){log('certificates updated',p.name);ch.push('certificates updated');}
     if(pw){log('temporary password set',p.name);ch.push('temporary password set');}
     setP(p.id,{role:role,certs:certs});render();toast(ch.length?p.name+': '+ch.join(', ')+'.':'No changes for '+p.name+'.');return true;}}]});
  d.el.classList.add('axdlg');
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-crm]');if(b){certs.splice(+b.dataset.crm,1);one('[data-certs]',d.el).innerHTML=certRows();}
    if(e.target.closest('[data-soff]')){var off=p.status==='off';d.close();if(off){setP(p.id,{status:'active'});log('sign-in turned back on',p.name);render();toast(p.name+' can sign in again.');return;}
      confirmOff(p);}});}
function confirmOff(p){dialog({title:'Turn off sign-in for '+p.name+'?',sub:roleName(p)+' · '+p.email,body:'<p class="dnote">They are signed out of ORBY Ops and the crew app at once and can’t sign in again. Their trips, signatures, logbook and duty records stay, and so does everything they did in the audit log.'+(p.role==='crew'?' Assign their upcoming legs to someone else in Schedule.':'')+'</p>',
  actions:[{label:'Keep access',cls:'cta-soft sm'},{label:'Turn off sign-in',cls:'cta sm gbadfill',onClick:function(){setP(p.id,{status:'off'});log('sign-in turned off',p.name);render();
    toast('Sign-in turned off for '+p.name+'.',{action:'Undo',onAction:function(){setP(p.id,{status:'active'});A.audit.shift();save();render();toast(p.name+' can sign in again.');}});return true;}}]});}
function inviteDialog(){var d=dialog({title:'Add teammate',sub:'They sign in with their work email and the temporary password you give them.',
  body:'<div class="dgrid">'+fld('Full name','<input class="dfield" data-f="n" autocomplete="off" placeholder="e.g. Jordan Lee">','',1)+fld('Work email','<input class="dfield" type="email" data-f="e" autocomplete="off" placeholder="name@exampleair.com">','',1)
   +fld('Temporary password','<span class="axpw"><input class="dfield" type="password" data-f="pw" autocomplete="new-password"><button type="button" class="axshow" data-pwshow aria-label="Show password">'+ic('eye',16)+'</button></span>','At least 8 characters. Share it with them directly.',1)
   +fld('Role',sel('r','disp',ROLES.filter(function(r){return !r[2];}).map(function(r){return [r[0],r[1]];})),'Certificated roles are given from the teammate’s row once their certificate is on file.')+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add teammate',cls:'cta sm',onClick:function(el){var n=one('[data-f="n"]',el).value.trim(),e=one('[data-f="e"]',el).value.trim().toLowerCase(),pw=one('[data-f="pw"]',el).value,r=one('[data-f="r"]',el).value;
    if(n.split(/\s+/).length<2)return err(el,'Enter their first and last name.');if(!EMAIL.test(e))return err(el,'Enter a valid work email.');
    if(people().some(function(p){return p.email.toLowerCase()===e;}))return err(el,'Someone on the team already signs in with '+e+'.');
    if(pw.length<8)return err(el,'The temporary password needs at least 8 characters.');
    var id='n'+Date.now().toString(36);A.added.push({id:id,name:n,role:r,email:e,certs:[],last:null,tfa:0});log('teammate added · '+RN[r],n);save();F.grp='all';render();
    toast(n+' added as '+RN[r]+'. Share the temporary password with them directly.');return true;}}]});d.el.classList.add('axdlg');
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-pwshow]');if(!b)return;var i=one('[data-f="pw"]',d.el);i.type=i.type==='password'?'text':'password';b.setAttribute('aria-label',i.type==='password'?'Show password':'Hide password');});}

root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-tinvite]')){inviteDialog();return;}
  if(t.closest('[data-tset]')){go('settings#');return;}
  if((b=t.closest('[data-person]'))){personDialog(b.dataset.person);return;}
  if((b=t.closest('[data-grp]'))){F.grp=b.dataset.grp;render('team');return;}
  if((b=t.closest('[data-cap]'))&&!b.disabled){DP=DP||clone(perms());var L=DP[b.dataset.role],i=L.indexOf(b.dataset.cap);if(i>-1)L.splice(i,1);else L.push(b.dataset.cap);
    all('[data-cap="'+b.dataset.cap+'"][data-role="'+b.dataset.role+'"]',root).forEach(function(x){x.setAttribute('aria-checked',i<0);});
    var rc=b.closest('.axrc');if(rc)one('summary small',rc).textContent=(CERTD(b.dataset.role)?'Certificated role · ':'')+L.length+' of '+CAPS.length+' allowed';dirty();return;}});
root.addEventListener('input',function(e){if(e.target.matches('[data-tq]')){F.q=e.target.value.trim().toLowerCase();var pos=e.target.selectionStart;render('team');var q=one('[data-tq]',root);q.focus();try{q.setSelectionRange(pos,pos);}catch(x){}}});
root.addEventListener('change',function(e){var s=e.target.closest('[data-prole]');if(!s)return;DR=DR||clone(prot());DR[s.dataset.prole][s.dataset.prec]=s.value;
  all('[data-prole="'+s.dataset.prole+'"][data-prec="'+s.dataset.prec+'"]',root).forEach(function(x){if(x!==s)x.value=s.value;});dirty();});
shell();render();
})();

/* ---------- profile page ---------- */
if(PG==='profile')(function(){
var ws=one('[data-mws]',root);
var BASES=[['OPF','OPF · Miami-Opa Locka'],['TEB','TEB · Teterboro'],['LAX','LAX · Los Angeles'],['DAL','DAL · Dallas Love']];
var TZ=[['America/New_York','America/New_York (ET)'],['America/Chicago','America/Chicago (CT)'],['America/Denver','America/Denver (MT)'],['America/Los_Angeles','America/Los_Angeles (PT)'],['UTC','UTC']];
var NOTE=[['req','New requests and quotes',0,{e:1,s:0,p:1}],['rel','Release blocked or duty conflict',1],['aog','Aircraft grounded (AOG)',1],['exp','Expiring checks and TSA holds',1],['pay','Payments, wires and chargebacks',0,{e:1,s:0,p:1}],['doc','Document and medical expiries',0,{e:1,s:0,p:0}],['wk','Weekly fleet summary',0,{e:1,s:0,p:0}]];
var CH=[['e','Email'],['s','SMS'],['p','Push']];
var DATEF=[['d1','Fri, Nov 6, 2026'],['d2','6 Nov 2026'],['d3','11/06/2026'],['d4','2026-11-06']];
var LAND=[['overview','Overview'],['requests','Requests'],['messages','Messages'],['schedule','Schedule'],['fleet','Fleet'],['crew','Crew'],['compliance','Compliance'],['finance','Finance']];
var TABBAR=[['ops','Operations','Operations pins Schedule and Release one tap away.'],['sales','Sales','Sales pins Requests and Messages one tap away.'],['money','Finance','Finance pins Finance and Wallet one tap away.']];
var clone=function(o){return JSON.parse(JSON.stringify(o));},same=function(a,b){return JSON.stringify(a)===JSON.stringify(b);};
function themeNow(){var v=null;try{v=sessionStorage.getItem('orby-theme-tab')||localStorage.getItem('orby-theme-pref');}catch(e){}return v==='dark'||v==='system'?v:'light';}
var T0=themeNow();
function cur(){var me=ME();var n={};NOTE.forEach(function(r){n[r[0]]=r[2]?{e:1,s:1,p:1}:clone(r[3]);});
  return {p:{name:me.name,email:me.email,mobile:me.mobile||'',base:me.base||'OPF',tz:A.prof.tz||'America/New_York'},n:A.notif||n,q:A.quiet||{on:true,from:'22:00',to:'06:00'},
   x:A.prefs||{theme:T0,times:'utc',date:'d1',wt:'lb',land:'overview',tab:'ops',compact:false}};}
var D=cur();
function hero(){var me=ME();
  return '<div class="axhero"><span class="axav xl" aria-hidden="true">'+esc(initials(D.p.name||me.name))+'</span><div class="axhid"><h2>'+esc(D.p.name||me.name)+'</h2><p>'+esc(RN[me.role])+' · Example Air Charter</p><div class="axhp">'
   +(me.tfa?pill('2-step on','ok'):'<button type="button" class="fpill warn axpbtn" data-jump="security">2-step off · turn it on</button>')+pill('Base '+(D.p.base||'OPF'),'mute')+pill('Last sign-in '+when(me.last),'mute')+'</div></div>'
   +'<div class="axhact"><button class="cta-soft sm" data-goteam>'+ic('users',15)+'<span>Team and roles</span></button><button class="cta-soft sm axbad" data-signout2>'+ic('out',15)+'<span>Sign out</span></button></div></div>';}
function profHtml(){var me=ME(),P=perms()[me.role]||[];
  return '<div class="bhd"><div><h2>Your details</h2><p>How the team, crew and clients see you. Your role is set in Team and roles.</p></div></div>'
   +'<div class="axform">'+fld('Full name',inp('p.name',D.p.name,'',' autocomplete="name"'),'',1)
   +fld('Role','<span class="dfield axro">'+esc(RN[me.role])+'</span>','Set in Settings › <a href="#" data-goteam>Team and roles</a>')
   +fld('Work email',inp('p.email',D.p.email,'',' type="email" autocomplete="email"'),'You sign in with it, and ORBY sends your alerts there.',1)
   +fld('Mobile',inp('p.mobile',D.p.mobile,'+1 305 555 0100',' type="tel" autocomplete="tel"'),'For SMS and voice alerts. Include the country code.')
   +fld('Home base',sel('p.base',D.p.base,BASES))+fld('Time zone',sel('p.tz',D.p.tz,TZ),'Used for quiet hours and your daily summary.')+'</div>'
   +'<h3 class="axh3">Your permissions</h3><div class="axperm">'+'<div><span>Role</span><b>'+esc(RN[me.role])+'</b></div>'
   +CAPS.map(function(c){var y=P.indexOf(c[0])>-1;return '<div><span>'+esc(c[1])+'</span><b class="'+(y?'ok':'no')+'">'+(y?ic('check',13,2.6)+'Yes':'No')+'</b></div>';}).join('')+'</div>'
   +'<p class="axfoot">Roles are set by the account owner in Settings → <a href="#" data-goteam="roles">Team and roles</a>.</p>';}
function notifHtml(){var rows=NOTE.map(function(r){var crit=r[2],v=D.n[r[0]];return '<div class="axnr" role="row"><span class="axnl"><b>'+esc(r[1])+'</b>'+(crit?'<em class="axcrit">Critical</em>':'')+'</span>'
   +CH.map(function(c){return '<span class="axnc" data-l="'+c[1]+'"><input type="checkbox" class="axchk" data-n="'+r[0]+'" data-c="'+c[0]+'"'+(crit||v[c[0]]?' checked':'')+(crit?' disabled':'')+' aria-label="'+esc(r[1]+' by '+c[1])+'"></span>';}).join('')+'</div>';}).join('');
  return '<div class="bhd"><div><h2>Send me</h2><p>Choose how each kind of update reaches you.</p></div></div>'
   +'<div class="axnt" role="table"><div class="axnh" role="row"><span></span>'+CH.map(function(c){return '<span>'+c[1]+'</span>';}).join('')+'</div>'+rows+'</div>'
   +'<p class="axfoot">Critical alerts always reach you on every channel and stay on screen until the problem is resolved.</p>'
   +'<div class="axrowcard"><span><b>Quiet hours</b><small>'+(D.q.on?esc(D.q.from)+' to '+esc(D.q.to)+' '+tzShort()+'. Critical alerts still come through.':'Off. Every alert comes through at any hour.')+'</small></span>'+tog(D.q.on,'data-quiet','Quiet hours')+'</div>'
   +(D.q.on?'<div class="dgrid axqh">'+fld('From','<input class="dfield" type="time" data-f="q.from" value="'+esc(D.q.from)+'">')+fld('To','<input class="dfield" type="time" data-f="q.to" value="'+esc(D.q.to)+'">')+'</div>':'');}
var tzShort=function(){return {'America/New_York':'ET','America/Chicago':'CT','America/Denver':'MT','America/Los_Angeles':'PT','UTC':'UTC'}[D.p.tz]||'';};
function secHtml(){var me=ME(),t=A.tfaSince;
  return '<div class="bhd"><div><h2>Security</h2><p>Keep your ORBY Ops account safe.</p></div></div>'
   +'<div class="axsec'+(me.tfa?' on':'')+'"><span class="axsi">'+ic(me.tfa?'shield':'lock',20)+'</span><span class="axst"><b>Two-step verification</b><small>'+(me.tfa?'On · a code from your authenticator app'+(t?' since '+esc(dlong(t)):'')+'.':'Off · sign-in asks only for your password')+'</small></span>'
   +(me.tfa?'<span class="axsb"><button class="cta-soft sm" data-tfacodes>New recovery codes</button><button class="cta-soft sm axbad" data-tfaoff>Turn off</button></span>':'<button class="cta sm" data-tfaon>Turn on</button>')+'</div>'
   +'<h3 class="axh3">Password</h3><p class="axp">To change it, sign out and use “Forgot password?” on the sign-in page; a code is emailed to you.</p>';}
function prefHtml(){var tb=TABBAR.find(function(x){return x[0]===D.x.tab;})||TABBAR[0];
  return '<div class="bhd"><div><h2>Preferences</h2><p>How ORBY Ops looks and reads for you on this account.</p></div></div>'
   +'<div class="axform">'+fld('Theme','<div class="kseg axseg" role="radiogroup" aria-label="Theme">'+[['system','System'],['light','Light'],['dark','Dark']].map(function(o){return '<button type="button" role="radio" data-theme2="'+o[0]+'" aria-checked="'+(D.x.theme===o[0])+'" aria-selected="'+(D.x.theme===o[0])+'">'+o[1]+'</button>';}).join('')+'</div>','','','full')
   +fld('Times shown in',sel('x.times',D.x.times,[['utc','UTC'],['local','Local time at each airport'],['mine','My time zone ('+tzShort()+')']]),'Duty, release and the 135.267 look-back are always counted in UTC.')
   +fld('Date format',sel('x.date',D.x.date,DATEF))+fld('Weight',sel('x.wt',D.x.wt,[['lb','lb'],['kg','kg']]),'For manifests, fuel and weight and balance.')
   +fld('Landing page',sel('x.land',D.x.land,LAND),'Where you start after signing in.')
   +fld('Phone tab bar',sel('x.tab',D.x.tab,TABBAR.map(function(t){return [t[0],t[1]];})),'<span data-tabhint>'+esc(tb[2])+'</span>')+'</div>'
   +'<div class="axrowcard"><span><b>Compact tables</b><small>Tighter rows on the fleet, crew and finance tables.</small></span>'+tog(D.x.compact,'data-compact','Compact tables')+'</div>';}

function shell(){ws.innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="prof"></section><section class="bcard rv" data-sec="notif"></section><section class="bcard rv" data-sec="sec"></section><section class="bcard rv" data-sec="pref"></section>';}
var W=function(k){return one('[data-sec="'+k+'"]',ws);};
function render(k){if(!k||k==='tiles')W('tiles').innerHTML=hero();if(!k||k==='prof')W('prof').innerHTML=profHtml();if(!k||k==='notif')W('notif').innerHTML=notifHtml();if(!k||k==='sec')W('sec').innerHTML=secHtml();if(!k||k==='pref')W('pref').innerHTML=prefHtml();}
addEventListener('orby-theme',function(){var t=T0=themeNow();if(A.prefs)A.prefs.theme=t;D.x.theme=t;if(typeof render==='function')render();});
function applyTheme(t){if(window.__orbyThemeMode){window.__orbyThemeMode.set(t);return;}var R=document.querySelector('.orby'),b=document.querySelector('[data-theme]');if(!R||!b)return;var want=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);if(R.classList.contains('dark')!==want)b.click();}
function dirty(){var base=cur(),t=[];if(!same(D.p,base.p))t.push('your details');if(!same(D.n,base.n)||!same(D.q,base.q))t.push('notifications');if(!same(D.x,base.x))t.push('preferences');
  if(!t.length){saveBar(null);return;}
  saveBar('Changes to '+t.join(', '),commit,function(){var th=D.x.theme;D=cur();if(th!==D.x.theme)applyTheme(D.x.theme);saveBar(null);render();toast('Changes discarded.');});}
function commit(){var p=D.p;
  if(!p.name.trim()||p.name.trim().split(/\s+/).length<2){tabTo('prof');bad('p.name','Enter your first and last name.');return;}
  if(!EMAIL.test(p.email.trim())){tabTo('prof');bad('p.email','Enter a valid work email.');return;}
  if(p.mobile&&!/^\+\d[\d\s-]{6,}$/.test(p.mobile.trim())){tabTo('prof');bad('p.mobile','Start with + and the country code, for example +1 305 555 0100.');return;}
  if(D.q.on&&D.q.from===D.q.to){tabTo('notif');bad('q.from','Quiet hours need a different start and end time.');return;}
  var base=cur();if(!same(p,base.p)){setP('ellery',{name:p.name.trim(),email:p.email.trim(),mobile:p.mobile.trim(),base:p.base});A.prof.tz=p.tz;log('profile · details updated','Your profile');}
  if(!same(D.n,base.n)||!same(D.q,base.q)){A.notif=clone(D.n);A.quiet=clone(D.q);log('profile · notifications updated','Your profile');}
  if(!same(D.x,base.x)){A.prefs=clone(D.x);document.documentElement.classList.toggle('axcompact',!!D.x.compact);log('profile · preferences updated','Your profile');}
  save();D=cur();saveBar(null);render();syncMenu();toast('Saved. Your changes apply across ORBY Ops.');}
function bad(k,msg){var f=one('[data-f="'+k+'"]',root);if(!f)return;f.classList.add('bad');var l=f.closest('.dlab'),e=one('.axerr',l);if(!e){e=document.createElement('small');e.className='axerr';e.setAttribute('role','alert');l.appendChild(e);}e.textContent=msg;f.focus();}
function tabTo(sec){var b=one('[data-mtab="'+sec+'"]',root)||one('[data-mtab]',root);if(b&&b.getAttribute('aria-selected')!=='true')b.click();}
function syncMenu(){var me=ME();all('.pmenu .phead span[style*="font-weight: 600"]').forEach(function(s){s.textContent=me.name;});all('.pmenu .phead .av').forEach(function(s){s.textContent=initials(me.name);});}

/* two-step verification: authenticator app → code → recovery codes (new in this design) */
function qr(seed){var n=21,s='',h=seed;var rnd=function(){h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff;};
  var fin=function(x,y){return (x<7&&y<7)||(x>n-8&&y<7)||(x<7&&y>n-8);};
  for(var y=0;y<n;y++)for(var x=0;x<n;x++){var on;if(fin(x,y)){var a=x>n-8?x-(n-7):x,b=y>n-8?y-(n-7):y;on=a===0||a===6||b===0||b===6||(a>1&&a<5&&b>1&&b<5);}else on=rnd()>.52;if(on)s+='M'+x+' '+y+'h1v1h-1z';}
  return '<svg viewBox="-2 -2 25 25" width="150" height="150" aria-label="QR code for your authenticator app" role="img"><rect x="-2" y="-2" width="25" height="25" fill="#fff"/><path d="'+s+'" fill="#1D1E22"/></svg>';}
var codes=function(){var a=[];for(var i=0;i<8;i++){var c='';for(var j=0;j<8;j++)c+='abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*31)];a.push(c.slice(0,4)+'-'+c.slice(4));}return a;};
function tfaDialog(){var step=1,key='JBSW Y3DP EHPK 3PXP',rc=codes();
  var steps=function(){return '<ol class="gsteps">'+['Scan','Enter the code','Recovery codes'].map(function(x,i){return '<li class="'+(i+1<step?'done':(i+1===step?'on':''))+'"><i>'+(i+1<step?ic('check',12,2.6):(i+1))+'</i>'+x+'</li>';}).join('')+'</ol>';};
  var body=function(){if(step===1)return steps()+'<div class="axqr">'+qr(7919)+'<div><p>Scan this with an authenticator app such as Google Authenticator, 1Password or Microsoft Authenticator.</p><small>Can’t scan? Enter this setup key:</small><code class="axkey">'+key+'</code></div></div>';
    if(step===2)return steps()+fld('6-digit code from the app','<input class="dfield axcode" data-f="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123 456">','The code changes every 30 seconds.',1)+'<p class="derr" role="alert"></p>';
    return steps()+'<p class="axp">Keep these somewhere safe. Each one signs you in once if you lose your phone.</p><div class="axcodes">'+rc.map(function(c){return '<code>'+c+'</code>';}).join('')+'</div><button type="button" class="cta-soft sm" data-copycodes>'+ic('copy',15)+'Copy the codes</button>';};
  var d=dialog({title:'Turn on two-step verification',sub:'Sign-in will ask for your password and a code from your phone.',body:'<div data-tfab>'+body()+'</div>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Next',cls:'cta sm',onClick:function(el){
     if(step===1){step=2;one('[data-tfab]',el).innerHTML=body();setTimeout(function(){var c=one('[data-f="code"]',el);if(c)c.focus();},30);return false;}
     if(step===2){var v=one('[data-f="code"]',el).value.replace(/\s/g,'');if(!/^\d{6}$/.test(v))return err(el,'Enter the 6 digits from your authenticator app.');step=3;one('[data-tfab]',el).innerHTML=body();
       var bt=el.querySelectorAll('.dft button, footer button');var nb=bt[bt.length-1];if(nb)nb.textContent='Done';var cb=bt[0];if(cb&&bt.length>1)cb.style.display='none';return false;}
     setP('ellery',{tfa:1});A.tfaSince=NOW_ISO;log('two-step verification turned on',ME().name);save();render('tiles');render('sec');toast('Two-step verification is on. Next sign-in asks for a code.');return true;}}]});
  d.el.classList.add('axdlg');
  d.el.addEventListener('input',function(e){if(e.target.matches('.axcode')){var v=e.target.value.replace(/\D/g,'').slice(0,6);e.target.value=v.length>3?v.slice(0,3)+' '+v.slice(3):v;}});
  d.el.addEventListener('click',function(e){if(e.target.closest('[data-copycodes]')){try{navigator.clipboard.writeText(rc.join('\n'));}catch(x){}toast('Recovery codes copied.');}});}
function tfaOff(){dialog({title:'Turn off two-step verification?',sub:'Sign-in will ask only for your password.',body:'<p class="dnote">Anyone with your password could sign in as you and release flights. Your recovery codes stop working.</p>',
  actions:[{label:'Keep it on',cls:'cta-soft sm'},{label:'Turn off',cls:'cta sm gbadfill',onClick:function(){setP('ellery',{tfa:0});A.tfaSince=null;log('two-step verification turned off',ME().name);save();render('tiles');render('sec');toast('Two-step verification is off.');return true;}}]});}
function newCodes(){var rc=codes();var d=dialog({title:'New recovery codes',sub:'Your old codes stop working now.',body:'<div class="axcodes">'+rc.map(function(c){return '<code>'+c+'</code>';}).join('')+'</div>',
  actions:[{label:'Copy the codes',cls:'cta-soft sm',onClick:function(){try{navigator.clipboard.writeText(rc.join('\n'));}catch(x){}toast('Recovery codes copied.');return false;}},{label:'Done',cls:'cta sm'}]});d.el.classList.add('axdlg');log('recovery codes replaced',ME().name);}

root.addEventListener('input',function(e){var f=e.target.closest('[data-f]');if(!f)return;f.classList.remove('bad');var l=f.closest('.dlab'),x=l&&one('.axerr',l);if(x)x.remove();
  var k=f.dataset.f.split('.');D[k[0]][k[1]]=f.value;if(f.dataset.f==='p.name')W('tiles').innerHTML=hero();if(f.dataset.f==='p.base')W('tiles').innerHTML=hero();
  if(f.dataset.f==='x.tab'){var h=one('[data-tabhint]',root);if(h)h.textContent=TABBAR.find(function(t){return t[0]===f.value;})[2];}
  if(f.dataset.f==='p.tz'){render('pref');render('notif');}dirty();});
root.addEventListener('change',function(e){var c=e.target.closest('[data-n]');if(c){D.n[c.dataset.n][c.dataset.c]=c.checked?1:0;dirty();}});
root.addEventListener('click',function(e){var t=e.target,b;
  if((b=t.closest('[data-goteam]'))){e.preventDefault();go('team#'+(b.dataset.goteam||''));return;}
  if(t.closest('[data-signout2]')){var s=document.querySelector('[data-signout]');if(s)s.click();return;}
  if(t.closest('[data-quiet]')){D.q.on=!D.q.on;render('notif');dirty();return;}
  if(t.closest('[data-compact]')){D.x.compact=!D.x.compact;t.closest('[data-compact]').setAttribute('aria-checked',D.x.compact);dirty();return;}
  if((b=t.closest('[data-theme2]'))){D.x.theme=b.dataset.theme2;all('[data-theme2]',root).forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on);x.setAttribute('aria-selected',on);});applyTheme(D.x.theme);dirty();return;}
  if(t.closest('[data-tfaon]')){tfaDialog();return;}if(t.closest('[data-tfaoff]')){tfaOff();return;}if(t.closest('[data-tfacodes]')){newCodes();return;}});
document.documentElement.classList.toggle('axcompact',!!(A.prefs&&A.prefs.compact));
shell();render();syncMenu();
})();

/* ---------- settings page ---------- */
if(PG==='settings')(function(){
var ws=one('[data-sws]',root),PH=matchMedia('(max-width:760px)');
var clone=function(o){return JSON.parse(JSON.stringify(o));},same=function(a,b){return JSON.stringify(a)===JSON.stringify(b);};
var SECS=[
 ['Company',[['comp','Company details','build','Legal name, brand, logo and contacts'],['ver','Verification','badge','What ORBY checks before you sell to the public'],['team','Team and roles','users','People, roles and protected records',1]]],
 ['Operations',[['ops','Operations','plane','Release, milestones, duty and fuel'],['mile','Milestone alerts','bell','Who hears about each trip milestone'],['crewapp','Crew app','phone','Quick-call contacts, escalation and devices'],['apt','Airports','pin','Curfews, weight limits and special programs']]],
 ['Connections',[['int','Integrations','link','Email, e-signature, scheduling and records'],['ai','AI','spark','What AI may draft and answer for you'],['api','API','code','Keys and webhooks for your own systems']]],
 ['Records',[['rec','Records','archive','Sync conflicts and how long records are kept'],['audit','Audit log','list','Every change, who made it and when']]]];
var FLAT=[];SECS.forEach(function(g){g[1].forEach(function(s){FLAT.push(s);});});
var secOf=function(k){return FLAT.find(function(s){return s[0]===k;});};
var MS=[['air','Aircraft in position'],['crew','Crew in position'],['cat','Catering received'],['pax','Passengers boarded'],['dep','Departed'],['land','Landed']];
var MROLES=[['occ','OCC / dispatch','Every milestone, always'],['do','Director of Operations'],['cp','Chief Pilot'],['dos','Director of Safety'],['sales','Sales / client services'],['acct','Accountant'],['dom','Director of Maintenance'],['amt','Mechanic (A&P)'],['rs','Repair station']];
var RET=[['man','Load manifest','30 days','14 CFR 135.63(c): at least 30 days',['30 days','90 days','1 year','3 years']],['rel','Flight release','3 months','14 CFR 135.63: at least 3 months',['3 months','6 months','1 year','3 years']],
 ['loc','Flight locating records','30 days','14 CFR 135.79: at least 30 days',['30 days','90 days','1 year']],['duty','Crew duty and rest records','12 months','14 CFR 135.63: at least 12 months',['12 months','2 years','5 years']],
 ['mxw','Maintenance records · work performed','12 months or until the work is repeated or superseded','14 CFR 91.417(b)(1): one year or until the work is repeated or superseded',['12 months','2 years','5 years'],'Until superseded'],
 ['mxt','Maintenance records · total time and status','Life of the aircraft','14 CFR 91.417(b)(2) · 135.439: life of the aircraft',null,'Life of aircraft'],
 ['mel','MEL deferral and service difficulty reports','12 months','14 CFR 135.415 · 135.439: at least 12 months',['12 months','2 years','5 years']],['dpos','Drug and alcohol testing · positive results','5 years','49 CFR 40.333(a)(1): five years',['5 years','7 years','10 years']],
 ['dneg','Drug and alcohol testing · negative results','12 months','49 CFR 40.333(a)(4): one year',['12 months','2 years','5 years']],['prd','Prior-employer drug and alcohol records (PRD)','3 years','49 CFR 40.25: 3 years',['3 years','5 years']],
 ['haz','Hazard reports','5 years','14 CFR Part 5: 5 years',['5 years','7 years','10 years']],['trn','Training records','Employment + 12 months','14 CFR 135.63: employment + 12 months',['Employment + 12 months','Employment + 3 years'],'While employed plus days'],
 ['pass','Passenger passport data','Never deleted','ORBY policy: kept with the client profile',null,'Never deleted'],['aud','Audit log','Never deleted','ORBY policy: never deleted',null,'Never deleted']];
var SDEF={comp:{legal:'Example Air Charter, Inc.',cert:'EXAA000D',brand:'Example Air',addr:'14350 NW 42nd Ave',city:'Opa-locka, FL',phone:'+1 305 555 0100',stc:'Claire Dubois',stt:'Accountant',ste:'claire.dubois@exampleair.com',portal:'exampleair',cur:'USD',color:'#4F1E96'},
 ops:{buf:'45',rlabel:'Operational control · OpSpec A008',post:'30',pos:'30',dep:'15',land:'15',logdue:'24',scheme:'bd',tz:'America/New_York',basis:'op',ftw:'90',chk:'warn',aud:'warn',pay:'none',fuel:'2',corr:'7',jA:'6.7',jAs:'GOM 4.12',jA1:'',jA1s:'',av:'',avs:''},
 ai:{dq:true,dm:true,ask:true,train:false,budget:'15000'},
 crewapp:{esc:'20',esc1:'Duty manager',esc2:'Director of Operations',crit:'5'},
 mile:{occ:{ms:MS.map(function(m){return m[0];}),late:true,trips:'all'},do:{ms:['dep','land'],late:true,trips:'all'},cp:{ms:[],late:true,trips:'all'},dos:{ms:[],late:false,trips:'all'},sales:{ms:['pax','dep','land'],late:false,trips:'follow'},acct:{ms:[],late:false,trips:'all'},dom:{ms:[],late:false,trips:'all'},amt:{ms:[],late:false,trips:'all'},rs:{ms:[],late:false,trips:'all'}},
 rec:{}};
RET.forEach(function(r){if(r[4])SDEF.rec[r[0]]=r[4][0];});
var LABEL={comp:{brand:'Brand name',addr:'Business address',city:'City',phone:'Main phone',stc:'Statement contact',stt:'Contact title',ste:'Contact email',portal:'Portal address',cur:'Base currency',color:'Brand color'},
 ops:{buf:'Crew report buffer',rlabel:'Release authority label',post:'Post-flight duty / release buffer',pos:'Aircraft and crew in position by',dep:'Departed margin',land:'Landed margin',logdue:'Flight log due',scheme:'135.267 flight time scheme',tz:'Base of operations time zone',basis:'135.267 period basis',ftw:'Flight-time warning',chk:'Missing pre-flight check-in',aud:'Company audit standards at assignment',pay:'Payment before release',fuel:'Fuel reconciliation tolerance',corr:'Crew can correct a submitted flight log for',jA:'Jet A density',jAs:'Jet A source',jA1:'Jet A-1 density',jA1s:'Jet A-1 source',av:'Avgas 100LL density',avs:'Avgas 100LL source'},
 ai:{dq:'Draft quotes',dm:'Draft message replies',ask:'Ask ORBY questions about your data',train:'Allow ORBY to train on your data',budget:'Monthly AI budget'},crewapp:{esc:'Escalate after',esc1:'Escalate to',esc2:'Then escalate to',crit:'Voice call after'},mile:{},rec:{}};
var ST=function(k){var s=A.set[k];return s?s:clone(SDEF[k]);};
var D={};['comp','ops','ai','crewapp','mile','rec'].forEach(function(k){D[k]=clone(ST(k));});
A.set.int=A.set.int||{mail:'charters@exampleair.com',mailOn:true,docu:false,asked:{}};
A.set.ver=A.set.ver||{argus:'Not entered',wyvern:'Not entered',isbao:'Not entered'};
A.set.keys=A.set.keys||[{id:'k1',name:'Dispatch board',k:'9f3a',scope:'read',ip:'Any address',exp:'2027-11-01',last:ago(18),st:'active'},{id:'k2',name:'Accounting export',k:'27d5',scope:'invoices:read',ip:'52.14.0.0/16',exp:'2026-12-31',last:ago(9500),st:'revoked',rev:'2026-10-02'}];
A.set.hooks=A.set.hooks||[];
A.set.apts=A.set.apts||[{id:'a1',icao:'KASE',name:'Aspen',type:'program',rule:'Aspen special airport qualification',who:'PICs with the ASE checkout',ib:false},{id:'a2',icao:'KSNA',name:'Santa Ana',type:'curfew',rule:'No departures 22:00–07:00 local',who:'All crew',ib:false},{id:'a3',icao:'KTEB',name:'Teterboro',type:'weight',rule:'Max takeoff weight 100,000 lb',who:'All crew',ib:true}];
A.set.contacts=A.set.contacts||[{id:'c1',name:'Ops control (OCC)',type:'Ops control',ph:'+1 305 555 0110',hrs:'24/7',on:true},{id:'c2',name:'Duty manager',type:'Duty manager',ph:'+1 305 555 0111',hrs:'24/7',on:true},{id:'c3',name:'Emergency response',type:'ERP',ph:'+1 305 555 0119',hrs:'24/7',on:true},{id:'c4',name:'ERP alternate · Ross Avery',type:'ERP alternate',ph:'+1 305 555 0120',hrs:'24/7',on:true},{id:'c5',name:'Maintenance control (MOC)',type:'Maintenance control',ph:'+1 214 555 0160',hrs:'06:00–22:00 CT',on:true}];
var SEC=null;

/* ---------- section bodies ---------- */
var grid=function(h){return '<div class="axform">'+h+'</div>';};
var head=function(t,p,act){return '<div class="bhd"><div><h2>'+t+'</h2>'+(p?'<p>'+p+'</p>':'')+'</div>'+(act||'')+'</div>';};
var si=function(sec,k,ph,attrs){return '<input class="dfield" data-s="'+sec+'.'+k+'" value="'+esc(D[sec][k])+'"'+(ph?' placeholder="'+esc(ph)+'"':'')+(attrs||'')+'>';};
var ss=function(sec,k,opts){return '<select class="dfield" data-s="'+sec+'.'+k+'">'+opts.map(function(o){o=[].concat(o);return '<option value="'+esc(o[0])+'"'+(String(o[0])===String(D[sec][k])?' selected':'')+'>'+esc(o[1]||o[0])+'</option>';}).join('')+'</select>';};
var num=function(sec,k,unit){return '<span class="axunit"><input class="dfield" data-s="'+sec+'.'+k+'" value="'+esc(D[sec][k])+'" inputmode="decimal"><em>'+unit+'</em></span>';};
var ro=function(v){return '<span class="dfield axro">'+esc(v)+'</span>';};
var H={};
H.comp=function(){var c=D.comp;return head('Company details','How your company appears on statements, quotes, invoices and the client portal.')
  +grid(fld('Legal name (as on the certificate)',ro(c.legal),'Set from your Part 135 certificate during verification.')+fld('Part 135 certificate',ro(c.cert),'Checked by ORBY compliance.')+fld('Brand name',si('comp','brand'),'',1)
   +fld('Business address',si('comp','addr','Street and number'))+fld('City',si('comp','city'))+fld('Main phone',si('comp','phone','+1 305 555 0100',' type="tel"')))
  +'<h3 class="axh3">Statement contact</h3>'+grid(fld('Statement contact',si('comp','stc'),'Named on ORBY statements under Billed to')+fld('Contact title',si('comp','stt'))+fld('Contact email',si('comp','ste','',' type="email"')))
  +'<h3 class="axh3">Brand</h3><div class="axlogo"><span class="axlogom">'+ic('plane',18)+'<b>'+esc(c.brand||'Example Air')+'</b></span><small>Shown in ORBY Ops, the crew app, on quotes, invoices and your client portal.</small><label class="cta-soft sm axfile">'+ic('up',15)+'Replace<input type="file" accept="image/png,image/svg+xml" data-logo hidden></label></div>'
  +grid(fld('Portal address','<span class="axunit pre"><input class="dfield" data-s="comp.portal" value="'+esc(c.portal)+'" autocapitalize="off"><em>.orby.app</em></span>','Where clients see their trips and pay.')+fld('Base currency',ss('comp','cur',[['USD','USD · US dollar'],['CAD','CAD · Canadian dollar'],['EUR','EUR · Euro']]),'Quotes, invoices and payouts use it.')
   +fld('Brand color shown to clients','<span class="axcolor"><input type="color" data-s="comp.color" value="'+esc(c.color)+'" aria-label="Pick a brand color"><input class="dfield" data-s="comp.color" value="'+esc(c.color)+'" maxlength="7"></span>','Used on your client portal and quote PDFs.'))
  +'<div class="axrowcard"><span><b>Operator in control disclosure (Part 295) · v3</b><small>Shown on every quote, message quote card, empty leg and invoice. Names '+esc(c.legal)+'</small></span>'+pill('In use','ok')+'<button class="cta-soft sm" data-disc>Preview</button></div>';};
H.ver=function(){var v=A.set.ver,kv=function(l,val,s,act){return '<div class="gbk"><small>'+l+'</small><b>'+val+'</b>'+(s?'<span>'+s+'</span>':'')+(act||'')+'</div>';},lk=function(t,g){return '<button class="glinkbtn" data-goto="'+g+'">'+t+ic('arrow',13,2)+'</button>';};
  return head('Verified to sell to the public','ORBY compliance checks your certificate and OpSpecs before you sell to the public.',pill('Selling to public','ok')+'<button class="cta-soft sm" data-veredit>Edit details</button>')
  +'<div class="ggrid">'+kv('Legal name',esc(D.comp.legal))+kv('Part 135 certificate',esc(D.comp.cert),'Verified by ORBY compliance')+kv('OpSpecs on file','Yes','A008 operational control · A003 aircraft')+kv('D085 check','See Compliance','',lk('Open Compliance','compliance#'))
   +kv('Insurance certificate','See each aircraft','',lk('Open Fleet','fleet#'))+kv('ARGUS rating',esc(v.argus))+kv('Wyvern rating',esc(v.wyvern))+kv('IS-BAO stage',esc(v.isbao))+'</div>';};
H.ops=function(){var o=D.ops;return head('Operations','Defaults for release, trip milestones, duty and fuel. Set each to your GOM figure.')
  +grid(fld('Crew report buffer',num('ops','buf','min'),'How long before departure the crew reports for duty.')+fld('FRAT score bands',ro('Medium from 12 · High from 20'),'From FRAT parameters version 5. A change proposes a new version that the Director of Safety approves. <a href="#" data-goto="compliance#risk">Open FRAT parameters</a>'))
  +'<h3 class="axh3">Release and trip milestones</h3>'
  +grid(fld('Release authority label',si('ops','rlabel'),'Shown as “Released by [name] · [label]” here and in the crew app. Match your OpSpec A008.')+fld('Post-flight duty / release buffer',num('ops','post','min'),'Planned release and duty release are both the last scheduled arrival plus this.')
   +fld('Aircraft and crew in position by',num('ops','pos','min before'),'OCC is alerted if either isn’t set by then.')+fld('Departed margin',num('ops','dep','min after'),'After scheduled departure.')
   +fld('Landed margin',num('ops','land','min after ETA'),'Ties to the 135.79 flight locating overdue alert.')+fld('Flight log due',num('ops','logdue','h after block-in'),'Past this, ops and the PIC get a flight log overdue alert.'))
  +'<h3 class="axh3">Duty and flight time</h3>'
  +grid(fld('135.267 flight time scheme',ss('ops','scheme',[['bd','135.267(b) and (d) · 8 / 10 h'],['c','135.267(c) · regularly assigned duty']]),'Decides which test the release gate runs. Use (c) only for duty periods your GOM sets up as regularly assigned.')
   +fld('Base of operations time zone',ss('ops','tz',[['America/New_York','America/New_York'],['America/Chicago','America/Chicago'],['America/Denver','America/Denver'],['America/Los_Angeles','America/Los_Angeles']]),'Where 135.267 calendar quarters and years start and end, and the zone for “local” rules.')
   +fld('135.267 period basis',ss('ops','basis',[['op','Operator time zone'],['utc','UTC']]),'Which clock the 135.267 look-back counts in.')+fld('Flight-time warning',num('ops','ftw','% of each limit'),'The pilot and ops are both warned here.')
   +fld('Missing pre-flight check-in',ss('ops','chk',[['warn','Warn ops'],['hold','Hold the release']]),'Every crew member on the leg checks in with at least one condition photo.')+fld('Company audit standards at assignment',ss('ops','aud',[['warn','Warn'],['block','Block']]),'Insurance minimums always block; client audit minimums warn.'))
  +'<h3 class="axh3">Release and flight logs</h3>'
  +grid(fld('Payment before release',ss('ops','pay',[['none','Not required'],['charter','Required on charter legs']]),'Owner and Part 91 legs are never held.')+fld('Fuel reconciliation tolerance',num('ops','fuel','%'),'A bigger gap flags the log for review; it doesn’t block.')+fld('Crew can correct a submitted flight log for',num('ops','corr','days'),'After this, only ops can correct it, with a reason. Every correction keeps the original.'))
  +'<h3 class="axh3">Fuel density · lb per US gallon</h3><p class="axp">Load manifests and flight logs turn gallons into pounds in this order: the density on the fuel ticket, your figure for that fuel type, then ORBY’s platform default. Leave a row empty to use the default.</p>'
  +'<div class="ltbl fzt axtbl axfuel" role="table"><div class="lth" role="row"><span>Fuel type</span><span>Platform default</span><span>Your figure</span><span>Source of your figure</span><span>In use</span></div>'
  +[['Jet A','6.7','jA','jAs'],['Jet A-1','6.7','jA1','jA1s'],['Avgas 100LL','6.0','av','avs']].map(function(f){var mine=o[f[2]];return '<div class="ltr" role="row"><span role="cell"><b>'+f[0]+'</b></span><span role="cell" data-l="Platform default">'+f[1]+'</span><span role="cell" data-l="Your figure">'+si('ops',f[2],'—',' inputmode="decimal"')+'</span><span role="cell" data-l="Source">'+si('ops',f[3],'e.g. supplier spec sheet')+'</span><span role="cell" data-l="In use">'+(mine?esc(mine)+' · yours':f[1]+' · default')+'</span></div>';}).join('')+'</div>';};
H.mile=function(){var M=D.mile;return head('Trip milestone alerts · rule per role','OCC and dispatch get an alert on every milestone and on anything late or missing. Ops staff opt in to the milestones and trips they want. Clients get no notifications; they see the live status on their trip page.')
  +'<div class="axmile" role="table"><div class="axmlh" role="row"><span>Role</span><span>Milestones</span><span>Late and missing</span><span>Trips</span></div>'
  +MROLES.map(function(r){var v=M[r[0]],lock=r[0]==='occ';return '<div class="axmlr" role="row"><span class="axmrole"><b>'+esc(r[1])+'</b>'+(r[2]?'<small>'+r[2]+'</small>':'')+'</span><span class="axmls">'
    +MS.map(function(m){return '<label class="axck"><input type="checkbox" data-ms="'+r[0]+'" value="'+m[0]+'"'+(v.ms.indexOf(m[0])>-1?' checked':'')+(lock?' disabled':'')+'><span>'+m[1]+'</span></label>';}).join('')+'</span>'
    +'<span data-l="Late and missing">'+tog(v.late,'data-late="'+r[0]+'"',r[1]+': late and missing',lock)+'</span><span data-l="Trips"><select class="dfield axsm" data-trips="'+r[0]+'"'+(lock?' disabled':'')+'><option value="all"'+(v.trips==='all'?' selected':'')+'>All trips</option><option value="follow"'+(v.trips==='follow'?' selected':'')+'>Trips I follow</option></select></span></div>';}).join('')+'</div>';};
H.crewapp=function(){var c=D.crewapp,L=A.set.contacts,ok=L.some(function(x){return x.on&&x.type==='Ops control';})&&L.some(function(x){return x.on&&x.type==='ERP';})&&L.some(function(x){return x.on&&x.type==='ERP alternate';});
  var dev=(typeof C!=='undefined'?C:[]).map(function(m){var a=(m.duty&&m.duty.app)||'',t=(a.match(/synced (.*?) UTC/)||[])[1]||'—',os=(a.match(/· (\w+)$/)||[])[1]||'—',stale=/Thu|Wed|Tue|Mon/.test(t);
    return '<div class="ltr" role="row"><span role="cell"><b>'+esc(m.name)+'</b><small>'+esc(m.role)+' · '+esc(m.base)+'</small></span><span role="cell" data-l="Device">'+esc(os)+'</span><span role="cell" data-l="Last sync">'+esc(t)+(t!=='—'?' UTC':'')+'</span><span role="cell" data-l="Duty figures">'+(stale?pill('Stale','warn'):pill('Current','ok'))+'</span><span role="cell" data-l="App">'+(stale?'4.11.0 · update':'4.12.1')+'</span></div>';}).join('');
  return head('Quick-call contacts','The numbers behind the call buttons in the crew app. They are saved on each phone so they work with no signal.',(ok?pill('Crew app ready','ok'):pill('Crew app blocked: needs active ops control and ERP with an alternate','alert'))+'<button class="cta-soft sm" data-addcontact>'+ic('plus',15,2)+'Add contact</button>')
  +'<div class="ltbl fzt axtbl axcon" role="table"><div class="lth" role="row"><span>Contact</span><span>Type</span><span>Phone</span><span>Hours</span><span>Active</span></div>'
  +L.map(function(x){return '<div class="ltr" role="row"><span role="cell"><b>'+esc(x.name)+'</b></span><span role="cell" data-l="Type">'+esc(x.type)+'</span><span role="cell" data-l="Phone">'+esc(x.ph)+'</span><span role="cell" data-l="Hours">'+esc(x.hrs)+'</span><span role="cell" data-l="Active">'+tog(x.on,'data-con="'+x.id+'"',x.name+' active')+'</span></div>';}).join('')+'</div>'
  +'<h3 class="axh3">Crew message escalation</h3><p class="axp">A priority message nobody acknowledges is escalated, the same way unacknowledged alerts are.</p>'
  +grid(fld('Priority messages not acknowledged after',num('crewapp','esc','min'))+fld('Escalate to',ss('crewapp','esc1',['Duty manager','Director of Operations','Chief Pilot']))+fld('Then escalate to',ss('crewapp','esc2',['Director of Operations','Duty manager','Chief Pilot']),'If it is still not acknowledged after the same time again.'))
  +'<p class="axfoot">Now: an unacknowledged priority message escalates to '+esc(c.esc1)+' after '+esc(c.esc)+' min, then to '+esc(c.esc2)+'. Critical alerts follow the same rule.</p>'
  +'<h3 class="axh3">Critical alert delivery</h3><p class="axp">Critical alerts (AOG, release blocked, flight overdue, duty limit reached) go to every person whose role receives them, on every channel, and stay on screen until the problem is cleared.</p>'
  +grid(fld('Text message first; not acknowledged after',num('crewapp','crit','min'),'Then a voice call, then the person’s backup number.'))
  +'<p class="dnote">Every attempt is recorded with its channel, destination and outcome (delivered, failed, no answer), so you can show an alert reached someone.</p>'
  +'<h3 class="axh3">Crew devices</h3><p class="axp">When each crew phone last synced. Out-of-date phones show duty figures as stale and haven’t received the latest messages.</p>'
  +'<div class="ltbl fzt axtbl axdev" role="table"><div class="lth" role="row"><span>Crew member</span><span>Device</span><span>Last sync</span><span>Duty figures</span><span>App</span></div>'+dev+'</div>';};
var TYPE={curfew:'Curfew',weight:'Weight limit',program:'Required program'};
H.apt=function(){var L=A.set.apts;return head('Special airports','Structured rules, not notes. The release airport-rules check fails a leg that lands inside a curfew, exceeds a weight limit or lacks a required program. Curfews are stored in local time and shown in UTC, so they hold through daylight saving.','<button class="cta-soft sm" data-addapt>'+ic('plus',15,2)+'Add special airport</button>')
  +(L.length?'<div class="ltbl fzt axtbl axapt" role="table"><div class="lth" role="row"><span>Airport</span><span>Restriction</span><span>Enforced rule</span><span>Who can fly it</span><span>Instant Book</span><span></span></div>'
  +L.map(function(x){return '<div class="ltr" role="row"><span role="cell"><b>'+esc(x.icao)+'</b><small>'+esc(x.name)+'</small></span><span role="cell" data-l="Restriction">'+esc(TYPE[x.type])+'</span><span role="cell" data-l="Enforced rule">'+esc(x.rule)+'</span><span role="cell" data-l="Who can fly it">'+esc(x.who)+'</span><span role="cell" data-l="Instant Book">'+(x.ib?pill('Allowed','ok'):pill('Quote first','mute'))+'</span><span role="cell" class="gact"><button class="gghost" data-rmapt="'+x.id+'">Remove</button></span></div>';}).join('')+'</div>':'<p class="axempty">No special airports yet.</p>');};
H.int=function(){var I=A.set.int,row=function(n,what,st,act){return '<div class="axint"><span class="axin"><b>'+n+'</b></span><span class="axiw">'+what+'</span><span class="axis">'+st+'</span>'+(act?'<span class="axia">'+act+'</span>':'')+'</div>';},ask=function(k,n){return I.asked[k]?pill('Requested','accent'):'<button class="cta-soft sm" data-askint="'+k+'" data-n="'+esc(n)+'">Ask ORBY to connect</button>';};
  return head('Integrations','Where ORBY Ops brings in requests, messages, records and ratings.')
  +'<div class="axints">'+row('ORBY app','Client requests, bookings and payments',pill('Connected','ok'))+row('WhatsApp Business','Client messages',pill('Connected','ok'))
  +row('Email inbox','Requests by email · '+(I.mailOn?esc(I.mail):'not connected'),I.mailOn?pill('Connected','ok'):pill('Disconnected','mute'),I.mailOn?'<button class="cta-soft sm" data-mail="edit">Edit</button><button class="cta-soft sm" data-mail="test">Test</button><button class="cta-soft sm" data-mail="sync">Sync now</button><button class="cta-soft sm axbad" data-mail="off">Disconnect</button>':'<button class="cta sm" data-mail="edit">Connect</button>')
  +row('E-signature','Charter agreements · DocuSign'+(I.docu?'':'<small>DocuSign needs a one-time consent: open the link signed in as the DocuSign account user.</small>'),I.docu?pill('Connected','ok'):pill('Needs consent','warn'),I.docu?'':'<button class="cta sm" data-docu>Open DocuSign consent</button><button class="cta-soft sm" data-docucopy>Copy link</button>')
  +row('Wyvern','Pilots and aircraft for your Wyvern rating',pill('ORBY is finishing the set-up','accent'))+row('Avinode','Fleet and availability',ask('avinode','Avinode'))
  +row('CAMP Systems / Veryon','Hours, cycles, due items<small>Not connected yet. Maintenance tracks these items in ORBY until it is.</small>',ask('camp','CAMP Systems / Veryon'))+row('Drug testing vendor','Random pool status',ask('drug','your drug testing vendor'))+'</div>'
  +'<h3 class="axh3">Which system owns each field</h3><p class="axp">Applies once a partner is connected. Until then your team owns every field.</p><div class="ltbl fzt axtbl axown" role="table"><div class="lth" role="row"><span>Field</span><span>Owner</span><span>If both change</span></div>'
  +[['Airframe hours and cycles','CAMP / Veryon','Partner wins'],['Seats and interior','Your team','Your edit wins'],['Aircraft status','Your team','Your edit wins'],['Maintenance due items','CAMP / Veryon','Partner wins']].map(function(r){return '<div class="ltr" role="row"><span role="cell"><b>'+r[0]+'</b></span><span role="cell" data-l="Owner">'+r[1]+'</span><span role="cell" data-l="If both change">'+r[2]+'</span></div>';}).join('')+'</div>';};
H.ai=function(){var a=D.ai,t=function(k,b,s){return '<div class="axrowcard"><span><b>'+b+'</b><small>'+s+'</small></span>'+tog(a[k],'data-ai="'+k+'"',b)+'</div>';};
  var SUG=[['Quote draft · TEB → VNY for Ethan Caldwell','92%','Sent after edits'],['Reply draft · Maren Strand, catering question','88%','Sent as drafted'],['Receipt reading · Signature TEB de-icing','97%','Accepted'],['Quote draft · BED → DCA for Maren Strand','74%','Discarded']];
  return head('What AI may do for you','AI only drafts. Your team reviews and sends every quote and reply.')
  +t('dq','Draft quotes','On a new request (Requests and Messages), AI drafts the quote for you to review. Ask ORBY answers questions; it doesn’t draft quotes.')+t('dm','Draft message replies','AI drafts a reply to client emails and ORBY app messages, waiting in AI drafts for approval.')
  +t('ask','Ask ORBY questions about your data','Ask ORBY (top bar) answers from your trips, fleet, crew and money.')+t('train','Allow ORBY to train on your data',a.train?'On: anonymized trips and replies help improve drafts for everyone.':'Off: your data is used only to answer and draft for you.')
  +grid(fld('Monthly AI budget','<span class="axunit pre"><em>$</em><input class="dfield" data-s="ai.budget" value="'+esc(a.budget)+'" inputmode="numeric"></span>','What AI drafts, Ask ORBY and receipt reading may cost a month. Empty: only your ORBY plan’s cap applies. Once the month’s budget is used, AI pauses until the 1st.'))
  +'<h3 class="axh3">Recent AI suggestions</h3><div class="ltbl fzt axtbl axsug" role="table"><div class="lth" role="row"><span>What</span><span>Confidence</span><span>You</span></div>'+SUG.map(function(s){return '<div class="ltr" role="row"><span role="cell"><b>'+esc(s[0])+'</b></span><span role="cell" data-l="Confidence">'+s[1]+'</span><span role="cell" data-l="You">'+s[2]+'</span></div>';}).join('')+'</div>';};
H.api=function(){var K=A.set.keys,W2=A.set.hooks;return head('API clients and keys','For your own systems and partners. Every write made with a key is in the audit log.','<button class="cta sm" data-newkey>'+ic('plus',15,2)+'New API key</button>')
  +'<div class="ltbl fzt axtbl axkeys" role="table"><div class="lth" role="row"><span>Client</span><span>Key · expiry · IP allowlist</span><span>Scopes</span><span>Last used</span><span>Status</span><span></span></div>'
  +K.map(function(k){var on=k.st==='active';return '<div class="ltr" role="row"><span role="cell"><b>'+esc(k.name)+'</b></span><span role="cell" data-l="Key"><code class="axk">ok_live_••••'+esc(k.k)+'</code><small>'+(on?'Expires '+esc(dlong(k.exp+'T00:00:00Z')):'Revoked '+esc(dlong((k.rev||NOW_ISO.slice(0,10))+'T00:00:00Z')))+' · IPs: '+esc(k.ip)+'</small></span><span role="cell" data-l="Scopes">'+esc(k.scope)+'</span><span role="cell" data-l="Last used">'+esc(when(k.last))+'</span><span role="cell" data-l="Status">'+(on?pill('Active','ok'):pill('Revoked','mute'))+'</span><span role="cell" class="gact">'+(on?'<button class="gghost axbad" data-revoke="'+k.id+'">Revoke</button>':'')+'</span></div>';}).join('')+'</div>'
  +'<h3 class="axh3 axh3row"><span>Webhooks</span><button class="cta-soft sm" data-addhook>'+ic('plus',15,2)+'Add webhook</button></h3><p class="axp">Each delivery is signed: ORBY-Signature carries t (unix seconds) and v1, the HMAC-SHA256 of “t.body” with the endpoint’s secret. ORBY-Event-Id stays the same on retries, so apply each event once. Payloads carry the record’s id; read the record through the API. Failed deliveries are retried for a day.</p>'
  +(W2.length?'<div class="ltbl fzt axtbl axhooks" role="table"><div class="lth" role="row"><span>Endpoint</span><span>Events</span><span>Status</span><span></span></div>'+W2.map(function(h){return '<div class="ltr" role="row"><span role="cell"><code class="axk">'+esc(h.url)+'</code></span><span role="cell" data-l="Events">'+esc(h.ev.join(', '))+'</span><span role="cell" data-l="Status">'+pill('Active','ok')+'</span><span role="cell" class="gact"><button class="gghost axbad" data-rmhook="'+h.id+'">Remove</button></span></div>';}).join('')+'</div>':'<p class="axempty">No webhooks yet. Add one to send events to your systems.</p>');};
H.rec=function(){var R=D.rec;return head('Crew sync conflicts','A field the crew member’s phone and the server both changed while the phone was offline. Decide which value stands; the decision is recorded with your name. A restrictive safety change (Fit for Duty withdrawn, an assignment declined) was already applied when it arrived.')
  +'<p class="axempty">'+ic('ok',18)+'No open conflicts.</p>'
  +'<h3 class="axh3">Record retention</h3><p class="axp">How long each record is kept. The legal minimum is ORBY’s and can’t be lowered; when ORBY raises one, a shorter period you chose is raised to match. Records are never deleted before it. Citations come from a list your compliance reviewer checks.</p>'
  +'<div class="ltbl fzt axtbl axret" role="table"><div class="lth" role="row"><span>Record</span><span>Legal minimum</span><span>You keep it</span><span>Basis</span><span>Citation</span></div>'
  +RET.map(function(r){return '<div class="ltr" role="row"><span role="cell"><b>'+esc(r[1])+'</b></span><span role="cell" data-l="Legal minimum">'+esc(r[2])+'</span><span role="cell" data-l="You keep it">'+(r[4]?'<select class="dfield axsm" data-s="rec.'+r[0]+'">'+r[4].map(function(o){return '<option'+(R[r[0]]===o?' selected':'')+'>'+esc(o)+'</option>';}).join('')+'</select>':(r[0]==='mxt'?'Fixed':'Kept for good'))+'</span><span role="cell" data-l="Basis">'+esc(r[5]||'Fixed days')+'</span><span role="cell" data-l="Citation" class="axcite">'+esc(r[3])+'</span></div>';}).join('')+'</div>';};
var AUD=[[2,'Morgan Ellery','flight release · released','ORB-24118 · TEB → VNY'],[14,'Sam Ortega','flight following · ETA changed','ORB-24104 · TEB → MIA'],[31,'System','payment link · paid','ORB-24091 · booking'],[58,'Peter Lindgren','duty · company limit hold placed','Marcus Hale'],[95,'Victor Hayes','squawk · deferred under MEL','N92VT · SQ-3318'],[160,'Morgan Ellery','quote · sent','ORB-24130 · Ethan Caldwell'],[240,'System','agreement · signed','ORB-24122 · contract'],[410,'Leah Park','FRAT parameters · version 5 proposed','FRAT parameters'],[655,'Ross Avery','FRAT parameters · version 5 approved','FRAT parameters'],[1430,'Claire Dubois','invoice · new version','INV-24091-2']];
H.audit=function(){var L=A.audit.map(function(a){return [a.t,a.who,a.c,a.r,1];}).concat(AUD.map(function(a){return [ago(a[0]),a[1],a[2],a[3]];})),q=(SEC_Q||'').toLowerCase();
  if(q)L=L.filter(function(a){return (a[1]+' '+a[2]+' '+a[3]).toLowerCase().indexOf(q)>-1;});
  return head('Audit log','Every change, who made it and when. It is never deleted.','<label class="ssearch"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/></svg><input type="search" data-audq placeholder="Person, change or record" aria-label="Search the audit log" value="'+esc(SEC_Q)+'"></label>')
  +'<div class="ltbl fzt axtbl axaud" role="table"><div class="lth" role="row"><span>When</span><span>Who</span><span>Change</span><span>Record</span></div>'
  +(L.length?L.map(function(a){return '<div class="ltr'+(a[4]?' axnew':'')+'" role="row"><span role="cell" data-l="When">'+esc(when(a[0]))+'</span><span role="cell" data-l="Who"><b>'+esc(a[1])+'</b></span><span role="cell" data-l="Change">'+esc(a[2])+'</span><span role="cell" data-l="Record">'+esc(a[3])+'</span></div>';}).join(''):'<div class="axempty">Nothing matches.</div>')+'</div>';};
var SEC_Q='';

/* ---------- layout: section list + one section at a time ---------- */
function navHtml(){return SECS.map(function(g){return '<div class="axng"><h4>'+g[0]+'</h4>'+g[1].map(function(s){return '<button type="button" class="axni" data-sec2="'+s[0]+'" aria-current="'+(SEC===s[0]?'page':'false')+'">'+'<span class="axnic">'+ic(s[2],17)+'</span><span class="axnt2"><b>'+s[1]+'</b><small>'+s[3]+'</small></span>'+(s[4]?ic('arrow',14,2):ic('chev',15,2))+'</button>';}).join('')+'</div>';}).join('');}
function shell(){ws.innerHTML='<div class="axset rv"><nav class="axnav" aria-label="Settings sections" data-nav2>'+navHtml()+'</nav><section class="bcard axpane" data-pane aria-live="polite"></section></div>';}
function paint(){var p=one('[data-pane]',ws);root.classList.toggle('axin',!!SEC);var t0=document.querySelector('.mtitle');if(!SEC){p.innerHTML='';if(t0&&PH.matches)t0.textContent='Settings';all('[data-sec2]',ws).forEach(function(b){b.setAttribute('aria-current','false');});return;}var s=secOf(SEC);
  p.innerHTML='<button type="button" class="axback" data-back2>'+ic('back',16,2)+'All settings</button><div class="axbody">'+H[SEC]()+'</div>';
  all('[data-sec2]',ws).forEach(function(b){b.setAttribute('aria-current',b.dataset.sec2===SEC?'page':'false');});
  root.classList.toggle('axin',!!SEC);var t=document.querySelector('.mtitle');if(t&&PH.matches)t.textContent=SEC?s[1]:'Settings';}
function open(k,push){if(k==='team'){go('team#');return;}if(!secOf(k))k=PH.matches?null:'comp';SEC=k;paint();var p=one('[data-pane]',ws);if(p)p.scrollTop=0;if(PH.matches)scrollTo(0,0);
  if(push!==false){var h=k?'#'+k:'#';if(location.hash!==h)history.replaceState(null,'',location.pathname+h);}}
function fit(){root.style.setProperty('--mtop',Math.max(0,Math.round(root.getBoundingClientRect().top+scrollY))+'px');}

/* ---------- edits and the save bar ---------- */
function dirty(){var t=[];['comp','ops','ai','crewapp','mile','rec'].forEach(function(k){if(!same(D[k],ST(k)))t.push(secOf(k)[1]);});
  if(!t.length){saveBar(null);return;}saveBar('Changes to '+t.join(', '),commit,function(){['comp','ops','ai','crewapp','mile','rec'].forEach(function(k){D[k]=clone(ST(k));});saveBar(null);paint();toast('Changes discarded.');});}
function check(){var bad=null,need=[['ops','buf',0,240],['ops','post',0,240],['ops','pos',0,240],['ops','dep',1,120],['ops','land',1,120],['ops','logdue',1,168],['ops','ftw',50,100],['ops','fuel',0,20],['ops','corr',0,60],['crewapp','esc',1,240],['crewapp','crit',1,60]];
  need.forEach(function(n){var v=D[n[0]][n[1]];if(bad)return;if(!/^\d+(\.\d+)?$/.test(String(v).trim())||+v<n[2]||+v>n[3])bad=[n[0],n[1],LABEL[n[0]][n[1]]+' must be a number from '+n[2]+' to '+n[3]+'.'];});
  ['jA','jA1','av'].forEach(function(k){var v=String(D.ops[k]).trim();if(!bad&&v&&!(+v>=5&&+v<=8))bad=['ops',k,LABEL.ops[k]+' should be between 5.0 and 8.0 lb per gallon.'];});
  if(!bad&&!D.comp.brand.trim())bad=['comp','brand','Enter a brand name.'];
  if(!bad&&D.comp.ste&&!EMAIL.test(D.comp.ste.trim()))bad=['comp','ste','Enter a valid contact email.'];
  if(!bad&&!/^[a-z0-9][a-z0-9-]{2,30}$/.test(D.comp.portal))bad=['comp','portal','Use 3–31 lowercase letters, numbers or dashes.'];
  if(!bad&&!/^#[0-9a-fA-F]{6}$/.test(D.comp.color))bad=['comp','color','Enter a color like #4F1E96.'];
  if(!bad&&D.ai.budget&&!/^\d+$/.test(String(D.ai.budget).replace(/,/g,'')))bad=['ai','budget','Enter a whole number of dollars, or leave it empty.'];
  return bad;}
function commit(){var b=check();if(b){open(b[0]);var f=one('[data-s="'+b[0]+'.'+b[1]+'"]:not([type=color])',ws);if(f){f.classList.add('bad');f.focus();var l=f.closest('.dlab')||f.closest('[role=cell]'),e=document.createElement('small');e.className='axerr';e.setAttribute('role','alert');e.textContent=b[2];if(l&&!one('.axerr',l))l.appendChild(e);}toast(b[2]);return;}
  var n=0;['comp','ops','ai','crewapp','mile','rec'].forEach(function(k){var o=ST(k),v=D[k];if(same(o,v))return;
    if(k==='mile'){MROLES.forEach(function(r){if(!same(o[r[0]],v[r[0]])){log('milestone alerts · '+r[1],'Settings › Milestone alerts');n++;}});}
    else if(k==='rec'){RET.forEach(function(r){if(o[r[0]]!==v[r[0]]){log('retention · '+r[1]+' · '+v[r[0]],'Settings › Records');n++;}});}
    else Object.keys(v).forEach(function(f){if(o[f]!==v[f]){log((LABEL[k][f]||f)+' · '+(typeof v[f]==='boolean'?(v[f]?'on':'off'):(String(v[f])||'empty')),'Settings › '+secOf(k)[1]);n++;}});
    A.set[k]=clone(v);});
  save();saveBar(null);paint();toast(n+(n===1?' change':' changes')+' saved. They apply from the next trip, release or message.');}

/* ---------- dialogs for the actions that save at once ---------- */
function discDialog(){dialog({title:'Operator in control disclosure · v3',sub:'Exactly as clients see it',body:'<p class="dnote">Operator in control: '+esc(D.comp.legal)+', Part 135 air carrier certificate '+esc(D.comp.cert)+', holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3.</p><p class="axp">ORBY writes and versions this text so it meets Part 295. It names the legal name from your verification.</p>',actions:[{label:'Close',cls:'cta sm'}]}).el.classList.add('axdlg');}
function verDialog(){var v=A.set.ver;var d=dialog({title:'Edit verification details',sub:'Third-party ratings shown to clients who ask for them',body:'<div class="dgrid">'+fld('ARGUS rating',sel('argus',v.argus,['Not entered','Gold','Gold Plus','Platinum']))+fld('Wyvern rating',sel('wyvern',v.wyvern,['Not entered','Wingman','Registered']))+fld('IS-BAO stage',sel('isbao',v.isbao,['Not entered','Stage 1','Stage 2','Stage 3']))+'</div><p class="dnote">ORBY compliance checks each rating with the auditor before it shows to clients. The legal name, certificate and OpSpecs change only through ORBY verification.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){['argus','wyvern','isbao'].forEach(function(k){v[k]=one('[data-f="'+k+'"]',el).value;});log('verification details updated','Settings › Verification');save();paint();toast('Saved. ORBY compliance checks new ratings before clients see them.');return true;}}]});d.el.classList.add('axdlg');}
function contactDialog(){var d=dialog({title:'Add a quick-call contact',sub:'Saved on every crew phone so it works with no signal',body:'<div class="dgrid">'+fld('Contact name','<input class="dfield" data-f="n" placeholder="e.g. Duty manager · nights">','',1)+fld('Type',sel('t','Ops control',['Ops control','Duty manager','ERP','ERP alternate','Maintenance control','Other']))+fld('Phone','<input class="dfield" type="tel" data-f="p" placeholder="+1 305 555 0100">','In international format, starting with +.',1)+fld('Hours','<input class="dfield" data-f="h" value="24/7">')+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add contact',cls:'cta sm',onClick:function(el){var n=one('[data-f="n"]',el).value.trim(),t=one('[data-f="t"]',el).value,p=one('[data-f="p"]',el).value.trim(),h=one('[data-f="h"]',el).value.trim()||'24/7';
    if(!n)return err(el,'Enter a contact name.');if(!/^\+\d[\d\s]{6,}$/.test(p))return err(el,'Enter the phone in international format, for example +1 305 555 0100.');
    A.set.contacts.push({id:'c'+Date.now().toString(36),name:n,type:t,ph:p,hrs:h,on:true});log('quick-call contact added · '+n,'Settings › Crew app');save();paint();toast(n+' added. Crew phones get it at their next sync.');return true;}}]});d.el.classList.add('axdlg');}
function aptDialog(){var d=dialog({title:'Add special airport',sub:'A structured rule the release check enforces',body:'<div class="dgrid">'+fld('Airport (ICAO)','<input class="dfield" data-f="i" maxlength="4" placeholder="e.g. KASE" autocapitalize="characters">','',1)+fld('Restriction',sel('t','curfew',[['curfew','Curfew'],['weight','Weight limit'],['program','Required program']]))
   +'<div class="full" data-rule></div>'+fld('Who can fly it',sel('w','All crew',['All crew','PICs with a checkout','Named captains only']))+fld('Instant Book',sel('ib','0',[['0','Quote first'],['1','Allowed']]))+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add airport',cls:'cta sm',onClick:function(el){var i=one('[data-f="i"]',el).value.trim().toUpperCase(),t=one('[data-f="t"]',el).value,rule;
    if(!/^[A-Z]{4}$/.test(i))return err(el,'Enter the 4-letter ICAO code, for example KASE.');if(A.set.apts.some(function(a){return a.icao===i;}))return err(el,i+' already has a rule. Remove it first to change it.');
    if(t==='curfew'){var f=one('[data-f="cf"]',el).value,to=one('[data-f="ct"]',el).value;if(!f||!to||f===to)return err(el,'Set the curfew start and end, in local time.');rule='No departures '+f+'–'+to+' local';}
    else if(t==='weight'){var w=one('[data-f="wl"]',el).value.replace(/[,\s]/g,'');if(!/^\d{4,6}$/.test(w))return err(el,'Enter the weight limit in lb.');rule='Max takeoff weight '+Number(w).toLocaleString('en-US')+' lb';}
    else{var pr=one('[data-f="pg"]',el).value.trim();if(!pr)return err(el,'Name the required program or qualification.');rule=pr;}
    A.set.apts.push({id:'a'+Date.now().toString(36),icao:i,name:'',type:t,rule:rule,who:one('[data-f="w"]',el).value,ib:one('[data-f="ib"]',el).value==='1'});log('special airport added · '+i,'Settings › Airports');save();paint();toast(i+' added. The release check enforces it from the next release.');return true;}}]});
  d.el.classList.add('axdlg');var ruleBox=function(){var t=one('[data-f="t"]',d.el).value,b=one('[data-rule]',d.el);
    b.innerHTML=t==='curfew'?'<div class="dgrid">'+fld('Curfew starts (local)','<input class="dfield" type="time" data-f="cf" value="22:00">')+fld('Curfew ends (local)','<input class="dfield" type="time" data-f="ct" value="07:00">')+'</div>':(t==='weight'?fld('Weight limit','<span class="axunit"><input class="dfield" data-f="wl" inputmode="numeric" placeholder="100000"><em>lb</em></span>'):fld('Required program','<input class="dfield" data-f="pg" placeholder="e.g. Aspen special airport qualification">'));};
  ruleBox();one('[data-f="t"]',d.el).addEventListener('change',ruleBox);}
var hex=function(n){var s='';for(var i=0;i<n;i++)s+='0123456789abcdef'[Math.floor(Math.random()*16)];return s;};
function keyDialog(){var SC=['read','fleet:read','trips:read','trips:write','invoices:read'];var d=dialog({title:'New API key',sub:'For one of your own systems or a partner',body:fld('Client name','<input class="dfield" data-f="n" placeholder="e.g. Dispatch board">','',1)
   +'<div class="axscopes"><span class="axsl">Scopes <i class="req">*</i></span>'+SC.map(function(s,i){return '<label class="axck"><input type="checkbox" value="'+s+'"'+(i===0?' checked':'')+'><span>'+s+'</span></label>';}).join('')+'</div>'
   +'<div class="dgrid">'+fld('IP allowlist','<input class="dfield" data-f="ip" placeholder="Any address">','Optional. Addresses or ranges, comma separated.')+fld('Expires',sel('ex','365',[['90','In 90 days'],['365','In 1 year'],['730','In 2 years']]))+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Create key',cls:'cta sm',onClick:function(el){var n=one('[data-f="n"]',el).value.trim(),sc=all('.axscopes input:checked',el).map(function(x){return x.value;}),ip=one('[data-f="ip"]',el).value.trim()||'Any address',ex=+one('[data-f="ex"]',el).value;
    if(!n)return err(el,'Name the system that will use the key.');if(!sc.length)return err(el,'Choose at least one scope.');if(ip!=='Any address'&&!/^[\d.\/,\s:a-fA-F]+$/.test(ip))return err(el,'Enter IP addresses or ranges, for example 52.14.0.0/16.');
    if(sc.indexOf('trips:write')>-1&&ip==='Any address')return err(el,'A key that can write needs an IP allowlist.');
    var full='ok_live_'+hex(28),k={id:'k'+Date.now().toString(36),name:n,k:full.slice(-4),scope:sc.join(', '),ip:ip,exp:new Date(NOWT+ex*864e5).toISOString().slice(0,10),last:null,st:'active'};A.set.keys.unshift(k);log('API key created · '+n,'Settings › API');save();paint();
    setTimeout(function(){var d2=dialog({title:'Copy your key now',sub:'It isn’t shown again. Store it in your system’s secret store.',body:'<code class="axkey big">'+full+'</code>',actions:[{label:'Copy key',cls:'cta-soft sm',onClick:function(){try{navigator.clipboard.writeText(full);}catch(x){}toast('Key copied.');return false;}},{label:'Done',cls:'cta sm'}]});d2.el.classList.add('axdlg');},40);return true;}}]});d.el.classList.add('axdlg');}
function revokeDialog(id){var k=A.set.keys.find(function(x){return x.id===id;});dialog({title:'Revoke '+k.name+'?',sub:'ok_live_••••'+k.k+' · '+k.scope,body:'<p class="dnote">Calls with this key fail at once. Anything already written with it stays, with its entries in the audit log. You can’t undo this; create a new key instead.</p>',
  actions:[{label:'Keep it',cls:'cta-soft sm'},{label:'Revoke key',cls:'cta sm gbadfill',onClick:function(){k.st='revoked';k.rev=NOW_ISO.slice(0,10);log('API key revoked · '+k.name,'Settings › API');save();paint();toast(k.name+' key revoked.');return true;}}]});}
function hookDialog(){var EV=['trip.booked','trip.released','flight.departed','flight.landed','invoice.paid','squawk.grounding'];var d=dialog({title:'Add webhook',sub:'ORBY sends these events to your endpoint',body:fld('Endpoint URL','<input class="dfield" type="url" data-f="u" placeholder="https://ops.exampleair.com/orby/events">','Must use https.',1)
   +'<div class="axscopes"><span class="axsl">Events <i class="req">*</i></span>'+EV.map(function(s,i){return '<label class="axck"><input type="checkbox" value="'+s+'"'+(i<2?' checked':'')+'><span>'+s+'</span></label>';}).join('')+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add webhook',cls:'cta sm',onClick:function(el){var u=one('[data-f="u"]',el).value.trim(),ev=all('.axscopes input:checked',el).map(function(x){return x.value;});
    if(!/^https:\/\/[^\s/$.?#].[^\s]*$/i.test(u))return err(el,'Enter an https:// address.');if(!ev.length)return err(el,'Choose at least one event.');
    var sec='whsec_'+hex(24);A.set.hooks.push({id:'h'+Date.now().toString(36),url:u,ev:ev});log('webhook added · '+u,'Settings › API');save();paint();
    setTimeout(function(){var d2=dialog({title:'Signing secret',sub:'Use it to check ORBY-Signature. It isn’t shown again.',body:'<code class="axkey big">'+sec+'</code>',actions:[{label:'Copy secret',cls:'cta-soft sm',onClick:function(){try{navigator.clipboard.writeText(sec);}catch(x){}toast('Secret copied.');return false;}},{label:'Done',cls:'cta sm'}]});d2.el.classList.add('axdlg');},40);return true;}}]});d.el.classList.add('axdlg');}
function mailDialog(){var I=A.set.int;var d=dialog({title:I.mailOn?'Edit email inbox':'Connect an email inbox',sub:'Requests sent to this address arrive in Requests',body:fld('Inbox address','<input class="dfield" type="email" data-f="m" value="'+esc(I.mail)+'">','Forward your charter inbox here, or connect it directly.',1)+'<p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){var m=one('[data-f="m"]',el).value.trim();if(!EMAIL.test(m))return err(el,'Enter a valid email address.');I.mail=m;I.mailOn=true;log('email inbox · '+m,'Settings › Integrations');save();paint();toast('Email inbox connected: '+m+'.');return true;}}]});d.el.classList.add('axdlg');}

ws.addEventListener('click',function(e){var t=e.target,b;
  if((b=t.closest('[data-sec2]'))){open(b.dataset.sec2);return;}
  if(t.closest('[data-back2]')){open(null);return;}
  if((b=t.closest('[data-goto]'))){e.preventDefault();go(b.dataset.goto);return;}
  if(t.closest('[data-disc]')){discDialog();return;}if(t.closest('[data-veredit]')){verDialog();return;}
  if(t.closest('[data-addcontact]')){contactDialog();return;}if(t.closest('[data-addapt]')){aptDialog();return;}
  if(t.closest('[data-newkey]')){keyDialog();return;}if((b=t.closest('[data-revoke]'))){revokeDialog(b.dataset.revoke);return;}
  if(t.closest('[data-addhook]')){hookDialog();return;}
  if((b=t.closest('[data-rmhook]'))){var hi=A.set.hooks.findIndex(function(h){return h.id===b.dataset.rmhook;}),hk=A.set.hooks.splice(hi,1)[0];save();paint();toast('Webhook removed.',{action:'Undo',onAction:function(){A.set.hooks.splice(hi,0,hk);save();paint();}});return;}
  if((b=t.closest('[data-rmapt]'))){var ai=A.set.apts.findIndex(function(a){return a.id===b.dataset.rmapt;}),ap=A.set.apts.splice(ai,1)[0];log('special airport removed · '+ap.icao,'Settings › Airports');save();paint();toast(ap.icao+' removed. The release check stops enforcing it.',{action:'Undo',onAction:function(){A.set.apts.splice(ai,0,ap);A.audit.shift();save();paint();}});return;}
  if((b=t.closest('[data-con]'))){var c=A.set.contacts.find(function(x){return x.id===b.dataset.con;});c.on=!c.on;log('quick-call contact '+(c.on?'on':'off')+' · '+c.name,'Settings › Crew app');save();paint();toast(c.name+(c.on?' is back on':' is off')+' crew phones from their next sync.');return;}
  if((b=t.closest('[data-mail]'))){var m=b.dataset.mail,I=A.set.int;if(m==='edit'){mailDialog();return;}if(m==='test'){toast('Test email received at '+I.mail+' and filed as a test request.');return;}if(m==='sync'){toast('Inbox synced. No new requests since 07:55 UTC.');return;}
    if(m==='off'){dialog({title:'Disconnect the email inbox?',sub:I.mail,body:'<p class="dnote">Requests sent to it stop arriving in Requests. Requests already in ORBY stay.</p>',actions:[{label:'Keep it',cls:'cta-soft sm'},{label:'Disconnect',cls:'cta sm gbadfill',onClick:function(){I.mailOn=false;log('email inbox disconnected','Settings › Integrations');save();paint();toast('Email inbox disconnected.');return true;}}]});}return;}
  if(t.closest('[data-docu]')){A.set.int.docu=true;log('DocuSign consent given','Settings › Integrations');save();paint();toast('DocuSign connected. Charter agreements are sent for signature from Requests.');return;}
  if(t.closest('[data-docucopy]')){try{navigator.clipboard.writeText('https://account-d.docusign.com/oauth/auth?response_type=code&scope=signature+impersonation');}catch(x){}toast('Consent link copied. Open it signed in as the DocuSign account user.');return;}
  if((b=t.closest('[data-askint]'))){A.set.int.asked[b.dataset.askint]=1;save();paint();toast('Sent to ORBY support. They set up '+b.dataset.n+' and tell you when it’s connected.');return;}
  if((b=t.closest('[data-ai]'))){D.ai[b.dataset.ai]=!D.ai[b.dataset.ai];paint();dirty();return;}
  if((b=t.closest('[data-late]'))&&!b.disabled){var r=D.mile[b.dataset.late];r.late=!r.late;b.setAttribute('aria-checked',r.late);dirty();return;}});
ws.addEventListener('input',function(e){var f=e.target;if(f.matches('[data-audq]')){SEC_Q=f.value;var pos=f.selectionStart;paint();var q=one('[data-audq]',ws);q.focus();try{q.setSelectionRange(pos,pos);}catch(x){}return;}
  if(f.matches('[data-s]')){var k=f.dataset.s.split('.');D[k[0]][k[1]]=f.value;f.classList.remove('bad');var l=f.closest('.dlab')||f.closest('[role=cell]'),x=l&&one('.axerr',l);if(x)x.remove();
    if(f.dataset.s==='comp.color')all('[data-s="comp.color"]',ws).forEach(function(o){if(o!==f&&/^#[0-9a-fA-F]{6}$/.test(f.value))o.value=f.value;});
    if(f.dataset.s==='comp.brand'){var lb=one('.axlogom b',ws);if(lb)lb.textContent=f.value||'Example Air';}
    dirty();}});
ws.addEventListener('change',function(e){var f=e.target;
  if(f.matches('[data-ms]')){var r=D.mile[f.dataset.ms],i=r.ms.indexOf(f.value);if(f.checked&&i<0)r.ms.push(f.value);if(!f.checked&&i>-1)r.ms.splice(i,1);dirty();return;}
  if(f.matches('[data-trips]')){D.mile[f.dataset.trips].trips=f.value;dirty();return;}
  if(f.matches('[data-logo]')&&f.files&&f.files[0]){var fl=f.files[0];if(fl.size>2e6){toast('That logo is over 2 MB. Use a PNG or SVG under 2 MB.');return;}log('logo replaced · '+fl.name,'Settings › Company details');toast('Logo replaced with '+fl.name+'. It shows on new quotes and invoices.');}});
addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h!==SEC&&(secOf(h)||!h))open(h||null,false);});
PH.addEventListener('change',function(){if(!SEC&&!PH.matches)open('comp',false);paint();});
root.classList.add('axfit');shell();open(location.hash.slice(1)||null,false);fit();addEventListener('resize',fit);
})();

})();
/* business phone tabs */
(function(){
var CFG={pricing:{fit:1,root:'[data-ppage]',ws:'[data-pws]',key:'orby-ptab',
   tabs:[['prof','Profiles',['prof','el']],['rule','Pricing rule',['rule']],['trip','Price a trip',['trip']],['seas','Seasons & events',['seas']],['pol','Cancellation',['pol']],['orby','ORBY fees',['glance']],['cost','Yearly cost',['cost']]],
   dtabs:[['prof','Profiles',['prof','el']],['rule','Rates & price check',['rule','trip']],['seas','Seasons & cancellation',['seas','pol']],['orby','ORBY fees',['glance']],['cost','Yearly cost',['cost']]],
   hash:{profiles:'prof',rule:'rule',trip:'trip',seasons:'seas',events:'seas',policy:'pol',orby:'glance',cost:'cost',glance:'glance'}},
 clients:{fit:1,root:'[data-cpage2]',ws:'[data-cws]',key:'orby-ctab',
   tabs:[['contacts','Contacts',['contacts']],['pipe','Pipeline',['pipe']],['orgs','Organizations',['orgs']],['ins','Insights',['top','src']]],
   hash:{contacts:'contacts',pipe:'pipe',pipeline:'pipe',orgs:'orgs',top:'top',src:'src'}},
 emptylegs:{root:'[data-epage]',ws:'[data-ews]',key:'orby-etab',after:'dec',
   tabs:[['listed','Listed',['listed']],['booked','Booked',['booked']],['ret','Returning, not listed',['ret']],['wd','Withdrawn and expired',['wd']],['bases','Home bases',['bases']]],
   hash:{listed:'listed',booked:'booked',returning:'ret',ret:'ret',withdrawn:'wd',wd:'wd',bases:'bases'}},
 team:{fit:1,root:'[data-tpage]',ws:'[data-tws]',key:'orby-ttab',
   tabs:[['team','Team',['team']],['roles','Roles',['roles']],['prot','Records',['prot']]],
   dtabs:[['team','Team',['team']],['roles','What each role can do',['roles']],['prot','Protected records',['prot']]],
   hash:{team:'team',roles:'roles',records:'prot',prot:'prot'}},
 profile:{fit:1,root:'[data-mpage]',ws:'[data-mws]',key:'orby-mtab',
   tabs:[['prof','Profile',['prof']],['notif','Alerts',['notif']],['sec','Security',['sec']],['pref','Preferences',['pref']]],
   dtabs:[['prof','Profile',['prof']],['notif','Notifications',['notif']],['sec','Security',['sec']],['pref','Preferences',['pref']]],
   hash:{profile:'prof',prof:'prof',notifications:'notif',notif:'notif',security:'sec',sec:'sec',preferences:'pref',pref:'pref'}},
 billing:{fit:1,root:'[data-gpage]',ws:'[data-gws]',key:'orby-gtab',
   tabs:[['stm','Statements',['stm']],['subs','Aircraft',['subs']],['agree','Agreement',['agree']],['price','Price list',['price']]],
   dtabs:[['stm','Statements',['stm']],['subs','Aircraft on subscription',['subs']],['agree','Agreement and prices',['agree','price']]],
   hash:{statements:'stm',stm:'stm',aircraft:'subs',subs:'subs',agreement:'agree',agree:'agree',prices:'price',price:'price'}}};
var page=document.querySelector('[data-ppage]')?'pricing':(document.querySelector('[data-cpage2]')?'clients':(document.querySelector('[data-epage]')?'emptylegs':(document.querySelector('[data-gpage]')?'billing':(document.querySelector('[data-tpage]')?'team':(document.querySelector('[data-mpage]')?'profile':null)))));if(!page)return;
var C=CFG[page],root=document.querySelector(C.root),ws=root&&root.querySelector(C.ws);if(!ws)return;
var PH=matchMedia('(max-width:760px)'),secOn=null;
function T(){return PH.matches?C.tabs:(C.dtabs||C.tabs);}
function tabOf(sec){var t=T().find(function(x){return x[2].indexOf(sec)>-1;});return t?t[0]:T()[0][0];}
try{secOn=sessionStorage.getItem(C.key);}catch(e){}
if(!C.tabs.concat(C.dtabs||[]).some(function(t){return t[2].indexOf(secOn)>-1;}))secOn=T()[0][2][0];
var bar=document.createElement('div');bar.className='bmtw';
function build(){bar.innerHTML='<div class="kseg bmtabs" role="tablist" aria-label="Sections">'+T().map(function(t){return '<button type="button" role="tab" data-mtab="'+t[0]+'" aria-selected="false">'+t[1]+'</button>';}).join('')+'</div>';}
function place(){var lead=ws.querySelector(':scope>[data-sec="'+(C.after||'tiles')+'"]')||ws.querySelector(':scope>[data-sec="tiles"]');if(lead)ws.insertBefore(bar,lead.nextSibling);else ws.insertBefore(bar,ws.firstChild);}
build();place();
/* fit to the screen on desktop: everything after the tabs scrolls in its own area */
var SC=null;
function wrap(){if(!C.fit)return;if(!SC){SC=document.createElement('div');SC.className='bmscroll';}
  if(SC.parentNode!==ws||SC.previousElementSibling!==bar)ws.insertBefore(SC,bar.nextSibling);
  var n=SC.nextSibling;while(n){var x=n.nextSibling;if(n.nodeType===1)SC.appendChild(n);n=x;}
  root.classList.add('bmfit');root.style.setProperty('--mtop',Math.max(0,Math.round(root.getBoundingClientRect().top+scrollY))+'px');}
wrap();
function mark(){T().forEach(function(t){t[2].forEach(function(s){var el=root.querySelector('[data-sec="'+s+'"]');if(el)el.setAttribute('data-mt',t[0]);});});
  [].forEach.call(ws.querySelectorAll('.bpair'),function(p){p.setAttribute('data-mtp','1');});}
function hdr(){var h=document.querySelector('header.top');var b=h?Math.max(0,Math.round(h.getBoundingClientRect().bottom)):0;document.documentElement.style.setProperty('--bmtop',b+'px');}
function show(sec,scroll){wrap();var k=tabOf(sec);secOn=T().find(function(x){return x[0]===k;})[2][0];try{sessionStorage.setItem(C.key,secOn);}catch(e){}mark();
  [].forEach.call(bar.querySelectorAll('[data-mtab]'),function(b){var on=b.dataset.mtab===k;b.setAttribute('aria-selected',on);if(on){var s=b.parentNode;if(s.scrollWidth>s.clientWidth)s.scrollTo({left:Math.max(0,b.offsetLeft-(s.clientWidth-b.offsetWidth)/2),behavior:scroll?'smooth':'auto'});}});
  [].forEach.call(ws.querySelectorAll('[data-mt]'),function(el){var on=el.getAttribute('data-mt')===k;el.classList.toggle('mton',on);if(on&&scroll){el.classList.remove('mtin');void el.offsetWidth;el.classList.add('mtin');}});
  [].forEach.call(ws.querySelectorAll('[data-mtp]'),function(p){var n=p.querySelectorAll(':scope>.mton').length;p.classList.toggle('mton',n>0);p.classList.toggle('mtone',n===1);});
  if(SC&&getComputedStyle(SC).display!=='contents'&&scroll)SC.scrollTop=0;
  if(scroll){var top=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--bmtop'))||0,y=bar.getBoundingClientRect().top+scrollY-top-(PH.matches?4:16);if(scrollY>y)scrollTo({top:y,behavior:'auto'});}}
bar.addEventListener('click',function(e){var b=e.target.closest('[data-mtab]');if(!b)return;var t=T().find(function(x){return x[0]===b.dataset.mtab;});if(t&&t[2].indexOf(secOn)<0)show(t[2][0],true);});
root.classList.add('bmt');
root.addEventListener('click',function(e){var n=e.target.closest('.bznote');if(n&&PH.matches&&!e.target.closest('a,button'))n.classList.toggle('open');});
/* in-page jumps and hash links pick the right tab first */
root.addEventListener('click',function(e){var j=e.target.closest('[data-jump]');if(!j)return;var s=C.hash[j.dataset.jump]||j.dataset.jump;if(ws.querySelector('[data-sec="'+s+'"]')&&T().some(function(x){return x[2].indexOf(s)>-1;}))show(s,false);},true);
function fromHash(){var h=(location.hash||'').slice(1);if(C.hash[h])show(C.hash[h],false);}
window.addEventListener('hashchange',fromHash);
new MutationObserver(function(){if(!bar.isConnected)place();if(ws.querySelector('[data-sec]:not([data-mt])')||ws.querySelector('[data-mt].mton')===null)show(secOn,false);}).observe(ws,{childList:true});
hdr();addEventListener('resize',hdr);PH.addEventListener('change',function(){build();[].forEach.call(ws.querySelectorAll('[data-mt]'),function(el){el.removeAttribute('data-mt');});show(secOn,false);});
show(secOn,false);fromHash();
})();
/* end business phone tabs */

