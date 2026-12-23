/* clients page */
(function(){
var root=document.querySelector('[data-cpage2]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z',x:'M6 6l12 12M18 6L6 18',
 users:'M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM22 20v-1.5a4 4 0 0 0-3-3.9M16 3.6a3.5 3.5 0 0 1 0 6.8',quote:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',repeat:'M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4',
 upload:'M12 16V4M7 9l5-5 5 5M4 20h16',msg:'M4 5h16v11H8l-4 4z',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',plane:'M10.5 21l1.5-5 7-2.5V11l-7 1-1-7.5L9 4l-1 8-4.5 1-1 2.5 5.5 0z',
 building:'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4',gift:'M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7S10.5 3 8 3a2 2 0 0 0 0 4M12 7s1.5-4 4-4a2 2 0 0 1 0 4',
 card:'M3 6h18v12H3zM3 10h18M7 15h3',paw:'M12 13c-3 0-5 3-5 5 0 1.5 1.5 2 3 1.5s2.5-.5 4 0 3 0 3-1.5c0-2-2-5-5-5zM6 9a1.5 2 0 1 0 0 .1M18 9a1.5 2 0 1 0 0 .1M9.5 5a1.5 2 0 1 0 0 .1M14.5 5a1.5 2 0 1 0 0 .1',id:'M3 5h18v14H3zM8 11a2 2 0 1 0 0-.1M5.5 16a3 3 0 0 1 5 0M14 10h4M14 14h3',arrow:'M5 12h14M13 6l6 6-6 6',chev:'M9 6l6 6-6 6',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)');
/*@@DATA@@*/
var M=FX.money,dl=FX.dlong,ds=FX.dshort,dy=FX.dyear,S=BZ.S;
var M0=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(String(k)===String(v)?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var num=function(v){v=String(v==null?'':v).replace(/[^0-9.\-]/g,'');return v===''?NaN:parseFloat(v);};
var uid=function(p){return p+Math.random().toString(36).slice(2,7);};
var NOWD=FX.D(NOW_ISO);
var ini=function(n){return n.split(/\s+/).filter(function(w){return /^[A-Za-zÀ-ÿ]/.test(w);}).slice(0,2).map(function(w){return w[0];}).join('').toUpperCase();};
var TYPES=['Direct client','Client organization','Broker','Owner and client','ORBY member · Gold','ORBY member · Silver'],SRCS=['Direct','Broker','ORBY app'],KYC=['Not started','Pending · documents requested','Verified'],OST=['Pending review','Approved','Broker account','Suspended'],WHY=['Goodwill','Compensation','Force majeure, client chose credit','Other'];
var EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- data ---------- */
var clients=function(){return BZ.CL.concat(S.clNew).filter(function(c){return !S.clDel[c.id];}).map(function(c){var o=Object.assign({},c,S.cl[c.id]||{});if(S.notes[c.id]!=null)o.note=S.notes[c.id];return o;});};
var clBy=function(id){return clients().find(function(c){return c.id===id;});};
var orgs=function(){return BZ.ORG.map(function(o){var x=Object.assign({},o,S.org[o.id]||{});x.credits=(o.credits||[]).concat(S.credits[o.id]||[]);return x;});};
var orgBy=function(id){return orgs().find(function(o){return o.id===id;});};
var bookings=function(c){return TR.concat(BZ.XB).filter(function(t){return t.cl===c.name;});};
var stats=function(c){var B=bookings(c),fl=B.filter(function(t){return t.st==='flown'&&t.dep.slice(0,4)==='2026';}),up=B.filter(function(t){return t.st==='up';}).sort(function(a,b){return a.dep<b.dep?-1:1;}),
  spend=fl.reduce(function(a,t){return a+t.sub;},0),last=fl.map(function(t){return t.dep;}).sort().pop()||null;
  var stage=up.length?'Booked':(c.quote?'Quoted':(c.req?'Lead':(fl.length?'Flown':'Lead')));
  return {B:B,fl:fl,up:up,spend:spend,avg:fl.length?spend/fl.length:0,last:last,stage:stage};};
var credTot=function(o){return o?o.credits.reduce(function(a,c){return a+c.amt;},0):0;};
var addMonths=function(iso,m){var d=FX.D(iso);d.setUTCMonth(d.getUTCMonth()+m);return d.toISOString().slice(0,10);};
var STG={Lead:'',Quoted:'accent',Booked:'ok',Flown:'mute'};
var kycPill=function(k){return pill(k==='Pending · documents requested'?'Documents requested':k,k==='Verified'?'ok':(k==='Not started'?'mute':'warn'));};
var ostPill=function(s){return pill(s,s==='Approved'?'ok':(s==='Broker account'?'accent':(s==='Suspended'?'bad':'warn')));};
var stageLine=function(c,s){if(s.stage==='Booked'){var u=s.up[0],wire=u.ref==='ORB-24105';return (wire?'Awaiting wire':'Confirmed')+' · '+u.ref+' · '+u.rt+' · '+ds(u.dep);}
  if(s.stage==='Quoted')return 'Quote sent '+ds(c.quote.sent)+' · '+c.quote.rt+' · '+M(c.quote.amt);
  if(c.req)return 'New request · '+c.req.rt+' · '+ds(c.req.d);
  return s.fl.length?s.fl.length+' trip'+(s.fl.length>1?'s':'')+' flown this year':'No request yet';};
var st={chip:'All',q:'',open:null,tab:'ov',more:{}};

/* ---------- summary tiles ---------- */
function tilesHtml(){var C=clients(),SS=C.map(function(c){return [c,stats(c)];});
  var leads=SS.filter(function(x){return x[1].stage==='Lead'&&!x[1].fl.length;}).length,quotes=C.filter(function(c){return c.quote&&stats(c).stage==='Quoted';}),qAmt=quotes.reduce(function(a,c){return a+c.quote.amt;},0),
    up=TR.concat(BZ.XB).filter(function(t){return t.st==='up';}),upAmt=up.reduce(function(a,t){return a+t.sub;},0),flown=SS.filter(function(x){return x[1].fl.length;}),rep=flown.filter(function(x){return x[1].fl.length>=2;});
  var t=function(k,l,v,s,i,cls){return '<button class="ztile'+(cls?' '+cls:'')+'" data-jump="'+k+'"><span class="ztl">'+ic(i,15)+l+'</span><b class="ztv">'+v+'</b><span class="zts">'+s+'</span></button>';};
  return '<div class="ztiles bz">'+t('contacts','Active clients',C.length,leads+' new lead'+(leads===1?'':'s'),'users')+t('pipe','Open quotes',quotes.length,M(qAmt)+' waiting on reply','quote','accent')
   +t('pipe','Upcoming confirmed',M0(upAmt),up.length+' trip'+(up.length===1?'':'s')+' before tax','cal','ok')+t('top','Repeat clients',(flown.length?Math.round(rep.length/flown.length*100):0)+'%',rep.length+' of '+flown.length+' clients who have flown, 2+ trips','repeat')+'</div>';}

/* ---------- pipeline ---------- */
function pipeHtml(){var C=clients(),cols={Lead:[],Quoted:[],Booked:[],Flown:[]};C.forEach(function(c){var s=stats(c);cols[s.stage].push([c,s]);});
  var sorter={Lead:function(a,b){return (b[0].req?1:0)-(a[0].req?1:0);},Quoted:function(a,b){return a[0].quote.d<b[0].quote.d?-1:1;},Booked:function(a,b){return a[1].up[0].dep<b[1].up[0].dep?-1:1;},Flown:function(a,b){return b[1].spend-a[1].spend;}};
  var col=function(k){var L=cols[k].sort(sorter[k]),lim=st.more[k]?L.length:4,cards=L.slice(0,lim).map(function(x){var c=x[0],s=x[1];
      return '<button class="pcard" data-cl="'+c.id+'"><span class="pct"><b>'+esc(c.name)+'</b>'+(c.type==='Broker'?pill('Broker','accent'):'')+'</span><small>'+esc(c.src)+' · '+esc(c.type)+'</small><span class="pcs">'+esc(stageLine(c,s))+'</span></button>';}).join('');
    return '<div class="pcol" data-stage="'+k+'"><div class="pch"><b>'+k+'</b><span>'+L.length+'</span></div><div class="pcards">'+(cards||'<p class="pcempty">'+({Lead:'New requests and contacts land here.',Quoted:'Clients with a quote out.',Booked:'Clients with a trip coming up.',Flown:'Clients with nothing open right now.'}[k])+'</p>')
      +(L.length>4?'<button class="pmore" data-pmore="'+k+'">'+(st.more[k]?'Show fewer':'Show all '+L.length)+'</button>':'')+'</div></div>';};
  return '<div class="bhd"><div><h2>Pipeline</h2><p>Where each client is right now. Select a client to open their profile.</p></div></div><div class="pipe" role="list">'+['Lead','Quoted','Booked','Flown'].map(col).join('')+'</div>';}

/* ---------- insights ---------- */
function topHtml(){var L=clients().map(function(c){return [c,stats(c)];}).filter(function(x){return x[1].spend;}).sort(function(a,b){return b[1].spend-a[1].spend;}).slice(0,5),mx=L.length?L[0][1].spend:1;
  return '<div class="bhd"><div><h2>Top clients this year</h2><p>Charter price before tax, flights flown in 2026.</p></div></div><div class="tops">'+(L.length?L.map(function(x,i){return '<button class="topr" data-cl="'+x[0].id+'"><span class="tri">'+(i+1)+'</span><span class="trb"><b>'+esc(x[0].name)+'</b><small>'+x[1].fl.length+' trip'+(x[1].fl.length>1?'s':'')+' · avg '+M0(x[1].avg)+'</small><i style="--w:'+(x[1].spend/mx*100).toFixed(1)+'%"></i></span><b class="trval">'+M0(x[1].spend)+'</b></button>';}).join(''):'<p class="bempty">No flights flown this year yet.</p>')+'</div>';}
function srcHtml(){var R=BZ.REQ90,tot=Object.keys(R).reduce(function(a,k){return a+R[k].n;},0),cls={'ORBY app':'c1',Direct:'c2',Broker:'c3'};
  return '<div class="bhd"><div><h2>Where requests come from</h2><p>Last 90 days · '+tot+' requests</p></div></div>'
   +'<div class="srcbar" role="img" aria-label="'+Object.keys(R).map(function(k){return k+' '+Math.round(R[k].n/tot*100)+'%';}).join(', ')+'">'+Object.keys(R).map(function(k){return '<i class="'+cls[k]+'" style="flex:'+R[k].n+'"></i>';}).join('')+'</div>'
   +'<div class="srcl">'+Object.keys(R).map(function(k){return '<div class="srcr"><span><i class="bzdot '+cls[k]+'"></i><b>'+k+'</b><small>'+R[k].n+' request'+(R[k].n===1?'':'s')+'</small></span><b>'+Math.round(R[k].n/tot*100)+'%</b></div>';}).join('')+'</div>'
   +'<h3 class="gh">Requests that became bookings</h3><div class="srcl conv">'+Object.keys(R).map(function(k){var p=Math.round(R[k].booked/R[k].n*100);return '<div class="srcr"><span><b>'+k+'</b><small>'+R[k].booked+' of '+R[k].n+'</small></span><span class="cvb"><i style="--w:'+p+'%"></i></span><b>'+p+'%</b></div>';}).join('')+'</div>';}

/* ---------- tables ---------- */
function contactsHtml(){var C=clients(),cnt=function(k){return k==='All'?C.length:C.filter(function(c){return c.src===k;}).length;},q=st.q.trim().toLowerCase();
  var L=C.filter(function(c){return (st.chip==='All'||c.src===st.chip)&&(!q||[c.name,c.email,c.type,c.src,c.home].join(' ').toLowerCase().indexOf(q)>-1);}).map(function(c){return [c,stats(c)];}).sort(function(a,b){return b[1].spend-a[1].spend||a[0].name.localeCompare(b[0].name);});
  var chips=['All','ORBY app','Broker','Direct'].map(function(k){return '<button type="button" data-cchip="'+k+'" aria-pressed="'+(st.chip===k)+'">'+k+'<span>'+cnt(k)+'</span></button>';}).join('');
  var rows=L.map(function(x){var c=x[0],s=x[1];return '<button class="ltr cr" role="row" data-cl="'+c.id+'"><span role="cell" class="bzcnm"><span class="bzav">'+ini(c.name)+'</span><span class="fzb"><b>'+esc(c.name)+'</b><small>'+esc(c.type)+'</small></span></span>'
     +'<span role="cell" data-l="Source">'+esc(c.src)+'</span><span role="cell" data-l="Trips flown" class="fzn">'+s.fl.length+'</span><span role="cell" data-l="Spend YTD" class="fzn">'+(s.spend?M0(s.spend):'—')+'</span><span role="cell" data-l="Last trip">'+(s.last?ds(s.last):'—')+'</span><span role="cell" data-l="Stage">'+pill(s.stage,STG[s.stage])+'</span></button>';}).join('');
  return '<div class="bhd"><div><h2>All contacts</h2><p>'+L.length+' of '+C.length+'</p></div></div><div class="btools"><div class="bchips" role="group" aria-label="Source">'+chips+'</div><label class="ssearch">'+ic('search',16)+'<input type="search" data-cq placeholder="Search clients" aria-label="Search clients" value="'+esc(st.q)+'"></label></div>'
   +(L.length?'<div class="ltbl fzt ctbl" role="table"><div class="lth" role="row"><span>Client</span><span>Source</span><span>Trips flown</span><span>Spend YTD</span><span>Last trip</span><span>Stage</span></div>'+rows+'</div>'
     :'<div class="kempty">'+ic('users',22,1.6)+'<b>'+(st.q?'Nothing matches “'+esc(st.q)+'”':'No contacts here')+'</b><span>Try a name, email or home airport.</span></div>');}
function orgsHtml(){var rows=orgs().map(function(o){var c=clients().find(function(x){return x.org===o.id;}),s=c?stats(c):{fl:[]};
    return '<button class="ltr or" role="row" data-org="'+o.id+'"><span role="cell" class="fzb"><b>'+esc(o.name)+'</b><small>'+(o.limit?'Approval above '+M0(o.limit):'No approval limit')+'</small></span><span role="cell" data-l="Billing contact" class="fzb">'+esc(o.contact||'—')+'<small>'+esc(o.bill)+'</small></span><span role="cell" data-l="Trips flown" class="fzn">'+s.fl.length+'</span>'
     +'<span role="cell" data-l="Approval limit" class="fzn">'+(o.limit?M(o.limit):'No limit')+'</span><span role="cell" data-l="Credit" class="fzn">'+M(credTot(o))+'</span><span role="cell" data-l="KYC">'+kycPill(o.kyc)+'</span><span role="cell" data-l="Status">'+ostPill(o.status)+'</span></button>';}).join('');
  return '<div class="bhd"><div><h2>Client organizations</h2><p>Corporate and broker accounts: approval rules, KYC and credits.</p></div></div><div class="ltbl fzt otbl" role="table"><div class="lth" role="row"><span>Organization</span><span>Billing contact</span><span>Trips flown</span><span>Approval limit</span><span>Credit</span><span>KYC</span><span>Status</span></div>'+rows+'</div>';}

/* ---------- drawer ---------- */
var DR=null;
function drawer(html,cls){closeDrawer(true);var sc=document.createElement('div');sc.className='bscrim';var d=document.createElement('aside');d.className='bdrawer'+(cls?' '+cls:'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=html;
  var host=document.querySelector('.orby')||document.body;host.appendChild(sc);host.appendChild(d);document.documentElement.classList.add('bdr-open');requestAnimationFrame(function(){sc.classList.add('on');d.classList.add('on');});sc.addEventListener('click',function(){closeDrawer();});DR={d:d,sc:sc};
  d.tabIndex=-1;setTimeout(function(){d.focus({preventScroll:true});},60);return d;}
function closeDrawer(instant){if(!DR)return;var x=DR;DR=null;st.open=null;document.documentElement.classList.remove('bdr-open');if(instant){x.d.remove();x.sc.remove();return;}x.d.classList.remove('on');x.sc.classList.remove('on');setTimeout(function(){x.d.remove();x.sc.remove();},320);
  if(location.hash)history.replaceState(null,'',location.pathname);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&DR&&!document.querySelector('.dlg')){closeDrawer();}});
function clientHtml(c){var s=stats(c),o=c.org?orgBy(c.org):null,tabs=[['ov','Overview'],['tr','Travelers',c.travelers.length],['tp','Trips',s.B.length+(c.quote?1:0)+(c.req?1:0)],['bi','Billing']];
  var body=st.tab==='tr'?travHtml(c):(st.tab==='tp'?tripsHtml(c,s):(st.tab==='bi'?billHtml(c,o):ovHtml(c,s,o)));
  return '<div class="bdh"><button class="ib bdx" data-close aria-label="Close">'+ic('x',18,2)+'</button><span class="bdav">'+ini(c.name)+'</span><h2>'+esc(c.name)+'</h2><p>'+esc(c.type)+' · via '+esc(c.src)+'</p>'+pill(s.stage,STG[s.stage])+'</div>'
   +'<div class="bdb"><div class="bdacts"><button class="cta sm" data-newq>'+ic('plus',14,2.2)+'New quote</button><button class="cta-soft sm" data-msg>'+ic('msg',14)+'Message</button><button class="cta-soft sm" data-edit>'+ic('edit',14)+'Edit details</button><button class="cta-soft sm" data-del>'+ic('trash',14)+'Delete</button></div>'
   +'<div class="kseg bdtabs" role="tablist" aria-label="Client profile">'+tabs.map(function(t){return '<button role="tab" data-tab="'+t[0]+'" aria-selected="'+(st.tab===t[0])+'">'+t[1]+(t[2]!=null?'<span>'+t[2]+'</span>':'')+'</button>';}).join('')+'</div>'
   +'<div class="bdpane" data-pane>'+body+'</div></div>'
   +'<div class="bdf"><button class="cta-soft sm" data-close>Close</button>'+(st.tab==='ov'?'<button class="cta sm" data-savenote>Save note</button>':'')+'</div>';}
function ovHtml(c,s,o){var kv=function(l,v){return '<span>'+l+'</span><b>'+(v||'<i class="mute">Not on file</i>')+'</b>';};
  return '<div class="bdt"><div><span>Trips flown this year</span><b>'+s.fl.length+'</b></div><div><span>Spend this year</span><b>'+(s.spend?M0(s.spend):'—')+'</b></div><div><span>Average trip</span><b>'+(s.avg?M0(s.avg):'—')+'</b></div></div>'
   +'<div class="bdkv">'+kv('Email',c.email?'<a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a>':'')+kv('Phone',esc(c.phone))+kv('Home airport',esc(c.home))+kv('Last trip',s.last?dy(s.last):'—')+(o?kv('Organization','<button class="fzlink" data-orgopen="'+o.id+'">'+esc(o.name)+'</button> '+ostPill(o.status)):'')+'</div>'
   +'<h3 class="bdh3">Preferences</h3><p class="bdp">'+(c.pref?esc(c.pref):'None recorded yet.')+'</p>'
   +'<h3 class="bdh3">Notes</h3><label class="dlab">Internal note<textarea class="dfield" rows="3" data-note placeholder="Anything the team should know">'+esc(c.note||'')+'</textarea><small class="dm">Clients never see this. Never paste card numbers here.</small></label><span class="derr" data-noteerr></span>';}
var soonExp=function(iso){var d=(FX.D(iso)-NOWD)/864e5;return d<0?'exp':(d<183?'soon':'');};
function travHtml(c){var T=c.travelers.map(function(t,i){var e=soonExp(t.exp);return '<div class="trv"><span class="bzav">'+ini(t.n)+'</span><span class="fzb"><b>'+esc(t.n)+'</b><small>Born '+dy(t.dob)+' · '+esc(t.nat)+' · Passport '+esc(t.pp)+'</small></span>'+(e?pill(e==='exp'?'Passport expired':'Passport expires '+ds(t.exp)+', '+FX.D(t.exp).getUTCFullYear(),e==='exp'?'bad':'warn'):'<span class="trok">'+ic('ok',13,2.4)+'Valid to '+ds(t.exp)+', '+FX.D(t.exp).getUTCFullYear()+'</span>')+'</div>';}).join('');
  var P=(c.pets||[]).map(function(p){return '<div class="trv pet"><span class="bzav">'+ic('paw',15)+'</span><span class="fzb"><b>'+esc(p.t)+'</b><small>'+(p.w?p.w+' lb':'Weight not confirmed yet · stays open on the load manifest')+'</small></span>'+(p.unconf||!p.w?pill('Weight to confirm','warn'):'')+'</div>';}).join('');
  return '<p class="bdp">'+(c.travelers.length?'Identity details are captured once and reused on every manifest.':'No travelers saved yet. Identity details are captured once and reused on every manifest.')+'</p><div class="trvs">'+T+'</div>'
   +'<button class="cta-soft sm" data-addtrv>'+ic('plus',14,2.2)+'Add traveler</button>'+(P?'<h3 class="bdh3">Pets</h3><div class="trvs">'+P+'</div>':'');}
function tripsHtml(c,s){var card=function(t){var flown=t.st==='flown',cx=t.st==='cx',wire=t.ref==='ORB-24105',stt=cx?pill('Cancelled','mute'):(flown?pill('Flown','mute'):(wire?pill('Awaiting wire','warn'):pill('Confirmed','ok')));
    var a=t.rt.split(' → ');return '<div class="tcd"><div class="tch"><span class="tci">'+ic('plane',15)+'</span><span class="fzb"><b>'+t.ref+'</b><small>'+(a.length>2?'Round trip · '+(a.length-1)+' legs':'One way')+'</small></span>'+stt+'</div>'
     +'<div class="tcr"><span><b>'+a[0]+'</b><small>'+FX.tUTC(t.dep)+'</small></span><i>'+ic('arrow',16)+'</i><span class="r"><b>'+a[a.length-1]+'</b><small>'+ds(t.dep)+', '+FX.D(t.dep).getUTCFullYear()+'</small></span></div>'
     +'<div class="tcm"><span>Aircraft<b>'+t.tail+'</b></span><span>Charter price<b>'+M(t.sub)+'</b></span></div>'
     +'<button class="fzlink" data-goto="'+(flown||cx?'finance#invoices':'schedule#')+'">'+(flown||cx?'Invoice and payment':'Open in Schedule')+ic('chev',14)+'</button></div>';};
  var open='';if(c.quote)open+='<div class="tcd open"><div class="tch"><span class="tci">'+ic('quote',15)+'</span><span class="fzb"><b>Quote sent '+ds(c.quote.sent)+'</b><small>'+esc(c.quote.rt)+' · departs '+dl(c.quote.d)+'</small></span>'+pill('Waiting on reply','accent')+'</div><div class="tcm"><span>All-in<b>'+M(c.quote.amt)+'</b></span></div><button class="fzlink" data-goto="requests#">Open in Requests'+ic('chev',14)+'</button></div>';
  if(c.req)open+='<div class="tcd open"><div class="tch"><span class="tci">'+ic('quote',15)+'</span><span class="fzb"><b>New request</b><small>'+esc(c.req.rt)+' · departs '+dl(c.req.d)+'</small></span>'+pill('New','accent')+'</div><div class="tcm"><span>Priced at<b>'+M(c.req.amt)+'</b></span></div><button class="fzlink" data-goto="requests#">Review in Requests'+ic('chev',14)+'</button></div>';
  var L=s.B.slice().sort(function(a,b){return a.dep<b.dep?1:-1;});
  if(!L.length&&!open)return '<div class="kempty">'+ic('plane',22,1.6)+'<b>No trips yet</b><span>Send a quote to get them flying.</span><button class="cta-soft sm" data-newq>'+ic('plus',14,2.2)+'New quote</button></div>';
  return open+L.map(card).join('')+'<p class="dm">Prices before FET and segment fees.</p>';}
function payBy(c){var B=bookings(c).filter(function(t){return t.pay;}).sort(function(a,b){return a.dep<b.dep?1:-1;});if(!B.length)return null;var p=B[0].pay;return p.m==='Card'?(p.card||'Card'):'Wire transfer';}
function billHtml(c,o){var out=bookings(c).filter(function(t){return t.pay&&t.pay.st==='wire_due';}),owed=out.reduce(function(a,t){return a+FX.total(t);},0),cr=o?o.credits:[];
  var terms=o&&(o.status==='Approved'||o.status==='Broker account')?'Net 7 on wire':'Set on each quote';
  return '<div class="bdkv"><span>Pays by</span><b>'+(payBy(c)?esc(payBy(c)):'<i class="mute">Not on file</i>')+'</b><span>Terms</span><b>'+terms+'</b><span>Outstanding</span><b>'+(owed?M(owed)+' '+pill('Wire due','warn'):M(0))+'</b><span>Client credit</span><b>'+M(credTot(o))+'</b></div>'
   +(cr.length?'<div class="crl">'+cr.map(function(x){return '<div class="bzcrr">'+ic('gift',16)+'<span class="fzb"><b>'+M(x.amt)+' · '+esc(x.why)+'</b><small>'+esc(x.note||'')+(x.note?' · ':'')+'issued '+dy(x.at)+' · expires '+dy(addMonths(x.at,12))+'</small></span></div>';}).join('')+'</div>':'<p class="bdp">'+(o?'No credits on this account.':'Credits are held by a client organization. This contact isn’t part of one.')+'</p>')
   +'<div class="bdacts">'+(o?'<button class="cta-soft sm" data-orgopen="'+o.id+'">'+ic('building',14)+'Organization rules</button>':'')+'<button class="cta-soft sm" data-goto="finance#">Open in Finance</button></div>';}
function openClient(id,tab){var c=clBy(id);if(!c)return;st.open=id;st.tab=tab||'ov';var d=drawer(clientHtml(c));d.dataset.cid=id;if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);}
function refreshClient(){if(!DR||!DR.d.dataset.cid)return;var c=clBy(DR.d.dataset.cid);if(!c){closeDrawer();return;}var y=one('.bdb',DR.d).scrollTop;DR.d.innerHTML=clientHtml(c);one('.bdb',DR.d).scrollTop=y;}

/* ---------- organization drawer ---------- */
function orgHtml(o,T){var c=clients().find(function(x){return x.org===o.id;}),s=c?stats(c):{fl:[]};
  var sel=function(k,l,L){return '<label class="dlab">'+l+'<select class="dfield" data-ok="'+k+'">'+opt(L,T[k])+'</select></label>';},tg=function(k,t){return '<label class="fztog"><span><b>'+t+'</b></span><input type="checkbox" role="switch" data-ok="'+k+'"'+(T[k]?' checked':'')+'></label>';};
  return '<div class="bdh org"><button class="ib bdx" data-close aria-label="Close">'+ic('x',18,2)+'</button><span class="bdav">'+ic('building',22)+'</span><h2>'+esc(o.name)+'</h2><p>Client organization · '+s.fl.length+' trip'+(s.fl.length===1?'':'s')+' flown this year</p>'+ostPill(T.status)+'</div>'
   +'<div class="bdb"><div class="dgrid">'+sel('status','Status',OST)+sel('kyc','KYC',KYC)+'</div><div class="dgrid"><label class="dlab">Billing contact<input class="dfield" data-ok="contact" value="'+esc(T.contact)+'"></label><label class="dlab">Billing email<input class="dfield" data-ok="bill" value="'+esc(T.bill)+'"></label></div>'
   +'<div class="bdsec"><div class="bdsh"><h3 class="bdh3">Client credit · '+M(credTot(o))+'</h3><button class="cta-soft sm" data-issue>'+ic('gift',14)+'Issue credit</button></div>'+(o.credits.length?'<div class="crl">'+o.credits.map(function(x){return '<div class="bzcrr">'+ic('gift',16)+'<span class="fzb"><b>'+M(x.amt)+' · '+esc(x.why)+'</b><small>'+esc(x.note||'')+(x.note?' · ':'')+'issued '+dy(x.at)+' · expires '+dy(addMonths(x.at,12))+'</small></span></div>';}).join('')+'</div>':'<p class="bdp">No credits yet. Credits are held by the organization and usable by any of its travelers.</p>')+'</div>'
   +'<div class="bdsec"><h3 class="bdh3">Approval rules</h3><div class="dgrid"><label class="dlab">Approval needed above (USD)<input class="dfield" inputmode="decimal" data-ok="limit" placeholder="No limit" value="'+esc(T.limit==null?'':T.limit)+'"></label><label class="dlab">Who approves<input class="dfield" data-ok="who" placeholder="Name of the approver" value="'+esc(T.who)+'"></label></div>'
   +'<div class="fztogs">'+tg('confirm','Approver must confirm by email before booking')+tg('self','Travelers can book trips under the limit themselves')+'</div></div>'
   +'<div class="bzinfo">'+ic('shield',16)+'<span>Verify KYC before approving the organization: a W-9, its beneficial owners and a signed charter agreement.</span></div><span class="derr"></span></div>'
   +'<div class="bdf"><button class="cta-soft sm" data-close>Cancel</button><button class="cta sm" data-saveorg>Save rules</button></div>';}
function openOrg(id){var o=orgBy(id);if(!o)return;var T={status:o.status,kyc:o.kyc,contact:o.contact,bill:o.bill,limit:o.limit,who:o.who,confirm:o.confirm,self:o.self};var d=drawer(orgHtml(o,T),'orgd');d.dataset.oid=id;d.__T=T;}
function grabOrg(d){var T=d.__T;all('[data-ok]',d).forEach(function(i){T[i.dataset.ok]=i.type==='checkbox'?i.checked:i.value;});return T;}

/* ---------- dialogs ---------- */
function contactForm(T,isNew){var f=function(k,l,ph,req,attr){return '<label class="dlab"><span>'+l+(req?' <i class="req">*</i>':'')+'</span><input class="dfield" data-ck="'+k+'" placeholder="'+(ph||'')+'" value="'+esc(T[k]||'')+'"'+(attr||'')+'></label>';};
  return f('name','Name or company','','1')+'<div class="dgrid"><label class="dlab">Type<select class="dfield" data-ck="type">'+opt(TYPES,T.type)+'</select></label><label class="dlab">Source<select class="dfield" data-ck="src">'+opt(SRCS,T.src)+'</select></label></div>'
   +'<div class="dgrid">'+f('email','Email','','1',' type="email"')+f('phone','Phone','+1 212 555 0100','',' type="tel"')+'</div><div class="dgrid">'+f('home','Home airport','e.g. TEB')+f('pref','Preferences','Aircraft, catering…')+'</div>'
   +'<h4 class="dsub">Traveler identity</h4><p class="dm">For the main traveler. Add more travelers from their profile.</p>'+f('tn','Legal name as on ID','Exactly as printed on the passport')
   +'<div class="dgrid">'+f('dob','Date of birth','','',' type="date"')+f('nat','Nationality','e.g. US')+'</div><div class="dgrid">'+f('ppn','Passport number','','',' autocomplete="off"')+f('exp','Passport expiry','','',' type="date"')+'</div><div class="dgrid">'+f('ktn','Known Traveler number')+f('red','Redress number')+'</div>'
   +'<h4 class="dsub">Pets</h4><div class="dgrid">'+f('pet','Pet type','e.g. Dog · Labrador')+'<label class="dlab">Weight (lb)<input class="dfield" inputmode="decimal" data-ck="pw" value="'+esc(T.pw||'')+'"><small class="dm">Leave empty if not confirmed yet.</small></label></div>'
   +'<div class="fztogs"><label class="fztog"><span><b>Pet weight not confirmed yet</b><small>Stays open on the load manifest until confirmed.</small></span><input type="checkbox" role="switch" data-ck="pu"'+(T.pu?' checked':'')+'></label></div>'
   +'<h4 class="dsub">Notes</h4><label class="dlab">Internal note<textarea class="dfield" rows="2" data-ck="note">'+esc(T.note||'')+'</textarea><small class="dm">Clients never see this. Never paste card numbers here.</small></label><span class="derr"></span>';}
var CARD=/\b(?:\d[ -]?){13,19}\b/;
function contactDialog(c){var isNew=!c,p0=c&&c.travelers[0],pet=c&&c.pets&&c.pets[0];
  var T=isNew?{type:'Direct client',src:'Direct'}:{name:c.name,type:c.type,src:c.src,email:c.email,phone:c.phone,home:c.home,pref:c.pref,tn:p0?p0.n:'',dob:p0?p0.dob:'',nat:p0?p0.nat:'',ppn:'',exp:p0?p0.exp:'',pet:pet?pet.t:'',pw:pet&&pet.w?pet.w:'',pu:pet?!!pet.unconf:false,note:c.note};
  dialog({wide:true,title:isNew?'Add contact':'Edit '+c.name,sub:isNew?'New contacts start in the Lead column.':'Changes are written to the audit log.',body:contactForm(T,isNew),
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:isNew?'Add contact':'Save changes',cls:'cta sm',onClick:function(el){all('[data-ck]',el).forEach(function(i){T[i.dataset.ck]=i.type==='checkbox'?i.checked:i.value.trim();});
     if(!T.name)return err(el,'Enter a name or company.');if(!EMAIL.test(T.email||''))return err(el,'Enter a valid email.');
     var dup=clients().find(function(x){return x.email.toLowerCase()===T.email.toLowerCase()&&(!c||x.id!==c.id);});if(dup)return err(el,dup.name+' already uses this email.');
     if(CARD.test(T.note||'')||CARD.test(T.pref||''))return err(el,'That looks like a card number. Remove it: card numbers are never stored in notes.');
     if(T.home&&!/^[A-Za-z0-9]{3,4}$/.test(T.home))return err(el,'Home airport: use a 3 or 4 letter code, like TEB.');T.home=(T.home||'').toUpperCase();
     if(T.pw&&!(num(T.pw)>0))return err(el,'Pet weight: enter pounds, or leave it empty.');
     var trv=(isNew?[]:c.travelers.slice());if(T.tn){var t0={n:T.tn,dob:T.dob||'',nat:(T.nat||'').toUpperCase(),pp:T.ppn?'•••• '+T.ppn.slice(-4):(trv[0]?trv[0].pp:'—'),exp:T.exp||''};if(trv.length)trv[0]=t0;else trv.push(t0);}
     var pets=T.pet?[{t:T.pet,w:T.pw?num(T.pw):null,unconf:!!T.pu||!T.pw}]:[];
     var rec={name:T.name,type:T.type,src:T.src,email:T.email,phone:T.phone,home:T.home,pref:T.pref,travelers:trv,pets:pets,note:T.note};
     if(isNew){rec.id=uid('cn');rec.org=null;rec.added=NOW_ISO;S.clNew.push(rec);BZ.save();render();toast(rec.name+' added to Leads.',{action:'Open',onAction:function(){openClient(rec.id);}});}
     else{S.cl[c.id]=Object.assign({},S.cl[c.id]||{},rec);delete S.notes[c.id];BZ.save();render();refreshClient();toast('Saved. The change is in the audit log.');}}}]});}
