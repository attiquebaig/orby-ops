/* compliance page */
(function(){
var root=document.querySelector('[data-kpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6L6 18',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',arrow:'M5 12h14M13 6l6 6-6 6',
 left:'M15 18l-6-6 6-6',chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',dot:'M12 12h.01',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
 plane:'M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
 download:'M12 4v12M7 11l5 5 5-5M4 20h16',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',user:'M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
 users:'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8',
 gauge:'M12 14l4-4M3.5 17a9 9 0 1 1 17 0',book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
 pass:'M4 7h16v12H4zM9 7V5h6v2M4 12h16',swap:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',note:'M5 4h14v12l-4 4H5zM15 20v-4h4M9 9h6M9 13h4',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 rules:'M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4',flag:'M5 21V4M5 4h11l-2 4 2 4H5',release:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)'),NARROW=matchMedia('(max-width:1100px)');
/*@@DATA@@*/
var DAY=864e5,WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var p2=function(n){return (n<10?'0':'')+n;};
var hm=function(t){var d=new Date(t);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var dl=function(t){var d=new Date(t);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var isoD=function(t){return new Date(t).toISOString().slice(0,10);};
var dayLab=function(t){var i=isoD(t);return i===TODAY?'Today':(i==='2026-11-07'?'Tomorrow':dl(t));};
var loc=function(t,o){var d=new Date(Date.parse(t)+o*36e5);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var CLK=0;var nowT=function(){CLK++;var m=Math.min(59,1+CLK);return '08:'+p2(m);};
var ini=function(n){return n.split(/\s+/).map(function(x){return x.charAt(0);}).join('').slice(0,2).toUpperCase();};
var crew=function(id){return C.find(function(c){return c.id===id;});};
var first=function(id){var c=crew(id);return c?c.name.split(' ')[0]:'';};
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s){return '<div class="fempty"><b>'+t+'</b><span>'+s+'</span></div>';};
var st={view:'rel',sel:null,dx:{},q:'',fol:'follow',hzf:'open'};
var snap=function(){return JSON.stringify({Q:Q,PERMITS:PERMITS,HZ:HZ,HZLOG:HZLOG,IDLOG:IDLOG,MAN:MAN,OPS:OPS});};
var restore=function(s){var o=JSON.parse(s);[['Q',Q],['PERMITS',PERMITS],['HZ',HZ],['HZLOG',HZLOG],['IDLOG',IDLOG],['MAN',MAN],['OPS',OPS]].forEach(function(x){x[1].length=0;o[x[0]].forEach(function(y){x[1].push(y);});});render();};
var undoT=function(msg,k){toast(msg,{action:'Undo',onAction:function(){restore(k);}});};
var timers=[];var later=function(fn,ms){timers.push(setTimeout(fn,ms));};

/* ---------- FRAT ---------- */
var W={A:5,B:4,C:3,D:2,E:1};
function cell(code){var l=+code.charAt(0),s=code.charAt(1);return {l:l,s:s,score:l*W[s],zone:ZONE[l]['ABCDE'.indexOf(s)]};}
function fratOf(f){if(!f.frat)return null;var items=f.frat.items.map(function(x){var c=cell(x[1]);return {n:x[0],t:FRAT.items[x[0]]||('Item '+x[0]),code:x[1],score:c.score,zone:c.zone};});
  var score=items.reduce(function(a,b){return a+b.score;},0),red=items.some(function(i){return i.zone==='red';}),yel=items.some(function(i){return i.zone==='yellow';});
  var band=red||score>=FRAT.high?'high':(yel||score>=FRAT.med?'medium':'low');return {items:items,score:score,band:band,by:f.frat.by,at:f.frat.at,note:f.frat.note,appr:f.frat.appr};}
var BANDC={low:'ok',medium:'warn',high:'alert'};

/* ---------- release checks ---------- */
function crewWhy(c,f){if(!c)return '';if(c.avail==='block'&&c.issue)return c.issue.t;if(c.avail==='inelig')return 'Not eligible for safety-sensitive duty yet (Part 120)';if((c.types||[]).indexOf(f.model)<0)return 'Not qualified on the '+f.model;return '';}
function checks(f){var o=[],ac=acBy(f.reg),fr=fratOf(f),pic=crew(f.pic),sic=crew(f.sic);
  /* crew assigned */
  if(!f.pic&&!f.sic)o.push({k:'crew',t:'Crew assigned',st:'fail',d:'Crew not assigned. '+(f.crewWhy||'Assign a PIC and an SIC.')+'.',a:[['assign','Assign crew']]});
  else if(!f.pic)o.push({k:'crew',t:'Crew assigned',st:'fail',d:'PIC not assigned. Two-pilot crew under the OpSpecs.',a:[['assign','Assign a PIC']]});
  else if(!f.sic)o.push({k:'crew',t:'Crew assigned',st:'fail',d:'SIC not assigned. Two-pilot crew under the OpSpecs.',a:[['assign','Assign an SIC']]});
  else o.push({k:'crew',t:'Crew assigned',st:'ok',d:'PIC '+pic.name+' · SIC '+sic.name});
  /* qualifications */
  var qbad=[f.pic,f.sic].filter(Boolean).map(function(id){var w=crewWhy(crew(id),f);return w?crew(id).name+': '+w.replace(/\.$/,''):null;}).filter(Boolean);
  var qnote=[f.pic,f.sic].filter(Boolean).map(function(id){var c=crew(id);return c.alert&&c.alert.lvl==='watch'&&/night/i.test(c.alert.t)?c.name+' is day-current only; this leg is in daylight':null;}).filter(Boolean);
  if(!f.pic&&!f.sic)o.push({k:'qual',t:'Crew qualifications',st:'open',d:'Checked once crew is assigned: type, 135.243 and 135.245, recency, Part 120 and TSA vetting.'});
  else if(qbad.length)o.push({k:'qual',t:'Crew qualifications',st:'fail',d:qbad.join('. ')+'.',a:[['assign','Change crew']]});
  else o.push({k:'qual',t:'Crew qualifications',st:'ok',d:'Type-qualified, current and vetted'+(qnote.length?'. '+qnote.join('. '):'')+'.'});
  /* duty and rest */
  var dbad=[f.pic,f.sic].filter(function(id){return id&&f.duty&&f.duty[id];});
  if(!f.pic&&!f.sic)o.push({k:'duty',t:'Duty and rest',st:'open',d:'135.267 and the company duty limit (GOM 14 h) are checked once crew is assigned.'});
  else if(dbad.length&&!f.ovr)o.push({k:'duty',t:'Duty and rest',st:'held',d:dbad.map(function(id){return f.duty[id];}).join(' '),a:[['assign','Change crew'],['override','Record an override']]});
  else if(dbad.length&&f.ovr)o.push({k:'duty',t:'Duty and rest',st:'ok',d:'Company-policy override recorded by '+f.ovr.by+' at '+f.ovr.at+' UTC: '+f.ovr.why+'. 135.267 is within limits.'});
  else o.push({k:'duty',t:'Duty and rest',st:'ok',d:'Within 135.267 and the company duty limit (GOM 14 h) for both pilots.'});
  /* aircraft */
  if(ac){var gr=(ac.squawks||[]).filter(function(q){return q.aw;});
    if(gr.length)o.push({k:'ac',t:'Aircraft airworthy',st:'fail',d:f.reg+' is grounded by maintenance: '+gr[0].text+'.',a:[['fleet','Open in Fleet']]});
    else{var n=[];(ac.mel||[]).forEach(function(m){n.push('MEL deferral: '+m.item+' (Cat '+m.cat+', expires '+m.exp+')');});(ac.due||[]).forEach(function(d){n.push(d.t+': '+d.d.replace(/^Due /,'due '));});
      o.push({k:'ac',t:'Aircraft airworthy',st:'ok',d:'No open airworthiness squawks'+(n.length?'. '+n.join('. '):'')+'.',a:[['fleet','Open in Fleet']]});}}
  /* FRAT */
  if(!fr){var who=f.fratReq||f.pic;o.push({k:'frat',t:'Flight risk (FRAT)',st:'open',d:who?'Not entered yet. '+crew(who).name+' enters it in the crew app before release.':'Waits for a PIC. The PIC enters it in the crew app.',a:who?[['remind','Remind '+first(who)]]:null});}
  else if(fr.band==='low')o.push({k:'frat',t:'Flight risk (FRAT)',st:'ok',d:'Score '+fr.score+', low. Entered by '+crew(fr.by).name+' at '+fr.at+' UTC.',a:[['frat','View FRAT']]});
  else if(fr.band==='medium'&&!fr.note)o.push({k:'frat',t:'Flight risk (FRAT)',st:'open',d:'Score '+fr.score+', medium. A mitigation note from the PIC is needed before release.',a:[['frat','View FRAT'],['asknote','Ask '+first(fr.by)+' for a note']]});
  else if(fr.band==='medium')o.push({k:'frat',t:'Flight risk (FRAT)',st:'ok',d:'Score '+fr.score+', medium. Mitigation: '+fr.note,a:[['frat','View FRAT']]});
  else if(!fr.appr)o.push({k:'frat',t:'Flight risk (FRAT)',st:'fail',d:'Score '+fr.score+', high. Needs approval from the Director of Safety, Chief Pilot or Director of Operations.',a:[['frat','View FRAT']]});
  else o.push({k:'frat',t:'Flight risk (FRAT)',st:'ok',d:'Score '+fr.score+', high. Approved by '+fr.appr+'.',a:[['frat','View FRAT']]});
  /* flight locating */
  o.push(f.loc?{k:'loc',t:'Flight locating (135.79)',st:'ok',d:f.loc+'. Overdue alert at '+hm(Date.parse(f.arr)+15*6e4)+' UTC.'}:{k:'loc',t:'Flight locating (135.79)',st:'open',d:'Set a locating method before release.'});
  /* permits */
  o.push({k:'perm',t:'Permits and eAPIS',st:'ok',d:'Domestic. No permits or eAPIS needed.'});
  return o;}
function state(f){if(f.rel)return f.rel.acc?{k:'rel',t:f.status==='Boarding'?'Boarding':'Released',c:'ok'}:{k:'rel',t:'Awaiting PIC',c:'accent'};
  var c=checks(f);if(c.some(function(x){return x.st==='fail';}))return {k:'blocked',t:'Blocked',c:'alert'};
  if(c.some(function(x){return x.st==='held';}))return {k:'held',t:'Held',c:'warn'};
  if(c.some(function(x){return x.st==='open';}))return {k:'open',t:'Checks open',c:''};
  return {k:'ready',t:'Ready to release',c:'ok'};}
function shortOf(c){if(c.k==='crew')return c.d.split('.')[0];if(c.k==='qual')return c.st==='open'?'Crew qualifications · open':c.d.split('.')[0].replace(/:.*$/,'')+' not cleared';if(c.k==='duty')return c.st==='open'?'Duty and rest · open':'Company duty limit (GOM 14 h)';
  if(c.k==='frat')return /mitigation/.test(c.d)?'FRAT mitigation note needed':(/high/.test(c.d)?'FRAT needs approval':'FRAT not entered');if(c.k==='ac')return 'Aircraft not airworthy';return c.t;}
function firstIssue(f){var c=checks(f).find(function(x){return x.st==='fail';})||checks(f).find(function(x){return x.st==='held';})||checks(f).find(function(x){return x.st==='open';});return c;}
var today=function(){return Q.filter(function(f){return isoD(f.dep)===TODAY;});};
function counts(){var t=today(),s=t.map(state);return {legs:t.length,rel:s.filter(function(x){return x.k==='rel';}).length,ready:Q.map(state).filter(function(x){return x.k==='ready';}).length,
  held:s.filter(function(x){return x.k==='held';}).length,blocked:s.filter(function(x){return x.k==='blocked';}).length};}
var openHz=function(){return HZ.filter(function(h){return !/closed/i.test(h.st);});};

/* ---------- candidates for a seat ---------- */
function busyWith(c,f){return Q.find(function(g){if(g===f||(g.pic!==c.id&&g.sic!==c.id))return false;var a=Date.parse(g.dep)-36e5,b=Date.parse(g.arr)+18e5,x=Date.parse(f.dep)-36e5,y=Date.parse(f.arr)+18e5;return a<y&&x<b;});}
function cand(f,seat){return C.filter(function(c){return c.seat!=='FA'&&(seat==='sic'||c.seat==='PIC');}).map(function(c){var why='',b;
   var other=seat==='pic'?f.sic:f.pic;if(c.id===other)return null;
   if(c.avail==='block')why=c.issue?c.issue.t:'Not cleared';else if(c.avail==='inelig')why='Not eligible for safety-sensitive duty yet';else if(c.avail==='off')why='Day off';
   else if((c.types||[]).indexOf(f.model)<0)why='Not qualified on the '+f.model;
   else if(f.duty&&f.duty[c.id])why='Over the company duty limit (GOM 14 h) on this leg';
   else if((b=busyWith(c,f)))why='On '+b.ref+' · '+b.from+' → '+b.to+' at '+hm(b.dep);
   else if(c.base!==f.from)why='Based at '+c.base+'; this leg departs '+f.from;
   return {c:c,ok:!why,why:why||c.now||('Available · base '+c.base)};}).filter(Boolean).sort(function(a,b){return (b.ok-a.ok)||((b.c.id===f[seat])-(a.c.id===f[seat]))||a.c.name.localeCompare(b.c.name);});}

/* ---------- header ---------- */
var VIEWS=[['rel','Release'],['risk','Flight risk'],['follow','Flight following'],['permits','Permits'],['safety','Safety reports'],['manuals','Manuals and records']];
var VH={rel:'rel',release:'rel',risk:'risk',frat:'risk',following:'follow',eapis:'follow',permits:'permits',safety:'safety',hazards:'safety',manuals:'manuals',records:'manuals'};
var HV={rel:'',risk:'risk',follow:'following',permits:'permits',safety:'safety',manuals:'manuals'};
function renderStats(){var k=counts(),h=openHz(),hi=h.filter(function(x){var z=ZONE[x.l]['ABCDE'.indexOf(x.s)];return z==='red'||z==='yellow';}).length,nw=h.filter(function(x){return x.st==='Open';}).length,hb=k.held+k.blocked;
  var tile=function(go,label,icon,cls,num,suf,viz,note){return '<button class="kst '+cls+'" data-kgo="'+go+'"><span class="kst-h"><span>'+label+'</span><i aria-hidden="true">'+ic(icon,16,1.7)+'</i></span><span class="kst-n"><b>'+num+'</b>'+(suf?'<em>'+suf+'</em>':'')+'</span>'+viz+'<small>'+note+'</small></button>';};
  (one('[data-kstats]',root)||{}).innerHTML=
   tile('rel','Released today','release','',k.rel,'of '+k.legs,'<span class="kst-bar"><i class="ok" style="flex:'+k.rel+'"></i><i style="flex:'+Math.max(0,k.legs-k.rel)+'"></i></span>',k.legs-k.rel?(k.legs-k.rel)+' legs still to release':'Every leg today is released')
  +tile('rel','Ready to release','ok',k.ready?'ready':'',k.ready,'','<span class="kst-bar"><i class="'+(k.ready?'ok':'')+'" style="flex:1"></i></span>',k.ready?'Release them; the PIC accepts in the crew app':'Nothing waiting · PIC accepts in the crew app')
  +tile('rel','Held or blocked','warn',hb?'hb':'',hb,'','<span class="kst-bar">'+(hb?'<i class="warn" style="flex:'+k.held+'"></i><i class="alert" style="flex:'+k.blocked+'"></i>':'<i style="flex:1"></i>')+'</span>',hb?'<b class="w">'+k.held+' held</b><b class="a">'+k.blocked+' blocked</b>':'Nothing held or blocked')
  +tile('safety','Open reports','flag','',h.length,'','<span class="kst-bar">'+h.map(function(x){return '<i class="'+zoneC(x)+'" style="flex:1"></i>';}).join('')+'</span>',(nw?nw+' new · ':'')+(hi?hi+' medium or high risk':'none medium or high risk'));}
var ZC={red:'alert',yellow:'warn',green:'ok',blue:'mute'};var zoneC=function(h){return ZC[ZONE[h.l]['ABCDE'.indexOf(h.s)]];};
function renderViews(){one('[data-kviews]',root).innerHTML=VIEWS.map(function(v){var b=v[0]==='rel'?counts().held+counts().blocked:(v[0]==='safety'?openHz().filter(function(h){return h.st==='Open';}).length:0);
   return '<button role="tab" data-kv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b?' <b>'+b+'</b>':'')+'</button>';}).join('');
  var tb=one('[data-kviews]',root),sel=one('[aria-selected="true"]',tb);if(sel&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,sel.offsetLeft-(tb.clientWidth-sel.offsetWidth)/2);
  one('[data-ksw]',root).hidden=st.view!=='rel';}

/* ---------- release list ---------- */
function visible(){var q=st.q.trim().toLowerCase();return Q.filter(function(f){if(!q)return true;var s=[f.ref,f.from,f.to,f.reg,f.model,f.client,(crew(f.pic)||{}).name,(crew(f.sic)||{}).name].join(' ').toLowerCase();return s.indexOf(q)>-1;});}
function row(f){var s=state(f),iss=s.k==='rel'?null:firstIssue(f),line=iss?{c:iss.st==='fail'?'alert':(iss.st==='held'?'warn':''),t:shortOf(iss)}:null;
  return '<button class="fxr cxr krow'+(f.id===st.sel?' sel':'')+'" data-kid="'+f.id+'" aria-current="'+(f.id===st.sel)+'"><span class="ktime"><b>'+hm(f.dep)+'</b><small>'+(isoD(f.dep)===TODAY?'UTC':'Sat')+'</small></span>'
   +'<span class="frb"><span class="t"><b>'+f.from+' → '+f.to+'</b><span class="csub">'+f.reg+'</span>'+pill(s.t,s.c)+'</span>'
   +(line?'<span class="i '+line.c+'">'+ic(line.c?'warn':'clock',12,2.4)+'<span>'+esc(line.t)+'</span></span>':'<span class="l">'+esc(f.ref+' · '+(f.rel?(f.rel.acc?'Accepted by '+crew(f.pic).name.split(' ')[0]+' '+f.rel.acc:'Released '+f.rel.at):f.client))+'</span>')+'</span><span class="chev">'+ic('chev',16,2)+'</span></button>';}
function listHtml(){var v=visible(),h='';
  if(!v.length)h=empty('No flights match','Nothing matches “'+esc(st.q)+'”. Try a route, tail, crew member or client.');
  else if(st.q)h=v.map(row).join('');
  else[['act','Needs action',['blocked','held'],true,'alert'],['open','Checks open',['open'],true,''],['ready','Ready to release',['ready'],true,'ok'],['rel','Released',['rel'],false,'']].forEach(function(g){
    var l=v.filter(function(f){return g[2].indexOf(state(f).k)>-1;}).sort(function(a,b){return a.dep<b.dep?-1:1;});if(!l.length)return;var k='kg-'+g[0],o=st.dx[k]!==undefined?st.dx[k]:g[3];
    h+='<details class="cgrp2" data-dx="'+k+'"'+(o?' open':'')+'><summary class="cgh"><span>'+g[1]+'</span><span class="cgn '+g[4]+'">'+l.length+'</span>'+(!o&&g[0]==='rel'?'<span class="cgs">'+l.map(function(f){return f.from+' → '+f.to;}).join(', ')+'</span>':'')+'<i class="dxc" aria-hidden="true"></i></summary>'+l.map(row).join('')+'</details>';});
  return '<div class="flist clist"><div class="kqh"><b>Release queue</b><span>Times in UTC</span></div><div class="fls" data-kls>'+h+'</div></div>';}

/* ---------- release detail ---------- */
var SI={ok:'ok',fail:'warn',held:'warn',open:'clock'};
function chkRow(c,f){return '<div class="kchk '+c.st+'"><span class="ci">'+ic(SI[c.st],14,2.4)+'</span><span class="b"><b>'+esc(c.t)+'</b><small>'+esc(c.d)+'</small>'
   +(c.a&&!f.rel?'<span class="ka">'+c.a.map(function(a,i){return '<button class="'+(i===0&&c.st!=='ok'&&a[0]!=='frat'&&a[0]!=='fleet'?'cta sm':'cta-soft sm')+'" data-ka="'+a[0]+'">'+esc(a[1])+'</button>';}).join('')+'</span>':'')+'</span></div>';}
function crewCard(f){var r=function(seat){var id=f[seat],c=crew(id),w=c?crewWhy(c,f):'';
   if(!c)return '<div class="kcr empty"><span class="cav" aria-hidden="true">'+ic('user',16)+'</span><span class="b"><b>'+(seat==='pic'?'PIC':'SIC')+' not assigned</b><small>'+(seat==='pic'?'Pilot in command':'Second in command')+'</small></span></div>';
   var bad=w||(f.duty&&f.duty[id]&&!f.ovr);return '<a class="kcr" href="../crew/index.html#'+c.id+'"><span class="cav" aria-hidden="true">'+ini(c.name)+'<i class="'+(bad?(w?'alert':'warn'):'ok')+'"></i></span><span class="b"><b>'+esc(c.name)+' <em>'+(seat==='pic'?'PIC':'SIC')+'</em></b><small>'+esc(w||(f.duty&&f.duty[id]?(f.ovr?'Override recorded':'Over the company duty limit (GOM 14 h)'):(c.role+' · base '+c.base)))+'</small></span>'+ic('chev',15,2)+'</a>';};
  return '<div class="fcard"><h3>Crew'+(f.rel?'':'<button class="mlink" data-ka="assign">'+ic('swap',14)+(f.pic||f.sic?'Change':'Assign')+'</button>')+'</h3><div class="kcrs">'+r('pic')+r('sic')+'</div></div>';}
function fratCard(f){var fr=fratOf(f);if(!fr)return '<div class="fcard"><h3>Flight risk (FRAT)</h3><div class="kfr none"><span class="ksc">—</span><span class="b"><b>Not entered yet</b><small>'+(f.pic||f.fratReq?esc(crew(f.fratReq||f.pic).name)+' enters it in the crew app.':'Waits for a PIC.')+'</small></span></div></div>';
  return '<div class="fcard"><h3>Flight risk (FRAT)<button class="mlink" data-ka="frat">Details '+ic('arrow',13,2)+'</button></h3><div class="kfr"><span class="ksc '+fr.band+'">'+fr.score+'</span><span class="b"><b>'+fr.band.charAt(0).toUpperCase()+fr.band.slice(1)+' risk</b><small>'+fr.items.length+' item'+(fr.items.length>1?'s':'')+' · '+esc(crew(fr.by).name)+' · '+fr.at+' UTC</small></span></div>'
   +(fr.note?'<p class="knote">'+ic('note',14)+'<span>'+esc(fr.note)+'</span></p>':'')+'</div>';}
function recordCard(f){var l=(f.log||[]).slice().reverse();return '<div class="fcard full"><h3>Release record<span class="kmut">Every step keeps who, when and under which authority</span></h3>'+(l.length?'<ol class="ktl">'+l.map(function(x){return '<li><time>'+x[0]+'</time><span>'+esc(x[1])+'</span><small>'+esc(x[2])+'</small></li>';}).join('')+'</ol>':'<p class="kmut2">Nothing recorded yet. Each check, override and release is added here.</p>')+'</div>';}
function banner(f){var s=state(f),c=checks(f),n=c.filter(function(x){return x.st!=='ok';}).length,iss=firstIssue(f);
  if(s.k==='rel')return '<div class="clegal '+(f.rel.acc?'ok':'accent')+'"><span class="ci">'+ic(f.rel.acc?'ok':'clock',15,2.2)+'</span><span><b>Released by '+esc(f.rel.by)+' at '+f.rel.at+' UTC</b><small>'+(f.rel.acc?esc(crew(f.pic).name)+' accepted in the crew app at '+f.rel.acc+' UTC.':'Waiting for '+esc(crew(f.pic).name)+' to accept in the crew app.')+'</small></span></div>';
  if(s.k==='ready')return '<div class="clegal ok"><span class="ci">'+ic('ok',15,2.2)+'</span><span><b>Every release check passes</b><small>Release the flight; '+esc(crew(f.pic).name)+' then accepts in the crew app.</small></span><button class="cta sm kgo" data-ka="release">'+ic('release',15)+'Release</button></div>';
  return '<div class="clegal '+(s.k==='blocked'?'alert':(s.k==='held'?'warn':'accent'))+'"><span class="ci">'+ic(s.k==='open'?'clock':'warn',15,2.2)+'</span><span><b>'+(s.k==='blocked'?'Blocked':(s.k==='held'?'Held':'Checks open'))+' · '+n+' check'+(n>1?'s':'')+' open</b><small>'+esc(iss.t+': '+iss.d)+'</small></span></div>';}
function detHead(f){var s=state(f);
  return '<div class="fapp"><button class="back" data-kback aria-label="Back to Compliance">'+ic('left',20,2.2)+'Compliance</button><span class="sp"></span></div>'
   +'<div class="fdh cdh kdh"><span class="kic" aria-hidden="true">'+ic('plane',22,1.7)+'</span><span class="tt"><h2>'+f.from+' → '+f.to+' '+pill(s.t,s.c)+'</h2><p>'+f.ref+' · '+f.reg+' · '+f.model+' · '+esc(f.client)+'</p></span>'
   +'<span class="acts"><button class="cta-soft sm" data-ka="schedule">'+ic('cal',14)+'Schedule</button>'+(s.k==='ready'?'<button class="cta sm" data-ka="release">'+ic('release',14)+'Release flight</button>':'')+'</span></div>';}
function detailHtml(){var f=Q.find(function(x){return x.id===st.sel;});if(!f)return '<div class="fdet cdet">'+empty('Select a flight','Choose a leg in the release queue to see its release checks.')+'</div>';
  var c=checks(f),ok=c.filter(function(x){return x.st==='ok';}).length,an=st.anim;st.anim=false;
  var times='<div class="cstats kts"><div><span>Departs</span><b>'+hm(f.dep)+' UTC</b><small>'+dayLab(f.dep)+' · '+loc(f.dep,f.off[0])+' '+f.tz[0]+'</small></div><div><span>Arrives</span><b>'+hm(f.arr)+' UTC</b><small>'+loc(f.arr,f.off[1])+' '+f.tz[1]+'</small></div><div class="'+(ok<c.length&&!f.rel?'alert':'')+'"><span>Checks</span><b>'+ok+' of '+c.length+'</b><small>'+(ok===c.length?'All pass':'pass')+'</small></div></div>';
  return '<div class="fdet cdet kdet'+(an?' anim':'')+'" data-kdet>'+detHead(f)+banner(f)+'<div class="fdb" data-kdb>'+times
   +'<div class="fcard full"><h3>Release checks'+pill(ok+' of '+c.length+' pass',ok===c.length?'ok':'')+'</h3><div class="kchks">'+c.map(function(x){return chkRow(x,f);}).join('')+'</div></div>'
   +'<div class="kduo">'+crewCard(f)+fratCard(f)+'</div>'+recordCard(f)+'</div></div>';}

/* ---------- other views ---------- */
function card(title,right,body,cls){return '<section class="kcard '+(cls||'')+'"><div class="kch"><h2>'+title+'</h2>'+(right||'')+'</div>'+body+'</section>';}
function riskHtml(){var legs=Q,fr=legs.map(fratOf),n=function(b){return fr.filter(function(x){return x&&x.band===b;}).length;},done=fr.filter(Boolean).length;
  var head='<div class="cstats kfrs"><div><span>Low</span><b>'+n('low')+'</b></div><div><span>Medium</span><b>'+n('medium')+'</b></div><div class="'+(n('high')?'alert':'')+'"><span>High</span><b>'+n('high')+'</b></div><div><span>Assessments</span><b>'+done+' of '+legs.length+'</b><small>legs</small></div></div>'
   +'<p class="kp">Entered by the PIC in the crew app · parameters version '+FRAT.ver+' · medium from '+FRAT.med+' · high from '+FRAT.high+' or any red item. Medium, or any yellow item, needs a mitigation note from the PIC. High, or any red item, needs approval from the Director of Safety, Chief Pilot or Director of Operations, matching the risk-acceptance authority in the SMS manual and the GOM.</p>';
  var rows=legs.map(function(f){var r=fratOf(f);return '<button class="kfrow" data-kfrat="'+f.id+'"><span class="ksc sm '+(r?r.band:'none')+'">'+(r?r.score:'—')+'</span><span class="b"><b>'+f.from+' → '+f.to+' <span class="csub">'+f.ref+'</span></b><small>'+dayLab(f.dep)+' · '+hm(f.dep)+' UTC · '+(r?esc(crew(r.by).name)+' · '+r.at+' UTC':(f.pic?'Waiting for '+esc(crew(f.fratReq||f.pic).name):'Waits for a PIC'))+'</small></span>'
    +(r?pill(r.band==='medium'&&!r.note?'Note needed':(r.band.charAt(0).toUpperCase()+r.band.slice(1)),r.band==='medium'&&!r.note?'warn':BANDC[r.band]):pill('Not entered',''))+ic('chev',15,2)+'</button>';}).join('');
  return '<div class="kpanes">'+card('Flight risk (FRAT)','<span class="kacts"><button class="cta-soft sm" data-kpic>'+ic('eye',14)+'PIC entry view</button><button class="cta-soft sm" data-kparams>'+ic('chart',14)+'Parameters</button></span>',head)
   +card('Assessments by leg','<span class="kmut">Today and tomorrow</span>','<div class="kfrows">'+rows+'</div>')+'</div>';}
function followHtml(){var seg='<div class="kseg" role="tablist"><button role="tab" data-kfol="follow" aria-selected="'+(st.fol==='follow')+'">Flight following</button><button role="tab" data-kfol="eapis" aria-selected="'+(st.fol==='eapis')+'">eAPIS</button></div>';
  var body;if(st.fol==='eapis')body='<div class="kempty">'+ic('globe',22)+'<b>No international legs on the board</b><span>eAPIS applies to flights into or out of the United States. DAL → SJD → DAL (ORB-24109, Hartwell Capital) needs eAPIS once it is booked; passport data for 2 of 5 passengers is missing.</span><button class="mlink" data-kreq>Open in Requests '+ic('arrow',13,2)+'</button></div>';
  else body='<div class="ktbl kfol"><div class="kth"><span>Leg</span><span>Locating method</span><span>Departs → arrives</span><span>Overdue alert at</span><span>Status</span></div>'+Q.map(function(f){var s=state(f);var stt=f.status==='Boarding'?['Boarding · tracking from departure','accent']:(s.k==='rel'?['Released · tracking from departure','accent']:['Opens at release','']);
     return '<div class="ktr"><span class="k1"><b>'+f.from+' → '+f.to+'</b><small>'+f.ref+' · '+f.reg+'</small></span><span data-l="Method">'+esc(f.loc||'Not set')+'</span><span data-l="Times">'+(isoD(f.dep)===TODAY?'':'Sat · ')+hm(f.dep)+' → '+hm(f.arr)+' UTC</span><span data-l="Overdue alert">'+hm(Date.parse(f.arr)+15*6e4)+' UTC</span><span>'+pill(stt[0],stt[1])+'</span></div>';}).join('')+'</div>'
     +'<p class="kp">135.79: every leg needs flight locating before it can release. A leg with no arrival or position report 15 minutes past its expected arrival raises a critical alert to ops and the Director of Safety. Landed closes the leg’s locating record.</p>';
  return '<div class="kpanes">'+card(st.fol==='eapis'?'eAPIS':'Flight following',seg,body)+'</div>';}
var PST={Current:'ok',Pending:'warn',Expired:'alert','Not needed':''};
function permitsHtml(){var rows=PERMITS.length?PERMITS.map(function(p){return '<div class="kprow"><span class="kic sm" aria-hidden="true">'+ic('pass',16)+'</span><span class="b"><b>'+esc(p.t)+'</b><small>'+esc(p.ref||'No reference')+'</small></span><span class="ks">'+pill(p.st,PST[p.st])+'<small>'+esc(p.s)+'</small></span><button class="cta-soft sm" data-kpu="'+p.id+'">Update</button></div>';}).join(''):empty('No permits on file','Add landing permits, overflight approvals and slot confirmations here.');
  return '<div class="kpanes">'+card('Permits','<button class="cta sm" data-kpadd>'+ic('plus',14,2.2)+'Add permit</button>','<p class="kp">Landing permits, overflight approvals, slot confirmations and the like. Each is its own record on the company file, not tied to a leg or aircraft: name the trip or tail in the permit or reference.</p><div class="kprows">'+rows+'</div>')+'</div>';}
function mini(l,s){var h='<span class="kmx" aria-hidden="true">';for(var r=5;r>=1;r--){for(var i=0;i<5;i++){var on=r===l&&'ABCDE'.charAt(i)===s;h+='<i class="'+ZONE[r][i]+(on?' on':'')+'"></i>';}}return h+'</span>';}
var HST={'Open':'accent','Under review':'warn','Corrective action open':'warn','Risk accepted · closed':'ok','Closed · no action':''};
var HDAY=function(f){return f.split(' · ')[0];};
function rbadge(h,lg){var c=cell(h.l+h.s);return '<span class="krb '+zoneC(h)+(lg?' lg':'')+'" title="'+esc(ZNAME[c.zone])+'"><b>'+h.l+h.s+'</b><small>'+c.score+'</small></span>';}
function safetyHtml(){var list=HZ.filter(function(h){return st.hzf==='all'||(st.hzf==='open'?!/closed/i.test(h.st):/closed/i.test(h.st));});
  if(st.hzf==='open')list=list.slice().sort(function(a,b){return cell(b.l+b.s).score-cell(a.l+a.s).score;});
  var seg='<div class="kseg" role="tablist" aria-label="Show reports">'+[['open','Open',openHz().length],['closed','Closed',HZ.length-openHz().length],['all','All',HZ.length]].map(function(x){return '<button role="tab" data-khf="'+x[0]+'" aria-selected="'+(st.hzf===x[0])+'">'+x[1]+' <span>'+x[2]+'</span></button>';}).join('')+'</div>';
  var rows=list.length?list.map(function(h){var rep=/Reportable/.test(h.ntsb);return '<button class="khz2" data-khz="'+h.id+'">'+rbadge(h)
     +'<span class="b"><b>'+esc(h.t)+'</b><small>'+h.id+' · '+esc(h.cat)+(h.reg?' · '+h.reg:'')+(h.where?' · '+esc(h.where):'')+'</small></span>'
     +'<span class="kside">'+pill(h.st,HST[h.st])+(rep?pill('NTSB reportable','alert'):'')+'<small>Filed '+esc(HDAY(h.filed))+'</small></span>'+ic('chev',16,2)+'</button>';}).join('')
    :'<div class="kempty">'+ic('shield',22)+'<b>'+(st.hzf==='open'?'No open reports':'Nothing here')+'</b><span>'+(st.hzf==='open'?'Every report has been reviewed and closed.':'No reports in this filter.')+'</span></div>';
  return '<div class="kpanes"><section class="kcard ksaf"><div class="ksh"><div><h2>Safety reports</h2><p>Hazards reported by crew and the office, reviewed by the Safety Manager.</p></div><button class="cta sm" data-kfile>'+ic('plus',14,2.2)+'File a report</button></div>'
   +'<div class="kbar2">'+seg+'<span class="kmut">'+(st.hzf==='open'?'Highest risk first':'Newest first')+'</span></div><div class="khzs2">'+rows+'</div>'
   +'<div class="kconf">'+ic('lock',15)+'<span>Confidential. Reporters are stored separately, never named in the audit log and never the owner.</span><span class="kl"><button class="mlink" data-kaud>Audit log</button><button class="mlink" data-kidl>Identity access log</button></span></div></section></div>';}
function acked(m){var need=C.map(function(c){return c.id;}),a=need.filter(function(id){return m.ack[id];});return {need:need,done:a};}
function manualsHtml(){var m=MAN[0],a=acked(m),open=a.need.length-a.done.length;
  var man='<div class="kman"><span class="kic sm" aria-hidden="true">'+ic('book',16)+'</span><span class="b"><b>'+esc(m.t)+'</b><small>'+m.rev+' · effective '+m.eff+' · '+esc(m.who)+' within '+m.within+' days</small></span><span class="kprog"><span><b>'+a.done.length+' of '+a.need.length+'</b> acknowledged</span><i class="kbar"><i style="width:'+Math.round(a.done.length/a.need.length*100)+'%"></i></i></span>'+pill(open?open+' open':'All acknowledged',open?'accent':'ok')+'<button class="cta-soft sm" data-kman="'+m.id+'">View</button></div>'
   +'<p class="kp">Each person’s due date runs from the later of the day the revision was sent and the day they gained the role. Overdue acknowledgments alert the roles set to receive manual compliance alerts in Settings, Team and roles.</p>';
  var docs=[];C.forEach(function(c){(c.docs||[]).forEach(function(d){if(d.st==='due'||d.st==='missing')docs.push({who:c.name,id:c.id,t:d.t,exp:d.exp,miss:d.st==='missing',sub:d.sub});});});
  (FL||[]).forEach(function(ac){(ac.due||[]).forEach(function(d){if(d.sev==='warn'&&/Due /.test(d.d))docs.push({who:ac.reg,reg:ac.reg,t:d.t,exp:d.d.replace(/^Due /,''),sub:ac.model});});});
  var daysTo=function(s){var t=Date.parse(s.replace(/^[A-Za-z]+, /,'')+' 00:00 UTC');return isNaN(t)?null:Math.round((t-Date.parse(TODAY+'T00:00:00Z'))/DAY);};
  docs.sort(function(x,y){return (x.miss?-1:daysTo(x.exp))-(y.miss?-1:daysTo(y.exp));});
  var drows=docs.map(function(d){var n=d.miss?null:daysTo(d.exp);return '<a class="kdoc" href="'+(d.reg?'../fleet/index.html#'+d.reg:'../crew/index.html#'+d.id)+'"><span class="b"><b>'+esc(d.who)+' · '+esc(d.t)+'</b><small>'+(d.miss?'Not on file':'Expires '+esc(d.exp))+' · '+(d.reg?esc(d.sub)+' · aircraft record':'crew record')+'</small></span>'+pill(d.miss?'Missing':n+' days',d.miss?'alert':(n<=30?'warn':''))+ic('chev',15,2)+'</a>';}).join('');
  var nd=(FL||[]).filter(function(x){return !(x.docs||[]).some(function(d){return d.t==='D085 listing'&&d.on;});});
  var ops='<div class="ktbl kops"><div class="kth"><span>Paragraph</span><span>Title</span><span>What it authorizes</span><span>Status</span></div>'+OPS.map(function(o){var w=o.w;if(o.p==='D085'&&nd.length)w+='. '+nd.map(function(x){return x.reg;}).join(', ')+' not listed yet';
     return '<div class="ktr"><span class="k1"><b>'+o.p+'</b></span><span><b class="kt2">'+esc(o.t)+'</b></span><span data-l="Authorizes">'+esc(w)+'</span><span>'+pill(o.st,o.st==='Current'?'ok':'accent')+'</span></div>';}).join('')+'</div>';
  return '<div class="kpanes">'+card('Manuals and acknowledgments','<button class="cta sm" data-kpub>'+ic('upload' in ICON?'upload':'doc',14)+'Publish revision</button>',man)
   +card('Documents expiring soon','<span class="kmut">Next 60 days · crew and aircraft</span>','<div class="kdocs">'+drows+'</div>')
   +card('Operations specifications','<button class="cta-soft sm" data-kamd>Request amendment</button>','<p class="kp">Part 135 · from your OpSpecs records.</p>'+ops)+'</div>';}

/* ---------- render ---------- */
var WS=one('[data-kws]',root);
var pushed=function(){return st.view==='rel'&&st.sel&&WS.classList.contains('open')&&NARROW.matches;};
function render(){renderStats();renderViews();var a=one('[data-kdb]',WS),b=one('[data-kls]',WS),y=a?a.scrollTop:0,ly=b?b.scrollTop:0,same=WS.dataset.view===st.view+'|'+st.sel;
  WS.className='cws kws v-'+st.view+(st.view==='rel'&&st.sel&&WS.classList.contains('open')?' open':'');
  WS.innerHTML=st.view==='rel'?'<div class="cros">'+listHtml()+detailHtml()+'</div>':({risk:riskHtml,follow:followHtml,permits:permitsHtml,safety:safetyHtml,manuals:manualsHtml}[st.view])();
  if(same){a=one('[data-kdb]',WS);b=one('[data-kls]',WS);if(a&&!PHONE.matches)a.scrollTop=y;if(b)b.scrollTop=ly;}WS.dataset.view=st.view+'|'+st.sel;
  document.body.classList.toggle('cpush',!!pushed());}
function select(id,push){st.sel=id;st.view='rel';st.anim=push!==false&&NARROW.matches;if(push!==false)WS.classList.add('open');history.replaceState(null,'','#'+id);render();if(NARROW.matches&&push!==false)scrollTo({top:0});var d=one('[data-kdb]',WS);if(d)d.scrollTop=0;}
function back(){WS.classList.remove('open');history.replaceState(null,'',location.pathname);render();var r=one('[data-kid="'+st.sel+'"]',WS);if(r){r.focus({preventScroll:true});r.scrollIntoView({block:'center'});}}
function setView(v){st.view=v;WS.classList.remove('open');history.replaceState(null,'',HV[v]?'#'+HV[v]:location.pathname);if(v==='rel'&&!st.sel&&!NARROW.matches)st.sel=firstSel();render();scrollTo({top:0});}
function firstSel(){var v=Q.slice().sort(function(a,b){var o={blocked:0,held:1,open:2,ready:0,rel:4};return (o[state(a).k]-o[state(b).k])||(a.dep<b.dep?-1:1);});return v[0].id;}

/* ---------- dialogs ---------- */
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var cur=function(){return Q.find(function(x){return x.id===st.sel;});};
function log(f,t,who){(f.log=f.log||[]).push([nowT(),t,who||ME.name]);}
function assignDialog(f){var seatList=function(seat){var l=cand(f,seat),cn=l.filter(function(x){return x.ok;}).length;
    return '<p class="fsec">'+(seat==='pic'?'Pilot in command':'Second in command')+' · '+f.model+'<span class="kcnt">'+(cn?cn+' legal':'None legal')+'</span></p><div class="kopts">'
     +(seat==='sic'||!f[seat]?'':'')+l.map(function(x){var on=x.c.id===f[seat];return '<label class="kopt'+(x.ok||on?'':' off')+'"><input type="radio" name="k'+seat+'" value="'+x.c.id+'"'+(on?' checked':'')+(x.ok||on?'':' disabled')+'><span class="cav" aria-hidden="true">'+ini(x.c.name)+'</span><span class="b"><b>'+esc(x.c.name)+'<em>'+x.c.seat+' · '+x.c.base+'</em></b><small>'+esc(on?'Assigned now'+(f.duty&&f.duty[x.c.id]&&!f.ovr?' · over the company duty limit':''):x.why)+'</small></span>'+(x.ok?'<i class="ok">'+ic('ok',12,2.6)+'</i>':'')+'</label>';}).join('')+'</div>';};
  dialog({wide:true,title:(f.pic||f.sic?'Change crew':'Assign crew')+' · '+f.from+' → '+f.to,sub:f.ref+' · '+hm(f.dep)+' UTC · '+f.reg+'. Only crew who are type-qualified, cleared, free and within limits can be picked.',
   body:seatList('pic')+seatList('sic')+'<span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save crew',cls:'cta sm',onClick:function(el){var p=(one('input[name="kpic"]:checked',el)||{}).value||null,s=(one('input[name="ksic"]:checked',el)||{}).value||null;
     if(p===f.pic&&s===f.sic)return err(el,'Pick a different PIC or SIC, or cancel.');if(p&&p===s)return err(el,'The PIC and SIC must be different people.');
     var k=snap(),oldP=f.pic;f.pic=p;f.sic=s;f.ovr=null;log(f,'Crew changed · PIC '+(p?crew(p).name:'none')+', SIC '+(s?crew(s).name:'none'));
     if(p&&p!==oldP&&f.frat){f.frat=null;f.fratReq=p;log(f,'FRAT re-entry requested from '+crew(p).name,'System');simulateFrat(f.id,p);}
     render();undoT('Crew saved for '+f.from+' → '+f.to+'.'+(p&&p!==oldP?' '+first(p)+' was notified in the crew app.':''),k);}}]});}
function simulateFrat(id,p){later(function(){var f=Q.find(function(x){return x.id===id;});if(!f||f.frat||f.pic!==p)return;f.frat={by:p,at:nowT(),items:[[10,'2D']]};f.fratReq=null;log(f,'FRAT entered by '+crew(p).name+' · 4, low','Crew app');render();toast(crew(p).name+' entered the FRAT for '+f.from+' → '+f.to+' in the crew app · 4, low.');},4500);}
function overrideDialog(f){var who=Object.keys(f.duty).filter(function(id){return id===f.pic||id===f.sic;});
  dialog({title:'Record a company-policy override',sub:f.from+' → '+f.to+' · '+f.ref+'. The company duty limit (GOM 14 h) is stricter than Part 135. An override is kept on the release record with your name and reason.',
   body:'<div class="kinfo warn">'+ic('warn',15,2.2)+'<span>'+esc(who.map(function(id){return f.duty[id];}).join(' '))+'</span></div><label class="dlab">Reason<textarea class="dfield" rows="3" data-kwhy placeholder="Why the operation is safe to continue, and any mitigation"></textarea></label><p class="kmut2">Part 135 limits still apply. If 135.267 were exceeded, no override would be offered.</p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record override',cls:'cta sm',onClick:function(el){var w=one('[data-kwhy]',el).value.trim();if(w.length<12)return err(el,'Write a reason of at least a few words.');
     var k=snap();f.ovr={by:ME.name,at:nowT(),why:w.replace(/\.$/,'')};log(f,'Company-policy override recorded: '+w.replace(/\.$/,''));render();undoT('Override recorded for '+f.from+' → '+f.to+'.',k);}}]});}
function releaseDialog(f){var fr=fratOf(f);
  dialog({title:'Release '+f.from+' → '+f.to,sub:f.ref+' · '+f.reg+' · departs '+hm(f.dep)+' UTC',
   body:'<div class="kchks sm">'+checks(f).map(function(c){return '<div class="kchk ok"><span class="ci">'+ic('ok',13,2.6)+'</span><span class="b"><b>'+esc(c.t)+'</b></span></div>';}).join('')+'</div>'
     +'<p class="kp">You release this flight under the operational control of Example Air Charter (certificate EXAA000D). '+esc(crew(f.pic).name)+' accepts it in the crew app'+(fr?'; FRAT '+fr.score+', '+fr.band:'')+'.</p>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Release flight',cls:'cta sm',onClick:function(){if(state(f).k!=='ready')return false;var k=snap(),t=nowT();f.rel={by:ME.name+', '+ME.role,at:t};log(f,'Released by '+ME.name);render();
     undoT(f.from+' → '+f.to+' released. Waiting for '+first(f.pic)+' to accept.',k);var id=f.id,p=f.pic;
     later(function(){var g=Q.find(function(x){return x.id===id;});if(!g||!g.rel||g.rel.acc)return;g.rel.acc=nowT();log(g,'Accepted by '+crew(p).name+' (PIC)','Crew app');render();toast(crew(p).name+' accepted the release for '+g.from+' → '+g.to+' in the crew app.');},5000);}}]});}
