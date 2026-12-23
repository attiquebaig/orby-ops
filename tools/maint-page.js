/* maintenance page */
(function(){
var root=document.querySelector('[data-mpage2]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',arrow:'M5 12h14M13 6l6 6-6 6',
 left:'M15 18l-6-6 6-6',chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',wrench:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
 plane:'M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
 download:'M12 4v12M7 11l5 5 5-5M4 20h16',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
 list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',tag:'M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01',
 send:'M4 12l16-8-6 16-2.5-6.5z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',flag:'M5 21V4M5 4h11l-2 4 2 4H5',gauge:'M12 14l4-4M3.3 17a9 9 0 1 1 17.4 0'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)'),NARROW=matchMedia('(max-width:1100px)');
/*@@DATA@@*/
var ME={name:'Morgan Ellery'};
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var dl=function(iso){var d=new Date(iso+'T12:00:00Z');return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var TODAY='2026-11-06',days=function(a,b){return Math.round((new Date(b+'T12:00:00Z')-new Date(a+'T12:00:00Z'))/864e5);};
var addD=function(iso,n){var d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
var CLK=0,p2=function(n){return (n<10?'0':'')+n;},nowT=function(){CLK++;return 'Fri, Nov 6 · 08:'+p2(Math.min(59,1+CLK))+' UTC';};
var num=function(n,d){return Number(n).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,btn){return '<div class="kempty">'+ic('wrench',22,1.6)+'<b>'+t+'</b><span>'+s+'</span>'+(btn||'')+'</div>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var acBy=function(r){return FL.find(function(a){return a.reg===r;});};
var sqBy=function(id){return SQ.find(function(s){return s.id.toLowerCase()===String(id).toLowerCase();});};
var MODELS=FL.map(function(a){return a.model;}).filter(function(m,i,l){return l.indexOf(m)===i;});

/* ---------- airworthiness ---------- */
function status(reg){var a=acBy(reg),o=SQ.filter(function(s){return s.reg===reg;});
  if(o.some(function(s){return s.st==='open'&&s.aw;}))return ['Grounded','alert','Open airworthiness squawk with no disposition'];
  if(AD.some(function(d){return d.reg===reg&&adOverdue(d);}))return ['Grounded','alert','Overdue airworthiness directive'];
  if(o.some(function(s){return s.st==='deferred';}))return ['Airworthy · MEL deferral','warn','Flying under a deferral'];
  if(a&&a.prog==='Not set')return ['Program not set','warn','Set an inspection program before the first release'];
  return ['Airworthy','ok',''];}
function adOverdue(d){return d.st==='Open'&&((d.dueH&&acBy(d.reg).hours>=d.dueH)||(d.dueD&&d.dueD<=TODAY));}
function stPill(s){return s.st==='open'?(s.aw?pill('Grounding','alert'):pill('Open','warn')):s.st==='deferred'?pill('MEL deferred','warn'):pill('Closed','ok');}
function dueSoon(d){return !d.kind&&((d.unit==='h'&&d.left<=50)||(d.unit==='d'&&d.left<=30));}

/* ---------- state ---------- */
var st={view:'sq',sel:null,q:'',filter:'all',reg:FL[0].reg,model:'Gulfstream G550',dx:{}};
var VIEWS=[['sq','Squawks'],['due','Inspections due'],['rec','Aircraft records'],['mel','MEL library'],['sdr','Service difficulty reports']];
var VH={squawks:'sq',due:'due',inspections:'due',records:'rec',mel:'mel',sdr:'sdr'},HV={sq:'',due:'inspections',rec:'records',mel:'mel',sdr:'sdr'};
var snap=function(){return JSON.stringify({SQ:SQ,DUE:DUE,AD:AD,SDR:SDR,COMP:COMP,MEL:MEL,FL:FL.map(function(a){return {reg:a.reg,prog:a.prog};})});};
var restore=function(s){var o=JSON.parse(s);[['SQ',SQ],['DUE',DUE],['AD',AD],['SDR',SDR],['COMP',COMP]].forEach(function(x){x[1].length=0;o[x[0]].forEach(function(y){x[1].push(y);});});
  Object.keys(MEL).forEach(function(k){delete MEL[k];});Object.keys(o.MEL).forEach(function(k){MEL[k]=o.MEL[k];});o.FL.forEach(function(x){acBy(x.reg).prog=x.prog;});render();};
var undoT=function(msg,k){toast(msg,{action:'Undo',onAction:function(){restore(k);}});};
var WS=one('[data-mws]',root);
var pushed=function(){return st.view==='sq'&&st.sel&&WS.classList.contains('open')&&NARROW.matches;};
var cur=function(){return sqBy(st.sel);};

function renderStats(){var op=SQ.filter(function(s){return s.st==='open';}),gr=op.filter(function(s){return s.aw;}).length,df=SQ.filter(function(s){return s.st==='deferred';}),tr=DUE.filter(function(d){return !d.kind;}),soon=tr.filter(dueSoon),ov=AD.filter(adOverdue).length;
  var tile=function(go,label,icon,cls,n,suf,viz,note){return '<button class="kst '+cls+'" data-mgo="'+go+'"><span class="kst-h"><span>'+label+'</span><i aria-hidden="true">'+ic(icon,16,1.7)+'</i></span><span class="kst-n"><b>'+n+'</b>'+(suf?'<em>'+suf+'</em>':'')+'</span>'+viz+'<small>'+note+'</small></button>';};
  var nx=df.slice().sort(function(a,b){return a.disp.exp<b.disp.exp?-1:1;})[0];
  (one('[data-mstats]',root)||{}).innerHTML=
   tile('sq','Open squawks','warn',gr?'hb':'',op.length,'','<span class="kst-bar">'+(op.length?op.map(function(s){return '<i class="'+(s.aw?'alert':'warn')+'" style="flex:1"></i>';}).join(''):'<i class="ok" style="flex:1"></i>')+'</span>',gr?gr+' grounding · no disposition':(op.length?'None affect airworthiness':'Nothing open'))
  +tile('sq','MEL deferrals','tag','',df.length,'','<span class="kst-bar">'+(df.length?'<i class="warn" style="flex:1"></i>':'<i style="flex:1"></i>')+'</span>',nx?nx.reg+' · expires '+dl(nx.disp.exp)+' ('+days(TODAY,nx.disp.exp)+' days)':'No open deferrals')
  +tile('due','Due within 30 days or 50 h','clock',soon.length?'ready':'',soon.length,'of '+tr.length,'<span class="kst-bar"><i class="accent" style="flex:'+(soon.length||0.001)+'"></i><i style="flex:'+(tr.length-soon.length||0.001)+'"></i></span>','Tracked inspections and items')
  +tile('rec','Overdue ADs','shield',ov?'hb':'',ov,'','<span class="kst-bar"><i class="'+(ov?'alert':'ok')+'" style="flex:1"></i></span>',ov?'Fails the aircraft check on every release':(AD.length?AD.length+' tracked · none overdue':'None tracked yet'));}
function renderViews(){one('[data-mviews]',root).innerHTML=VIEWS.map(function(v){var b=v[0]==='sq'?SQ.filter(function(s){return s.st==='open';}).length:(v[0]==='due'?DUE.filter(function(d){return dueSoon(d)||d.kind;}).length:(v[0]==='sdr'?SDR.filter(function(s){return s.st!=='Filed';}).length:0));
   return '<button role="tab" data-mv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b?' <b>'+b+'</b>':'')+'</button>';}).join('');
  var tb=one('[data-mviews]',root),s=one('[aria-selected="true"]',tb);if(s&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,s.offsetLeft-(tb.clientWidth-s.offsetWidth)/2);
  one('[data-msw]',root).hidden=st.view!=='sq';}

/* ---------- squawk list ---------- */
var FILT=[['all','All'],['open','Open'],['deferred','Deferred'],['grounding','Grounding'],['closed','Closed']];
function visible(){var q=st.q.trim().toLowerCase();return SQ.filter(function(s){if(st.filter==='grounding'&&!(s.st==='open'&&s.aw))return false;if(['open','deferred','closed'].indexOf(st.filter)>-1&&s.st!==st.filter)return false;
  if(!q)return true;var a=acBy(s.reg)||{};return [s.id,s.reg,a.model,s.text,s.ata,s.by].join(' ').toLowerCase().indexOf(q)>-1;});}
function row(s){var a=acBy(s.reg)||{};return '<button class="fxr cxr krow mrow2'+(s.id===st.sel?' sel':'')+'" data-mid="'+s.id+'" aria-current="'+(s.id===st.sel)+'"><span class="kic sm '+(s.st==='open'&&s.aw?'al':'')+'" aria-hidden="true">'+ic(s.st==='closed'?'ok':(s.st==='deferred'?'tag':'warn'),16)+'</span>'
  +'<span class="frb"><span class="t"><b>'+esc(s.reg)+'</b><span class="csub">'+esc(s.id)+'</span>'+stPill(s)+'</span><span class="l">'+esc(s.text)+(s.ata?' · '+esc(s.ata):'')+'</span></span><span class="chev">'+ic('chev',16,2)+'</span></button>';}
function listHtml(){var v=visible(),h='';
  if(!v.length)h='<div class="fempty"><b>No squawks here</b><span>'+(st.q?'Nothing matches “'+esc(st.q)+'”.':'Nothing in this filter.')+'</span></div>';
  else [['open','Open','open'],['deferred','Deferred under MEL','deferred'],['closed','Closed','closed']].forEach(function(g){var l=v.filter(function(s){return s.st===g[2];}).sort(function(a,b){return (b.aw?1:0)-(a.aw?1:0);});if(!l.length)return;var k='mg-'+g[0],o=st.dx[k]!==undefined?st.dx[k]:g[0]!=='closed';
    h+='<details class="cgrp2" data-dx="'+k+'"'+(o?' open':'')+'><summary class="cgh"><span>'+g[1]+'</span><span class="cgn">'+l.length+'</span><i class="dxc" aria-hidden="true"></i></summary>'+l.map(row).join('')+'</details>';});
  return '<div class="flist clist"><div class="kqh mfilt" role="tablist" aria-label="Filter squawks">'+FILT.map(function(f){return '<button role="tab" data-mf="'+f[0]+'" aria-selected="'+(st.filter===f[0])+'">'+f[1]+'</button>';}).join('')+'</div><div class="fls" data-mls>'+h+'</div></div>';}

/* ---------- squawk detail ---------- */
function detHead(s){var a=acBy(s.reg)||{},S=status(s.reg);
  return '<div class="fapp"><button class="back" data-mback aria-label="Back to Maintenance">'+ic('left',20,2.2)+'Maintenance</button><span class="sp"></span></div>'
   +'<div class="fdh cdh kdh"><span class="kic '+(s.st==='open'&&s.aw?'al':'')+'" aria-hidden="true">'+ic('wrench',20)+'</span><span class="tt"><h2>'+esc(s.text)+' '+stPill(s)+'</h2><p>'+esc(s.id+' · '+s.reg+' · '+(a.model||'')+(s.ata?' · '+s.ata:''))+'</p></span>'
   +'<span class="acts"><button class="cta-soft sm" data-ma="hist">'+ic('clock',14)+'History</button>'+(s.st!=='closed'?'<button class="cta sm" data-ma="'+(s.st==='open'?'disp':'rts')+'">'+(s.st==='open'?'Record disposition':'Correct and return to service')+'</button>':'')
   +'<button class="cta-soft sm mxmore" data-mmorec aria-label="Squawk actions">'+ic('more',18,2.6)+'</button></span></div>';}
function detailHtml(){var s=cur();if(!s)return '<div class="fdet cdet">'+empty('Select a squawk','Choose a squawk to see its disposition, deferral and airworthiness effect.')+'</div>';
  var a=acBy(s.reg)||{},S=status(s.reg),d=s.disp,an=st.anim;st.anim=false;
  var banner=s.st==='open'&&s.aw?'<div class="kban al">'+ic('warn',18,2)+'<span><b>'+s.reg+' is grounded</b><small>An open squawk that affects airworthiness and has no disposition. Dispatch can’t release this aircraft until it is deferred under the MEL or corrected and returned to service.</small></span></div>'
    :(s.st==='deferred'?'<div class="kban warn">'+ic('tag',18,2)+'<span><b>Flying under MEL '+esc(d.item)+' · category '+d.cat+'</b><small>Expires '+dl(d.exp)+' ('+days(TODAY,d.exp)+' days left). Placard '+(d.placard?'installed':'not confirmed')+'. Dispatch sees the deferral on every release.</small></span></div>'
    :'<div class="kban ok">'+ic('ok',18,2)+'<span><b>Closed</b><small>'+(d&&d.kind==='fix'?'Corrected and returned to service '+esc(d.at)+' · '+esc(d.by):(d&&d.kind==='na'?'Not an airworthiness item · '+esc(d.by)+' · '+esc(d.at):''))+'</small></span></div>');
  var kv=function(k,v){return '<div><span>'+k+'</span><b>'+v+'</b></div>';};
  var facts='<div class="kkv mkv">'+kv('Aircraft',esc(s.reg)+' · '+esc(a.model||''))+kv('Status',pill(S[0],S[1]))+kv('Found during',esc(s.found))+kv('Where',esc(s.where||'—'))+kv('Reported by',esc(s.by))+kv('Opened',esc(s.opened))+kv('Affects airworthiness',s.aw?'Yes':'No')+kv('SDR (135.415)',s.sdr?(SDR.some(function(x){return x.sq===s.id&&x.st==='Filed';})?'Filed':'Reportable · due within 96 h'):'Not reportable')+'</div>';
  var disp='<div class="fcard"><h3>Disposition</h3>'+(d?(d.kind==='mel'?'<div class="mdisp"><b>MEL deferred · '+esc(d.item)+' · category '+d.cat+'</b><span>Found '+dl(d.from)+' · expires '+dl(d.exp)+' · '+MELDAYS[d.cat]+' calendar days, excluding the day found</span><span>Signed '+esc(d.at)+' · '+esc(d.by)+(d.cert?' · certificate '+esc(d.cert):'')+'</span></div>':
      d.kind==='fix'?'<div class="mdisp"><b>Corrected · returned to service</b><span>'+esc(d.action)+'</span><span>Signed '+esc(d.at)+' · '+esc(d.by)+(d.cert?' · certificate '+esc(d.cert):'')+'</span></div>':'<div class="mdisp"><b>Not an airworthiness item</b><span>'+esc(d.why||'')+'</span><span>Signed '+esc(d.at)+' · '+esc(d.by)+'</span></div>')
    :'<p class="kp">No disposition yet. A certificated person records one of: deferral under the MEL, correction and return to service, or not an airworthiness item.</p>'+(s.rtsReq?'<p class="kp"><b>Return to service requested</b> '+esc(s.rtsReq)+'</p>':''))
    +(s.st==='open'?'<div class="macts"><button class="cta sm" data-ma="defer">'+ic('tag',14)+'Defer under MEL</button><button class="cta-soft sm" data-ma="rts">'+ic('ok',14)+'Correct and return to service</button>'+(s.aw?'<button class="cta-soft sm" data-ma="na">Not an airworthiness item</button>':'')+'</div>':'')
    +(s.st==='deferred'?'<div class="macts"><button class="cta sm" data-ma="rts">'+ic('ok',14)+'Correct and return to service</button></div>':'')+'</div>';
  var sdr=s.sdr&&!SDR.some(function(x){return x.sq===s.id&&x.st==='Filed';})?'<div class="fcard"><h3>Service difficulty report</h3><p class="kp">Reportable under 135.415. File it with the FAA within 96 hours of finding it.</p><div class="macts"><button class="cta-soft sm" data-ma="sdr">'+ic('send',14)+'File SDR</button></div></div>':'';
  var note=s.note?'<p class="kp mnote">'+ic('cal',14)+esc(s.note)+'</p>':'';
  return '<div class="fdet cdet kdet mxdet'+(an?' anim':'')+'" data-mdet>'+detHead(s)+'<div class="fdb" data-mdb>'+banner+facts+note+disp+sdr+'</div></div>';}

/* ---------- other views ---------- */
function card(title,right,body){return '<section class="kcard"><div class="kch"><h2>'+title+'</h2>'+(right||'')+'</div>'+body+'</section>';}
function dueHtml(){var rows=DUE.slice().sort(function(a,b){return (a.kind?1:0)-(b.kind?1:0)||(a.unit===b.unit?a.left-b.left:(a.unit==='h'?-1:1));}).map(function(d){var a=acBy(d.reg)||{},soon=dueSoon(d);
    var act=d.kind==='review'?'<button class="cta-soft sm" data-mdue="'+d.id+'" data-k="review">Review figures</button>':(d.kind==='prog'?'<button class="cta sm" data-mdue="'+d.id+'" data-k="prog">Set program</button>':(d.booked?'<button class="cta-soft sm" data-mdue="'+d.id+'" data-k="sched">Open in Schedule</button>':'<button class="cta-soft sm" data-mdue="'+d.id+'" data-k="done">Mark complete</button>'));
    var rem=d.kind?pill(d.kind==='prog'?'Blocks release':'To review',d.kind==='prog'?'warn':'accent'):'<span class="mrem'+(soon?' soon':'')+'"><b>'+d.left+(d.unit==='h'?' h':' days')+'</b><i><em style="width:'+(d.used||0)+'%"></em></i></span>';
    return '<div class="ltr mdue"><span class="lt"><b>'+d.reg+'</b><small>'+esc(a.model||'')+'</small></span><span class="lt"><b>'+esc(d.t)+'</b><small>'+esc(d.prog)+'</small></span><span class="mdd">'+esc(d.due)+'</span><span>'+rem+'</span><span class="mra">'+act+'</span></div>';}).join('');
  return '<div class="kpanes">'+card('Inspections and maintenance due','<button class="cta-soft sm" data-mtrack>'+ic('plus',14,2.2)+'Track item</button>','<p class="kp">Items from each aircraft’s inspection program (135.419). Hours and cycles come from the airframe baseline plus every logged leg.</p><div class="ltbl mduet"><div class="lth"><span>Aircraft</span><span>Item</span><span>Due</span><span>Remaining</span><span></span></div>'+rows+'</div>')
   +card('Tracking partners','','<div class="kprows"><div class="kprow"><span class="kic sm" aria-hidden="true">'+ic('gauge',16)+'</span><span class="b"><b>CAMP Systems</b><small>Not connected · items are tracked in ORBY</small></span><button class="cta-soft sm" data-mgoto="settings#int">Connect</button></div></div>')+'</div>';}
function recHtml(){var a=acBy(st.reg),S=status(a.reg),comp=a.eng.map(function(e){return [e.pos,e.model,e.hours,e.cycles];}).concat(a.apu?[['APU',a.apu.model,a.apu.hours,'—']]:[]).concat(COMP.filter(function(c){return c.reg===a.reg;}).map(function(c){return [c.pos,c.model,c.hours,c.cycles,c.sn];}));
  var ads=AD.filter(function(d){return d.reg===a.reg;}),lg=ENGLOG.filter(function(l){return l.reg===a.reg;});
  var pick='<label class="dlab mpick">Aircraft<select class="dfield" data-mreg>'+opt(FL.map(function(x){return [x.reg,x.reg+' · '+x.model];}),a.reg)+'</select></label>';
  var kv=function(k,v){return '<div><span>'+k+'</span><b>'+v+'</b></div>';};
  return '<div class="kpanes">'+card(a.reg+' · '+esc(a.model),pick,'<div class="kkv mkv">'+kv('Status',pill(S[0],S[1]))+kv('Airframe hours',num(a.hours,1)+' h')+kv('Cycles',num(a.cycles))+kv('Inspection program',esc(a.prog)+(a.prog==='Not set'?' <button class="mlink" data-mprog="'+a.reg+'">Set program</button>':''))+'</div>')
   +card('Components','<button class="cta-soft sm" data-mcomp>'+ic('plus',14,2.2)+'Add component</button>','<div class="ltbl mxcomp"><div class="lth"><span>Position</span><span>Model</span><span>Hours</span><span>Cycles</span></div>'+comp.map(function(c){return '<div class="ltr"><span><b>'+esc(c[0])+'</b></span><span>'+esc(c[1])+(c[4]?' · S/N '+esc(c[4]):'')+'</span><span data-l="Hours">'+num(c[2],1)+' h</span><span data-l="Cycles">'+(c[3]==='—'?'—':num(c[3]))+'</span></div>';}).join('')+'</div><p class="lfoot">Component times are summed from the engine and APU rows on each approved flight log.</p>')
   +card('Airworthiness directives and service bulletins','<button class="cta-soft sm" data-mad>'+ic('plus',14,2.2)+'Add AD or SB</button>',ads.length?'<div class="ltbl mads"><div class="lth"><span>Number</span><span>Subject</span><span>Compliance</span><span>Next due</span><span>Status</span></div>'+ads.map(function(d){var ov=adOverdue(d);return '<div class="ltr"><span><b>'+esc(d.no)+'</b><small class="lz"> '+d.type+'</small></span><span>'+esc(d.title)+'</span><span>'+esc(d.method)+'</span><span>'+(d.dueH?num(d.dueH,1)+' h':'')+(d.dueD?dl(d.dueD):'')+(!d.dueH&&!d.dueD?'—':'')+'</span><span>'+(ov?pill('Overdue','alert'):pill(d.st,d.st==='Complied'?'ok':'warn'))+(d.st==='Open'?' <button class="mlink" data-madc="'+d.id+'">Record compliance</button>':'')+'</span></div>';}).join('')+'</div>'
     :'<p class="kp">No ADs or service bulletins tracked for '+a.reg+' yet. An overdue AD fails the aircraft check on every release.</p>')
   +card('Engine and APU log','','<p class="kp">One row per engine and APU on each leg’s flight log.</p>'+(lg.length?lg.map(function(l){return '<div class="kprow"><span class="kic sm" aria-hidden="true">'+ic('plane',16)+'</span><span class="b"><b>'+l.from+' → '+l.to+' · '+l.ref+'</b><small>'+dl(l.date)+' · '+l.rows.map(function(r){return r[0]+' +'+r[1]+' h, +'+r[2]+' cycle';}).join(' · ')+'</small><small>'+esc(l.st)+'</small></span><button class="cta-soft sm" data-mgoto="'+l.link+'">Open</button></div>';}).join(''):'<p class="kp lz">No legs logged since Sun, Nov 1.</p>'))+'</div>';}
function melHtml(){var l=MEL[st.model]||[],pick='<label class="dlab mpick">Model<select class="dfield" data-mmodel>'+opt(MODELS,st.model)+'</select></label>';
  return '<div class="kpanes">'+card('MEL library',pick,'<p class="kp">Your minimum equipment list by model, under OpSpec D095. Repair intervals: category B 3, C 10 and D 120 calendar days, not counting the day found.</p>'
   +(l.length?'<div class="ltbl mmel"><div class="lth"><span>Item</span><span>System</span><span>Category</span><span>Repair interval</span><span>Procedures</span><span>Placard</span><span>Limitations</span></div>'+l.map(function(m){return '<div class="ltr"><span><b>'+esc(m.item)+'</b></span><span>'+esc(m.sys)+'</span><span data-l="Category">'+m.cat+'</span><span data-l="Interval">'+(MELDAYS[m.cat]?MELDAYS[m.cat]+' days':'As stated')+'</span><span data-l="Procedures">'+esc(m.proc||'—')+'</span><span data-l="Placard">'+(m.placard?'Required':'No')+'</span><span>'+esc(m.lim||'')+'</span></div>';}).join('')+'</div>':empty('MEL not loaded for the '+esc(st.model),'Nothing on this model can be deferred until its MEL items are added.',''))
   +'<div class="macts"><button class="cta-soft sm" data-mmeladd>'+ic('plus',14,2.2)+'Add MEL item</button></div>')+'</div>';}
function sdrHtml(){return '<div class="kpanes">'+card('Service difficulty reports','','<p class="kp">Failures and malfunctions listed in 135.415 go to the FAA within 96 hours. Mark a squawk as reportable and file it from the squawk.</p>'
  +(SDR.length?'<div class="ltbl msdr"><div class="lth"><span>Aircraft</span><span>Finding</span><span>Found</span><span>Due to FAA</span><span>Status</span></div>'+SDR.map(function(x){return '<div class="ltr"><span><b>'+x.reg+'</b></span><span>'+esc(x.finding)+'</span><span>'+esc(x.found)+'</span><span>'+esc(x.due)+'</span><span>'+pill(x.st+(x.no?' · '+x.no:''),x.st==='Filed'?'ok':'warn')+'</span></div>';}).join('')+'</div>':empty('No reports','No squawk has been marked reportable.')))+'</div>';}

function render(){renderStats();renderViews();var a=one('[data-mdb]',WS),y=a?a.scrollTop:0;
  WS.className='cws kws mxws v-'+st.view+(st.view==='sq'&&st.sel&&WS.classList.contains('open')?' open':'');
  WS.innerHTML=st.view==='sq'?'<div class="cros">'+listHtml()+detailHtml()+'</div>':({due:dueHtml,rec:recHtml,mel:melHtml,sdr:sdrHtml}[st.view])();
  a=one('[data-mdb]',WS);if(a&&!PHONE.matches)a.scrollTop=y;document.body.classList.toggle('cpush',!!pushed());}
function select(id){st.sel=id;st.view='sq';st.anim=NARROW.matches;WS.classList.add('open');history.replaceState(null,'','#'+id.toLowerCase());render();if(NARROW.matches)scrollTo({top:0});}
function back(){WS.classList.remove('open');history.replaceState(null,'',location.pathname);render();var r=one('[data-mid="'+st.sel+'"]',WS);if(r){r.focus({preventScroll:true});r.scrollIntoView({block:'center'});}}
function setView(v){st.view=v;WS.classList.remove('open');history.replaceState(null,'',HV[v]?'#'+HV[v]:location.pathname);if(v==='sq'&&!st.sel&&!NARROW.matches)st.sel=SQ[0].id;render();scrollTo({top:0});}

/* ---------- dialogs ---------- */
var signFields='<div class="dgrid"><label class="dlab">Signed by<input class="dfield" data-mby placeholder="Certificated mechanic or repair station"></label><label class="dlab">Certificate number<input class="dfield" data-mcert placeholder="A&amp;P, IA or repair station no."></label></div>';
function signed(el){var by=one('[data-mby]',el).value.trim(),c=one('[data-mcert]',el).value.trim();if(!by)return err(el,'Add who signed it.')||null;if(!c)return err(el,'Add their certificate number.')||null;return {by:by,cert:c};}
function logSquawk(reg){var acs=FL.map(function(a){return [a.reg,a.reg+' · '+a.model];});
  dialog({title:'Log a squawk',sub:'Maintenance decides airworthiness. Dispatch reads open squawks before every release.',
   body:'<div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-nr>'+opt(acs,reg||'')+'</select></label><label class="dlab">Found during<select class="dfield" data-nf>'+opt(['Preflight','In flight','Post-flight','Maintenance','Cleaning or ground handling'],'Preflight')+'</select></label></div>'
    +'<label class="dlab">What is wrong<textarea class="dfield" rows="3" data-nt placeholder="What the crew or ground team saw"></textarea></label>'
    +'<div class="dgrid"><label class="dlab">ATA chapter <span class="lz">(optional)</span><input class="dfield" data-na placeholder="ATA 32"></label><label class="dlab">Where <span class="lz">(optional)</span><input class="dfield" data-nw placeholder="Left main gear, cabin…"></label><label class="dlab">Reported by<input class="dfield" data-nb value="'+ME.name+'"></label></div>'
    +'<div class="mtogs"><label><input type="checkbox" data-naw checked><span><b>Affects airworthiness</b><small>With no disposition the aircraft is grounded until it is returned to service</small></span></label><label><input type="checkbox" data-nsdr><span><b>Reportable under 135.415</b><small>A service difficulty report is due within 96 hours</small></span></label><label><input type="checkbox" data-nmi><span><b>Mechanical interruption</b><small>Counted in the 135.417 monthly summary</small></span></label></div>'
    +'<p class="dm">Deferrals and returns to service are signed by a certificated person.</p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Log squawk',cls:'cta sm',onClick:function(el){var t=one('[data-nt]',el).value.trim();if(t.length<6)return err(el,'Describe what is wrong.');
     var k=snap(),at=nowT(),r=one('[data-nr]',el).value,ata=one('[data-na]',el).value.trim(),aw=one('[data-naw]',el).checked,id='SQ-'+(3320+SQ.length);
     var s={id:id,reg:r,ata:ata,text:t,where:one('[data-nw]',el).value.trim(),found:one('[data-nf]',el).value,by:one('[data-nb]',el).value.trim()||ME.name,opened:at,aw:aw,sdr:one('[data-nsdr]',el).checked,mi:one('[data-nmi]',el).checked,st:'open',disp:null,hist:[[at,'Squawk logged',ME.name]]};
     if(aw)s.hist.push([at,'Grounded until return to service','ORBY']);
     if(s.sdr)SDR.push({sq:id,reg:r,finding:t,found:at,due:'Mon, Nov 9 · 08:'+at.slice(-6,-4)+' UTC',st:'Due'});
     SQ.unshift(s);st.sel=id;st.view='sq';st.filter='all';if(NARROW.matches)WS.classList.add('open');history.replaceState(null,'','#'+id.toLowerCase());render();
     undoT('Logged '+id+' on '+r+'.'+(aw?' '+r+' is grounded until it is returned to service.':''),k);}}]});}
function deferDialog(s){var a=acBy(s.reg),l=MEL[a.model]||[];
  if(!l.length){dialog({title:'Defer under MEL',sub:s.id+' · '+s.reg+' · '+a.model,body:'<div class="kinfo warn">'+ic('tag',16)+'<span>The MEL for the '+esc(a.model)+' isn’t loaded, so nothing on this model can be deferred. Add the MEL item first, or correct the squawk and return the aircraft to service.</span></div>',
    actions:[{label:'Close',cls:'cta-soft sm'},{label:'Open MEL library',cls:'cta sm',onClick:function(){st.model=a.model;setView('mel');}}]});return;}
  var dd=dialog({title:'Defer under MEL',sub:s.id+' · '+s.reg+' · '+a.model+' · OpSpec D095',
   body:'<label class="dlab">MEL item<select class="dfield" data-mi>'+opt(l.map(function(m){return [m.item,m.item+' · '+m.sys+' · category '+m.cat];}),l[0].item)+'</select></label><div class="kinfo" data-minfo></div>'
    +'<div class="mtogs"><label><input type="checkbox" data-mp><span><b>Placard installed</b><small>Required before the next flight</small></span></label></div>'+signFields+'<span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Defer',cls:'cta sm',onClick:function(el){var m=l.find(function(x){return x.item===one('[data-mi]',el).value;});if(m.placard&&!one('[data-mp]',el).checked)return err(el,'Confirm the placard is installed.');var g=signed(el);if(!g)return false;
     var k=snap(),at=nowT(),from=TODAY,exp=addD(from,(MELDAYS[m.cat]||10));s.st='deferred';s.disp={kind:'mel',item:m.item,cat:m.cat,from:from,exp:exp,placard:true,by:g.by,cert:g.cert,at:at};s.hist.push([at,'Deferred under MEL '+m.item+' (category '+m.cat+')',g.by]);render();
     undoT(s.reg+' can fly under MEL '+m.item+' until '+dl(exp)+'.',k);}}]});
  var el=dd.el;var upd=function(){var m=l.find(function(x){return x.item===one('[data-mi]',el).value;});var exp=addD(TODAY,MELDAYS[m.cat]||10);one('[data-minfo]',el).innerHTML=ic('tag',16)+'<span>Category '+m.cat+' · repair by '+dl(exp)+' ('+(MELDAYS[m.cat]||'—')+' calendar days, not counting today). Procedures '+esc(m.proc)+'. '+esc(m.lim)+'</span>';};
  upd();one('[data-mi]',el).addEventListener('change',upd);}
function rtsDialog(s){dialog({title:'Correct and return to service',sub:s.id+' · '+s.reg+' · '+s.text,
   body:'<label class="dlab">Corrective action<textarea class="dfield" rows="3" data-mact placeholder="What was done, and the reference to the maintenance record"></textarea></label>'+signFields+'<p class="dm">Record what the certificated person signed in the aircraft records.'+(s.aw?' This clears the grounding.':'')+'</p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Return to service',cls:'cta sm',onClick:function(el){var t=one('[data-mact]',el).value.trim();if(t.length<6)return err(el,'Describe the corrective action.');var g=signed(el);if(!g)return false;
     var k=snap(),at=nowT(),was=status(s.reg)[0];s.st='closed';s.disp={kind:'fix',action:t,by:g.by,cert:g.cert,at:at,rts:true};s.hist.push([at,'Corrected · returned to service',g.by]);render();var now=status(s.reg)[0];
     undoT(s.reg+' returned to service.'+(was!==now?' Status: '+now+'.':''),k);}}]});}
function naDialog(s){dialog({title:'Not an airworthiness item',sub:s.id+' · '+s.reg,body:'<label class="dlab">Why<textarea class="dfield" rows="2" data-mwhy placeholder="For example: cabin trim only, no effect on systems"></textarea></label>'+signFields+'<span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record',cls:'cta sm',onClick:function(el){var w=one('[data-mwhy]',el).value.trim();if(!w)return err(el,'Say why.');var g=signed(el);if(!g)return false;
     var k=snap(),at=nowT();s.st='closed';s.aw=false;s.disp={kind:'na',why:w,by:g.by,cert:g.cert,at:at};s.hist.push([at,'Not an airworthiness item',g.by]);render();undoT('Recorded '+s.id+' as not an airworthiness item.',k);}}]});}
