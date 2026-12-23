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

/*@@TEAM@@*/
/*@@PROFILE@@*/
/*@@SETTINGS@@*/
})();
/*@@MTABS@@*/