function fratDialog(f){var r=fratOf(f);if(!r){toast('No FRAT entered for this leg yet.');return;}
  dialog({title:'FRAT · '+f.from+' → '+f.to,sub:f.ref+' · entered by '+crew(r.by).name+' in the crew app at '+r.at+' UTC · parameters version '+FRAT.ver,
   body:'<div class="kfr big"><span class="ksc '+r.band+'">'+r.score+'</span><span class="b"><b>'+r.band.charAt(0).toUpperCase()+r.band.slice(1)+' risk</b><small>Medium from '+FRAT.med+', high from '+FRAT.high+' or any red item</small></span></div>'
     +'<div class="kitems">'+r.items.map(function(i){return '<div><span class="kz '+i.zone+'">'+i.code+'</span><span class="b"><b>'+esc(i.t)+'</b><small>Item '+i.n+' · '+esc(ZNAME[i.zone])+'</small></span><b class="kpts">+'+i.score+'</b></div>';}).join('')+'</div>'
     +(r.band!=='low'?'<p class="kp"><b>Mitigation note</b><br>'+(r.note?esc(r.note):'Not added yet. The PIC adds it in the crew app.')+'</p>':''),
   actions:[{label:'Close',cls:'cta-soft sm'}]});}
function askNote(f){var r=fratOf(f);if(!r)return;var k=snap();log(f,'Mitigation note requested from '+crew(r.by).name);render();toast('Asked '+crew(r.by).name+' for a mitigation note in the crew app.');var id=f.id;
  later(function(){var g=Q.find(function(x){return x.id===id;});if(!g||!g.frat||g.frat.note)return;g.frat.note='Extra fuel for the alternate, briefed at check-in. The SIC flies the leg.';log(g,'Mitigation note added by '+crew(g.frat.by).name,'Crew app');render();toast(crew(g.frat.by).name+' added a mitigation note for '+g.from+' → '+g.to+'.');},4500);}
