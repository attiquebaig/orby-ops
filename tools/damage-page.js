/* damage and repairs page */
(function(){
var root=document.querySelector('[data-dpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
 left:'M15 18l-6-6 6-6',chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',wrench:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
 camera:'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',download:'M12 4v12M7 11l5 5 5-5M4 20h16',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
 lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',send:'M4 12l16-8-6 16-2.5-6.5z',dollar:'M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2.2 2.7 5 3.3 5 1.4 5 3.4-2.2 3.3-5 3.3-5-1.3-5-3.3',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)'),NARROW=matchMedia('(max-width:1100px)');
/*@@DATA@@*/
var ME={name:'Morgan Ellery'};
var CLK=0,p2=function(n){return (n<10?'0':'')+n;},nowT=function(){CLK++;return 'Fri, Nov 6 · 08:'+p2(Math.min(59,1+CLK))+' UTC';};
var money=function(n){return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,btn){return '<div class="kempty">'+ic('camera',22,1.6)+'<b>'+t+'</b><span>'+s+'</span>'+(btn||'')+'</div>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var acBy=function(r){return FL.find(function(a){return a.reg===r;});};
var dmBy=function(id){return DM.find(function(d){return d.id.toLowerCase()===String(id).toLowerCase();});};
var STAGES=[['reported','Reported'],['assessed','Assessed'],['booked','Repair booked'],['repaired','Repaired · RTS'],['closed','Closed']];
var SI=function(s){return STAGES.map(function(x){return x[0];}).indexOf(s);};
var PAYS={operator:'Operator · wear and tear',owner:'Aircraft owner',insurance:'Insurance claim',client:'Client charge'};
var CH={sent:['Evidence sent · waiting for authorization','accent'],auth:['Authorized · to collect','warn'],paid:['Collected','ok'],declined:['Client declined','alert']};
function stagePill(d){return d.stage==='reported'?pill('New · to assess','accent'):d.stage==='assessed'?pill('Assessed','warn'):d.stage==='booked'?pill('In repair','warn'):d.stage==='repaired'?pill('Repaired','ok'):pill('Closed','');}

/* ---------- state ---------- */
var st={view:'review',sel:null,q:'',dx:{}};
var VIEWS=[['review','To review'],['repair','In repair'],['charges','Charges'],['closed','Closed']];
var INV={review:function(d){return d.stage==='reported'||d.stage==='assessed';},repair:function(d){return d.stage==='booked'||d.stage==='repaired';},charges:function(d){return d.pays==='client';},closed:function(d){return d.stage==='closed';}};
var VH={review:'review',repair:'repair',charges:'charges',closed:'closed'};
var snap=function(){return JSON.stringify(DM);};
var restore=function(s){var o=JSON.parse(s);DM.length=0;o.forEach(function(x){DM.push(x);});render();};
var undoT=function(msg,k){toast(msg,{action:'Undo',onAction:function(){restore(k);}});};
var WS=one('[data-dws]',root);
var pushed=function(){return st.sel&&WS.classList.contains('open')&&NARROW.matches;};
var cur=function(){return dmBy(st.sel);};

function renderStats(){var nw=DM.filter(function(d){return d.stage==='reported';}).length,rp=DM.filter(function(d){return d.stage==='booked';}),hrs=rp.reduce(function(a,d){return a+(d.repair?d.repair.hrs:0);},0),
   cost=DM.reduce(function(a,d){return a+(d.repair?d.repair.cost:0);},0),ch=DM.filter(function(d){return d.pays==='client';}),paid=ch.filter(function(d){return d.charge==='paid';}).length,wait=ch.filter(function(d){return d.charge==='sent'||d.charge==='auth';}).length;
  var tile=function(go,label,icon,cls,n,suf,viz,note){return '<button class="kst '+cls+'" data-dgo="'+go+'"><span class="kst-h"><span>'+label+'</span><i aria-hidden="true">'+ic(icon,16,1.7)+'</i></span><span class="kst-n"><b>'+n+'</b>'+(suf?'<em>'+suf+'</em>':'')+'</span>'+viz+'<small>'+note+'</small></button>';};
  (one('[data-dstats]',root)||{}).innerHTML=
   tile('review','New reports','camera',nw?'ready':'',nw,'','<span class="kst-bar"><i class="'+(nw?'accent':'ok')+'" style="flex:1"></i></span>',nw?'Waiting for a maintenance assessment':'Every report is assessed')
  +tile('repair','In repair','wrench','',rp.length,'','<span class="kst-bar"><i class="'+(rp.length?'warn':'ok')+'" style="flex:1"></i></span>',rp.length?hrs+' h out of service':'No aircraft in repair')
  +tile('closed','Repair cost · November','dollar','',cost?money(cost).replace(/\.00$/,''):'$0','','<span class="kst-bar"><i class="'+(cost?'accent':'')+'" style="flex:1"></i></span>','Booked and completed repairs')
  +tile('charges','Client charges','send','',paid,wait?'· '+wait+' waiting':'','<span class="kst-bar">'+(ch.length?'<i class="ok" style="flex:'+(paid||0.001)+'"></i><i class="warn" style="flex:'+(wait||0.001)+'"></i>':'<i style="flex:1"></i>')+'</span>','Collected · same record as Incidentals');}
function renderViews(){one('[data-dviews]',root).innerHTML=VIEWS.map(function(v){var b=DM.filter(INV[v[0]]).length;return '<button role="tab" data-dv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b&&v[0]!=='closed'?' <b>'+b+'</b>':'')+'</button>';}).join('');}

/* ---------- list ---------- */
function visible(){var q=st.q.trim().toLowerCase();return DM.filter(INV[st.view]).filter(function(d){if(!q)return true;var a=acBy(d.reg)||{};return [d.id,d.reg,a.model,d.title,d.place,d.by,d.client].join(' ').toLowerCase().indexOf(q)>-1;});}
function row(d){return '<button class="fxr cxr krow dmrow'+(d.id===st.sel?' sel':'')+'" data-did="'+d.id+'" aria-current="'+(d.id===st.sel)+'"><span class="kic sm '+(d.aw?'al':(d.stage==='reported'?'':'okc'))+'" aria-hidden="true">'+ic('camera',16)+'</span>'
  +'<span class="frb"><span class="t"><b>'+esc(d.title)+'</b>'+stagePill(d)+'</span><span class="l">'+esc(d.id+' · '+d.reg+' · '+d.place)+'</span></span><span class="chev">'+ic('chev',16,2)+'</span></button>';}
function listHtml(){var v=visible();
  return '<div class="flist clist"><div class="kqh"><b>'+({review:'To review',repair:'In repair',charges:'Client charges',closed:'Closed'})[st.view]+'</b><span>'+v.length+' report'+(v.length===1?'':'s')+'</span></div><div class="fls" data-dls>'+(v.length?v.map(row).join(''):'<div class="fempty"><b>Nothing here</b><span>'+(st.q?'Nothing matches “'+esc(st.q)+'”.':({review:'Every report has been assessed.',repair:'No aircraft is in repair.',charges:'No damage is charged to a client.',closed:'Nothing closed yet.'})[st.view])+'</span></div>')+'</div></div>';}

/* ---------- detail ---------- */
function nextAct(d){if(d.stage==='reported')return ['assess','Assess'];if(d.stage==='assessed')return ['book','Book repair'];if(d.stage==='booked')return ['done','Mark repaired'];
  if(d.pays==='client'&&d.charge!=='paid'&&d.charge!=='declined')return d.charge==='sent'?['auth','Record authorization']:(d.charge==='auth'?['paid','Mark collected']:['send','Send evidence to client']);
  if(d.stage==='repaired')return ['close','Close'];return null;}
function detHead(d){var a=acBy(d.reg)||{},n=nextAct(d);
  return '<div class="fapp"><button class="back" data-dback aria-label="Back to Damage">'+ic('left',20,2.2)+'Damage</button><span class="sp"></span></div>'
   +'<div class="fdh cdh kdh"><span class="kic '+(d.aw?'al':'')+'" aria-hidden="true">'+ic('camera',20)+'</span><span class="tt"><h2>'+esc(d.title)+' '+stagePill(d)+'</h2><p>'+esc(d.id+' · '+d.reg+' · '+(a.model||'')+(d.client?' · '+d.client:''))+'</p></span>'
   +'<span class="acts"><button class="cta-soft sm" data-da="hist">'+ic('clock',14)+'History</button><button class="cta-soft sm" data-da="ev">'+ic('lock',14)+'Evidence access</button>'+(n?'<button class="cta sm" data-da="'+n[0]+'">'+n[1]+'</button>':'')
   +'<button class="cta-soft sm dmore" data-dmorec aria-label="Damage actions">'+ic('more',18,2.6)+'</button></span></div>';}
function detailHtml(){var d=cur();if(!d)return '<div class="fdet cdet">'+empty('Select a report','Choose a damage report to assess it, book the repair and decide who pays.')+'</div>';
  var a=acBy(d.reg)||{},i=SI(d.stage),an=st.anim;st.anim=false,n=nextAct(d);
  var track='<ol class="dstage" aria-label="Progress">'+STAGES.map(function(s,k){return '<li class="'+(k<i||d.stage==='closed'?'done':(k===i?'now':''))+'"><i></i>'+s[1]+'</li>';}).join('')+'</ol>';
  var ban=d.stage==='reported'?'<div class="kban acc">'+ic('shield',18,2)+'<span><b>Maintenance decides airworthiness</b><small>'+(AWCAT.indexOf(d.what)>-1?'Damage to '+d.what.toLowerCase()+' needs a squawk before the next release (135.65).':'A cabin item is usually cosmetic, but maintenance confirms it.')+' Every repair needs a maintenance record and a return to service before it is marked repaired.</small></span></div>'
    :(d.aw&&d.stage!=='closed'&&d.stage!=='repaired'?'<div class="kban al">'+ic('warn',18,2)+'<span><b>Affects airworthiness · '+esc(d.sq||'')+' in Maintenance</b><small>'+d.reg+' can’t be released until the repair is signed off and returned to service.</small></span></div>':'');
  var kv=function(k,v){return '<div><span>'+k+'</span><b>'+v+'</b></div>';};
  var facts='<div class="kkv mkv">'+kv('Aircraft',esc(d.reg)+' · '+esc(a.model||''))+kv('Where',esc(d.where))+kv('Exact place',esc(d.place))+kv('Type',esc(d.what))+kv('Reported',esc(d.inn))+kv('By',esc(d.by))+kv('When',esc(d.at))+kv('Last trip',esc(d.trip||'—'))+'</div>';
  var photos='<div class="fcard"><h3>What happened</h3><p class="ddesc">'+esc(d.text)+'</p><div class="dphotos">'+Array.apply(null,Array(d.photos||0)).map(function(_,k){return '<div class="dphoto">'+ic('camera',18)+'Photo '+(k+1)+'</div>';}).join('')+'</div></div>';
  var ass=d.kind?'<div class="mdisp"><b>'+(d.aw?'Affects airworthiness':'Not an airworthiness item')+' · '+(d.kind==='wear'?'wear':'damage')+'</b><span>'+esc(d.assess||'')+'</span><span>Assessed '+esc(d.assAt)+' · '+esc(d.assBy)+'</span></div>':'<p class="kp lz">Not assessed yet.</p>';
  var r=d.repair,rep=r?'<div class="mdisp"><b>'+esc(r.type)+' · '+esc(r.vendor)+'</b><span>'+money(r.cost)+' · '+r.hrs+' h out of service · '+esc(r.when)+'</span>'+(r.rec?'<span>Maintenance record '+esc(r.rec)+' · signed '+esc(r.by)+(r.rts?' · returned to service':'')+'</span>':'<span>Adds an availability block for '+d.reg+' in Schedule.</span>')+'</div>':'<p class="kp lz">No repair booked.</p>';
  var pay=d.pays?'<div class="mdisp"><b>'+PAYS[d.pays]+(d.client?' · '+esc(d.client):'')+'</b>'+(d.pays==='client'?'<span>'+(d.charge?pill(CH[d.charge][0],CH[d.charge][1]):pill('Evidence not sent yet','warn'))+'</span><span>The client authorizes the charge before it is collected. It appears in Incidentals as the same record.</span>':'')+'</div>'+(d.stage!=='closed'?'<div class="macts"><button class="cta-soft sm" data-da="pays">Change who pays</button></div>':''):'<p class="kp lz">Decided when the repair is booked.</p>';
  return '<div class="fdet cdet kdet ddet'+(an?' anim':'')+'" data-ddet>'+detHead(d)+'<div class="fdb" data-ddb>'+track+ban+facts+photos+'<div class="kduo"><div class="fcard"><h3>Assessment</h3>'+ass+'</div><div class="fcard"><h3>Repair</h3>'+rep+'</div></div><div class="fcard"><h3>Who pays</h3>'+pay+'</div>'
   +(n?'<div class="macts dnext"><button class="cta" data-da="'+n[0]+'">'+n[1]+'</button></div>':'')+'</div></div>';}

function render(){renderStats();renderViews();var a=one('[data-ddb]',WS),y=a?a.scrollTop:0;
  var v=visible();if(st.sel&&!v.some(function(d){return d.id===st.sel;})&&!WS.classList.contains('open'))st.sel=v[0]?v[0].id:null;if(!st.sel&&v[0]&&!NARROW.matches)st.sel=v[0].id;
  WS.className='cws kws dws v-'+st.view+(st.sel&&WS.classList.contains('open')?' open':'');
  WS.innerHTML='<div class="cros">'+listHtml()+detailHtml()+'</div>';a=one('[data-ddb]',WS);if(a&&!PHONE.matches)a.scrollTop=y;document.body.classList.toggle('cpush',!!pushed());}
function select(id){st.sel=id;st.anim=NARROW.matches;WS.classList.add('open');history.replaceState(null,'','#'+id.toLowerCase());render();if(NARROW.matches)scrollTo({top:0});}
function back(){WS.classList.remove('open');history.replaceState(null,'',location.pathname);render();var r=one('[data-did="'+st.sel+'"]',WS);if(r){r.focus({preventScroll:true});r.scrollIntoView({block:'center'});}}
function setView(v){st.view=v;st.sel=null;WS.classList.remove('open');history.replaceState(null,'','#'+v);render();scrollTo({top:0});}
function follow(d){var v=['review','repair','charges','closed'].find(function(k){return INV[k](d);});if(v&&!INV[st.view](d)){st.view=v;history.replaceState(null,'','#'+d.id.toLowerCase());}st.sel=d.id;}

/* ---------- dialogs ---------- */
function assess(d){dialog({title:'Assess · '+d.id,sub:d.reg+' · '+d.place+' · maintenance decides airworthiness',
  body:'<div class="dpays"><label><input type="radio" name="aw" value="0"'+(AWCAT.indexOf(d.what)>-1?'':' checked')+'><span><b>Not an airworthiness item</b><small>Cosmetic or cabin comfort only</small></span></label><label><input type="radio" name="aw" value="1"'+(AWCAT.indexOf(d.what)>-1?' checked':'')+'><span><b>Affects airworthiness</b><small>Logs a squawk in Maintenance; the aircraft is grounded until returned to service</small></span></label></div>'
   +'<div class="dpays" style="margin-top:8px"><label><input type="radio" name="kd" value="damage" checked><span><b>Damage</b><small>Caused by an event, a person or an object</small></span></label><label><input type="radio" name="kd" value="wear"><span><b>Wear</b><small>Normal use over time</small></span></label></div>'
   +'<label class="dlab">Notes<textarea class="dfield" rows="2" data-dn placeholder="What maintenance found"></textarea></label><label class="dlab">Assessed by<input class="dfield" data-db placeholder="Mechanic or maintenance controller"></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save assessment',cls:'cta sm',onClick:function(el){var by=one('[data-db]',el).value.trim();if(!by)return err(el,'Add who assessed it.');var k=snap(),at=nowT(),aw=one('input[name=aw]:checked',el).value==='1';
    d.aw=aw;d.kind=one('input[name=kd]:checked',el).value;d.assess=one('[data-dn]',el).value.trim()||(aw?'Needs repair before the next flight.':'Cosmetic. The aircraft can keep flying.');d.assBy=by;d.assAt=at;d.stage='assessed';
    d.hist.push([at,'Assessed: '+(aw?'affects airworthiness':'not an airworthiness item')+' · '+d.kind,by]);
    if(aw){d.sq='SQ-'+(3340+Math.floor(Math.random()*50));var a=acBy(d.reg);try{var x=JSON.parse(sessionStorage.getItem('orby-xsq')||'[]');x.push({id:d.sq,reg:d.reg,ata:'',text:d.title+' · '+d.place,where:d.place,found:'Damage report '+d.id,by:by,opened:at,aw:true,sdr:false,mi:false,st:'open',disp:null,hist:[[at,'Squawk logged from damage report '+d.id,by],[at,'Grounded until return to service','ORBY']]});sessionStorage.setItem('orby-xsq',JSON.stringify(x));}catch(e){}
      d.hist.push([at,d.sq+' logged in Maintenance · '+d.reg+' grounded',by]);}
    follow(d);render();undoT(aw?d.sq+' logged in Maintenance. '+d.reg+' is grounded until it is returned to service.':'Assessed '+d.id+' as not an airworthiness item.',k);}}]});}
function book(d){var bd=dialog({wide:true,title:'Book repair · '+d.id,sub:d.reg+' · '+d.place+' · booking adds an availability block in Schedule',
  body:'<div class="dgrid"><label class="dlab">Repair<select class="dfield" data-rt>'+opt(['Refinish','Replace part','Structural repair','Clean and treat'],'Refinish')+'</select></label><label class="dlab">Done by<input class="dfield" data-rv placeholder="In-house, FBO or repair station"></label><label class="dlab">Cost<input class="dfield" inputmode="decimal" data-rc placeholder="0.00"></label><label class="dlab">Hours out of service<input class="dfield" inputmode="numeric" data-rh placeholder="6"></label><label class="dlab full">When<input class="dfield" data-rw placeholder="Sat, Nov 7 · 18:00 UTC at SFO"></label></div>'
   +'<div class="dsec">Who pays</div><div class="dpays">'+Object.keys(PAYS).map(function(p,i){return '<label><input type="radio" name="py" value="'+p+'"'+((d.pays||'operator')===p?' checked':'')+'><span><b>'+PAYS[p]+'</b></span></label>';}).join('')+'</div>'
   +'<label class="dlab" data-dcl hidden>Client<select class="dfield" data-dcs>'+opt(CLIENTS,d.client||CLIENTS[0])+'</select></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Book repair',cls:'cta sm',onClick:function(el){var v=one('[data-rv]',el).value.trim(),c=one('[data-rc]',el).value.replace(/[$,\s]/g,''),h=one('[data-rh]',el).value.trim(),w=one('[data-rw]',el).value.trim();
    if(!v)return err(el,'Say who does the repair.');if(!/^\d+(\.\d+)?$/.test(c))return err(el,'Enter the cost as a number.');if(!/^\d+$/.test(h))return err(el,'Enter hours out of service as a whole number.');if(!w)return err(el,'Say when.');
    var k=snap(),at=nowT(),p=one('input[name=py]:checked',el).value;d.repair={type:one('[data-rt]',el).value,vendor:v,cost:+c,hrs:+h,when:w};d.pays=p;d.client=p==='client'?one('[data-dcs]',el).value:null;d.charge=null;d.stage='booked';
    d.hist.push([at,'Repair booked · '+v+' · '+money(+c)+' · '+h+' h out of service · '+PAYS[p]+(d.client?' ('+d.client+')':''),ME.name]);follow(d);render();undoT('Repair booked. '+d.reg+' is blocked in Schedule for '+h+' h.',k);}}]});
  var el=bd.el;var upd=function(){var c=one('input[name=py]:checked',el);one('[data-dcl]',el).hidden=!(c&&c.value==='client');};all('input[name=py]',el).forEach(function(i){i.addEventListener('change',upd);});upd();}
function repaired(d){dialog({title:'Mark repaired · '+d.id,sub:d.reg+' · every repair needs a maintenance record'+(d.aw?' and a return to service':''),
  body:'<div class="dgrid"><label class="dlab">Maintenance record<input class="dfield" data-rr placeholder="Work order or logbook entry"></label><label class="dlab">Final cost<input class="dfield" inputmode="decimal" data-rf value="'+d.repair.cost+'"></label><label class="dlab">Signed by<input class="dfield" data-rb placeholder="Certificated mechanic or repair station"></label><label class="dlab">Certificate number<input class="dfield" data-rn></label></div>'+(d.aw?'<p class="dm">This also closes '+esc(d.sq)+' and returns '+d.reg+' to service.</p>':'')+'<span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Mark repaired',cls:'cta sm',onClick:function(el){var r=one('[data-rr]',el).value.trim(),b=one('[data-rb]',el).value.trim(),n=one('[data-rn]',el).value.trim(),f=one('[data-rf]',el).value.replace(/[$,\s]/g,'');
    if(!r)return err(el,'Add the maintenance record.');if(!b||!n)return err(el,'Add who signed it and their certificate number.');if(!/^\d+(\.\d+)?$/.test(f))return err(el,'Enter the final cost as a number.');
    var k=snap(),at=nowT();d.repair.rec=r;d.repair.by=b+' · '+n;d.repair.rts=!!d.aw;d.repair.cost=+f;d.stage='repaired';d.hist.push([at,'Repaired · record '+r+(d.aw?' · returned to service':''),b]);follow(d);render();undoT(d.id+' repaired.'+(d.aw?' '+d.reg+' is back in service.':''),k);}}]});}