function dispDialog(s){sheet('Record disposition',s.id+' · '+s.reg,[['defer','tag','Defer under MEL'],['rts','ok','Correct and return to service']].concat(s.aw?[['na','shield','Not an airworthiness item']]:[]),function(k){act(k,s);});}
function histDialog(s){dialog({title:'History · '+s.id,sub:s.reg+' · '+s.text,body:'<div class="llog">'+s.hist.map(function(h){return '<div><span>'+esc(h[0])+'</span><b>'+esc(h[1])+'</b><small>'+esc(h[2])+'</small></div>';}).join('')+'</div>',actions:[{label:'Close',cls:'cta-soft sm'}]});}
function sdrFile(s){dialog({title:'File SDR',sub:s.id+' · '+s.reg+' · due to the FAA within 96 hours',body:'<label class="dlab">Finding<textarea class="dfield" rows="2" data-mf2>'+esc(s.text)+'</textarea></label><label class="dlab">FAA report number <span class="lz">(after you submit it)</span><input class="dfield" data-mno placeholder="SDR-…"></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Mark filed',cls:'cta sm',onClick:function(el){var no=one('[data-mno]',el).value.trim();if(!no)return err(el,'Add the FAA report number.');var k=snap(),at=nowT(),x=SDR.find(function(y){return y.sq===s.id;});
     if(!x){x={sq:s.id,reg:s.reg,finding:one('[data-mf2]',el).value.trim(),found:s.opened,due:'Within 96 h of '+s.opened};SDR.push(x);}x.st='Filed';x.no=no;s.sdr=true;s.hist.push([at,'SDR filed · '+no,ME.name]);render();undoT('Filed '+no+' for '+s.id+'.',k);}}]});}