function paramsDialog(){var tab='m';var d=dialog({wide:true,title:'FRAT parameters',sub:'Version '+FRAT.ver+' · active since '+FRAT.since+'. A change is proposed as a new version and applies once the Director of Safety approves it. Completed FRATs keep the version they were scored on.',body:'<div class="kseg sm" data-kpt></div><div data-kpb></div>',actions:[{label:'Close',cls:'cta-soft sm'}]});
  var draw=function(){one('[data-kpt]',d.el).innerHTML=[['m','Risk matrix'],['b','Score bands'],['v','Versions · '+FRAT.versions.length]].map(function(x){return '<button data-kt="'+x[0]+'" aria-selected="'+(tab===x[0])+'">'+x[1]+'</button>';}).join('');
    var h='';if(tab==='m'){h='<div class="kmat"><span></span>'+['A · Catastrophic','B · Critical','C · Major','D · Minor','E · Negligible'].map(function(s){return '<span class="hd">'+s.replace(' · ','<small>')+'</small></span>';}).join('');
      [5,4,3,2,1].forEach(function(l){h+='<span class="rh">'+l+'<small>'+['','Extremely improbable','Improbable','Remote','Occasional','Frequent'][l]+'</small></span>';'ABCDE'.split('').forEach(function(s,i){h+='<span class="kz '+ZONE[l][i]+'">'+l+s+'<small>'+l*W[s]+'</small></span>';});});
      h+='</div><div class="klegend">'+['blue','green','yellow','red'].map(function(z){return '<span><i class="kz '+z+'"></i>'+ZNAME[z]+'</span>';}).join('')+'</div><p class="kmut2">Each cell shows its code and score: likelihood × severity (A 5 to E 1).</p>';}
    else if(tab==='b')h='<div class="cstats"><div><span>Medium from</span><b>'+FRAT.med+'</b><small>PIC adds a mitigation note</small></div><div class="alert"><span>High from</span><b>'+FRAT.high+'</b><small>Release held until approved</small></div></div><div class="kinfo">'+ic('rules',15)+'<span>Any red item makes the FRAT high, whatever the total. Any yellow item makes it at least medium.</span></div>';
    else h='<div class="kvers">'+FRAT.versions.map(function(v){return '<div><b>Version '+v.v+' '+pill(v.st,v.st==='Active'?'ok':'')+'</b><small>Effective '+v.eff+' · proposed by '+esc(v.by)+' · approved by '+esc(v.appr)+'</small><span>'+esc(v.why)+'</span></div>';}).join('')+'</div>';
    one('[data-kpb]',d.el).innerHTML=h;};
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-kt]');if(b){tab=b.dataset.kt;draw();}});draw();}
function permitDialog(p){var isNew=!p;p=p||{t:'',ref:'',st:'Current',s:''};
  dialog({title:isNew?'Add permit':'Update permit',sub:'Landing permits, overflight approvals, slot confirmations and the like. Each is its own record on the company file.',
   body:'<label class="dlab">Permit<input class="dfield" data-kp1 value="'+esc(p.t)+'" placeholder="e.g. Mexico landing permit"></label><div class="dgrid"><label class="dlab">Reference<input class="dfield" data-kp2 value="'+esc(p.ref)+'" placeholder="e.g. AFAC-2026-118"></label><label class="dlab">State<select class="dfield" data-kp3>'+opt(['Current','Pending','Expired','Not needed'],p.st)+'</select></label></div><label class="dlab">Status<input class="dfield" data-kp4 value="'+esc(p.s)+'" placeholder="e.g. Approved through Dec 31"></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:isNew?'Add permit':'Save',cls:'cta sm',onClick:function(el){var t=one('[data-kp1]',el).value.trim(),s=one('[data-kp4]',el).value.trim();if(!t)return err(el,'Name the permit.');if(!s)return err(el,'Add a status, such as “Approved through Dec 31”.');
     var k=snap(),o={id:p.id||'p'+Date.now(),t:t,ref:one('[data-kp2]',el).value.trim(),st:one('[data-kp3]',el).value,s:s};if(isNew)PERMITS.unshift(o);else Object.assign(p,o);render();undoT(isNew?'Permit added.':'Permit updated.',k);}}]});}