function importDialog(){var stage=null;
  dialog({wide:true,title:'Import contacts',sub:'Paste the rows from your spreadsheet. Columns: name, email, phone, type, home airport.',body:'<label class="dlab">Contacts (CSV)<textarea class="dfield mono" rows="6" data-imp placeholder="Dana Whitfield, dana@example.com, +1 212 555 0100, Direct client, TEB"></textarea><small class="dm">One contact per line. A header row is skipped. Card numbers are dropped on import; contacts with an email already on file are merged.</small></label><div data-impprev></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Import',cls:'cta sm',onClick:function(el){var raw=one('[data-imp]',el).value.split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean);if(!raw.length)return err(el,'Paste at least one row.');
     if(/email/i.test(raw[0])&&!EMAIL.test(raw[0].split(',')[1]||''))raw.shift();var add=[],merge=[],skip=[],drop=0,C=clients();
     raw.forEach(function(l,i){var p=l.split(/,|\t/).map(function(x){var y=x.trim();if(CARD.test(y)){drop++;return '';}return y;});var r={name:p[0]||'',email:(p[1]||'').toLowerCase(),phone:p[2]||'',type:TYPES.find(function(t){return t.toLowerCase()===(p[3]||'').toLowerCase();})||'Direct client',home:(p[4]||'').toUpperCase()};
       if(!r.name||!EMAIL.test(r.email)){skip.push('Row '+(i+1)+(r.name?' ('+r.name+')':'')+': '+(r.name?'no valid email':'no name'));return;}
       var ex=C.find(function(x){return x.email.toLowerCase()===r.email;})||add.find(function(x){return x.email===r.email;});
       if(ex){merge.push(ex.name);if(C.indexOf(ex)>-1){var up=S.cl[ex.id]||{};if(!ex.phone&&r.phone)up.phone=r.phone;if(!ex.home&&r.home)up.home=r.home;S.cl[ex.id]=up;}return;}
       add.push({id:uid('cn'),name:r.name,type:r.type,src:r.type==='Broker'?'Broker':'Direct',email:r.email,phone:r.phone,home:r.home,pref:'',org:null,travelers:[],pets:[],note:'',added:NOW_ISO});});
     if(!add.length&&!merge.length)return err(el,skip.length?skip[0]+'. Nothing to import.':'Nothing to import.');
     S.clNew=S.clNew.concat(add);BZ.save();render();
     toast('Imported '+add.length+' new · merged '+merge.length+(skip.length?' · skipped '+skip.length:'')+(drop?' · '+drop+' card number'+(drop>1?'s':'')+' dropped':'')+'.');}}]});}
