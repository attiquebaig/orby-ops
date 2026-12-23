/* logbooks page */
(function(){
var root=document.querySelector('[data-lpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',arrow:'M5 12h14M13 6l6 6-6 6',
 left:'M15 18l-6-6 6-6',chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
 plane:'M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
 download:'M12 4v12M7 11l5 5 5-5M4 20h16',user:'M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
 users:'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8',
 book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',rules:'M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4',flag:'M5 21V4M5 4h11l-2 4 2 4H5',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 copy:'M9 9h11v11H9zM5 15H4V4h11v1',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',log:'M5 4h14v16H5zM9 8h6M9 12h6M9 16h4',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 send:'M4 12l16-8-6 16-2.5-6.5z',undo:'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)'),NARROW=matchMedia('(max-width:1100px)');
/*@@DATA@@*/
var ME={name:'Morgan Ellery'};
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var p2=function(n){return (n<10?'0':'')+n;};
var dl=function(iso){var d=new Date(iso+'T12:00:00Z');return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var CLK=0;var nowT=function(){CLK++;return 'Fri, Nov 6 · 08:'+p2(Math.min(59,1+CLK))+' UTC';};
var num=function(n,d){return Number(n).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});};
var hrs=function(n){return num(n,n%1?1:0);};
var ini=function(n){return n.split(/\s+/).map(function(x){return x.charAt(0);}).join('').slice(0,2).toUpperCase();};
var crew=function(id){return C.find(function(c){return c.id===id;});};
var first=function(id){var c=crew(id);return c?c.name.split(' ')[0]:'';};
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,btn){return '<div class="kempty">'+ic('book',22,1.6)+'<b>'+t+'</b><span>'+s+'</span>'+(btn||'')+'</div>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var plOf=function(id){return PL.find(function(p){return p.id===id;});};
var seatName=function(s){return s==='PIC'?'Pilot in command':'Second in command';};

/* ---------- flight times ---------- */
function rows(p){var h=p.h,o=p.o,me=[h.me[0]+o.t,h.me[1]+o.p],se=h.se,fw=[me[0]+se[0],me[1]+se[1]],all_=[fw[0]+h.he[0]+h.ot[0],fw[1]+h.he[1]+h.ot[1]];
  var n90=Math.round(o.d90*0.25),n12=Math.round(o.d12*0.25);
  return [
   {k:'me',t:'Multi-engine airplane',pic:me[1],tot:me[0],d90:o.l90,d12:o.l12,g90:o.d90,g12:o.d12},
   {k:'se',t:'Single-engine airplane',pic:se[1],tot:se[0],d90:0,d12:0,g90:0,g12:0},
   {k:'fw',t:'Total fixed-wing',pic:fw[1],tot:fw[0],d90:o.l90,d12:o.l12,g90:o.d90,g12:o.d12,sum:true},
   {k:'he',t:'Helicopter',pic:h.he[1],tot:h.he[0],d90:0,d12:0,g90:0,g12:0},
   {k:'ot',t:'Other category *',pic:h.ot[1],tot:h.ot[0],d90:0,d12:0,g90:0,g12:0},
   {k:'all',t:'Total all aircraft',pic:all_[1],tot:all_[0],d90:o.l90,d12:o.l12,g90:o.d90,g12:o.d12,sum:true,big:true},
   {k:'ins',t:'Instrument',pic:h.ins[1]+(crew(p.id).seat==='PIC'?o.i:0),tot:h.ins[0]+o.i,d90:Math.round(o.l90*0.9)/10,d12:Math.round(o.l12*0.9)/10,g90:null,g12:null},
   {k:'tu',t:'Turbine',pic:h.tu[1]+o.p,tot:h.tu[0]+o.t,d90:o.l90,d12:o.l12,g90:o.d90,g12:o.d12},
   {k:'ni',t:'Night',pic:h.ni[1]+(crew(p.id).seat==='PIC'?o.n:0),tot:h.ni[0]+o.n,d90:Math.round(o.l90*2.1)/10,d12:Math.round(o.l12*2.1)/10,g90:n90,g12:n12}];}
function tot(p){var r=rows(p),a=r[5];return {total:a.tot,pic:a.pic,type:p.h.ty+p.o.ty,l90:p.o.l90,l12:p.o.l12,ld90:p.o.d90,turb:r[7].tot};}

/* ---------- client audit minimums ---------- */
var REQ=[['total','Total'],['pic','PIC'],['type','In type'],['turb','Turbine']];
function applies(s,c){return s.seat==='Both'||s.seat===c.seat;}
function gaps(s,p){var t=tot(p);return REQ.filter(function(r){return s.min[r[0]]&&t[r[0]]<s.min[r[0]];}).map(function(r){return {k:r[0],t:r[1],need:s.min[r[0]],have:t[r[0]]};});}
function shortOf(p){var c=crew(p.id);return STD.filter(function(s){return applies(s,c)&&gaps(s,p).length;});}
function meeting(s){var l=PL.filter(function(p){return applies(s,crew(p.id));});return {n:l.filter(function(p){return !gaps(s,p).length;}).length,of:l.length};}
var KIND={'Insurance':'Blocks the assignment','Client audit':'Warns at assignment','Company':'Warns at assignment'};

/* ---------- state ---------- */
var st={view:'pilots',sel:null,q:'',per:'all',dx:{}};
var VIEWS=[['pilots','Pilot logbooks'],['logs','Aircraft flight logs'],['mins','Client audit minimums'],['disp','Disputes']];
var VH={pilots:'pilots',logbooks:'pilots',logs:'logs','flight-logs':'logs',minimums:'mins',mins:'mins',audits:'mins',disputes:'disp'};
var HV={pilots:'',logs:'flight-logs',mins:'minimums',disp:'disputes'};
var snap=function(){return JSON.stringify({PL:PL,LOGS:LOGS,STD:STD,DISP:DISP,LBLOG:LBLOG});};
var restore=function(s){var o=JSON.parse(s);[['PL',PL],['LOGS',LOGS],['STD',STD],['DISP',DISP],['LBLOG',LBLOG]].forEach(function(x){x[1].length=0;o[x[0]].forEach(function(y){x[1].push(y);});});render();};
var undoT=function(msg,k){toast(msg,{action:'Undo',onAction:function(){restore(k);}});};
var awaiting=function(){return LOGS.filter(function(l){return l.st==='await';});};
var WS=one('[data-lws]',root);
var pushed=function(){return st.view==='pilots'&&st.sel&&WS.classList.contains('open')&&NARROW.matches;};
var cur=function(){return plOf(st.sel);};

function renderStats(){var pic=PL.filter(function(p){return crew(p.id).seat==='PIC';}).length,sic=PL.length-pic,sh=PL.filter(function(p){return shortOf(p).length;}).length,aw=awaiting().length,ins=STD.filter(function(s){return s.kind==='Insurance';}).length;
  var tile=function(go,label,icon,cls,num_,suf,viz,note){return '<button class="kst '+cls+'" data-lgo="'+go+'"><span class="kst-h"><span>'+label+'</span><i aria-hidden="true">'+ic(icon,16,1.7)+'</i></span><span class="kst-n"><b>'+num_+'</b>'+(suf?'<em>'+suf+'</em>':'')+'</span>'+viz+'<small>'+note+'</small></button>';};
  (one('[data-lstats]',root)||{}).innerHTML=
   tile('pilots','Pilots','users','',PL.length,'','<span class="kst-bar"><i class="accent" style="flex:'+pic+'"></i><i style="flex:'+sic+'"></i></span>',pic+' PIC · '+sic+' SIC · logbooks kept in ORBY')
  +tile('mins','Audit minimums','rules','',STD.length,'','<span class="kst-bar">'+(STD.length?STD.map(function(s){return '<i class="'+(s.kind==='Insurance'?'warn':'ok')+'" style="flex:1"></i>';}).join(''):'<i style="flex:1"></i>')+'</span>',STD.length?(ins?ins+' insurance · ':'')+(STD.length-ins)+' client or company':'None set yet')
  +tile('pilots','Short of a minimum','warn',sh?'hb':'',sh,STD.length?'of '+PL.length:'','<span class="kst-bar">'+(sh?'<i class="warn" style="flex:'+sh+'"></i><i class="ok" style="flex:'+(PL.length-sh)+'"></i>':'<i style="flex:1"></i>')+'</span>',STD.length?(sh?'Pilots short for their seat':'Every pilot meets their seat minimums'):'Set a standard to check pilots against it')
  +tile('logs','Flight logs awaiting approval','log',aw?'ready':'',aw,'','<span class="kst-bar"><i class="'+(aw?'accent':'')+'" style="flex:1"></i></span>',aw?'One log per flight · a row per pilot in the export':'Every submitted log is reviewed');}
function renderViews(){one('[data-lviews]',root).innerHTML=VIEWS.map(function(v){var b=v[0]==='logs'?awaiting().length:(v[0]==='disp'?DISP.filter(function(d){return d.st==='open';}).length:0);
   return '<button role="tab" data-lv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b?' <b>'+b+'</b>':'')+'</button>';}).join('');
  var tb=one('[data-lviews]',root),sel=one('[aria-selected="true"]',tb);if(sel&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,sel.offsetLeft-(tb.clientWidth-sel.offsetWidth)/2);
  one('[data-lsw]',root).hidden=st.view!=='pilots';}

/* ---------- pilot list ---------- */
function visible(){var q=st.q.trim().toLowerCase();return PL.filter(function(p){if(!q)return true;var c=crew(p.id);return [c.name,c.role,c.seat,c.base].concat(c.types||[]).join(' ').toLowerCase().indexOf(q)>-1;});}
function auditPill(p){if(!STD.some(function(s){return applies(s,crew(p.id));}))return '';var s=shortOf(p);return s.length?' · <em class="lshort">Short of '+s.length+' minimum'+(s.length>1?'s':'')+'</em>':' · <em class="lmeets">Meets minimums</em>';}
function row(p){var c=crew(p.id),t=tot(p),aw=LOGS.some(function(l){return l.st==='await'&&l.crew.some(function(x){return x.id===p.id;});});
  return '<button class="fxr cxr krow lrow'+(p.id===st.sel?' sel':'')+'" data-lid="'+p.id+'" aria-current="'+(p.id===st.sel)+'"><span class="lav" aria-hidden="true">'+ini(c.name)+'</span>'
   +'<span class="frb"><span class="t"><b>'+esc(c.name)+'</b><span class="csub">'+c.seat+'</span></span><span class="l">'+esc(c.base+' · '+(c.types||[])[0])+auditPill(p)+(aw?' · <em class="lpend">Log to approve</em>':'')+'</span></span>'
   +'<span class="lnum"><b>'+hrs(t.total)+' h</b><small>'+hrs(t.l90)+' h · 90 days</small></span><span class="chev">'+ic('chev',16,2)+'</span></button>';}
function listHtml(){var v=visible(),h='';
  if(!v.length)h='<div class="fempty"><b>No pilots match</b><span>Nothing matches “'+esc(st.q)+'”. Try a name, base or aircraft type.</span></div>';
  else if(st.q)h=v.map(row).join('');
  else [['pic','Captains · PIC seat','PIC'],['sic','First officers · SIC seat','SIC']].forEach(function(g){var l=v.filter(function(p){return crew(p.id).seat===g[2];});if(!l.length)return;var k='lg-'+g[0],o=st.dx[k]!==undefined?st.dx[k]:true;
    h+='<details class="cgrp2" data-dx="'+k+'"'+(o?' open':'')+'><summary class="cgh"><span>'+g[1]+'</span><span class="cgn">'+l.length+'</span><i class="dxc" aria-hidden="true"></i></summary>'+l.map(row).join('')+'</details>';});
  return '<div class="flist clist"><div class="kqh"><b>Pilots</b><span>Total time · last 90 days</span></div><div class="fls" data-lls>'+h+'</div></div>';}

/* ---------- pilot detail ---------- */
function detHead(p){var c=crew(p.id);
  return '<div class="fapp"><button class="back" data-lback aria-label="Back to Logbooks">'+ic('left',20,2.2)+'Logbooks</button><span class="sp"></span></div>'
   +'<div class="fdh cdh kdh ldh"><span class="kic lic" aria-hidden="true">'+ini(c.name)+'</span><span class="tt"><h2>'+esc(c.name)+' '+pill(c.seat,'accent')+'</h2><p>'+esc(c.role)+' · base '+c.base+' · '+esc((c.types||[]).join(', '))+'</p></span>'
   +'<span class="acts"><button class="cta-soft sm" data-la="monthly">'+ic('cal',14)+'Monthly record</button><button class="cta-soft sm" data-la="csv">'+ic('download',14)+'Export CSV</button><button class="cta sm" data-la="hist">'+ic('edit',14)+'Edit historical times</button>'
   +'<button class="cta-soft sm lmore" data-lmorec aria-label="Logbook actions">'+ic('more',18,2.6)+'</button></span></div>';}
function timesCard(p){var r=rows(p),dash='<span class="lz">—</span>',f=function(v,d){return v===null?dash:(v?hrs(d?Math.round(v*10)/10:v):'<span class="lz">0</span>');};
  var head='<div class="lth"><span>Category</span><span>PIC</span><span>Total</span><span>90 days</span><span>12 months</span><span>Landings 90 d</span><span>Landings 12 m</span></div>';
  var tbl='<div class="ltbl" role="table" aria-label="Flight times">'+head+r.map(function(x){return '<div class="ltr'+(x.sum?' sum':'')+(x.big?' big':'')+'" role="row"><span role="rowheader">'+esc(x.t)+'</span><span>'+f(x.pic)+'</span><span><b>'+f(x.tot)+'</b></span><span>'+f(x.d90,1)+'</span><span>'+f(x.d12,1)+'</span><span>'+f(x.g90)+'</span><span>'+f(x.g12)+'</span></div>';}).join('')+'</div>';
  var per=st.per,seg='<div class="kseg sm lper" role="tablist" aria-label="Period">'+[['all','All time'],['90','90 days'],['12','12 months']].map(function(x){return '<button role="tab" data-lper="'+x[0]+'" aria-selected="'+(per===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';
  var ph='<div class="lph">'+seg+r.map(function(x){var main=per==='all'?x.tot:(per==='90'?x.d90:x.d12),sub=per==='all'?'PIC '+hrs(x.pic)+' h':((per==='90'?x.g90:x.g12)===null?'':((per==='90'?x.g90:x.g12)+' landings'));
    return '<div class="lpr'+(x.sum?' sum':'')+(x.big?' big':'')+'"><span>'+esc(x.t)+'</span><span class="v"><b>'+(main?hrs(Math.round(main*10)/10):'0')+' h</b>'+(sub&&main?'<small>'+sub+'</small>':'')+'</span></div>';}).join('')+'</div>';
  return '<div class="fcard full"><h3>Flight times<span class="lmeta">Updated '+esc(p.upd)+' · historical times as of '+esc(p.h.asOf)+'</span></h3>'+tbl+ph
   +'<p class="lfoot">Totals are the historical times plus every leg logged in ORBY. 90 days and 12 months come from logged legs only. * Other category: powered-lift, glider or lighter-than-air. Sample workspace figures.</p></div>';}
function minsCard(p){var c=crew(p.id),l=STD.filter(function(s){return applies(s,c);});
  var body=l.length?'<div class="kchks">'+l.map(function(s){var g=gaps(s,p);return '<div class="kchk'+(g.length?' held':'')+'"><span class="ci">'+ic(g.length?'warn':'ok',14,2.2)+'</span><span class="b"><b>'+esc(s.name)+'</b><small>'+esc(s.kind+' · '+s.by+' · '+KIND[s.kind])+'</small><small>'+(g.length?g.map(function(x){return '<span class="lgap">'+x.t+': '+hrs(x.have)+' of '+num(x.need)+' h · short '+hrs(Math.round((x.need-x.have)*10)/10)+' h</span>';}).join(''):'Meets every minimum')+'</small></span></div>';}).join('')+'</div>'
   :'<div class="lnone"><span>No client or insurer minimums are set for the '+c.seat+' seat.</span><button class="mlink" data-lgo2="addstd">'+ic('plus',13,2.2)+'Add a standard</button></div>';
  return '<div class="fcard"><h3>Client audit minimums<span class="lmeta">'+c.seat+' seat</span></h3>'+body+'</div>';}
function answer(p){var c=crew(p.id),t=tot(p);return c.name+' has '+hrs(t.total)+' hours total time, '+hrs(t.pic)+' as pilot in command and '+hrs(t.type)+' on the '+(c.types||[])[0]+', as of Fri, Nov 6, 2026.';}
function clientCard(p){var c=crew(p.id),cs=p.consent;
  var status=cs&&cs.st==='asked'?'Asked '+esc(cs.at)+' · waiting for '+esc(first(p.id))+' in the Crew App':(cs&&cs.st==='yes'?'Consent given in the Crew App':esc(first(p.id))+' hasn’t been asked yet');
  return '<div class="fcard"><h3>When a client asks</h3><p class="lq">“How many hours does the pilot have on this plane?”</p><div class="lans"><span>'+esc(answer(p))+'</span><button class="cta-soft sm" data-la="copy">'+ic('copy',14)+'Copy</button></div>'
   +'<div class="lcons"><span class="b"><b>Show this on the client’s trip page</b><small>Needs '+esc(first(p.id))+'’s consent in the Crew App. '+status+'.</small></span><button class="ftog" role="switch" aria-checked="'+(!!(cs&&cs.on))+'" aria-label="Show flight times on the client’s trip page"'+(cs&&cs.st==='yes'?'':' disabled')+' data-la="show"><i></i></button></div>'
   +(cs&&cs.st==='yes'?'':'<button class="cta-soft sm" data-la="consent"'+(cs&&cs.st==='asked'?' disabled':'')+'>'+ic('send',14)+(cs&&cs.st==='asked'?'Consent requested':'Ask for consent')+'</button>')+'</div>';}
function entryRow(l,id){var x=l.crew.find(function(y){return y.id===id;}),ac=acBy(l.reg);
  return '<button class="kprow lent" data-llog="'+l.id+'"><span class="kic sm" aria-hidden="true">'+ic('plane',16)+'</span><span class="b"><b>'+l.from+' → '+l.to+' <em>'+x.seat+'</em></b><small>'+dl(l.date)+' · '+l.ref+' · '+l.reg+(ac?' · '+esc(ac.model):'')+'</small></span><span class="ks"><b>'+hrs(l.block)+' h</b><small>'+(x.dl+x.nl?(x.dl?x.dl+' day ':'')+(x.nl?x.nl+' night ':'')+'landing'+(x.dl+x.nl>1?'s':''):'No landings')+'</small></span>'+logPill(l)+'</button>';}
function logPill(l){return l.st==='await'?pill('Awaiting approval','accent'):(l.st==='back'?pill('Sent back','warn'):pill('Approved','ok'));}
function entriesCard(p){var l=LOGS.filter(function(x){return x.crew.some(function(y){return y.id===p.id;});}).sort(function(a,b){return a.date<b.date?1:-1;});
  return '<div class="fcard full"><h3>Logbook entries<span class="lmeta">Latest legs logged in ORBY</span></h3>'+(l.length?'<div class="kprows">'+l.map(function(x){return entryRow(x,p.id);}).join('')+'</div><p class="lfoot">A leg counts toward the totals once ops approves its flight log.</p>':'<div class="lnone"><span>No legs logged since Sun, Nov 1. The totals include every earlier leg logged since '+esc(p.h.asOf===GOLIVE?'go-live on '+GOLIVE:p.h.asOf)+'.</span></div>')+'</div>';}
function detailHtml(){var p=cur();if(!p)return '<div class="fdet cdet">'+empty('Select a pilot','Choose a pilot to see their flight times, client minimums and logbook entries.')+'</div>';
  var c=crew(p.id),t=tot(p),an=st.anim;st.anim=false;
  var kts='<div class="cstats kts lts"><div><span>Total time</span><b>'+hrs(t.total)+' h</b><small>PIC '+hrs(t.pic)+' h</small></div><div><span>On main type</span><b>'+hrs(t.type)+' h</b><small>'+esc((c.types||[])[0])+'</small></div><div><span>Last 90 days</span><b>'+hrs(t.l90)+' h</b><small>'+t.ld90+' landings</small></div><div><span>Last 12 months</span><b>'+hrs(t.l12)+' h</b><small>Logged in ORBY</small></div></div>';
  return '<div class="fdet cdet kdet ldet'+(an?' anim':'')+'" data-ldet>'+detHead(p)+'<div class="fdb" data-ldb>'+kts+timesCard(p)+'<div class="kduo">'+minsCard(p)+clientCard(p)+'</div>'+entriesCard(p)+'</div></div>';}

/* ---------- other views ---------- */
function card(title,right,body,cls){return '<section class="kcard '+(cls||'')+'"><div class="kch"><h2>'+title+'</h2>'+(right||'')+'</div>'+body+'</section>';}
function logsHtml(){var aw=awaiting(),back=LOGS.filter(function(l){return l.st==='back';});
  var pend=aw.concat(back).map(function(l){var ac=acBy(l.reg);return '<div class="kprow lpl"><span class="kic sm" aria-hidden="true">'+ic('log',16)+'</span><span class="b"><b>'+l.from+' → '+l.to+' · '+l.reg+'</b><small>'+l.ref+' · '+dl(l.date)+' · '+(ac?esc(ac.model)+' · ':'')+'block '+hrs(l.block)+' h · '+l.crew.map(function(x){return esc(crew(x.id).name)+' ('+x.seat+')';}).join(', ')+'</small><small>'+(l.st==='back'?'Sent back '+esc(l.backAt)+': '+esc(l.backWhy):'Submitted '+esc(l.sub)+' by '+esc(crew(l.by).name))+'</small></span>'+logPill(l)+'<button class="'+(l.st==='await'?'cta':'cta-soft')+' sm" data-llog="'+l.id+'">'+(l.st==='await'?'Review':'View')+'</button></div>';}).join('');
  var acRows=(FL||[]).map(function(a){var l=LOGS.filter(function(x){return x.reg===a.reg;}),w=l.filter(function(x){return x.st==='await';}).length,last=l.slice().sort(function(x,y){return x.date<y.date?1:-1;})[0],bk=l.some(function(x){return x.st==='back';});
    return '<div class="ltr lac"><span class="lt"><b>'+a.reg+'</b><small>'+esc(a.model)+'</small></span><span class="lhide">'+esc(a.model)+'</span><span>'+(w?pill(w+' to approve','accent'):'<span class="lz">None</span>')+'</span><span>'+(bk?pill('Correction due','warn'):pill('Up to date','ok'))+'</span><span>'+(last?'<button class="mlink" data-llog="'+last.id+'">'+dl(last.date)+' · '+last.ref+'</button>':'<span class="lz">No legs flown since Nov 1</span>')+'</span></div>';}).join('');
  return '<div class="kpanes">'
   +card('Awaiting approval',pill(aw.length?aw.length+' to review':'All reviewed',aw.length?'accent':'ok'),'<p class="kp">The crew submit a flight log for every leg from the Crew App. It waits here until ops reviews it; approving adds the leg to each pilot’s logbook and the airframe and engine times in Maintenance.</p><div class="kprows">'+(pend||empty('Nothing to approve','Every submitted flight log has been reviewed.'))+'</div>')
   +card('Aircraft flight logs','','<p class="kp">An aircraft is up to date when every leg it has flown has a submitted log.</p><div class="ltbl lact"><div class="lth"><span>Tail</span><span class="lhide">Aircraft</span><span>Awaiting approval</span><span>Up to date?</span><span>Last log</span></div>'+acRows+'</div>')+'</div>';}
function minsHtml(){var add='<button class="cta sm" data-lstd>'+ic('plus',14,2.2)+'Add a standard</button>';
  var info='<p class="kp">Your clients’ and insurers’ standards, not FAA minimums. Insurance minimums apply to every trip and block an assignment that doesn’t meet them. Client audit and company minimums apply to the clients that require them and warn at assignment.</p>';
  var body=STD.length?'<div class="ltbl lstd"><div class="lth"><span>Standard</span><span>At assignment</span><span>Seat</span><span>Total</span><span>PIC</span><span>In type</span><span>Turbine</span><span>Pilots meeting it</span><span></span></div>'+STD.map(function(s){var m=meeting(s),v=function(k){return s.min[k]?num(s.min[k]):'<span class="lz">—</span>';};
      return '<div class="ltr"><span class="lt"><b>'+esc(s.name)+'</b><small>'+esc(s.kind)+' · '+esc(s.by)+'</small></span><span>'+(s.kind==='Insurance'?pill('Blocks','warn'):pill('Warns',''))+'</span><span>'+(s.seat==='Both'?'PIC and SIC':s.seat)+'</span><span data-l="Total">'+v('total')+'</span><span data-l="PIC">'+v('pic')+'</span><span data-l="In type">'+v('type')+'</span><span data-l="Turbine">'+v('turb')+'</span><span>'+pill(m.n+' of '+m.of,m.n===m.of?'ok':'warn')+'</span><span><button class="cta-soft sm" data-lstd="'+s.id+'">Edit</button></span></div>';}).join('')+'</div>'
    :empty('No minimums set yet','Add the hours your insurer or a client’s audit requires for each seat. ORBY checks every pilot against them here and when crew are assigned.','<button class="cta sm" data-lstd>'+ic('plus',14,2.2)+'Add a standard</button>');
  return '<div class="kpanes">'+card('Client audit minimums',STD.length?add:'',info+body)+'</div>';}
function dispHtml(){return '<div class="kpanes">'+card('Disputes','','<p class="kp">A pilot can dispute a logbook entry from the Crew App. It shows here so you can correct the entry or uphold it.</p>'+(DISP.length?'':empty('No disputes','No pilot has disputed a logbook entry.')))+'</div>';}

function render(){renderStats();renderViews();var a=one('[data-ldb]',WS),b=one('[data-lls]',WS),y=a?a.scrollTop:0,ly=b?b.scrollTop:0,same=WS.dataset.view===st.view+'|'+st.sel;
  WS.className='cws kws lws v-'+st.view+(st.view==='pilots'&&st.sel&&WS.classList.contains('open')?' open':'');
  WS.innerHTML=st.view==='pilots'?'<div class="cros">'+listHtml()+detailHtml()+'</div>':({logs:logsHtml,mins:minsHtml,disp:dispHtml}[st.view])();
  if(same){a=one('[data-ldb]',WS);b=one('[data-lls]',WS);if(a&&!PHONE.matches)a.scrollTop=y;if(b)b.scrollTop=ly;}WS.dataset.view=st.view+'|'+st.sel;
  document.body.classList.toggle('cpush',!!pushed());}
function select(id,push){st.sel=id;st.view='pilots';st.anim=push!==false&&NARROW.matches;if(push!==false)WS.classList.add('open');history.replaceState(null,'','#'+id);render();if(NARROW.matches&&push!==false)scrollTo({top:0});var d=one('[data-ldb]',WS);if(d)d.scrollTop=0;}
function back(){WS.classList.remove('open');history.replaceState(null,'',location.pathname);render();var r=one('[data-lid="'+st.sel+'"]',WS);if(r){r.focus({preventScroll:true});r.scrollIntoView({block:'center'});}}
function setView(v){st.view=v;WS.classList.remove('open');history.replaceState(null,'',HV[v]?'#'+HV[v]:location.pathname);if(v==='pilots'&&!st.sel&&!NARROW.matches)st.sel=PL[0].id;render();scrollTo({top:0});}

/* ---------- dialogs ---------- */
function logDialog(l){if(!l)return;var ac=acBy(l.reg),kv=function(a,b,c){return '<div><span>'+a+'</span><b>'+b+'</b>'+(c?'<small>'+c+'</small>':'')+'</div>';};
  var info=l.st==='await'?'<div class="kinfo">'+ic('log',16)+'<span>Approving adds '+hrs(l.block)+' h to '+l.crew.map(function(x){return esc(crew(x.id).name)+'’s';}).join(' and ')+' logbook, and '+hrs(l.air)+' h and 1 cycle to '+l.reg+'’s airframe. Maintenance reads the engine and APU figures from this log.</span></div>'
    :(l.st==='back'?'<div class="kinfo warn">'+ic('undo',16)+'<span>Sent back to '+esc(crew(l.by).name)+' '+esc(l.backAt)+': “'+esc(l.backWhy)+'”. Waiting for a corrected log from the Crew App.</span></div>':'<div class="kinfo">'+ic('ok',16)+'<span>Approved '+esc(l.okAt)+' by '+esc(l.okBy)+'. The leg is in each pilot’s logbook.</span></div>');
  var body=info+'<div class="kkv lkv">'+kv('Out',l.out+' UTC','')+kv('Off',l.off+' UTC','')+kv('On',l.on+' UTC','')+kv('In',l.inn+' UTC','')+kv('Block',hrs(l.block)+' h','Out to in')+kv('Flight',hrs(l.air)+' h','Off to on')+kv('Fuel out',l.fuel[0]+' lb','')+kv('Fuel in',l.fuel[1]+' lb','')+'</div>'
   +'<div class="dsec">Crew</div><div class="ltbl lcrew"><div class="lth"><span>Pilot</span><span>Seat</span><span>Block</span><span>Night</span><span>Instrument</span><span>Landings</span></div>'+l.crew.map(function(x){return '<div class="ltr"><span class="lt"><b>'+esc(crew(x.id).name)+'</b><small>'+(x.pf?'Pilot flying':'Pilot monitoring')+'</small></span><span>'+x.seat+'</span><span data-l="Block">'+hrs(l.block)+' h</span><span data-l="Night">'+hrs(x.night)+' h</span><span data-l="Instrument">'+hrs(x.ins)+' h</span><span data-l="Landings">'+(x.dl+x.nl?x.dl+' day · '+x.nl+' night':'None')+'</span></div>';}).join('')+'</div>'
   +'<div class="dsec">Engines and APU</div><div class="ltbl leng"><div class="lth"><span>Unit</span><span>Hours</span><span>Cycles</span></div>'+l.eng.map(function(e){return '<div class="ltr"><span>'+e[0]+'</span><span>+'+hrs(e[1])+' h</span><span>+'+e[2]+'</span></div>';}).join('')+'</div>'
   +'<div class="dsec">History</div><div class="llog">'+l.hist.map(function(h){return '<div><span>'+esc(h[0])+'</span><b>'+esc(h[1])+'</b><small>'+esc(h[2])+'</small></div>';}).join('')+'</div>';
  var acts=l.st==='await'?[{label:'Send back to crew',cls:'cta-soft sm',onClick:function(el,close){close();setTimeout(function(){sendBack(l);},60);return false;}},{label:'Approve',cls:'cta sm',onClick:function(){approve(l);}}]:[{label:'Close',cls:'cta-soft sm'}];
  dialog({wide:true,title:'Flight log · '+l.from+' → '+l.to,sub:l.ref+' · '+l.reg+(ac?' · '+ac.model:'')+' · '+dl(l.date)+' · '+l.what,body:body,actions:acts});}
function approve(l){var k=snap(),at=nowT();l.st='ok';l.okAt=at;l.okBy=ME.name;l.hist.push([at,'Approved',ME.name]);
  l.crew.forEach(function(x){var p=plOf(x.id),c=crew(x.id),ac=acBy(l.reg);if(!p)return;var o=p.o;o.t=Math.round((o.t+l.block)*10)/10;if(x.seat==='PIC')o.p=Math.round((o.p+l.block)*10)/10;o.n=Math.round((o.n+x.night)*10)/10;o.i=Math.round((o.i+x.ins)*10)/10;
    o.l90=Math.round((o.l90+l.block)*10)/10;o.l12=Math.round((o.l12+l.block)*10)/10;o.d90+=x.dl+x.nl;o.d12+=x.dl+x.nl;if(ac&&(c.types||[])[0]===ac.model)o.ty=Math.round((o.ty+l.block)*10)/10;p.upd=at;});
  LBLOG.push([at,'Flight log approved',l.ref,ME.name]);render();undoT('Approved the '+l.ref+' flight log. Added '+hrs(l.block)+' h to '+l.crew.map(function(x){return first(x.id);}).join(' and ')+'’s logbooks.',k);}
function sendBack(l){dialog({title:'Send back to '+crew(l.by).name,sub:l.ref+' · '+l.from+' → '+l.to+' · the pilot corrects it in the Crew App',body:'<label class="dlab">What needs correcting<textarea class="dfield" rows="3" data-lwhy placeholder="For example: the off time looks early"></textarea></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send back',cls:'cta sm',onClick:function(el){var w=one('[data-lwhy]',el).value.trim();if(!w)return err(el,'Say what needs correcting.');var k=snap(),at=nowT();l.st='back';l.backAt=at;l.backWhy=w;l.hist.push([at,'Sent back: '+w,ME.name]);render();undoT('Sent the '+l.ref+' flight log back to '+crew(l.by).name+'.',k);}}]});}
function stdDialog(s){var e=s||{kind:'Insurance',seat:'PIC',min:{}},f=function(lab,k){return '<label class="dlab">'+lab+'<input class="dfield" inputmode="numeric" data-lm="'+k+'" value="'+(e.min[k]||'')+'" placeholder="Hours"></label>';};
  var acts=[{label:'Cancel',cls:'cta-soft sm'}];if(s)acts.unshift({label:'Remove',cls:'danger sm',onClick:function(){var k=snap();STD.splice(STD.indexOf(s),1);render();undoT('Removed '+s.name+'.',k);}});
  acts.push({label:s?'Save standard':'Add standard',cls:'cta sm',onClick:function(el){var n=one('[data-ln]',el).value.trim(),by=one('[data-lby]',el).value.trim(),min={},bad=false;
    all('[data-lm]',el).forEach(function(i){var v=i.value.replace(/[, ]/g,'');if(v==='')return;if(!/^\d+(\.\d+)?$/.test(v))bad=true;else if(+v>0)min[i.dataset.lm]=+v;});
    if(!n)return err(el,'Name the standard.');if(!by)return err(el,'Say who requires it.');if(bad)return err(el,'Hours must be numbers.');if(!Object.keys(min).length)return err(el,'Set at least one minimum.');
    var k=snap(),x=s||{id:'std'+Date.now().toString(36)};x.name=n;x.by=by;x.kind=one('[data-lk]',el).value;x.seat=one('[data-ls]',el).value;x.min=min;if(!s)STD.push(x);render();var m=meeting(x);undoT((s?'Saved ':'Added ')+n+'. '+m.n+' of '+m.of+' pilots meet it.',k);}});
  dialog({title:s?'Edit standard':'Add a standard',sub:'Hours a client or insurer requires for a seat. Leave a box empty if it has no minimum.',
   body:'<div class="dgrid"><label class="dlab full">Standard<input class="dfield" data-ln value="'+esc(e.name||'')+'" placeholder="For example: Fleet insurance · Global 6000"></label>'
    +'<label class="dlab">Kind<select class="dfield" data-lk>'+opt(['Insurance','Client audit','Company'],e.kind)+'</select></label><label class="dlab">Seat<select class="dfield" data-ls>'+opt([['PIC','PIC'],['SIC','SIC'],['Both','PIC and SIC']],e.seat)+'</select></label>'
    +'<label class="dlab full">Required by<input class="dfield" data-lby value="'+esc(e.by||'')+'" placeholder="Insurer or client"></label>'+f('Total time (h)','total')+f('PIC (h)','pic')+f('In type (h)','type')+f('Turbine (h)','turb')+'</div><p class="dm">Insurance blocks an assignment that doesn’t meet it. Client audit and company minimums warn.</p><span class="derr"></span>',actions:acts});}
function histDialog(p){var c=crew(p.id),h=p.h,R=[['me','Multi-engine airplane'],['se','Single-engine airplane'],['he','Helicopter'],['ot','Other category'],['ins','Instrument'],['tu','Turbine'],['ni','Night']];
  var iso=function(s){var d=new Date(Date.parse(s.replace(/^[A-Za-z]+, /,'')+' 12:00 UTC'));return isNaN(d)?'':d.toISOString().slice(0,10);};
  dialog({wide:true,title:'Historical times · '+c.name,sub:'Hours before joining, from the pilot’s logbook or previous operator records. Legs they fly in ORBY add to these.',
   body:'<div class="dgrid"><label class="dlab">As of<input class="dfield" type="date" data-lasof value="'+iso(h.asOf)+'"></label><label class="dlab">Time on the '+esc((c.types||[])[0])+' (h)<input class="dfield" inputmode="decimal" data-lty value="'+h.ty+'"></label></div>'
    +'<div class="lhist"><div class="lth"><span>Category</span><span>Total (h)</span><span>PIC (h)</span></div>'+R.map(function(r){return '<div class="ltr"><span>'+r[1]+'</span><input class="dfield" inputmode="decimal" aria-label="'+r[1]+' total" data-lh="'+r[0]+'" data-i="0" value="'+h[r[0]][0]+'"><input class="dfield" inputmode="decimal" aria-label="'+r[1]+' PIC" data-lh="'+r[0]+'" data-i="1" value="'+h[r[0]][1]+'"></div>';}).join('')+'</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save historical times',cls:'cta sm',onClick:function(el){var nv={},bad='';
     all('[data-lh]',el).forEach(function(i){var v=i.value.replace(/[, ]/g,'');if(!/^\d+(\.\d+)?$/.test(v)){bad='Enter hours as numbers.';return;}(nv[i.dataset.lh]=nv[i.dataset.lh]||[0,0])[+i.dataset.i]=+v;});
     if(bad)return err(el,bad);for(var k in nv)if(nv[k][1]>nv[k][0])return err(el,'PIC can’t be more than the total for '+R.find(function(r){return r[0]===k;})[1].toLowerCase()+'.');
     var ty=one('[data-lty]',el).value.replace(/[, ]/g,'');if(!/^\d+(\.\d+)?$/.test(ty))return err(el,'Enter the time on type as a number.');var d=one('[data-lasof]',el).value;if(!d)return err(el,'Pick the as-of date.');
     var s=snap(),at=nowT();for(k in nv)h[k]=nv[k];h.ty=+ty;h.asOf=dl(d)+', '+d.slice(0,4);p.upd=at;LBLOG.push([at,'Historical times edited',c.name,ME.name]);render();undoT('Saved '+first(p.id)+'’s historical times. Totals updated.',s);}}]});}
function monthly(c){var cp=c.caps||{q:0};dialog({wide:true,title:'Monthly records · '+c.name,sub:'Flight and duty records kept for 135.63. Print or save as PDF.',
  body:'<div class="dgrid"><label class="dlab">Month<select class="dfield" data-mm>'+opt(['November 2026 (to date)','October 2026','September 2026'],'October 2026')+'</select></label></div><div class="doc"><div class="drow"><span><b style="font-size:15.5px">'+esc(c.name)+'</b><br><span class="dm">'+esc(c.role)+' · '+c.seat+' · base '+c.base+'</span></span><span class="dm">Example Air · Part 135</span></div><table><tbody>'
   +'<tr><td>Flight time (block)</td><td>'+num(cp.q*0.48,1)+' h</td></tr><tr><td>Duty periods</td><td>18</td></tr><tr><td>Longest duty period</td><td>12.6 h</td></tr><tr><td>Shortest rest before a duty</td><td>10.4 h</td></tr><tr><td>24 h rest periods</td><td>5</td></tr><tr><td>Landings (day / night)</td><td>21 / 6</td></tr>'
   +'<tr class="dtot"><td>Limits exceeded</td><td>None</td></tr></tbody></table><div class="dsec">Source</div><span class="dm">Movement times from the crew app and the flight log. Sample workspace figures.</span></div>',
  actions:[{label:'Close',cls:'cta-soft sm'},{label:'Print or save as PDF',cls:'cta sm',onClick:function(){document.body.classList.add('printing');setTimeout(function(){window.print();document.body.classList.remove('printing');},60);return false;}}]});}
var csvOf=function(L){return L.map(function(r){return r.map(function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',');}).join('\n');};
function save(name,L){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csvOf(L)],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);toast('Saved '+name+' ('+(L.length-1)+' rows).');}
function pilotCsv(p){var c=crew(p.id),L=[['Pilot','Category','PIC (h)','Total (h)','90 days (h)','12 months (h)','Landings 90 d','Landings 12 m']];rows(p).forEach(function(r){L.push([c.name,r.t.replace(' *',''),r.pic,r.tot,r.d90,r.d12,r.g90==null?'':r.g90,r.g12==null?'':r.g12]);});
  LOGS.filter(function(l){return l.st==='ok'&&l.crew.some(function(x){return x.id===p.id;});}).forEach(function(l){var x=l.crew.find(function(y){return y.id===p.id;});L.push([c.name,'Leg '+l.ref+' '+l.from+'-'+l.to+' '+l.date+' '+l.reg+' '+x.seat,x.seat==='PIC'?l.block:0,l.block,'','',x.dl+x.nl,'']);});
  save(c.name.toLowerCase().replace(/[^a-z]+/g,'-')+'-logbook.csv',L);}