var CATS=['Flight operations','Ground ops','Cabin','Maintenance','Security','Incident','Other'];
function fileDialog(){dialog({wide:true,title:'File a hazard report',sub:'A safety concern from the office. It joins the hazard queue like a crew report; the reporter is stored separately and never named in the audit log.',
   body:'<label class="dlab">What happened<input class="dfield" data-kh1 placeholder="e.g. Fuel truck parked inside the wingtip clearance"></label><div class="dgrid"><label class="dlab">Category<select class="dfield" data-kh2>'+opt(CATS,'Flight operations')+'</select></label><label class="dlab">Aircraft<select class="dfield" data-kh3><option value="">None</option>'+opt((FL||[]).map(function(a){return [a.reg,a.reg+' · '+a.model];}),'')+'</select></label>'
     +'<label class="dlab">Where<input class="dfield" data-kh4 placeholder="e.g. TEB, Signature ramp"></label><label class="dlab">When (UTC)<input class="dfield" data-kh5 type="datetime-local" value="2026-11-06T08:00"></label>'
     +'<label class="dlab">Likelihood<select class="dfield" data-kh6>'+opt([['1','1 · Extremely improbable'],['2','2 · Improbable'],['3','3 · Remote'],['4','4 · Occasional'],['5','5 · Frequent']],'2')+'</select></label><label class="dlab">Severity<select class="dfield" data-kh7>'+opt([['A','A · Catastrophic'],['B','B · Critical'],['C','C · Major'],['D','D · Minor'],['E','E · Negligible']],'D')+'</select></label></div>'
     +'<label class="dlab">Description<textarea class="dfield" rows="3" data-kh8></textarea></label><label class="dlab">Action already taken<textarea class="dfield" rows="2" data-kh9></textarea></label>'
     +'<label class="kswr"><span><b>File anonymously</b><small>Your name is kept out of the report. A look-up needs a reason and is logged.</small></span><input type="checkbox" data-kh10><i></i></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'File report',cls:'cta sm',onClick:function(el){var v=function(s){return one(s,el).value.trim();};if(!v('[data-kh1]'))return err(el,'Say what happened.');if(!v('[data-kh8]'))return err(el,'Add a description.');
     var k=snap(),id='HZ-'+(3120+HZ.length),an=one('[data-kh10]',el).checked;HZ.unshift({id:id,t:v('[data-kh1]'),cat:v('[data-kh2]'),reg:v('[data-kh3]'),where:v('[data-kh4]'),filed:'Fri, Nov 6 · '+nowT(),l:+v('[data-kh6]'),s:v('[data-kh7]'),owner:'Safety Manager',ntsb:'Not determined',st:'Open',rev:'',root:'',fix:'',due:'',desc:v('[data-kh8]'),taken:v('[data-kh9]'),rep:'me',anon:an});
     HZLOG.unshift(['Fri, Nov 6 · '+nowT(),id+' filed'+(an?' anonymously':'')+' · category '+v('[data-kh2]')]);st.hzf='open';render();undoT(id+' filed. The Safety Manager owns it.',k);}}]});}