function travDialog(c){var T={};dialog({title:'Add traveler',sub:esc(c.name)+' · identity is reused on every manifest.',body:'<label class="dlab"><span>Legal name as on ID <i class="req">*</i></span><input class="dfield" data-tk="n" placeholder="Exactly as printed on the passport"></label><div class="dgrid"><label class="dlab"><span>Date of birth <i class="req">*</i></span><input class="dfield" type="date" data-tk="dob"></label><label class="dlab">Nationality<input class="dfield" data-tk="nat" placeholder="e.g. US"></label></div><div class="dgrid"><label class="dlab">Passport number<input class="dfield" data-tk="pp" autocomplete="off"></label><label class="dlab">Passport expiry<input class="dfield" type="date" data-tk="exp"></label></div><div class="dgrid"><label class="dlab">Known Traveler number<input class="dfield" data-tk="ktn"></label><label class="dlab">Redress number<input class="dfield" data-tk="red"></label></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add traveler',cls:'cta sm',onClick:function(el){all('[data-tk]',el).forEach(function(i){T[i.dataset.tk]=i.value.trim();});if(!T.n)return err(el,'Enter the legal name as on the ID.');if(!T.dob)return err(el,'Enter the date of birth.');if(T.exp&&T.exp<NOW_ISO.slice(0,10))return err(el,'That passport has expired.');
    var trv=c.travelers.concat([{n:T.n,dob:T.dob,nat:(T.nat||'—').toUpperCase(),pp:T.pp?'•••• '+T.pp.slice(-4):'—',exp:T.exp||'2099-01-01'}]);S.cl[c.id]=Object.assign({},S.cl[c.id]||{},{travelers:trv});BZ.save();refreshClient();toast(T.n+' saved. Their details fill the manifest automatically.');}}]});}