function rtsRequest(){var g=SQ.filter(function(s){return s.st==='open';});if(!g.length){toast('No open squawks.');return;}
  dialog({title:'Request return to service',sub:'Maintenance works the squawk and a certificated person signs the return to service.',body:'<label class="dlab">Squawk<select class="dfield" data-mrs>'+opt(g.map(function(s){return [s.id,s.reg+' · '+s.id+' · '+s.text];}),g[0].id)+'</select></label><label class="dlab">Needed by<input class="dfield" data-mrn placeholder="For example: before the Sun, Nov 8 trip"></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send request',cls:'cta sm',onClick:function(el){var s=sqBy(one('[data-mrs]',el).value),n=one('[data-mrn]',el).value.trim(),k=snap(),at=nowT();s.rtsReq=at+' by '+ME.name+(n?' · '+n:'');s.hist.push([at,'Return to service requested'+(n?' · '+n:''),ME.name]);render();undoT('Asked maintenance to return '+s.reg+' to service.',k);}}]});}
function dueAct(d,k){var a=acBy(d.reg);
  if(k==='sched'){go?go('schedule#'):location.href='../schedule/index.html';return;}
  if(k==='prog'){progDialog(a,d);return;}
  if(k==='review'){dialog({title:'Engine figures · '+a.reg,sub:'From the ORB-24121 flight log. Accept them or correct them before they’re added to the engine times.',body:'<div class="lhist"><div class="lth"><span>Unit</span><span>Hours</span><span>Cycles</span></div>'+a.eng.map(function(e,i){return '<div class="ltr"><span>'+e.pos+'</span><input class="dfield" data-eh="'+i+'" value="'+e.hours+'"><input class="dfield" data-ec="'+i+'" value="'+e.cycles+'"></div>';}).join('')+'</div><span class="derr"></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Accept figures',cls:'cta sm',onClick:function(el){var bad=all('[data-eh],[data-ec]',el).some(function(i){return !/^\d+(\.\d+)?$/.test(i.value.trim());});if(bad)return err(el,'Enter hours and cycles as numbers.');var kk=snap();
      a.eng.forEach(function(e,i){e.hours=+one('[data-eh="'+i+'"]',el).value;e.cycles=+one('[data-ec="'+i+'"]',el).value;});DUE.splice(DUE.indexOf(d),1);render();undoT('Engine figures for '+a.reg+' accepted.',kk);}}]});return;}
  dialog({title:'Mark complete · '+d.t,sub:d.reg+' · '+d.prog,body:'<label class="dlab">Completed<input class="dfield" type="date" data-mdc value="'+TODAY+'"></label>'+signFields+'<span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Mark complete',cls:'cta sm',onClick:function(el){var g=signed(el);if(!g)return false;var kk=snap();DUE.splice(DUE.indexOf(d),1);render();undoT(d.t+' on '+d.reg+' recorded as complete. The next one is scheduled from the program.',kk);}}]});}