function reviewDialog(h){var c=cell(h.l+h.s),who=function(){return h.rep==='me'?ME.name:crew(h.rep).name;};
  var repTxt=function(){return h.shown?'<b>'+esc(who())+'</b> · this look-up is in the identity access log':(h.anon?'Filed anonymously':'Name kept separate from the report');};
  var d=dialog({wide:true,title:h.t,sub:h.id+' · '+h.cat+' · filed '+h.filed+' UTC',
   body:'<div class="krv">'+rbadge(h,true)+'<span class="b"><b>'+esc(ZNAME[c.zone])+'</b><small>Likelihood '+h.l+' · severity '+h.s+' · score '+c.score+'</small></span>'+pill(h.st,HST[h.st])+'</div>'
     +'<p class="kp kdesc">'+esc(h.desc)+(h.taken?'<small>Action already taken: '+esc(h.taken)+'</small>':'')+'</p>'
     +'<div class="kkv"><div><span>Aircraft</span><b>'+esc(h.reg||'None')+'</b></div><div><span>Where</span><b>'+esc(h.where||'—')+'</b></div><div><span>Owner</span><b>'+esc(h.owner)+'</b></div><div><span>Reporter'+(h.shown?'':'<button class="mlink" data-krev>'+ic('lock',12)+'Reveal</button>')+'</span><b data-krep>'+repTxt()+'</b></div></div>'
     +'<p class="fsec">Review</p><div class="dgrid"><label class="dlab">Status<select class="dfield" data-kr1>'+opt(Object.keys(HST),h.st)+'</select></label><label class="dlab">Reviewer<select class="dfield" data-kr2>'+opt([['','Not assigned'],'Safety Manager','Director of Safety','Director of Operations'],h.rev)+'</select></label>'
     +'<label class="dlab">NTSB Part 830 reportable<select class="dfield" data-kr3>'+opt(['Not determined','Not reportable','Reportable · NTSB notified'],h.ntsb)+'</select></label><label class="dlab">Action due<input class="dfield" type="date" data-kr6 value="'+esc(h.due)+'"></label></div>'
     +'<label class="dlab">Root cause<textarea class="dfield" rows="2" data-kr4 placeholder="What caused it">'+esc(h.root)+'</textarea></label><label class="dlab">Corrective action<textarea class="dfield" rows="2" data-kr5 placeholder="What will change, and who does it">'+esc(h.fix)+'</textarea></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save review',cls:'cta sm',onClick:function(el){var v=function(s){return one(s,el).value;};var k=snap(),before=h.st;
     Object.assign(h,{st:v('[data-kr1]'),rev:v('[data-kr2]'),ntsb:v('[data-kr3]'),root:v('[data-kr4]').trim(),fix:v('[data-kr5]').trim(),due:v('[data-kr6]')});
     HZLOG.unshift(['Fri, Nov 6 · '+nowT(),h.id+' reviewed'+(before!==h.st?' · status '+h.st:'')]);render();undoT(h.id+' review saved.',k);}}]});
  var b=one('[data-krev]',d.el);if(b)b.addEventListener('click',function(){revealDialog(h,function(){one('[data-krep]',d.el).innerHTML=repTxt();b.remove();});});}