function sendEv(d){dialog({title:'Send evidence to '+d.client,sub:d.id+' · '+money(d.repair.cost)+' · the client authorizes the charge before it is collected',
  body:'<div class="kinfo">'+ic('lock',16)+'<span>The client gets '+d.photos+' photos, the report and the repair quote. Copies shared outside ORBY have location data removed; the originals stay write-once.</span></div><label class="dlab">Message<textarea class="dfield" rows="3" data-sm>Hello, during '+esc(d.trip||'your recent trip')+' the '+esc(d.place.toLowerCase())+' on '+d.reg+' was damaged. The repair is '+money(d.repair.cost)+'. Photos and the quote are attached for your review.</textarea></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send evidence',cls:'cta sm',onClick:function(el){if(!one('[data-sm]',el).value.trim())return err(el,'Add a message.');var k=snap(),at=nowT();d.charge='sent';d.hist.push([at,'Evidence sent to '+d.client,ME.name]);d.ev.push([at,'Copies shared with '+d.client+' (location removed)',ME.name]);follow(d);render();undoT('Evidence sent to '+d.client+'. Waiting for their authorization.',k);}}]});}
function authDlg(d){dialog({title:'Client response · '+d.client,sub:d.id+' · '+money(d.repair.cost),body:'<div class="dpays"><label><input type="radio" name="ca" value="auth" checked><span><b>Authorized the charge</b></span></label><label><input type="radio" name="ca" value="declined"><span><b>Declined</b><small>Choose another payer afterwards</small></span></label></div><label class="dlab">Note<input class="dfield" data-cn placeholder="For example: approved by email"></label>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record',cls:'cta sm',onClick:function(el){var v=one('input[name=ca]:checked',el).value,k=snap(),at=nowT();d.charge=v;d.hist.push([at,(v==='auth'?'Client authorized the charge':'Client declined the charge')+(one('[data-cn]',el).value.trim()?' · '+one('[data-cn]',el).value.trim():''),ME.name]);follow(d);render();undoT(v==='auth'?d.client+' authorized '+money(d.repair.cost)+'.':d.client+' declined. Choose who pays instead.',k);}}]});}
function paid(d){var k=snap(),at=nowT();d.charge='paid';d.hist.push([at,'Charge collected · '+money(d.repair.cost)+' · recorded in Incidentals',ME.name]);follow(d);render();undoT('Collected '+money(d.repair.cost)+' from '+d.client+'. It’s in Incidentals.',k);}
function closeD(d){var k=snap(),at=nowT();d.stage='closed';d.hist.push([at,'Closed',ME.name]);follow(d);render();undoT('Closed '+d.id+'.',k);}
function paysDlg(d){dialog({title:'Who pays · '+d.id,sub:d.repair?money(d.repair.cost):'',body:'<div class="dpays">'+Object.keys(PAYS).map(function(p){return '<label><input type="radio" name="py2" value="'+p+'"'+(d.pays===p?' checked':'')+'><span><b>'+PAYS[p]+'</b></span></label>';}).join('')+'</div><label class="dlab">Client<select class="dfield" data-dc2>'+opt(CLIENTS,d.client||CLIENTS[0])+'</select></label>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){var p=one('input[name=py2]:checked',el).value,k=snap(),at=nowT();d.pays=p;d.client=p==='client'?one('[data-dc2]',el).value:null;d.charge=null;d.hist.push([at,'Payer set to '+PAYS[p]+(d.client?' ('+d.client+')':''),ME.name]);follow(d);render();undoT('Payer updated.',k);}}]});}
function hist(d){dialog({title:'History · '+d.id,sub:d.reg+' · '+d.title,body:'<div class="llog">'+d.hist.map(function(h){return '<div><span>'+esc(h[0])+'</span><b>'+esc(h[1])+'</b><small>'+esc(h[2])+'</small></div>';}).join('')+'</div>',actions:[{label:'Close',cls:'cta-soft sm'}]});}
function evid(d){dialog({title:'Evidence access · '+d.id,sub:'Append-only. Originals are write-once with time, place and SHA-256; copies shared outside ORBY have location removed.',body:'<div class="llog">'+d.ev.map(function(h){return '<div><span>'+esc(h[0])+'</span><b>'+esc(h[1])+'</b><small>'+esc(h[2])+'</small></div>';}).join('')+'</div>',actions:[{label:'Close',cls:'cta-soft sm'}]});
  d.ev.push([nowT(),'Viewed the evidence log',ME.name]);}
function report(){var acs=FL.map(function(a){return [a.reg,a.reg+' · '+a.model];});
  var trips=function(r){return (TR||[]).filter(function(t){return t.reg===r&&t.start<'2026-11-06T08:00';}).map(function(t){return [t.ref,t.ref+' · '+t.from+' → '+t.to];});};
  var dd=dialog({wide:true,title:'Report damage',sub:'For damage found by someone other than the crew, such as the cleaning team or the FBO. Crew report from the Crew App.',
   body:'<div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-rr2>'+opt(acs,FL[0].reg)+'</select></label><label class="dlab">Last trip<select class="dfield" data-rtr></select></label><label class="dlab">Where<input class="dfield" data-rwh placeholder="Airport and FBO"></label><label class="dlab">What<select class="dfield" data-rwt>'+opt(CATS,'Cabin interior')+'</select></label><label class="dlab full">Exact place<input class="dfield" data-rpl placeholder="Seat 3A armrest, left wing tip…"></label></div>'
    +'<label class="dlab">What happened<textarea class="dfield" rows="3" data-rwhy></textarea></label><label class="dlab">Photos<input class="dfield" type="file" accept="image/*" multiple data-rph style="padding-top:10px"></label><p class="dm" data-rnote></p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Report damage',cls:'cta sm',onClick:function(el){var pl=one('[data-rpl]',el).value.trim(),w=one('[data-rwhy]',el).value.trim();if(!pl)return err(el,'Add the exact place.');if(w.length<6)return err(el,'Describe what happened.');
     var k=snap(),at=nowT(),id='DMG-'+(1043+DM.length-1),f=one('[data-rph]',el).files.length,r=one('[data-rr2]',el).value;
     var x={id:id,reg:r,what:one('[data-rwt]',el).value,place:pl,title:w.split(/[.;]/)[0].slice(0,48),where:one('[data-rwh]',el).value.trim()||acBy(r).loc,trip:one('[data-rtr]',el).value,text:w,by:ME.name,inn:'Reported in ORBY Ops',at:at,photos:f,stage:'reported',aw:null,kind:null,repair:null,pays:null,charge:null,sq:null,hist:[[at,'Reported'+(f?' with '+f+' photo'+(f>1?'s':''):''),ME.name]],ev:f?[[at,f+' originals stored write-once',ME.name]]:[]};
     DM.unshift(x);st.view='review';st.sel=id;if(NARROW.matches)WS.classList.add('open');history.replaceState(null,'','#'+id.toLowerCase());render();undoT('Reported '+id+'. Maintenance assesses it next.',k);}}]});
  var el=dd.el,upd=function(){var r=one('[data-rr2]',el).value,t=trips(r);one('[data-rtr]',el).innerHTML=opt(t.concat([['','Not on a trip']]),t[0]?t[0][0]:'');var w=one('[data-rwt]',el).value;one('[data-rnote]',el).textContent=AWCAT.indexOf(w)>-1?'Damage to '+w.toLowerCase()+' needs a squawk before the next release (135.65). Maintenance logs it when they assess.':'Maintenance decides whether it is cosmetic.';};
  one('[data-rr2]',el).addEventListener('change',upd);one('[data-rwt]',el).addEventListener('change',upd);upd();}
function sheet(title,sub,list,cb){var d=dialog({title:title,sub:sub,body:'<div class="fsheet">'+list.map(function(x){return '<button data-sa="'+x[0]+'">'+ic(x[1],18)+esc(x[2])+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();setTimeout(function(){cb(b.dataset.sa);},60);});}
function act(k,d){if(!d)return;({assess:assess,book:book,done:repaired,send:sendEv,auth:authDlg,paid:paid,close:closeD,pays:paysDlg,hist:hist,ev:evid})[k](d);}
function csv(){var L=[['Report','Aircraft','What','Place','Reported','By','Stage','Airworthiness','Repair','Cost','Hours out','Who pays','Client','Charge']].concat(DM.map(function(d){var r=d.repair||{};return [d.id,d.reg,d.what,d.place,d.at,d.by,d.stage,d.aw==null?'':(d.aw?'Affects':'No'),r.vendor||'',r.cost||'',r.hrs||'',d.pays?PAYS[d.pays]:'',d.client||'',d.charge?CH[d.charge][0]:''];}));
  var t=L.map(function(r){return r.map(function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',');}).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='damage-2026-11-06.csv';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},300);toast('Saved damage-2026-11-06.csv ('+DM.length+' rows).');}

/* ---------- events ---------- */
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-dv]'))){setView(x.dataset.dv);return;}if((x=t.closest('[data-dgo]'))){setView(x.dataset.dgo);return;}
  if(t.closest('[data-dadd]')){report();return;}if(t.closest('[data-dcsv]')){csv();return;}
  if(t.closest('[data-dpmore]')){sheet('Damage and repairs','Records',[['csv','download','Export CSV']],function(){csv();});return;}
  if((x=t.closest('[data-did]'))){select(x.dataset.did);return;}if(t.closest('[data-dback]')){back();return;}
  if(t.closest('[data-dmorec]')){var d=cur();if(d){var n=nextAct(d),l=(n?[[n[0],'ok',n[1]]]:[]).concat([['hist','clock','History'],['ev','lock','Evidence access']]).concat(d.pays&&d.stage!=='closed'?[['pays','dollar','Change who pays']]:[]);sheet(d.id,d.reg+' · '+d.title,l,function(k){act(k,cur());});}return;}
  if((x=t.closest('[data-da]'))){act(x.dataset.da,cur());return;}});
root.addEventListener('input',function(e){if(e.target.matches('[data-dsearch]')){st.q=e.target.value;var b=one('[data-dls]',WS);if(b){var tmp=document.createElement('div');tmp.innerHTML=listHtml();b.innerHTML=one('[data-dls]',tmp).innerHTML;}}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim,.msheet'))return;if(pushed())back();});
addEventListener('resize',function(){document.body.classList.toggle('cpush',!!pushed());});
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toLowerCase(),d=dmBy(h);
  if(d){var v=['review','repair','charges','closed'].find(function(k){return INV[k](d);});st.view=v||'review';st.sel=d.id;WS.classList.add('open');}else if(VH[h]){st.view=VH[h];}
  render();}
window.addEventListener('hashchange',fromHash);fromHash();
})();