function exportDialog(){dialog({title:'Export all',sub:'A CSV of the logbook records. One row per pilot per category, and a row per pilot for each flight log.',
   body:'<div class="kchkl">'+[['times','Pilot flight times',1],['logs','Flight logs (a row per pilot)',1],['std','Client audit minimums',1]].map(function(x){return '<label><input type="checkbox" data-lex="'+x[0]+'"'+(x[2]?' checked':'')+'><span>'+x[1]+'</span></label>';}).join('')+'</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Export CSV',cls:'cta sm',onClick:function(el){var on=all('[data-lex]:checked',el).map(function(x){return x.dataset.lex;});if(!on.length)return err(el,'Pick at least one record.');
     var L=[['Record','Pilot or tail','Detail','PIC (h)','Total (h)','90 days (h)','12 months (h)','Status']];
     if(on.indexOf('times')>-1)PL.forEach(function(p){var c=crew(p.id);rows(p).forEach(function(r){L.push(['Flight times',c.name,r.t.replace(' *',''),r.pic,r.tot,r.d90,r.d12,'Historical as of '+p.h.asOf]);});});
     if(on.indexOf('logs')>-1)LOGS.forEach(function(l){l.crew.forEach(function(x){L.push(['Flight log',crew(x.id).name,l.ref+' '+l.from+'-'+l.to+' '+l.date+' '+l.reg+' '+x.seat,x.seat==='PIC'?l.block:0,l.block,'','',{await:'Awaiting approval',ok:'Approved',back:'Sent back'}[l.st]]);});});
     if(on.indexOf('std')>-1)STD.forEach(function(s){var m=meeting(s);L.push(['Minimum',s.by,s.name+' · '+s.kind+' · '+s.seat+' · '+REQ.filter(function(r){return s.min[r[0]];}).map(function(r){return r[1]+' '+s.min[r[0]];}).join(' '),'','','','',m.n+' of '+m.of+' meet it']);});
     save('logbooks-2026-11-06.csv',L);}}]});}