function revealDialog(h,cb){dialog({title:'Reveal reporter identity',sub:'This look-up is recorded in the identity access log. Entries cannot be edited or deleted.',
   body:'<label class="dlab">Reason<select class="dfield" data-kv1>'+opt(['Follow-up interview needed','Clarify what happened','Regulatory or legal request'],'Follow-up interview needed')+'</select></label>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Reveal',cls:'cta sm',onClick:function(el){h.shown=true;IDLOG.unshift(['Fri, Nov 6 · '+nowT(),ME.name,h.id+' · '+h.t,h.anon?'Anonymous':'Named',one('[data-kv1]',el).value]);cb();}}]});}
function logDialog(kind){var rows=kind==='id'?IDLOG:HZLOG;
  dialog({wide:kind==='id',title:kind==='id'?'Identity access log':'Safety reports audit log',sub:kind==='id'?'Every look-up of who filed a hazard report, in time order. Entries cannot be edited or deleted.':'Newest first. A filing is written as “filed”, never with a name.',
   body:rows.length?'<div class="klog">'+rows.map(function(r){return kind==='id'?'<div><time>'+esc(r[0])+'</time><span><b>'+esc(r[1])+'</b> looked up the reporter of '+esc(r[2])+'<small>Filed '+esc(r[3]).toLowerCase()+' · reason: '+esc(r[4])+'</small></span></div>':'<div><time>'+esc(r[0])+'</time><span>'+esc(r[1])+'</span></div>';}).join('')+'</div>':empty('No look-ups yet','Nobody has revealed a reporter.'),
   actions:[{label:'Close',cls:'cta-soft sm'}]});}