function creditDialog(o){var T={};dialog({title:'Issue credit to '+o.name,sub:'Held by the organization, usable by any of its travelers.',body:'<div class="dgrid"><label class="dlab"><span>Amount (USD) <i class="req">*</i></span><input class="dfield" inputmode="decimal" data-rk="amt"></label><label class="dlab">Reason<select class="dfield" data-rk="why">'+opt(WHY,'Goodwill')+'</select></label></div><label class="dlab">Note<input class="dfield" data-rk="note" placeholder="e.g. 2-hour late departure on ORB-24036"></label><p class="dm">Credits expire 12 months after issue (check state rules on stored value).</p><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Issue credit',cls:'cta sm',onClick:function(el){all('[data-rk]',el).forEach(function(i){T[i.dataset.rk]=i.value.trim();});var a=num(T.amt);if(!(a>0))return err(el,'Enter the amount.');if(a>25000)return err(el,'Credits above $25,000 need a finance approval. Issue it from Finance.');if(CARD.test(T.note||''))return err(el,'Remove the card number from the note.');
    (S.credits[o.id]=S.credits[o.id]||[]).push({amt:FX.r2(a),why:T.why,note:T.note,at:NOW_ISO.slice(0,10)});BZ.save();render();if(DR&&DR.d.dataset.oid===o.id){var T2=grabOrg(DR.d);DR.d.innerHTML=orgHtml(orgBy(o.id),T2);}else refreshClient();toast(M(a)+' credit issued to '+o.name+'. It expires '+dy(addMonths(NOW_ISO.slice(0,10),12))+'.');}}]});}