function progDialog(a,d){dialog({title:'Inspection program · '+a.reg,sub:'Required before the first release.',body:'<label class="dlab">Program<select class="dfield" data-mpg>'+opt(PROGS,PROGS[1])+'</select></label>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Set program',cls:'cta sm',onClick:function(el){var k=snap();a.prog=one('[data-mpg]',el).value;var x=d||DUE.find(function(y){return y.reg===a.reg&&y.kind==='prog';});if(x)DUE.splice(DUE.indexOf(x),1);render();undoT('Set the inspection program for '+a.reg+'.',k);}}]});}
function trackDialog(){dialog({title:'Track an item',sub:'An inspection or time-limited item from the aircraft’s program.',body:'<div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-tr>'+opt(FL.map(function(a){return [a.reg,a.reg+' · '+a.model];}),FL[0].reg)+'</select></label><label class="dlab">Item<input class="dfield" data-tt placeholder="Phase 3 inspection"></label><label class="dlab">Remaining<input class="dfield" inputmode="numeric" data-tl placeholder="120"></label><label class="dlab">Unit<select class="dfield" data-tu>'+opt([['h','Hours'],['d','Days']],'h')+'</select></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Track item',cls:'cta sm',onClick:function(el){var t=one('[data-tt]',el).value.trim(),n=one('[data-tl]',el).value.trim();if(!t)return err(el,'Name the item.');if(!/^\d+$/.test(n))return err(el,'Enter what’s left as a number.');var k=snap(),r=one('[data-tr]',el).value,u=one('[data-tu]',el).value;
     DUE.push({id:'d'+Date.now(),reg:r,t:t,prog:acBy(r).prog,due:'Due in '+n+(u==='h'?' h (airframe hours)':' days'),left:+n,unit:u,used:0});render();undoT('Tracking '+t+' on '+r+'.',k);}}]});}
