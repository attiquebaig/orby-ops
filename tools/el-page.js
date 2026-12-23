/* empty legs page */
(function(){
var root=document.querySelector('[data-epage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',arrow:'M5 12h14M13 6l6 6-6 6',chev:'M9 6l6 6-6 6',
 plane:'M2 22h20M6.4 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',check:'M20 6 9 17l-5-5',tag:'M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01',
 alert:'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
 down:'M12 5v14M6 13l6 6 6-6',users:'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8',x:'M6 6l12 12M18 6 6 18',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',set:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
/*@@DATA@@*/
var M=FX.money;
var M0=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(String(k)===String(v)?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var num=function(v){v=String(v==null?'':v).replace(/[^0-9.\-]/g,'');return v===''?NaN:parseFloat(v);};
var NOWD=FX.D(NOW_ISO);
var uid=function(p){return p+Math.random().toString(36).slice(2,7);};
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var p2=function(n){return (n<10?'0':'')+n;};
var dt=function(iso,yr){var d=FX.D(iso);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate()+(yr?', '+d.getUTCFullYear():'');};
var hm=function(iso){var d=FX.D(iso);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var dshort=function(iso){var d=FX.D(iso);return MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var win=function(a,b){var same=a.slice(0,10)===b.slice(0,10);return dshort(a)+', '+hm(a)+' – '+(same?'':dshort(b)+', ')+hm(b)+' UTC';};
var isoOf=function(d,t){return d+'T'+(t||'00:00')+':00Z';};
var addH=function(iso,h){return new Date(FX.D(iso).getTime()+h*36e5).toISOString().slice(0,16)+':00Z';};

/* ---------- reference data ---------- */
var AP={OPF:['Miami-Opa Locka',25.907,-80.278],MIA:['Miami',25.795,-80.287],PBI:['West Palm Beach',26.683,-80.096],TEB:['Teterboro',40.850,-74.061],HPN:['White Plains',41.067,-73.708],
  VNY:['Van Nuys',34.210,-118.490],LAX:['Los Angeles',33.942,-118.408],SFO:['San Francisco',37.619,-122.375],LAS:['Las Vegas',36.080,-115.152],ASE:['Aspen',39.223,-106.869],DAL:['Dallas Love',32.847,-96.852],SJC:['San Jose',37.363,-121.929]};
var apName=function(k){return AP[k]?k+' · '+AP[k][0]:k;};
var hrs=function(a,b){if(a===b||!AP[a]||!AP[b])return 0.3;var R=3440.1,r=Math.PI/180,x=AP[a],y=AP[b],dl=(y[1]-x[1])*r,dn=(y[2]-x[2])*r,h=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(x[1]*r)*Math.cos(y[1]*r)*Math.sin(dn/2)*Math.sin(dn/2);
  return Math.round((2*R*Math.asin(Math.sqrt(h))/430+0.3)*10)/10;};
var FLA=(FL||[]).filter(function(a){return !a.off;});
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var FEE=0.01,FET=0.075,SEG=5.30;
var CH=[['mem','ORBY members'],['mkt','ORBY marketplace'],['avi','Avinode'],['cli','My client list']];
var chName=function(k){return (CH.find(function(c){return c[0]===k;})||[k,k])[1];};

/* ---------- sample data (state persists for the session) ---------- */
var KEY='orby-el',S0={
  defs:{disc:40,max:70,floor:25,idle:2,d48:10,d24:10,wd:4,auto:true,ch:['mem','mkt','cli']},
  bases:{},
  dec:[{id:'d1',ac:'N10QR',at:'TEB',land:'2026-11-06T13:59:00Z',after:'ORB-24110',why:'Lands after a client trip'},
       {id:'d2',ac:'N110B',at:'LAS',land:'2026-11-06T20:58:00Z',after:'ORB-24122',why:'Lands after a client trip'}],
  legs:[
   {id:'e1',ac:'N92VT',from:'ASE',to:'DAL',e:'2026-11-13T09:00:00Z',l:'2026-11-14T09:00:00Z',after:'ORB-24131',sell:true,mode:'disc',disc:40,fixed:null,floor:0,auto:true,pax:10,ch:['mem','mkt','cli'],st:'listed',listed:'2026-11-05T10:20:00Z',
     req:[{cl:'Maren Strand',pax:4,at:'2026-11-06T07:12:00Z',ask:null,isNew:true},{cl:'Skyline Brokers',pax:6,at:'2026-11-05T16:40:00Z',ask:7900,isNew:false}]},
   {id:'e2',ac:'N27CJ',from:'PBI',to:'TEB',e:'2026-11-09T12:00:00Z',l:'2026-11-09T22:00:00Z',after:'ORB-24134',sell:true,mode:'fixed',disc:0,fixed:6900,floor:0,auto:false,pax:7,ch:['mem','mkt','avi','cli'],st:'listed',listed:'2026-11-04T14:05:00Z',
     req:[{cl:'Kerr Aviation',pax:3,at:'2026-11-05T09:30:00Z',ask:null,isNew:false}]},
   {id:'e3',ac:'N415LJ',from:'LAS',to:'SFO',e:'2026-11-08T15:00:00Z',l:'2026-11-08T23:00:00Z',after:'ORB-24129',sell:true,mode:'disc',disc:45,fixed:null,floor:0,auto:true,pax:6,ch:['mem','mkt'],st:'listed',listed:'2026-11-05T18:45:00Z',req:[]},
   {id:'e4',ac:'N555EX',from:'TEB',to:'OPF',e:'2026-11-10T13:00:00Z',l:'2026-11-10T18:00:00Z',after:'ORB-24137',sell:false,mode:'disc',disc:40,fixed:null,floor:0,auto:true,pax:9,ch:[],st:'ret',why:'Sell switched off · flies back as a Part 91 ferry for its A-check at OPF'},
   {id:'e5',ac:'N110B',from:'ASE',to:'VNY',e:'2026-10-10T09:00:00Z',l:'2026-10-10T20:00:00Z',after:'ORB-24031',sell:true,mode:'disc',disc:42,fixed:null,floor:0,auto:true,pax:9,ch:['mem','mkt','cli'],st:'booked',dep:'2026-10-10T15:30:00Z',cl:'Maren Strand',sold:null},
   {id:'e6',ac:'N10QR',from:'PBI',to:'OPF',e:'2026-10-18T08:00:00Z',l:'2026-10-18T20:00:00Z',after:'ORB-24047',sell:true,mode:'disc',disc:38,fixed:null,floor:0,auto:true,pax:14,ch:['mem','mkt','cli'],st:'booked',dep:'2026-10-18T13:00:00Z',cl:'Rafael Ortiz',sold:null},
   {id:'e7',ac:'N50OR',from:'VNY',to:'TEB',e:'2026-10-20T07:00:00Z',l:'2026-10-20T19:00:00Z',after:'ORB-24051',sell:true,mode:'disc',disc:45,fixed:null,floor:0,auto:true,pax:13,ch:['mem','mkt'],st:'wd',out:'exp'},
   {id:'e8',ac:'N92VT',from:'TEB',to:'DAL',e:'2026-10-12T09:00:00Z',l:'2026-10-12T21:00:00Z',after:'ORB-24036',sell:true,mode:'disc',disc:40,fixed:null,floor:0,auto:true,pax:10,ch:['mem','cli'],st:'wd',out:'you'}]};
var S;try{S=JSON.parse(sessionStorage.getItem(KEY)||'null');}catch(e){S=null;}
if(!S)S=JSON.parse(JSON.stringify(S0));
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
var baseOf=function(r){return S.bases[r]!=null?S.bases[r]:(acBy(r)||{}).base||'';};
var charter=function(L){var a=acBy(L.ac),h=hrs(L.from,L.to);return {h:h,rate:a?a.rate:5000,v:Math.round(h*(a?a.rate:5000))};};
var floorOf=function(L){var c=charter(L);return L.floor||Math.round(c.v*S.defs.floor/100);};
var priceAt=function(L,whenIso){var c=charter(L);if(L.mode==='fixed')return Math.max(L.fixed||0,floorOf(L));var d=L.disc;
  if(L.auto&&whenIso){var hb=(FX.D(L.e)-FX.D(whenIso))/36e5;if(hb<=48)d+=S.defs.d48;if(hb<=24)d+=S.defs.d24;d=Math.min(d,Math.max(S.defs.max,L.disc));}
  return Math.max(Math.round(c.v*(1-d/100)),floorOf(L));};
var discAt=function(L,whenIso){var c=charter(L);return c.v?Math.round((1-priceAt(L,whenIso)/c.v)*100):0;};
var nextDrop=function(L){if(L.mode!=='disc'||!L.auto)return null;var t48=addH(L.e,-48),t24=addH(L.e,-24);
  if(FX.D(t48)>NOWD&&priceAt(L,t48)<priceAt(L,NOW_ISO))return {at:t48,p:priceAt(L,t48)};
  if(FX.D(t24)>NOWD&&priceAt(L,t24)<priceAt(L,NOW_ISO))return {at:t24,p:priceAt(L,t24)};return null;};
var decs=function(){return S.dec.filter(function(d){return baseOf(d.ac)&&baseOf(d.ac)!==d.at;});};
var byst=function(s){return S.legs.filter(function(L){if(L.st==='booked'&&!L.sold)L.sold=Math.round(charter(L).v*(1-L.disc/100)/10)*10;return L.st===s;});};
var newReq=function(){return byst('listed').reduce(function(a,L){return a+(L.req||[]).filter(function(r){return r.isNew;}).length;},0);};

var st={det:null};
var W={};

/* ---------- tiles ---------- */
function tilesHtml(){var D=decs(),Li=byst('listed'),B=byst('booked'),rec=B.reduce(function(a,L){return a+L.sold*(1-FEE);},0),
    avg=B.length?Math.round(B.reduce(function(a,L){var c=charter(L);return a+(1-L.sold/c.v)*100;},0)/B.length):null,nr=newReq();
  var t=function(k,l,v,s,i,cls){return '<button class="ztile'+(cls?' '+cls:'')+'" data-jump="'+k+'"><span class="ztl">'+ic(i,15)+l+'</span><b class="ztv">'+v+'</b><span class="zts">'+s+'</span></button>';};
  return '<div class="ztiles bz">'+t('dec','Need a decision',D.length,'aircraft away from home, nothing scheduled','alert',D.length?'warn':'')
    +t('listed','Listed now',Li.length,nr?nr+' new request'+(nr===1?'':'s'):'no new requests','tag','accent')
    +t('booked','Booked',B.length,M0(rec)+' recovered','check','ok')
    +t('booked','Average discount',avg==null?'—':avg+'%','on booked empty legs','down')+'</div>';}

/* ---------- needs your decision ---------- */
function decHtml(){var D=decs();
  var rows=D.map(function(d){var a=acBy(d.ac),b=baseOf(d.ac),c=charter({ac:d.ac,from:d.at,to:b}),idle=(NOWD-FX.D(d.land))/36e5,
      when=idle>0?'Idle '+(idle<1?'under 1 h':Math.floor(idle)+' h')+' at '+d.at:'Lands '+dt(d.land)+' · '+hm(d.land)+' UTC';
    return '<div class="eldec"><span class="elic">'+ic('plane',18)+'</span><span class="eldm"><b>'+esc(d.ac)+' · '+esc(a?a.model:'')+'</b><small>'+esc(when)+' after <span class="elnw">'+esc(d.after)+'</span> · home base '+esc(b)+'</small></span>'
     +'<span class="eldr"><span class="elrt">'+esc(d.at)+ic('arrow',14)+esc(b)+'</span><small>'+c.h.toFixed(1)+' h · charter value '+M0(c.v)+'</small></span>'
     +'<button class="cta sm" data-plan="'+d.id+'">Plan the return</button></div>';}).join('');
  return '<div class="bhd"><div><h2>Needs your decision'+(D.length?' <span class="elcount">'+D.length+'</span>':'')+'</h2><p>Aircraft that land away from home with no flight scheduled from there within '+S.defs.idle+' h. When does it return, and do you want to sell the return as an empty leg?</p></div></div>'
   +(D.length?'<div class="eldecs">'+rows+'</div>':'<div class="kempty elempty">'+ic('check',22,2)+'<b>Every aircraft is home or has its next flight</b><small>You’re asked here when one isn’t.</small></div>');}

/* ---------- tables ---------- */
var route=function(L){var a=acBy(L.ac);return '<b class="elrt">'+esc(L.from)+ic('arrow',13)+esc(L.to)+'</b><small>'+esc(L.ac)+' · '+esc(a?a.model:'')+'</small>';};
var acCell=function(L){var a=acBy(L.ac);return esc(L.ac)+'<small>'+esc(a?a.model:'')+'</small>';};
var CHS={mem:'Members',mkt:'Marketplace',avi:'Avinode',cli:'Client list'};
var chips=function(L){return '<span class="elch">'+L.ch.map(function(k){return esc(CHS[k]||k);}).join(' · ')+'</span>';};
var empty=function(t){return '<div class="kempty elempty sm"><small>'+t+'</small></div>';};
function listedHtml(){var L=byst('listed').sort(function(a,b){return a.e<b.e?-1:1;});
  var rows=L.map(function(x){var p=priceAt(x,NOW_ISO),nd=nextDrop(x),nr=(x.req||[]).filter(function(r){return r.isNew;}).length,n=(x.req||[]).length;
    return '<div class="ltr elr ellink" role="row" tabindex="0" data-leg="'+x.id+'" aria-label="Open '+esc(x.from+' to '+x.to)+'"><span role="cell" class="fzb">'+route(x)+'</span>'
     +'<span role="cell" data-l="Departure window" class="fzb">'+esc(win(x.e,x.l))+'<small>'+(Math.round((FX.D(x.e)-NOWD)/36e5)>48?'In '+Math.round((FX.D(x.e)-NOWD)/864e5)+' days':'In '+Math.max(0,Math.round((FX.D(x.e)-NOWD)/36e5))+' h')+'</small></span>'
     +'<span role="cell" data-l="Price" class="fzb fzn"><b>'+M0(p)+'</b><small>'+(x.mode==='fixed'?'Fixed price':discAt(x,NOW_ISO)+'% off')+(nd?' · '+M0(nd.p)+' from '+dshort(nd.at)+', '+hm(nd.at):'')+'</small></span>'
     +'<span role="cell" data-l="Channels">'+chips(x)+'</span>'
     +'<span role="cell" data-l="Interest">'+(n?'<span class="elint">'+n+' request'+(n===1?'':'s')+(nr?pill(nr+' new','accent'):'')+'</span>':'<span class="elmute">No requests yet</span>')+'</span></div>';}).join('');
  return '<div class="bhd"><div><h2>Listed</h2><p>Returns on sale now. Prices include automatic drops; clients see the all-in price with tax.</p></div></div>'
   +(L.length?'<div class="ltbl fzt eltbl elL" role="table"><div class="lth" role="row"><span>Route</span><span>Departure window</span><span>Price</span><span>Channels</span><span>Interest</span></div>'+rows+'</div>':empty('No empty legs listed.'));}
function bookedHtml(){var L=byst('booked').sort(function(a,b){return a.dep<b.dep?1:-1;});
  var rows=L.map(function(x){var c=charter(x);return '<div class="ltr elr" role="row"><span role="cell" class="fzb">'+route(x)+'</span>'
     +'<span role="cell" data-l="Departs" class="fzb">'+dt(x.dep)+'<small>'+hm(x.dep)+' UTC</small></span><span role="cell" data-l="Client" class="fzb">'+esc(x.cl)+'<small>Whole aircraft</small></span>'
     +'<span role="cell" data-l="Sold for" class="fzb fzn"><b>'+M0(x.sold)+'</b><small>'+Math.round((1-x.sold/c.v)*100)+'% off '+M0(c.v)+'</small></span><span role="cell" data-l="Recovered" class="fzn"><b class="elok">'+M(x.sold*(1-FEE))+'</b></span></div>';}).join('');
  return '<div class="bhd"><div><h2>Booked</h2><p>Returns a client bought. Recovered is what you keep after the 1% ORBY operator fee, on a flight that would have flown empty.</p></div></div>'
   +(L.length?'<div class="ltbl fzt eltbl elB" role="table"><div class="lth" role="row"><span>Route</span><span>Departs</span><span>Client</span><span>Sold for</span><span>Recovered</span></div>'+rows+'</div>':empty('Nothing booked yet.'));}
function retHtml(){var L=byst('ret');
  var rows=L.map(function(x){return '<div class="ltr elr" role="row"><span role="cell" class="fzb">'+route(x)+'</span><span role="cell" data-l="Departure window" class="fzb">'+esc(win(x.e,x.l))+'<small>Return after '+esc(x.after)+'</small></span>'
     +'<span role="cell" data-l="Why not listed" class="fzb elwhy">'+esc(x.why)+'</span><span role="cell" class="elact"><button class="cta-soft sm" data-list="'+x.id+'">List it</button></span></div>';}).join('');
  return '<div class="bhd"><div><h2>Returning, not listed</h2><p>Planned returns that nobody can book. They fly as Part 91 ferries.</p></div></div>'
   +(L.length?'<div class="ltbl fzt eltbl elR" role="table"><div class="lth" role="row"><span>Route</span><span>Departure window</span><span>Why not listed</span><span></span></div>'+rows+'</div>':empty('Every planned return is listed.'));}
var OUT={exp:['Expired · not sold','mute'],you:['Withdrawn by you','mute'],trip:['Withdrawn · trip changed','warn']};
function wdHtml(){var L=byst('wd').sort(function(a,b){return a.e<b.e?1:-1;});
  var rows=L.map(function(x){var o=OUT[x.out]||OUT.you;return '<div class="ltr elr" role="row"><span role="cell" class="fzb">'+route(x)+'</span>'
     +'<span role="cell" data-l="Window" class="fzb">'+esc(win(x.e,x.l))+'</span><span role="cell" data-l="Outcome" class="fzb">'+pill(o[0],o[1])+'<small>Return after '+esc(x.after)+'</small></span></div>';}).join('');
  return '<div class="bhd"><div><h2>Withdrawn and expired</h2><p>Listings withdrawn by you, or automatically '+S.defs.wd+' h before the latest departure when unsold.</p></div></div>'
   +(L.length?'<div class="ltbl fzt eltbl elW" role="table"><div class="lth" role="row"><span>Route</span><span>Window</span><span>Outcome</span></div>'+rows+'</div>':empty('Nothing withdrawn or expired.'));}
function basesHtml(){var aps=[['','Not set']].concat(Object.keys(AP).sort().map(function(k){return [k,apName(k)];}));
  return '<div class="bhd"><div><h2>Home bases</h2><p>ORBY asks you about an aircraft when it lands away from its home base and nothing is scheduled from there.</p></div></div>'
   +'<div class="elbases">'+FLA.map(function(a){var b=baseOf(a.reg);return '<label class="dlab elbase"><span>'+esc(a.reg)+' · '+esc(a.model)+'</span><select class="dfield'+(b?'':' elunset')+'" data-base="'+a.reg+'" aria-label="Home base for '+esc(a.reg)+'">'+opt(aps,b)+'</select>'+(b?'':'<small class="elwarn">'+ic('alert',13)+'Not set: ORBY can’t tell when it’s away</small>')+'</label>';}).join('')+'</div>';}

/* ---------- plan the return ---------- */
function planDialog(src){
  /* src: {dec} | {leg} | {ac, from, adhoc} */
  var d=src.dec,L=src.leg,a=acBy(d?d.ac:(L?L.ac:src.ac)),reg=a.reg,from=d?d.at:(L?L.from:src.from),D=S.defs,
      crewFree=d?addH(d.land,10.5):addH(NOW_ISO,2);
  if(FX.D(crewFree)<NOWD)crewFree=addH(NOW_ISO,1);
  var e0=crewFree.slice(0,14)+'00:00Z';
  var T=L?{to:L.to,ed:L.e.slice(0,10),et:hm(L.e),ld:L.l.slice(0,10),lt:hm(L.l),other:false,sell:true,mode:L.mode,disc:L.disc||D.disc,fixed:L.fixed||'',floor:L.floor||'',auto:L.auto,pax:L.pax,ch:L.ch.length?L.ch.slice():D.ch.slice()}
        :{to:baseOf(reg)||from,ed:e0.slice(0,10),et:hm(e0),ld:addH(e0,24).slice(0,10),lt:hm(e0),other:false,sell:true,mode:'disc',disc:D.disc,fixed:'',floor:'',auto:D.auto,pax:a.seats,ch:D.ch.slice()};
  if(T.to===from)T.to=Object.keys(AP).find(function(k){return k!==from;});
  var aps=Object.keys(AP).filter(function(k){return k!==from;}).sort().map(function(k){return [k,apName(k)+(k===baseOf(reg)?' (home base)':'')];});
  var info=d?'<b>'+reg+' '+(FX.D(d.land)<NOWD?'landed':'lands')+' at '+from+'</b> '+dt(d.land)+' · '+hm(d.land)+' UTC after '+d.after+'. Its home base is '+(baseOf(reg)||'not set')+'. '
     :(L?'<b>'+reg+' returns '+L.from+' → '+L.to+'</b> after '+L.after+'. ':'<b>'+reg+' at '+from+'</b>, a positioning flight you already know about. ');
  info+='Saving puts the return on the schedule with crew, duty and 135.267 time like any other leg. Unsold and unlisted, it flies as a Part 91 ferry; once you list it, it is planned as a Part 135 leg (release, manifest, FRAT and flight locating) so a buyer can board.'+(d?' The crew of '+d.after+' are free from '+dt(crewFree)+' · '+hm(crewFree)+' UTC (planned release + 10 h rest).':'');
  var body='<div class="elinfo">'+ic('info',16)+'<p>'+info+'</p></div>'
   +'<div class="dgrid"><div class="dlab">From<div class="dfield elro">'+esc(apName(from))+'</div><small>Where the aircraft is now</small></div>'
   +'<label class="dlab">To<select class="dfield" data-f="to">'+opt(aps,T.to)+'</select><small>Its home base by default. Choose another airport to reposition somewhere else.</small></label>'
   +'<label class="dlab"><span>Earliest departure (UTC) <i class="req">*</i></span><span class="tdt"><input class="dfield" type="date" data-f="ed" value="'+T.ed+'"><input class="dfield" type="time" data-f="et" value="'+T.et+'"></span></label>'
   +'<label class="dlab"><span>Latest departure (UTC) <i class="req">*</i></span><span class="tdt"><input class="dfield" type="date" data-f="ld" value="'+T.ld+'"><input class="dfield" type="time" data-f="lt" value="'+T.lt+'"></span></label></div>'
   +'<small class="elhint">The wider the window, the easier it sells. Legality is checked again for the exact time a client books.</small>'
   +'<label class="elcheck"><input type="checkbox" data-f="other"'+(T.other?' checked':'')+'><span>Another crew will fly the return (assign them on the schedule)</span></label>'
   +'<label class="fztog elsell"><span><b>Sell this flight as an empty leg</b><small>Off: the aircraft still flies back as a Part 91 ferry, and nobody can book it. On: it is planned as a Part 135 leg from the moment it is listed. No client ever rides a Part 91 leg.</small></span><input type="checkbox" role="switch" data-f="sell"'+(T.sell?' checked':'')+'></label>'
   +'<div class="elsellbox" data-sellbox><h4 class="elh">Price</h4>'
   +'<div class="dgrid"><label class="dlab">Pricing<select class="dfield" data-f="mode">'+opt([['disc','Discount from the charter price'],['fixed','Fixed price']],T.mode)+'</select></label>'
   +'<label class="dlab">Lowest price you’ll accept (USD)<input class="dfield" inputmode="numeric" data-f="floor" value="'+esc(T.floor)+'" placeholder=""></label></div>'
   +'<small class="elhint">The lowest price defaults to '+D.floor+'% of the charter value. Automatic drops and offers never go below it.</small>'
   +'<label class="dlab elfull" data-discbox><span class="elrow">Discount <b class="elpct" data-pct>'+T.disc+'%</b></span><span class="elrangebox"><input type="range" min="0" max="'+D.max+'" step="5" data-f="disc" value="'+T.disc+'" class="elrange" aria-label="Discount"></span><span class="elticks" aria-hidden="true"><span>0%</span><span>'+Math.round(D.max/2)+'%</span><span>'+D.max+'%</span></span></label>'
   +'<label class="dlab elfull" data-fixedbox><span>Fixed price (USD) <i class="req">*</i></span><input class="dfield" inputmode="numeric" data-f="fixed" value="'+esc(T.fixed)+'" placeholder="e.g. 6900"></label>'
   +'<div class="elsum" data-sum></div>'
   +'<label class="fztog" data-autobox><span><b>Lower the price automatically as departure gets closer</b><small>Discount pricing only: +'+D.d48+'% off 48 h before the window, +'+D.d24+'% more at 24 h, up to '+D.max+'% off and never below your floor. A client who asked before a drop pays the lower of the two prices.</small></span><input type="checkbox" role="switch" data-f="auto"'+(T.auto?' checked':'')+'></label>'
   +'<h4 class="elh">Who can book it</h4><p class="elnote">On ORBY members and the ORBY marketplace, the price clients see already includes ORBY’s service fee, from the first price shown. Sold as a whole aircraft only.</p>'
   +'<div class="dgrid"><label class="dlab">Most passengers<input class="dfield" inputmode="numeric" data-f="pax" value="'+T.pax+'"><small>A cap for this flight, up to the '+a.seats+' seats in '+reg+'.</small></label><div></div></div>'
   +'<div class="elchs">'+CH.map(function(c){return '<label class="elcheck"><input type="checkbox" data-ch="'+c[0]+'"'+(T.ch.indexOf(c[0])>-1?' checked':'')+'><span>'+c[1]+'</span></label>';}).join('')+'</div>'
   +'<p class="elnote">Withdrawn automatically '+D.wd+' h before the latest departure if nobody books it. Every listing names the operator in control and shows the all-in price with 7.5% FET; the $5.30 segment fee per passenger is added at checkout. If the trip this return comes from is retimed, re-tailed or cancelled, the listing is withdrawn.</p></div>'
   +'<p class="derr" role="alert"></p>';
  var dlg=dialog({title:(L?'Edit the return of ':'Plan the return of ')+reg,sub:a.model+' · '+a.seats+' seats · home base '+(baseOf(reg)||'not set'),wide:true,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:L?'Save changes':'Save return',cls:'cta sm',onClick:function(el){return submit(el);}}]});
  var el=dlg.el;el.classList.add('eldlg');
  var f=function(k){return one('[data-f="'+k+'"]',el);};
  function read(){return {to:f('to').value,e:isoOf(f('ed').value,f('et').value),l:isoOf(f('ld').value,f('lt').value),other:f('other').checked,sell:f('sell').checked,mode:f('mode').value,disc:+f('disc').value,fixed:num(f('fixed').value),floor:num(f('floor').value),auto:f('auto').checked,pax:num(f('pax').value),ch:all('[data-ch]',el).filter(function(x){return x.checked;}).map(function(x){return x.dataset.ch;})};}
  function upd(){var R=read(),Lx={ac:reg,from:from,to:R.to,e:R.e,mode:R.mode,disc:R.disc,fixed:R.fixed,floor:isNaN(R.floor)?0:R.floor,auto:R.auto},c=charter(Lx);
    one('[data-sellbox]',el).hidden=!R.sell;one('[data-fixedbox]',el).hidden=R.mode!=='fixed';one('[data-discbox]',el).hidden=R.mode!=='disc';one('[data-autobox]',el).hidden=R.mode!=='disc';
    one('[data-pct]',el).textContent=R.disc+'%';f('floor').placeholder=String(Math.round(c.v*D.floor/100));
    var p=R.mode==='fixed'?(isNaN(R.fixed)?0:R.fixed):Math.max(Math.round(c.v*(1-R.disc/100)),floorOf(Lx)),pax=Math.max(1,Math.min(isNaN(R.pax)?a.seats:R.pax,a.seats)),seg=SEG*pax,fet=p*FET;
    one('[data-sum]',el).innerHTML='<div><small>Charter value '+esc(from)+' → '+esc(R.to)+'</small><b>'+M0(c.v)+'</b><small>'+c.h.toFixed(1)+' h at '+M0(c.rate)+'/h</small></div>'
      +'<div><small>Empty-leg price</small><b>'+M0(p)+'</b><small>'+(c.v?Math.round((1-p/c.v)*100):0)+'% off</small></div>'
      +'<div class="elpay"><small>Client pays</small><b>'+M(p+fet)+'</b><small>incl. '+M(fet)+' FET · + $5.30 per passenger ('+M(seg)+' for '+pax+')</small></div>';}
  function submit(el_){var R=read(),now=NOWD;
    if(!f('ed').value||!f('ld').value)return err(el_,'Enter the earliest and latest departure.');
    if(FX.D(R.e)<now)return err(el_,'The earliest departure is in the past.');
    if(FX.D(R.l)<=FX.D(R.e))return err(el_,'The latest departure has to be after the earliest.');
    if(R.sell){
      if((FX.D(R.l)-now)/36e5<=D.wd)return err(el_,'The latest departure is less than '+D.wd+' h away, so the listing would be withdrawn at once. Widen the window or switch selling off.');
      if(R.mode==='fixed'&&!(R.fixed>0))return err(el_,'Enter a fixed price.');
      if(!isNaN(R.floor)&&R.floor<0)return err(el_,'The lowest price can’t be negative.');
      var c=charter({ac:reg,from:from,to:R.to}),pr=R.mode==='fixed'?R.fixed:Math.round(c.v*(1-R.disc/100));
      if(!isNaN(R.floor)&&R.floor>pr)return err(el_,'The lowest price you’ll accept is above the empty-leg price ('+M0(pr)+').');
      if(isNaN(R.pax)||R.pax<1||R.pax>a.seats)return err(el_,'Most passengers must be between 1 and '+a.seats+'.');
      if(!R.ch.length)return err(el_,'Choose at least one place to sell it.');}
    var leg=L||{id:uid('e'),ac:reg,from:from,req:[],after:d?d.after:'a positioning flight'};
    Object.assign(leg,{to:R.to,e:R.e,l:R.l,sell:R.sell,mode:R.mode,disc:R.disc,fixed:R.mode==='fixed'?R.fixed:null,floor:isNaN(R.floor)?0:R.floor,auto:R.mode==='disc'&&R.auto,pax:isNaN(R.pax)?a.seats:R.pax,ch:R.sell?R.ch:[],other:R.other});
    if(R.sell){leg.st='listed';leg.listed=leg.listed||NOW_ISO;delete leg.why;}else{leg.st='ret';leg.why='Sell switched off · flies as a Part 91 ferry';}
    if(!L)S.legs.push(leg);
    if(d)S.dec=S.dec.filter(function(x){return x.id!==d.id;});
    save();render();
    toast((L?'Return updated · ':'Return planned · ')+reg+' '+from+' → '+R.to+(R.sell?'. Listed on '+R.ch.length+' channel'+(R.ch.length===1?'':'s')+'.':'. On the schedule as a Part 91 ferry.'),{action:'Open schedule',onAction:function(){go('schedule#');}});
    return true;}
  el.addEventListener('input',upd);el.addEventListener('change',upd);upd();
}

/* ---------- listing details ---------- */
function legDialog(id){var L=S.legs.find(function(x){return x.id===id;});if(!L)return;var a=acBy(L.ac),c=charter(L),p=priceAt(L,NOW_ISO),fl=floorOf(L);
  var steps=[['Now',NOW_ISO]];if(L.mode==='disc'&&L.auto){var t48=addH(L.e,-48),t24=addH(L.e,-24);if(FX.D(t48)>NOWD)steps.push(['48 h before',t48]);if(FX.D(t24)>NOWD)steps.push(['24 h before',t24]);}
  var ladder='<div class="elladder">'+steps.map(function(s,i){var pr=priceAt(L,s[1]);return '<div class="'+(i===0?'on':'')+'"><small>'+s[0]+(i?' · '+dshort(s[1])+', '+hm(s[1]):'')+'</small><b>'+M0(pr)+'</b><small>'+Math.round((1-pr/c.v)*100)+'% off</small></div>';}).join('')
    +'<div class="fl"><small>Your floor</small><b>'+M0(fl)+'</b><small>never lower</small></div></div>';
  var R=(L.req||[]).map(function(r){return '<div class="elreq"><span class="bzav">'+esc(r.cl.split(' ').map(function(w){return w[0];}).join('').slice(0,2))+'</span><span><b>'+esc(r.cl)+(r.isNew?' '+pill('New','accent'):'')+'</b><small>'+r.pax+' passengers · asked '+dt(r.at)+', '+hm(r.at)+' UTC'+(r.ask?' · offers '+M0(r.ask):'')+'</small></span><button class="cta-soft sm" data-openreq>Open request</button></div>';}).join('');
  var body='<div class="elhead"><div><b class="elrt big">'+esc(L.from)+ic('arrow',16)+esc(L.to)+'</b><small>'+esc(L.ac)+' · '+esc(a?a.model:'')+' · return after '+esc(L.after)+'</small></div>'+pill('Listed','accent')+'</div>'
   +'<div class="elkv"><div><small>Departure window</small><b>'+esc(win(L.e,L.l))+'</b></div><div><small>Charter value</small><b>'+M0(c.v)+'</b></div><div><small>Most passengers</small><b>'+L.pax+' of '+(a?a.seats:L.pax)+'</b></div><div><small>Sold on</small><b>'+L.ch.map(chName).join(', ')+'</b></div></div>'
   +'<h4 class="elh">'+(L.mode==='fixed'?'Price':'Price and automatic drops')+'</h4>'+(L.mode==='fixed'?'<div class="elladder"><div class="on"><small>Fixed price</small><b>'+M0(p)+'</b><small>'+Math.round((1-p/c.v)*100)+'% off</small></div></div>':ladder)
   +'<h4 class="elh">Requests</h4>'+(R||'<p class="elnote">No requests yet. Requests from clients show here and in Requests.</p>')
   +'<p class="elnote">Withdrawn automatically '+dt(addH(L.l,-S.defs.wd))+' · '+hm(addH(L.l,-S.defs.wd))+' UTC if nobody books it.</p>';
  var dlg=dialog({title:'Empty leg · '+L.from+' → '+L.to,sub:'Listed '+dt(L.listed)+' · '+hm(L.listed)+' UTC',wide:true,body:body,actions:[
    {label:'Withdraw',cls:'cta-soft sm elbad',onClick:function(){setTimeout(function(){withdraw(L.id);},30);return true;}},
    {label:'Edit',cls:'cta-soft sm',onClick:function(){setTimeout(function(){planDialog({leg:L});},30);return true;}},
    {label:'Done',cls:'cta sm'}]});
  (L.req||[]).forEach(function(r){r.isNew=false;});save();render();
  dlg.el.classList.add('eldlg');
  dlg.el.addEventListener('click',function(e){if(e.target.closest('[data-openreq]')){go('requests#');}});}
function withdraw(id){var L=S.legs.find(function(x){return x.id===id;});if(!L)return;
  dialog({title:'Withdraw this empty leg?',sub:L.from+' → '+L.to+' · '+L.ac,body:'<p class="elnote">It comes off every channel straight away'+((L.req||[]).length?' and the '+L.req.length+' client'+(L.req.length===1?'':'s')+' who asked are told it’s no longer available':'')+'. The return stays on the schedule as a Part 91 ferry.</p>',
    actions:[{label:'Keep it listed',cls:'cta-soft sm'},{label:'Withdraw',cls:'cta sm elbadfill',onClick:function(){var prev=JSON.stringify(L);L.st='wd';L.out='you';save();render();
      toast('Empty leg withdrawn · '+L.from+' → '+L.to+'.',{action:'Undo',onAction:function(){Object.assign(L,JSON.parse(prev));save();render();toast('Listed again.');}});return true;}}]});}

/* ---------- add / defaults ---------- */
function addDialog(){var body='<div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-f="ac">'+opt(FLA.map(function(a){return [a.reg,a.reg+' · '+a.model];}),FLA[0].reg)+'</select></label>'
   +'<label class="dlab">From<select class="dfield" data-f="from">'+opt(Object.keys(AP).sort().map(function(k){return [k,apName(k)];}),FLA[0].loc)+'</select><small data-fromhint></small></label></div><p class="derr" role="alert"></p>';
  var dlg=dialog({title:'Add an empty leg',sub:'For an aircraft ORBY didn’t flag, for example a positioning flight you already know about.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Continue',cls:'cta sm',onClick:function(el){
    var ac=one('[data-f="ac"]',el).value,fr=one('[data-f="from"]',el).value;
    if(S.legs.some(function(L){return L.ac===ac&&(L.st==='listed'||L.st==='ret');}))return err(el,ac+' already has a planned return. Edit it from the Listed tab instead.');
    setTimeout(function(){planDialog({ac:ac,from:fr});},30);return true;}}]});
  dlg.el.classList.add('eldlg');var el=dlg.el,hint=function(){var a=acBy(one('[data-f="ac"]',el).value);one('[data-fromhint]',el).textContent='Now at '+a.loc+' · home base '+(baseOf(a.reg)||'not set');};
  one('[data-f="ac"]',el).addEventListener('change',function(){var a=acBy(this.value);one('[data-f="from"]',el).value=a.loc;hint();});hint();}
function defaultsDialog(){var D=S.defs,F=[['disc','Default discount (%)'],['max','Most an automatic drop can reach (%)'],['floor','Default floor (% of charter value)'],['idle','Ask me after the aircraft has been idle away from home for (hours)'],['d48','Drop 48 h before (+% off)'],['d24','Drop 24 h before (+% off)'],['wd','Withdraw if unsold, hours before the latest departure']];
  var body='<div class="dgrid eldefs">'+F.map(function(x){return '<label class="dlab"><span class="ellab"><span>'+x[1]+'&nbsp;<i class="req">*</i></span></span><input class="dfield" inputmode="numeric" data-d="'+x[0]+'" value="'+D[x[0]]+'"></label>';}).join('')+'</div>'
   +'<label class="fztog"><span><b>Lower prices automatically by default</b></span><input type="checkbox" role="switch" data-d="auto"'+(D.auto?' checked':'')+'></label>'
   +'<h4 class="elh">Sell on by default</h4><div class="elchs">'+CH.map(function(c){return '<label class="elcheck"><input type="checkbox" data-dch="'+c[0]+'"'+(D.ch.indexOf(c[0])>-1?' checked':'')+'><span>'+c[1]+'</span></label>';}).join('')+'</div><p class="derr" role="alert"></p>';
  var dlg=dialog({title:'Empty-leg defaults',sub:'Used when you plan a new return. You can change any of them per leg.',wide:true,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save defaults',cls:'cta sm',onClick:function(el){
    var v={};for(var i=0;i<F.length;i++){var n=num(one('[data-d="'+F[i][0]+'"]',el).value);if(isNaN(n)||n<0)return err(el,'Enter a number for “'+F[i][1]+'”.');v[F[i][0]]=n;}
    if(v.disc>90||v.max>90)return err(el,'Discounts can’t go above 90%.');
    if(v.max<v.disc)return err(el,'The most an automatic drop can reach has to be at least the default discount.');
    if(v.floor>100)return err(el,'The floor is a share of the charter value, up to 100%.');
    if(v.idle<1||v.idle>48)return err(el,'Ask after 1 to 48 hours idle.');
    if(v.d48>50||v.d24>50)return err(el,'Each automatic drop can be up to 50%.');
    if(v.wd<1||v.wd>48)return err(el,'Withdraw between 1 and 48 hours before the latest departure.');
    var ch=all('[data-dch]',el).filter(function(x){return x.checked;}).map(function(x){return x.dataset.dch;});if(!ch.length)return err(el,'Choose at least one place to sell by default.');
    v.auto=one('[data-d="auto"]',el).checked;v.ch=ch;S.defs=v;save();render();toast('Empty-leg defaults saved. They apply to returns you plan from now on.');return true;}}]});
  dlg.el.classList.add('eldlg');}