/* ---------- render ---------- */
var W={};
function shell(){root.querySelector('[data-cws]').innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="pipe"></section><div class="bpair"><section class="bcard rv" data-sec="top"></section><section class="bcard rv" data-sec="src"></section></div><section class="bcard rv" data-sec="contacts"></section><section class="bcard rv" data-sec="orgs"></section>';
  ['tiles','pipe','top','src','contacts','orgs'].forEach(function(k){W[k]=one('[data-sec="'+k+'"]',root);});}
function render(){W.tiles.innerHTML=tilesHtml();W.pipe.innerHTML=pipeHtml();W.top.innerHTML=topHtml();W.src.innerHTML=srcHtml();W.contacts.innerHTML=contactsHtml();W.orgs.innerHTML=orgsHtml();}

/* ---------- events ---------- */
root.addEventListener('input',function(e){if(e.target.matches('[data-cq]')){st.q=e.target.value;var p=e.target.selectionStart;W.contacts.innerHTML=contactsHtml();var n=one('[data-cq]',root);n.focus();try{n.setSelectionRange(p,p);}catch(x){}}});
root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-cadd]')){contactDialog(null);return;}
  if(t.closest('[data-cimp]')){importDialog();return;}
  if((b=t.closest('[data-cl]'))){openClient(b.dataset.cl);return;}
  if((b=t.closest('[data-org]'))){openOrg(b.dataset.org);return;}
  if((b=t.closest('[data-cchip]'))){st.chip=b.dataset.cchip;W.contacts.innerHTML=contactsHtml();return;}
  if((b=t.closest('[data-pmore]'))){st.more[b.dataset.pmore]=!st.more[b.dataset.pmore];W.pipe.innerHTML=pipeHtml();return;}
  if((b=t.closest('[data-jump]'))){var k=b.dataset.jump;W[k].scrollIntoView({behavior:'smooth',block:'start'});}});