function compDialog(){var a=acBy(st.reg);dialog({title:'Add component · '+a.reg,sub:'A life-limited or tracked part.',body:'<div class="dgrid"><label class="dlab">Position<input class="dfield" data-cp placeholder="Main landing gear, left"></label><label class="dlab">Part or model<input class="dfield" data-cm></label><label class="dlab">Serial number<input class="dfield" data-cs></label><label class="dlab">Hours<input class="dfield" inputmode="decimal" data-ch value="0"></label><label class="dlab">Cycles<input class="dfield" inputmode="numeric" data-cc value="0"></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add component',cls:'cta sm',onClick:function(el){var p=one('[data-cp]',el).value.trim(),m=one('[data-cm]',el).value.trim();if(!p||!m)return err(el,'Add the position and the part.');var h=+one('[data-ch]',el).value||0,c=+one('[data-cc]',el).value||0,k=snap();
     COMP.push({reg:a.reg,pos:p,model:m,sn:one('[data-cs]',el).value.trim(),hours:h,cycles:c});render();undoT('Added '+p+' to '+a.reg+'.',k);}}]});}
function adDialog(){var a=acBy(st.reg);dialog({title:'Add AD or SB · '+a.reg,sub:'An overdue airworthiness directive fails the aircraft check on every release.',
   body:'<div class="dgrid"><label class="dlab">Type<select class="dfield" data-at>'+opt(['AD','SB'],'AD')+'</select></label><label class="dlab">Number<input class="dfield" data-an placeholder="2026-08-14"></label><label class="dlab full">Subject<input class="dfield" data-as></label><label class="dlab">Compliance<select class="dfield" data-am>'+opt(['One-time','Recurring'],'One-time')+'</select></label><label class="dlab">Status<select class="dfield" data-ast>'+opt(['Open','Complied'],'Open')+'</select></label><label class="dlab">Due at airframe hours<input class="dfield" inputmode="decimal" data-ah placeholder="'+num(a.hours+50,1)+'"></label><label class="dlab">Or due by<input class="dfield" type="date" data-ad></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add',cls:'cta sm',onClick:function(el){var n=one('[data-an]',el).value.trim(),t=one('[data-as]',el).value.trim();if(!n||!t)return err(el,'Add the number and the subject.');var h=one('[data-ah]',el).value.replace(/,/g,'').trim(),d=one('[data-ad]',el).value;
     var x={id:'ad'+Date.now(),reg:a.reg,type:one('[data-at]',el).value,no:n,title:t,method:one('[data-am]',el).value,st:one('[data-ast]',el).value,dueH:h?+h:null,dueD:d||null},k=snap();AD.push(x);render();undoT('Added '+x.type+' '+n+' to '+a.reg+'.'+(adOverdue(x)?' It is overdue, so '+a.reg+' is grounded.':''),k);}}]});}