function sheet(title,sub,list,cb){var d=dialog({title:title,sub:sub,body:'<div class="fsheet">'+list.map(function(x){return '<button data-sa="'+x[0]+'">'+ic(x[1],18)+esc(x[2])+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();setTimeout(function(){cb(b.dataset.sa);},60);});}
function act(k,p){if(!p)return;var c=crew(p.id);
  if(k==='monthly')monthly(c);else if(k==='csv')pilotCsv(p);else if(k==='hist')histDialog(p);
  else if(k==='copy'){var t=answer(p);try{navigator.clipboard.writeText(t).then(function(){toast('Copied the answer for '+first(p.id)+'.');},function(){toast('Copied the answer for '+first(p.id)+'.');});}catch(e){toast('Copied the answer for '+first(p.id)+'.');}}
  else if(k==='consent'){var s=snap();p.consent={st:'asked',at:nowT().replace(/^Fri, /,'Fri, ')};render();undoT('Asked '+first(p.id)+' in the Crew App to show flight times on client trip pages.',s);}
  else if(k==='show'){if(!(p.consent&&p.consent.st==='yes'))return;p.consent.on=!p.consent.on;render();}}

/* ---------- events ---------- */
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-lv]'))){setView(x.dataset.lv);return;}if((x=t.closest('[data-lgo]'))){setView(x.dataset.lgo);return;}
  if(t.closest('[data-lexport]')){exportDialog();return;}
  if(t.closest('[data-lpmore]')){sheet('Logbooks','Records',[['export','download','Export all'],['std','rules','Add a client audit standard']],function(k){if(k==='export')exportDialog();else stdDialog();});return;}
  if((x=t.closest('[data-lid]'))){select(x.dataset.lid);return;}if(t.closest('[data-lback]')){back();return;}
  if(t.closest('[data-lmorec]')){var p=cur();if(p)sheet(crew(p.id).name,'Logbook',[['hist','edit','Edit historical times'],['csv','download','Export CSV'],['monthly','cal','Monthly record']],function(k){act(k,cur());});return;}
  if((x=t.closest('[data-la]'))){if(!x.disabled)act(x.dataset.la,cur());return;}
  if((x=t.closest('[data-llog]'))){logDialog(LOGS.find(function(l){return l.id===x.dataset.llog;}));return;}
  if((x=t.closest('[data-lstd]'))){stdDialog(STD.find(function(s){return s.id===x.dataset.lstd;}));return;}
  if(t.closest('[data-lgo2]')){setView('mins');setTimeout(function(){stdDialog();},80);return;}
  if((x=t.closest('[data-lper]'))){st.per=x.dataset.lper;render();return;}});
root.addEventListener('toggle',function(e){var d=e.target;if(d.matches&&d.matches('details[data-dx]'))st.dx[d.dataset.dx]=d.open;},true);
root.addEventListener('input',function(e){if(e.target.matches('[data-lsearch]')){st.q=e.target.value;var b=one('[data-lls]',WS);if(b){var tmp=document.createElement('div');tmp.innerHTML=listHtml();b.innerHTML=one('[data-lls]',tmp).innerHTML;}}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim,.msheet'))return;if(pushed())back();});
addEventListener('resize',function(){document.body.classList.toggle('cpush',!!pushed());});
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toLowerCase(),lg=LOGS.find(function(l){return l.id===h||l.ref.toLowerCase()===h;});
  if(plOf(h)){st.view='pilots';st.sel=h;WS.classList.add('open');}else if(lg){st.view='logs';}else if(VH[h])st.view=VH[h];
  if(st.view==='pilots'&&!st.sel&&!NARROW.matches)st.sel=PL[0].id;render();if(lg)setTimeout(function(){logDialog(lg);},60);}
window.addEventListener('hashchange',fromHash);fromHash();
})();