document.addEventListener('click',function(e){if(!DR||!DR.d.contains(e.target))return;var t=e.target,b,d=DR.d,cid=d.dataset.cid,oid=d.dataset.oid;
  if(t.closest('[data-close]')){closeDrawer();return;}
  if((b=t.closest('[data-goto]'))){var g=b.dataset.goto;closeDrawer(true);go(g);return;}
  if(cid){var c=clBy(cid);
    if((b=t.closest('[data-tab]'))){st.tab=b.dataset.tab;refreshClient();return;}
    if(t.closest('[data-newq]')){toast('Opening Requests to start a quote for '+c.name+'.');setTimeout(function(){go('requests#');},500);return;}
    if(t.closest('[data-msg]')){go('messages#');return;}
    if(t.closest('[data-edit]')){contactDialog(c);return;}
    if(t.closest('[data-addtrv]')){travDialog(c);return;}
    if((b=t.closest('[data-orgopen]'))){openOrg(b.dataset.orgopen);return;}
    if(t.closest('[data-savenote]')){var v=one('[data-note]',d).value;if(CARD.test(v)){one('[data-noteerr]',d).textContent='That looks like a card number. Remove it before saving.';return;}S.notes[cid]=v;BZ.save();toast('Note saved for '+c.name+'.');return;}
    if(t.closest('[data-del]')){var s=stats(c);if(s.B.length){dialog({title:c.name+' can’t be deleted',sub:'Kept for your records',body:'<p class="dm">'+s.B.length+' booking'+(s.B.length>1?'s':'')+', with '+(s.B.length>1?'their':'its')+' invoices and tax records, refer'+(s.B.length>1?'':'s')+' to this client. Edit their details instead, or leave them in the Flown column.</p>',actions:[{label:'OK',cls:'cta sm'}]});return;}
      dialog({title:'Delete '+c.name+'?',sub:'They have no bookings.',body:'<p class="dm">Their contact details, travelers and notes are removed. Messages stay in Messages.</p>',actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Delete contact',cls:'cta sm danger',onClick:function(){S.clDel[cid]=1;BZ.save();closeDrawer();render();toast(c.name+' deleted.',{action:'Undo',onAction:function(){delete S.clDel[cid];BZ.save();render();}});}}]});return;}}
  if(oid){var o=orgBy(oid);
    if(t.closest('[data-issue]')){grabOrg(d);creditDialog(o);return;}
    if(t.closest('[data-saveorg]')){var T=grabOrg(d),er=one('.derr',d);er.textContent='';
      if((T.status==='Approved'||T.status==='Broker account')&&T.kyc!=='Verified'){er.textContent='Verify KYC before approving the organization: a W-9, its beneficial owners and a signed charter agreement.';return;}
      if(T.bill&&!EMAIL.test(T.bill)){er.textContent='Enter a valid billing email.';return;}var lim=String(T.limit==null?'':T.limit).trim(),l=lim===''?null:num(lim);if(lim!==''&&!(l>0)){er.textContent='Enter an approval amount, or leave it empty for no limit.';return;}
      if(l&&!String(T.who||'').trim()){er.textContent='Name who approves trips above '+M0(l)+'.';return;}
      S.org[oid]={status:T.status,kyc:T.kyc,contact:T.contact,bill:T.bill,limit:l,who:T.who,confirm:!!T.confirm,self:!!T.self};BZ.save();closeDrawer();render();toast('Rules saved for '+o.name+'.');return;}}});
document.addEventListener('change',function(e){if(!DR||!DR.d.dataset.oid||!DR.d.contains(e.target))return;if(e.target.matches('[data-ok="status"]')){var T=grabOrg(DR.d),p=one('.bdh .fpill',DR.d);if(p)p.outerHTML=ostPill(T.status);}});
document.addEventListener('click',function(e){if(e.target.closest('[data-cadd]')&&!root.contains(e.target)){contactDialog(null);}if(e.target.closest('[data-cimp]')&&!root.contains(e.target)){importDialog();}});
shell();render();
function fromHash(){var h=(location.hash||'').slice(1);if(!h)return;if(clBy(h)){if(st.open!==h)setTimeout(function(){openClient(h);},250);}else if(orgBy(h))setTimeout(function(){openOrg(h);},250);else if(W[h])setTimeout(function(){W[h].scrollIntoView({behavior:'smooth',block:'start'});},300);}
fromHash();window.addEventListener('hashchange',fromHash);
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