function adComply(d){dialog({title:'Record compliance · '+d.type+' '+d.no,sub:d.reg+' · '+d.title,body:signFields+'<span class="derr"></span>',actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record',cls:'cta sm',onClick:function(el){var g=signed(el);if(!g)return false;var k=snap();d.st='Complied';render();undoT(d.type+' '+d.no+' complied on '+d.reg+'.',k);}}]});}
function melAdd(){dialog({title:'Add MEL item · '+st.model,sub:'From your approved MEL under OpSpec D095.',body:'<div class="dgrid"><label class="dlab">Item<input class="dfield" data-xi placeholder="21-31"></label><label class="dlab">Category<select class="dfield" data-xc>'+opt([['B','B · 3 days'],['C','C · 10 days'],['D','D · 120 days']],'C')+'</select></label><label class="dlab full">System<input class="dfield" data-xs></label><label class="dlab">Procedures<select class="dfield" data-xp>'+opt(['(O)','(M)','(O)(M)','None'],'(O)')+'</select></label><label class="dlab">Placard<select class="dfield" data-xpl>'+opt([['1','Required'],['0','Not required']],'1')+'</select></label><label class="dlab full">Limitations<input class="dfield" data-xl></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add item',cls:'cta sm',onClick:function(el){var i=one('[data-xi]',el).value.trim(),s=one('[data-xs]',el).value.trim();if(!i||!s)return err(el,'Add the item number and the system.');var k=snap();(MEL[st.model]=MEL[st.model]||[]).push({item:i,sys:s,cat:one('[data-xc]',el).value,proc:one('[data-xp]',el).value,placard:one('[data-xpl]',el).value==='1',lim:one('[data-xl]',el).value.trim()});render();undoT('Added MEL '+i+' for the '+st.model+'.',k);}}]});}
function sheet(title,sub,list,cb){var d=dialog({title:title,sub:sub,body:'<div class="fsheet">'+list.map(function(x){return '<button data-sa="'+x[0]+'">'+ic(x[1],18)+esc(x[2])+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();setTimeout(function(){cb(b.dataset.sa);},60);});}
function act(k,s){if(!s)return;if(k==='defer')deferDialog(s);else if(k==='rts')rtsDialog(s);else if(k==='na')naDialog(s);else if(k==='hist')histDialog(s);else if(k==='sdr')sdrFile(s);else if(k==='disp')dispDialog(s);
  else if(k==='mark'){var kk=snap(),at=nowT();s.sdr=true;if(!SDR.some(function(x){return x.sq===s.id;}))SDR.push({sq:s.id,reg:s.reg,finding:s.text,found:s.opened,due:'Within 96 h of '+s.opened,st:'Due'});s.hist.push([at,'Marked reportable under 135.415',ME.name]);render();undoT('Marked '+s.id+' reportable. File the SDR within 96 hours.',kk);}}
function csv(){var L=[['Squawk','Aircraft','Description','ATA','Affects airworthiness','Status','Disposition','Signed']].concat(SQ.map(function(s){var d=s.disp||{};return [s.id,s.reg,s.text,s.ata,s.aw?'Yes':'No',s.st,d.kind==='mel'?'MEL '+d.item+' cat '+d.cat+' exp '+d.exp:(d.kind==='fix'?'Corrected: '+d.action:(d.kind==='na'?'Not airworthiness: '+d.why:'')),(d.by||'')+(d.at?' '+d.at:'')];}));
  var t=L.map(function(r){return r.map(function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',');}).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='maintenance-squawks-2026-11-06.csv';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},300);toast('Saved maintenance-squawks-2026-11-06.csv ('+SQ.length+' rows).');}

/* ---------- events ---------- */
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-mv]'))){setView(x.dataset.mv);return;}if((x=t.closest('[data-mgo]'))){setView(x.dataset.mgo);return;}
  if((x=t.closest('[data-mf]'))){st.filter=x.dataset.mf;render();return;}
  if(t.closest('[data-sqadd]')){logSquawk();return;}if(t.closest('[data-mrts]')){rtsRequest();return;}
  if(t.closest('[data-mpmore]')){sheet('Maintenance','Records',[['rts','ok','Request return to service'],['csv','download','Export squawks'],['track','clock','Track an item']],function(k){if(k==='rts')rtsRequest();else if(k==='csv')csv();else trackDialog();});return;}
  if((x=t.closest('[data-mid]'))){select(x.dataset.mid);return;}if(t.closest('[data-mback]')){back();return;}
  if(t.closest('[data-mmorec]')){var s=cur();if(s)sheet(s.id,s.reg+' · '+s.text,[['hist','clock','History']].concat(s.st==='open'?[['defer','tag','Defer under MEL'],['rts','ok','Correct and return to service']].concat(s.aw?[['na','shield','Not an airworthiness item']]:[]):s.st==='deferred'?[['rts','ok','Correct and return to service']]:[]).concat(!s.sdr&&s.st!=='closed'?[['mark','flag','Mark reportable (SDR)']]:[]).concat(s.sdr&&!SDR.some(function(y){return y.sq===s.id&&y.st==='Filed';})?[['sdr','send','File SDR']]:[]),function(k){act(k,cur());});return;}
  if((x=t.closest('[data-ma]'))){act(x.dataset.ma,cur());return;}
  if((x=t.closest('[data-mdue]'))){dueAct(DUE.find(function(d){return d.id===x.dataset.mdue;}),x.dataset.k);return;}
  if(t.closest('[data-mtrack]')){trackDialog();return;}if(t.closest('[data-mcomp]')){compDialog();return;}if(t.closest('[data-mad]')){adDialog();return;}
  if((x=t.closest('[data-madc]'))){adComply(AD.find(function(d){return d.id===x.dataset.madc;}));return;}
  if((x=t.closest('[data-mprog]'))){progDialog(acBy(x.dataset.mprog));return;}if(t.closest('[data-mmeladd]')){melAdd();return;}
  if((x=t.closest('[data-mgoto]'))){go?go(x.dataset.mgoto):location.href='../'+x.dataset.mgoto.replace('#','/index.html#');return;}
  if((x=t.closest('[data-msoon]'))){toast(x.dataset.msoon+' isn’t connected in this preview.');return;}});