function manualDialog(m){var rows=C.map(function(c){var a=m.ack[c.id];return {c:c,a:a,since:m.since[c.id]||m.eff,due:m.due[c.id]||'Mon, Feb 16, 2026'};}).sort(function(x,y){return (!!x.a)-(!!y.a)||x.c.name.localeCompare(y.c.name);});
  var d=dialog({wide:true,title:m.t+' · '+m.rev,sub:m.sub+' · effective '+m.eff+' · acknowledge within '+m.within+' days',
   body:'<div class="kacks">'+rows.map(function(r){return '<div><span class="cav" aria-hidden="true">'+ini(r.c.name)+'</span><span class="b"><b>'+esc(r.c.name)+'</b><small>'+esc(r.c.role)+' · required since '+esc(r.since)+' · due '+esc(r.due)+'</small></span>'+(r.a?pill('Acknowledged '+r.a,'ok'):pill('Not acknowledged','accent')+'<button class="cta-soft sm" data-kack="'+r.c.id+'">Record paper</button>')+'</div>';}).join('')+'</div><p class="kmut2">Each person acknowledges in the crew app with the statement shown there; the record keeps the time and the device. Record a signed paper acknowledgment here.</p>',
   actions:[{label:'Close',cls:'cta-soft sm'}]});
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-kack]');if(!b)return;var c=crew(b.dataset.kack);d.close();
    dialog({title:'Record a paper acknowledgment',sub:c.name+' · '+m.t+' '+m.rev,body:'<p class="kp">Only record this if you hold a signed paper acknowledgment from '+esc(c.name.split(' ')[0])+'. It is kept on the record with your name and today’s date.</p>',
     actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record acknowledgment',cls:'cta sm',onClick:function(){var k=snap();m.ack[c.id]='Nov 6 · paper';render();undoT('Paper acknowledgment recorded for '+c.name+'.',k);}}]});});}
function publishDialog(){dialog({title:'Publish a manual revision',sub:'Everyone in the manual’s audience is notified in the crew app.',
   body:'<div class="dgrid"><label class="dlab">Manual<select class="dfield" data-kb1>'+opt(MAN.map(function(m){return [m.id,m.t];}),'gom')+'</select></label><label class="dlab">Revision number<input class="dfield" data-kb2 placeholder="e.g. 14"></label><label class="dlab">Effective<input class="dfield" type="date" data-kb3 value="2026-11-06"></label><label class="dlab">Acknowledge within (days)<input class="dfield" data-kb4 value="14" inputmode="numeric"></label></div>'
     +'<label class="dlab">Link to the revision file<input class="dfield" data-kb5 placeholder="e.g. /docs/gom-rev-14.pdf"></label><label class="kswr"><span><b>Crew must acknowledge this revision</b><small>Each person acknowledges in the crew app.</small></span><input type="checkbox" data-kb6 checked><i></i></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Publish',cls:'cta sm',onClick:function(el){var n=one('[data-kb2]',el).value.trim(),l=one('[data-kb5]',el).value.trim(),w=one('[data-kb4]',el).value.trim();
     if(!/^\d+$/.test(n))return err(el,'Enter the revision number, like 14.');if(+n<=13)return err(el,'Revision 13 is current. Use a higher number.');if(!l)return err(el,'Add the link to the revision file.');if(w&&!/^\d+$/.test(w))return err(el,'Days is a whole number.');
     var k=snap(),m=MAN[0],ackReq=one('[data-kb6]',el).checked;m.rev='Rev '+n;m.eff='Fri, Nov 6, 2026';m.within=+(w||14);m.ack=ackReq?{}:m.ack;m.since={};m.due={};if(ackReq)C.forEach(function(c){m.due[c.id]='Fri, Nov 20, 2026';});render();undoT(m.t+' Rev '+n+' published. Crew were notified in the crew app.',k);}}]});}