/* ---------- shell ---------- */
function shell(){root.querySelector('[data-ews]').innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv eldeck" data-sec="dec"></section>'
  +'<section class="bcard rv" data-sec="listed"></section><section class="bcard rv" data-sec="booked"></section><section class="bcard rv" data-sec="ret"></section><section class="bcard rv" data-sec="wd"></section><section class="bcard rv" data-sec="bases"></section>';
  ['tiles','dec','listed','booked','ret','wd','bases'].forEach(function(k){W[k]=one('[data-sec="'+k+'"]',root);});}
function render(){W.tiles.innerHTML=tilesHtml();W.dec.innerHTML=decHtml();W.listed.innerHTML=listedHtml();W.booked.innerHTML=bookedHtml();W.ret.innerHTML=retHtml();W.wd.innerHTML=wdHtml();W.bases.innerHTML=basesHtml();}

root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-eadd]')){addDialog();return;}
  if(t.closest('[data-edefs]')){defaultsDialog();return;}
  if((b=t.closest('[data-plan]'))){var d=S.dec.find(function(x){return x.id===b.dataset.plan;});if(d)planDialog({dec:d});return;}
  if((b=t.closest('[data-leg]'))){legDialog(b.dataset.leg);return;}
  if((b=t.closest('[data-list]'))){var L=S.legs.find(function(x){return x.id===b.dataset.list;});if(L){if(!L.ch.length)L.ch=S.defs.ch.slice();planDialog({leg:L});}return;}
  if((b=t.closest('[data-jump="dec"]'))){var dc=W.dec;if(dc)scrollTo({top:dc.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});return;}
});
root.addEventListener('keydown',function(e){var b=e.target.closest&&e.target.closest('[data-leg]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();legDialog(b.dataset.leg);}});
root.addEventListener('change',function(e){var s=e.target.closest('[data-base]');if(!s)return;var r=s.dataset.base,v=s.value,a=acBy(r);
  S.bases[r]=v;save();render();toast(v?r+' home base set to '+apName(v)+'.':r+' home base cleared. ORBY won’t ask about it until one is set.');});
shell();render();
/* fit to the screen on desktop: only the panels scroll */
function fitTop(){root.style.setProperty('--mtop',Math.max(0,Math.round(root.getBoundingClientRect().top+scrollY))+'px');}
fitTop();addEventListener('resize',fitTop);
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
 billing:{fit:1,root:'[data-gpage]',ws:'[data-gws]',key:'orby-gtab',
   tabs:[['stm','Statements',['stm']],['subs','Aircraft',['subs']],['agree','Agreement',['agree']],['price','Price list',['price']]],
   dtabs:[['stm','Statements',['stm']],['subs','Aircraft on subscription',['subs']],['agree','Agreement and prices',['agree','price']]],
   hash:{statements:'stm',stm:'stm',aircraft:'subs',subs:'subs',agreement:'agree',agree:'agree',prices:'price',price:'price'}}};
var page=document.querySelector('[data-ppage]')?'pricing':(document.querySelector('[data-cpage2]')?'clients':(document.querySelector('[data-epage]')?'emptylegs':(document.querySelector('[data-gpage]')?'billing':null)));if(!page)return;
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