root.addEventListener('change',function(e){if(e.target.matches('[data-mreg]')){st.reg=e.target.value;render();}else if(e.target.matches('[data-mmodel]')){st.model=e.target.value;render();}});
root.addEventListener('toggle',function(e){var d=e.target;if(d.matches&&d.matches('details[data-dx]'))st.dx[d.dataset.dx]=d.open;},true);
root.addEventListener('input',function(e){if(e.target.matches('[data-msearch]')){st.q=e.target.value;var b=one('[data-mls]',WS);if(b){var tmp=document.createElement('div');tmp.innerHTML=listHtml();b.innerHTML=one('[data-mls]',tmp).innerHTML;}}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim,.msheet'))return;if(pushed())back();});
addEventListener('resize',function(){document.body.classList.toggle('cpush',!!pushed());});
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toLowerCase(),s=sqBy(h),ac=FL.find(function(a){return a.reg.toLowerCase()===h;});
  if(s){st.view='sq';st.sel=s.id;WS.classList.add('open');}
  else if(ac){var o=SQ.find(function(x){return x.reg===ac.reg&&x.st!=='closed';});if(o){st.view='sq';st.sel=o.id;WS.classList.add('open');}else{st.view='rec';st.reg=ac.reg;}}
  else if(VH[h])st.view=VH[h];
  if(st.view==='sq'&&!st.sel&&!NARROW.matches)st.sel=SQ[0].id;render();}
try{JSON.parse(sessionStorage.getItem('orby-xsq')||'[]').forEach(function(x){if(!sqBy(x.id))SQ.unshift(x);});}catch(e){}
window.addEventListener('hashchange',fromHash);fromHash();
window.__orbyMx={logSquawk:logSquawk};
})();