function amendDialog(){dialog({title:'Request an OpSpecs amendment',sub:'Your request goes to your FAA principal operations inspector through your usual channel. ORBY keeps the record here.',
   body:'<label class="dlab">Paragraph<select class="dfield" data-ka1>'+opt(OPS.map(function(o){return [o.p,o.p+' · '+o.t];}),'D085')+'</select></label><label class="dlab">What changes<textarea class="dfield" rows="2" data-ka2 placeholder="e.g. Add N27CJ to the aircraft listing"></textarea></label><label class="dlab">Reason<textarea class="dfield" rows="2" data-ka3></textarea></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record request',cls:'cta sm',onClick:function(el){var w=one('[data-ka2]',el).value.trim();if(!w)return err(el,'Say what changes.');var k=snap(),o=OPS.find(function(x){return x.p===one('[data-ka1]',el).value;});o.st='Amendment requested · Nov 6';render();undoT('Amendment request recorded for '+o.p+'.',k);}}]});}
function exportDialog(){dialog({title:'Audit export',sub:'A CSV of the compliance record for a date range. Hazard report reporters are never included.',
   body:'<div class="dgrid"><label class="dlab">From<input class="dfield" type="date" data-ke1 value="2026-11-01"></label><label class="dlab">To<input class="dfield" type="date" data-ke2 value="2026-11-06"></label></div><div class="kchkl">'+[['rel','Flight releases and release checks',1],['frat','FRAT assessments',1],['loc','Flight following',1],['hz','Hazard reports (no reporter names)',1],['ack','Manual acknowledgments',1],['perm','Permits',0]].map(function(x){return '<label><input type="checkbox" data-kex="'+x[0]+'"'+(x[2]?' checked':'')+'><span>'+x[1]+'</span></label>';}).join('')+'</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Export CSV',cls:'cta sm',onClick:function(el){var on=all('[data-kex]:checked',el).map(function(x){return x.dataset.kex;});if(!on.length)return err(el,'Pick at least one record.');
     var L=[['Record','Reference','Detail','Time (UTC)','By']];
     if(on.indexOf('rel')>-1)Q.forEach(function(f){(f.log||[]).forEach(function(x){L.push(['Release',f.ref+' '+f.from+'-'+f.to,x[1],dl(f.dep)+' '+x[0],x[2]]);});L.push(['Release state',f.ref,state(f).t,'','']);});
     if(on.indexOf('frat')>-1)Q.forEach(function(f){var r=fratOf(f);if(r)L.push(['FRAT',f.ref,r.score+' '+r.band+(r.note?' · '+r.note:''),r.at,crew(r.by).name]);});
     if(on.indexOf('loc')>-1)Q.forEach(function(f){L.push(['Flight following',f.ref,f.loc||'Not set','Overdue alert '+hm(Date.parse(f.arr)+15*6e4),'']);});
     if(on.indexOf('hz')>-1)HZ.forEach(function(h){L.push(['Hazard report',h.id,h.t+' · '+h.l+h.s+' · '+h.st+' · NTSB '+h.ntsb,h.filed,'']);});
     if(on.indexOf('ack')>-1)MAN.forEach(function(m){C.forEach(function(c){L.push(['Acknowledgment',m.t+' '+m.rev,c.name+': '+(m.ack[c.id]?'acknowledged '+m.ack[c.id]:'not acknowledged'),'','']);});});
     if(on.indexOf('perm')>-1)PERMITS.forEach(function(p){L.push(['Permit',p.ref,p.t+' · '+p.st+' · '+p.s,'','']);});
     var csv=L.map(function(r){return r.map(function(x){x=String(x);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}).join(',');}).join('\n'),a=document.createElement('a');
     a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='orby-compliance-audit-'+one('[data-ke1]',el).value+'-to-'+one('[data-ke2]',el).value+'.csv';document.body.appendChild(a);a.click();a.remove();toast('Audit export ready · '+(L.length-1)+' rows.');}}]});}
function sheet(title,sub,list,cb){var d=dialog({title:title,sub:sub,body:'<div class="fsheet">'+list.map(function(x){return '<button data-sa="'+x[0]+'">'+ic(x[1],18)+esc(x[2])+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();setTimeout(function(){cb(b.dataset.sa);},60);});}
function pageAct(k){if(k==='params')paramsDialog();else if(k==='export')exportDialog();else if(k==='file')fileDialog();else if(k==='permit')permitDialog();else if(k==='publish')publishDialog();else if(k==='amend')amendDialog();}

/* ---------- events ---------- */
function act(k,f){if(!f)return;if(k==='assign')assignDialog(f);else if(k==='override')overrideDialog(f);else if(k==='release'){if(state(f).k==='ready')releaseDialog(f);}else if(k==='frat')fratDialog(f);else if(k==='asknote')askNote(f);
  else if(k==='remind'){var w=f.fratReq||f.pic;toast('Reminded '+crew(w).name+' to enter the FRAT in the crew app.');}else if(k==='fleet')location.href='../fleet/index.html#'+f.reg;else if(k==='schedule')go('schedule#');}
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-kv]'))){setView(x.dataset.kv);return;}if((x=t.closest('[data-kgo]'))){setView(x.dataset.kgo);return;}
  if(t.closest('[data-kparams]')){paramsDialog();return;}if(t.closest('[data-kexport]')){exportDialog();return;}
  if(t.closest('[data-kpmore]')){sheet('Compliance','Records and settings',[['params','chart','FRAT parameters'],['export','download','Audit export'],['file','flag','File a hazard report'],['permit','pass','Add permit'],['publish','book','Publish manual revision'],['amend','doc','Request OpSpecs amendment']],pageAct);return;}
  if((x=t.closest('[data-kid]'))){select(x.dataset.kid);return;}if(t.closest('[data-kback]')){back();return;}
  if((x=t.closest('[data-ka]'))){act(x.dataset.ka,cur());return;}
  if((x=t.closest('[data-kfrat]'))){fratDialog(Q.find(function(f){return f.id===x.dataset.kfrat;}));return;}
  if(t.closest('[data-kpic]')){toast('The PIC enters the FRAT in the crew app. Completed FRATs show here as soon as they are submitted.');return;}
  if((x=t.closest('[data-kfol]'))){st.fol=x.dataset.kfol;history.replaceState(null,'','#'+(st.fol==='eapis'?'eapis':'following'));render();return;}
  if(t.closest('[data-kreq]')){go('requests#');return;}
  if(t.closest('[data-kpadd]')){permitDialog();return;}if((x=t.closest('[data-kpu]'))){permitDialog(PERMITS.find(function(p){return p.id===x.dataset.kpu;}));return;}
  if((x=t.closest('[data-khf]'))){st.hzf=x.dataset.khf;render();return;}if((x=t.closest('[data-khz]'))){reviewDialog(HZ.find(function(h){return h.id===x.dataset.khz;}));return;}
  if(t.closest('[data-kfile]')){fileDialog();return;}if(t.closest('[data-kaud]')){logDialog('aud');return;}if(t.closest('[data-kidl]')){logDialog('id');return;}
  if((x=t.closest('[data-kman]'))){manualDialog(MAN.find(function(m){return m.id===x.dataset.kman;}));return;}if(t.closest('[data-kpub]')){publishDialog();return;}if(t.closest('[data-kamd]')){amendDialog();return;}});
root.addEventListener('toggle',function(e){var d=e.target;if(d.matches&&d.matches('details[data-dx]')){st.dx[d.dataset.dx]=d.open;var s=one('.cgs',d);if(s)s.hidden=d.open;}},true);
root.addEventListener('input',function(e){if(e.target.matches('[data-ksearch]')){st.q=e.target.value;var b=one('[data-kls]',WS);if(b){var tmp=document.createElement('div');tmp.innerHTML=listHtml();b.innerHTML=one('[data-kls]',tmp).innerHTML;}}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim,.msheet'))return;if(pushed())back();});
addEventListener('resize',function(){document.body.classList.toggle('cpush',!!pushed());});
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toLowerCase();if(Q.find(function(f){return f.id===h;})){st.view='rel';st.sel=h;WS.classList.add('open');}else if(VH[h]){st.view=VH[h];if(h==='eapis')st.fol='eapis';if(h==='following')st.fol='follow';}
  if(st.view==='rel'&&!st.sel&&!NARROW.matches)st.sel=firstSel();render();}
window.addEventListener('hashchange',fromHash);fromHash();
})();
