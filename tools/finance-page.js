/* finance page */
(function(){
var root=document.querySelector('[data-npage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',arrow:'M5 12h14M13 6l6 6-6 6',
 chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',download:'M12 4v12M7 11l5 5 5-5M4 20h16',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
 wallet:'M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7V6a2 2 0 0 1 2-2h11M16 13.5h.01',bank:'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
 send:'M4 12l16-8-6 16-2.5-6.5z',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
 receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',scale:'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8',user:'M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
 info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',undo:'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)');
/*@@DATA@@*/
var ME={name:'Morgan Ellery'};
var M=FX.money,dl=FX.dlong,ds=FX.dshort,S=FX.S;
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,btn,i){return '<div class="kempty">'+ic(i||'doc',22,1.6)+'<b>'+t+'</b><span>'+s+'</span>'+(btn||'')+'</div>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var model=function(r){var a=acBy(r);return a?a.model:'';};
var ownBy=function(id){return OWN.find(function(o){return o.id===id;});};
var cents=function(v){v=String(v).replace(/[^0-9.]/g,'');return v?Math.round(parseFloat(v)*100)/100:NaN;};
var SET={sched:'Twice weekly · Mon and Thu',min:1000,email:'finance@exampleair.example',card:true,wire:true,ach:false,pass:false,sur:0,limit:75000,capture:'72 hours before departure',wdue:3,reauth:'Re-authorize the card before the authorization expires',rea:1,alast:7,credits:12,release:true,charge:true,prefix:'INV-',next:31847,terms:'Net 7',ein:'84-2219034',footer:'Thank you for flying with Example Air Charter. Wire instructions are on page 2. Questions: billing@exampleair.example',auto:true,itin:true};
if(S.set)Object.assign(SET,S.set);
var VIEWS=[['payments','Payments'],['payouts','Payouts'],['invoices','Invoices'],['owners','Owner statements'],['cancellations','Cancellations'],['tax','Tax ledger · Form 720'],['disputes','Disputes'],['expenses','Crew expenses']];
var st={view:'payments',q:''};

/* ---------- derived ---------- */
var invVer=FX.versions;
function issued(t){if(t.pay.st==='wire_due'||t.ref==='ORB-24112')return '2026-11-05';var d=FX.D(t.pay.at);d.setUTCDate(d.getUTCDate()-2);return d.toISOString().slice(0,10);}
var incTot=function(t){return FX.incOf(t).reduce(function(a,i){return a+i.amt+i.fet;},0);};
var invTotal=function(t){return FX.r2(FX.total(t)+incTot(t));};
function payStatus(t){var p=t.pay;
  if(p.st==='captured')return [pill('Captured','ok'),ds(p.at)+'<small>'+esc(p.card||'Card')+' · captured</small>'];
  if(p.st==='wire_rcv')return [pill('Wire received','ok'),ds(p.at)+'<small>'+esc(p.ref||'Received')+'</small>'];
  if(p.st==='wire_due')return [pill('Wire due','warn'),'Due '+dl(p.due)+'<small>Invoice '+t.inv+' · the hold releases if it’s late</small>'];
  if(p.st==='refunded_part'){var r=FX.r2(FX.total(t)-FX.pen(t));return [pill('Partly refunded','mute'),'Refunded '+M(r)+' on '+ds(t.cx.at)+'<small>Cancelled · '+t.cx.pct+'% retained under Standard v3</small>'];}
  return [pill(p.st,'mute'),''];}
var routeCell=function(t,extra){return '<span class="fzb"><button class="fzlink" data-inv="'+t.inv+'">'+t.ref+'</button><small>'+esc(t.rt)+' · '+ds(t.dep)+(extra||'')+'</small></span>';};
var match=function(s){var q=st.q.trim().toLowerCase();return !q||s.toLowerCase().indexOf(q)>-1;};
var tKey=function(t){return [t.ref,t.cl,t.rt,t.tail,t.inv].join(' ');};

/* ---------- revenue chart: smooth area, drawn in once ---------- */
var CHART_SEEN=false;
function chartHtml(w){var W=600,H=150,top=26,bot=8,n=w.length,mx=Math.max.apply(null,w.map(function(x){return x.v;}))||1,cap=mx*1.12;
  var X=function(i){return (i+.5)*W/n;},Y=function(v){return top+(H-top-bot)*(1-v/cap);};
  var P=w.map(function(x,i){return [X(i),Y(x.v)];});
  /* monotone cubic so the curve never overshoots below zero */
  var d=[],m=[];for(var i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  for(i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:(d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2));
  for(i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue;}var a=m[i]/d[i],b=m[i+1]/d[i],h=a*a+b*b;if(h>9){var t=3/Math.sqrt(h);m[i]=t*a*d[i];m[i+1]=t*b*d[i];}}
  var seg=function(i){var dx=(P[i+1][0]-P[i][0])/3;return ' C'+(P[i][0]+dx).toFixed(1)+','+(P[i][1]+m[i]*dx).toFixed(1)+' '+(P[i+1][0]-dx).toFixed(1)+','+(P[i+1][1]-m[i+1]*dx).toFixed(1)+' '+P[i+1][0].toFixed(1)+','+P[i+1][1].toFixed(1);};
  var solid='M'+P[0][0].toFixed(1)+','+P[0][1].toFixed(1);for(i=0;i<n-2;i++)solid+=seg(i);
  var part='M'+P[n-2][0].toFixed(1)+','+P[n-2][1].toFixed(1)+seg(n-2);
  var area=solid+seg(n-2)+' L'+P[n-1][0].toFixed(1)+','+(H-bot)+' L'+P[0][0].toFixed(1)+','+(H-bot)+' Z';
  var grid=[.25,.5,.75].map(function(f){var y=(top+(H-top-bot)*f).toFixed(1);return '<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'"/>';}).join('');
  var cnt=function(k){var B=[['2026-10-08','2026-10-14'],['2026-10-15','2026-10-21'],['2026-10-22','2026-10-28'],['2026-10-29','2026-11-04'],['2026-11-05','2026-11-06']][k],a=FX.D(B[0]+'T00:00:00Z'),z=FX.D(B[1]+'T23:59:59Z');return TR.filter(function(t){return t.st==='flown'&&FX.D(t.dep)>=a&&FX.D(t.dep)<=z;}).length;};
  var pts=w.map(function(x,k){var c=cnt(k),last=k===n-1;return '<button class="fzpt'+(x.v===mx?' peak':'')+(last?' part':'')+'" style="left:'+(P[k][0]/W*100).toFixed(2)+'%;top:'+(P[k][1]/H*100).toFixed(2)+'%;--i:'+k+'" aria-label="'+x.l+': '+FX.k(x.v)+', '+c+' flight'+(c===1?'':'s')+'"><i></i><span class="fztip"><b>'+M(x.v).replace('.00','')+'</b>'+x.l+' · '+c+' flight'+(c===1?'':'s')+(last?' · week so far':'')+'</span></button>';}).join('');
  var vals=w.map(function(x,k){return '<span class="fzvl" style="left:'+(P[k][0]/W*100).toFixed(2)+'%;top:'+(P[k][1]/H*100).toFixed(2)+'%;--i:'+k+'">'+FX.k(x.v)+'</span>';}).join('');
  var anim=!CHART_SEEN;CHART_SEEN=true;
  return '<div class="fzchart'+(anim?' anim':'')+'"><div class="fzplot"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset=".7" stop-color="var(--accent)" stop-opacity=".06"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>'
   +'<clipPath id="fzclip"><rect class="fzwipe" x="-10" y="-30" width="'+(W+20)+'" height="'+(H+40)+'"/></clipPath>'
   +'<g class="fzgrid">'+grid+'</g><line class="fzbase" x1="0" x2="'+W+'" y1="'+(H-bot)+'" y2="'+(H-bot)+'"/><path class="fzarea" d="'+area+'" fill="url(#fzg)"/><g clip-path="url(#fzclip)"><path class="fzline" d="'+solid+'"/><path class="fzline fzdash" d="'+part+'"/></g></svg>'+vals+pts+'</div>'
   +'<div class="fzx">'+w.map(function(x){return '<span>'+x.l+'</span>';}).join('')+'</div></div>';}
/* ---------- summary ---------- */
function summaryHtml(){var s=FX.sums(),w=FX.weeks(),mx=Math.max.apply(null,w.map(function(x){return x.v;}))||1,up=Math.round((s.rev/PRIOR30-1)*100);
  var bars=chartHtml(w);
  var rev='<section class="fzcard fzrev"><div class="fzh"><div><h2>Revenue, last 30 days</h2><small>Oct 8 – Nov 6, 2026 · charter price before tax, flights flown</small></div><span class="fzup">'+ic('arrow',13,2.2)+' '+up+'% vs prior 30 days</span></div>'
   +'<div class="fzbig">'+FX.k(s.rev)+'<small>'+s.flown.length+' flights · prior 30 days '+FX.k(PRIOR30)+'</small></div>'+bars+'</section>';
  var row=function(lab,amt,sub,cls,goTo,btn){return '<div class="fzm '+cls+'"><span class="fzmd"></span><span class="fzmt"><b>'+lab+'</b><small>'+sub+'</small></span><span class="fzma">'+M(amt)+'</span>'+(btn||'')+'</div>';};
  var w0=s.wires[0];
  var sits='<section class="fzcard fzsits"><div class="fzh"><div><h2>Where the money sits</h2><small>Net of the ORBY operator fee · the same payout lines as Wallet</small></div></div>'
   +row('Ready to claim in Wallet',s.readyAmt,s.ready.length?s.ready.length+' landed, paid flights · next payout run Mon, Nov 9':'Nothing ready · flights become claimable once landed and paid','acc','','<button class="cta-soft sm" data-wallet>'+ic('wallet',14)+'Wallet</button>')
   +row('Waiting on client or disputed',s.waitAmt,s.waitN?s.waitN+' incidental'+(s.waitN>1?'s':'')+' open'+(s.qN?' · '+s.qN+' questioned by the client':'')+' · 0 disputes':'Nothing waiting · 0 disputes','warn','',s.waitN?'<button class="cta-soft sm" data-incs>Incidentals</button>':'')
   +row('Wires awaited from clients',s.wireAmt,w0?s.wires.length+' wire · '+w0.cl+' · due '+dl(w0.pay.due):'No wires awaited','ok','',w0?'<button class="cta-soft sm" data-recwire="'+w0.ref+'">Record wire</button>':'')
   +'<details class="fzfee"><summary>'+ic('info',14)+'How payout lines are calculated</summary><p>Each line is the charter price less the ORBY operator fee. A leg carries the fee rate in force on the later of its booking’s accepted date and your agreement start ('+FEE.start+'): '+FEE.steps+'. A leg flown before the agreement started carries no ORBY operator fee. No holdback, instant-payout fee or penalty share: none is in the agreed pricing. Flights from Oct 8 on; earlier flights are paid out.</p></details></section>';
  return rev+sits;}

/* ---------- tables ---------- */
var tbl=function(cls,head,rows,emptyHtml){var cc=rows.length?(rows[0].match(/<span role="cell"[^>]*>/g)||[]).map(function(s){var k=/class="([^"]*)"/.exec(s);return k?k[1]:'';}):[];
  return rows.length?'<div class="ltbl fzt '+cls+'" role="table"><div class="lth" role="row">'+head.map(function(h,i){var c=cc[i]||'';return '<span role="columnheader"'+(/\bfzn\b/.test(c)?' class="fzn"':(/\bfzx\b/.test(c)?' class="fzx"':''))+'>'+h+'</span>';}).join('')+'</div>'+rows.join('')+'</div>':emptyHtml;};
var tr=function(cells,cls){return '<div class="ltr '+(cls||'')+'" role="row">'+cells.map(function(c){return '<span role="cell"'+(c[1]?' data-l="'+c[1]+'"':'')+(c[2]?' class="'+c[2]+'"':'')+'>'+c[0]+'</span>';}).join('')+'</div>';};
var noMatch=function(){return empty('Nothing matches “'+esc(st.q)+'”','Try a booking number, client, route or tail.','','doc');};
function paymentsHtml(){var L=TR.filter(function(t){return match(tKey(t)+' '+t.pay.m);}).sort(function(a,b){var x=a.pay.at||a.pay.due,y=b.pay.at||b.pay.due;return x<y?1:-1;});
  var rows=L.map(function(t){var s=payStatus(t),act=t.pay.st==='wire_due'?'<button class="cta sm" data-recwire="'+t.ref+'">Record wire</button>':'';
    return tr([[routeCell(t)],[esc(t.cl)+'<small>'+esc(t.ch)+'</small>','Client','fzb'],[esc(t.pay.m),'Method'],[M(FX.total(t)),'Amount','fzn'],[s[0],'Status'],['<span class="fzb">'+s[1]+'</span>','','fzd'],[act,'','fzx']]);});
  return tbl('fzpay',['Booking','Client','Method','Amount','Status','Detail',''],rows,st.q?noMatch():empty('No payments yet','Client payments show here as soon as a card is authorized or a wire is due.'));}
function payoutsHtml(){var L=FX.lines().filter(function(l){return match(tKey(l.t)+' '+(l.po||''));});
  var rows=L.map(function(l){var t=l.t,sp=l.st==='claimed'?(function(p){return [pill('Claimed','mute'),l.po+(FX.D(p.paid)>FX.NOW?' · pays ':' · paid ')+ds(p.paid)];})(PO.find(function(p){return p.id===l.po;})):(l.st==='ready'?[pill('Ready to claim','accent'),'Claim in Wallet']:(l.st==='notyet'?[pill('Not claimable yet','mute'),'Claimable once the flight would have departed · '+ds(t.dep)]:[pill('Waiting on client','warn'),'Payment not cleared']));
    var what=l.kind==='penalty'?'cancelled '+ds(t.cx.at)+' · penalty retained':(l.kind==='inc'?l.inc.what+' · '+l.inc.id:'landed '+ds(t.dep));
    return tr([['<span class="fzb"><b>'+esc(t.rt)+'</b><small>'+t.ref+' · '+t.tail+' · '+what+'</small></span>'],[esc(t.cl),'Client'],[M(l.gross)+(l.kind==='penalty'?'<small>'+t.cx.pct+'% of '+M(t.sub)+'</small>':''),'Charter price','fzn fzb'],[M(-l.fee)+'<small>'+(l.kind==='flight'?FEE.now+'% of '+M(l.gross):'0% · '+(l.kind==='penalty'?'retained penalty':'billed at cost'))+'</small>','Operator fee','fzn fzb'],['<b>'+M(l.net)+'</b><small>'+(l.kind==='flight'?'after '+M(l.fee)+' fee':'no fee')+'</small>','Net to you','fzn fzb'],['<span class="fzb">'+sp[0]+'<small>'+sp[1]+'</small></span>','Status']]);});
  var note='<div class="fzbar2"><p class="kp">The same payout lines as Wallet. You claim landed, paid flights in Wallet; each line is the charter price less the ORBY operator fee.</p><button class="cta-soft sm" data-wallet>'+ic('wallet',14)+'Open Wallet</button></div>';
  return note+tbl('fzpo',['Flight','Client','Charter price','Operator fee','Net to you','Status'],rows,st.q?noMatch():empty('No payout lines yet','A flight shows here once it has landed.'));}
function invStatus(t){if(t.cx)return pill('Credit note issued','mute');if(t.pay.st==='wire_due')return pill('Awaiting wire','warn');
  var open=FX.incOf(t).filter(function(i){return FX.OPENST[i.st];});return open.length?pill('Paid · v'+invVer(t).length+' open','accent'):pill('Paid','ok');}
function invRec(t){var c=function(x,cls){return '<span class="fzchip '+(cls||'')+'">'+(cls==='ok'?ic('ok',12,2.4):'')+x+'</span>';},h=c('Quote = invoice','ok')+'<small>Accepted quote '+M(FX.total(t))+'</small>';
  if(t.cx)h+=c('Credit note matches the cancellation','');else if(FX.paid(t))h+=c('Collected '+M(FX.total(t)),'ok');else h+=c('Awaiting wire '+M(FX.total(t)),'warn');
  FX.incOf(t).forEach(function(i){h+=c(i.id+' · '+(i.st==='review'?'in question window':i.st==='questioned'?'questioned':i.st==='kept'?'kept, awaiting payment':'collected')+' '+M(i.amt+i.fet),i.st==='paid'||i.st==='charged'?'ok':'warn');});return h;}
function invoicesHtml(){var L=TR.filter(function(t){return match(tKey(t));}).sort(function(a,b){return a.inv<b.inv?1:-1;});
  var rows=L.map(function(t){var v=invVer(t);return tr([['<span class="fzb"><b>'+t.inv+'</b><small class="fzph">'+t.ref+' · '+esc(t.cl)+'</small></span>'],['<span class="fzver"><b>v'+v.length+'</b>'+pill('Issued','accent')+'</span>','Version'],['<span class="fzb">'+t.ref+'<small>'+esc(t.cl)+'</small></span>','Booking','fzhide'],[M(invTotal(t)),'Amount','fzn'],[invStatus(t),'Status'],['<span class="fzrec">'+invRec(t)+'</span>','','fzd'],[dl(v[0].at),'Issued'],['<button class="cta-soft sm" data-inv="'+t.inv+'">View</button>','','fzx']]);});
  return tbl('fzinv',['Invoice','Version','Booking','Amount','Status','Reconciled','Issued',''],rows,st.q?noMatch():empty('No invoices yet','An invoice is issued when a client accepts a quote.'));}

/* owner statements */
function osCalc(o,per,tails,pct,expOverride){var legs=TR.filter(function(t){return t.st==='flown'&&tails.indexOf(t.tail)>-1&&t.dep.slice(0,7)===per;}),
  rev=legs.reduce(function(a,t){return a+t.sub;},0),h135=legs.reduce(function(a,t){return a+t.h;},0),h91=tails.reduce(function(a,r){return a+((OWN_H91[per]||{})[r]||0);},0),
  ex=EXP.filter(function(e){return e.owner&&e.st==='ok'&&tails.indexOf(e.tail)>-1&&e.at.slice(0,7)===per;}),
  exp=expOverride!=null?expOverride:FX.r2(ex.reduce(function(a,e){return a+e.amt;},0)),fet=FX.r2(rev*0.075),mg=FX.r2(rev*pct/100);
  return {legs:legs,rev:rev,h135:h135,h91:h91,ex:ex,exp:exp,fet:fet,mg:mg,pct:pct,net:FX.r2(rev-fet-mg-exp)};}
var allOS=function(){return OS.concat(S.os);};
var osOf=function(s){var o=ownBy(s.owner);return osCalc(o,s.per,s.tails||o.tails,s.pct||o.fee,s.exp);};
function ownersHtml(){var L=allOS().sort(function(a,b){return a.per===b.per?(a.st==='draft'?-1:1):(a.per<b.per?1:-1);});
  var head='<div class="fzbar2"><p class="kp">Each owner’s month from the legs flown on their aircraft, split by who held operational control. A draft can be prepared again; issuing it sends it to the owner and bills any owner-paid damage through it.</p><button class="cta sm" data-prep>'+ic('plus',14,2.2)+'Prepare statement</button></div>';
  var rows=L.map(function(s){var o=ownBy(s.owner),c=osOf(s);return tr([['<span class="fzb"><b>'+esc(o.name)+'</b><small>'+(s.tails||o.tails).join(', ')+'</small></span>'],[FX.mlabel(s.per),'Period'],[c.h135.toFixed(1)+' / '+c.h91.toFixed(1)+' h','Hours · 135 / 91'],[M(c.rev),'Charter revenue','fzn'],[M(c.mg),'Management fee','fzn'],[M(c.exp),'Expenses','fzn'],['<b>'+M(c.net)+'</b>','Net to owner','fzn'],[s.st==='issued'?pill('Issued','ok'):pill('Draft','accent'),'Status'],['<button class="cta-soft sm" data-os="'+s.id+'">'+(s.st==='draft'?'Review':'View')+'</button>','','fzx']]);});
  return head+tbl('fzos',['Owner','Period','Hours · 135 / 91','Charter revenue','Management fee','Expenses','Net to owner','Status',''],rows,empty('No owner statements','Prepare a statement for an owner whose aircraft you manage.'));}
function cancelHtml(){var L=TR.filter(function(t){return t.cx&&match(tKey(t)+' '+t.cx.why);});
  var head='<div class="fzbar2"><p class="kp">Computed from the policy version each client accepted: Standard v3 · ≥ 7 days: 10% · 72 h to < 7 days: 50% · < 72 h or no-show: 100%. Lower bounds inclusive.</p><button class="cta-soft sm" data-policy>View policy</button></div>';
  var rows=L.map(function(t){var p=FX.pen(t),f=FX.fet(t),g=FX.seg(t),refund=FX.r2(FX.total(t)-p),hb=Math.round((FX.D(t.dep)-FX.D(t.cx.at))/36e5);
    return tr([['<span class="fzb"><button class="fzlink" data-inv="'+t.inv+'">'+t.ref+'</button><small>'+esc(t.cl)+' · '+esc(t.rt)+'</small></span>'],['<span class="fzb">'+ds(t.cx.at)+' by '+t.cx.by+'<small>'+FX.tUTC(t.cx.at)+' · '+(hb>=72?Math.round(hb/24)+' days':hb+' h')+' before departure</small></span>','Cancelled'],['v3 · '+t.cx.tier+' · '+t.cx.pct+'%','Policy tier'],['<b>'+M(p)+'</b><small>Retained in full · ORBY takes no share · no FET on a penalty</small>','Penalty retained','fzn fzb'],['<b>'+M(refund)+'</b><small>Charter less the penalty, plus all FET and segment fees · credit note '+t.cx.cn+'</small>','Refund to client','fzn fzb'],[M(f+g),'FET and fees reversed','fzn'],['$0','Client credit','fzn'],['<span class="fzb">'+esc(t.cx.why)+'</span>','Reason']]);});
  return head+tbl('fzcx',['Booking','Cancelled','Policy tier','Penalty retained','Refund to client','FET reversed','Client credit','Reason'],rows,st.q?noMatch():empty('No cancellations','Cancelled bookings show here with the penalty and refund worked out from the policy the client accepted.'));}

/* tax ledger */
function period(d){var x=FX.D(d),y=x.getUTCFullYear(),m=x.getUTCMonth(),first=x.getUTCDate()<=15;return first?{k:y+'-'+(m+1)+'-a',l:FX.MO[m]+' 1–15',due:dueAdj(new Date(Date.UTC(y,m,29)))}:{k:y+'-'+(m+1)+'-b',l:FX.MO[m]+' 16–'+new Date(Date.UTC(y,m+1,0)).getUTCDate(),due:dueAdj(new Date(Date.UTC(y,m+1,14)))};}
function dueAdj(d){while(d.getUTCDay()===0||d.getUTCDay()===6||(d.getUTCMonth()===10&&d.getUTCDate()===26))d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10);}
var DEPD={'2026-10-a':{at:'2026-10-29',conf:'EFTPS 2711-0943'}};
Object.keys(S.dep).forEach(function(k){DEPD[k]=S.dep[k];});
function taxRows(){var R=[],n=4001;
  TR.filter(function(t){return FX.paid(t);}).sort(function(a,b){return a.pay.at<b.pay.at?-1:1;}).forEach(function(t){var p=period(t.pay.at);
    R.push({id:'TX-'+(n++),t:t,type:'FET 7.5%',base:t.sub,rate:'7.5%',amt:FX.fet(t),at:t.pay.at,p:p});
    R.push({id:'TX-'+(n++),t:t,type:'Domestic segment fee',base:null,rate:(t.pax*t.legs)+' segment'+(t.pax*t.legs>1?'s':'')+' × $5.30',amt:FX.seg(t),at:t.pay.at,p:p});});
  INC.filter(function(i){return i.st==='paid'||i.st==='charged';}).forEach(function(i){var t=FX.byRef(i.ref),p=period('2026-11-06');R.push({id:'TX-'+(n++),t:t,type:'FET 7.5% · '+i.id,base:i.amt,rate:'7.5%',amt:i.fet,at:'2026-11-06',p:p});});
  TR.filter(function(t){return t.cx;}).forEach(function(t){var o=R.filter(function(r){return r.t===t;}),p=period(t.cx.at.slice(0,10));o.forEach(function(r){R.push({id:'TX-'+(n++),t:t,type:r.type,base:r.base==null?null:-r.base,rate:r.rate,amt:-r.amt,at:t.cx.at.slice(0,10),p:p,rev:r.id});});});
  return R;}
function taxHtml(){var R=taxRows(),revS=FX.r2(R.filter(function(r){return r.rev;}).reduce(function(a,r){return a+r.amt;},0));
  var P={};R.forEach(function(r){var k=r.p.k;P[k]=P[k]||{k:k,l:r.p.l,due:r.p.due,amt:0};P[k].amt=FX.r2(P[k].amt+r.amt);});
  var per=Object.keys(P).map(function(k){return P[k];}).sort(function(a,b){return a.k<b.k?-1:1;}),next=per.find(function(p){return !DEPD[p.k];});
  var depRows=per.map(function(p){var d=DEPD[p.k];return '<div class="fzdep"><span><b>'+p.l+'</b><small>'+(d?'Deposited '+ds(d.at)+' · '+esc(d.conf):'Due '+dl(p.due))+'</small></span><span class="fzn">'+M(p.amt)+'</span>'+(d?pill('Deposited','ok'):(p===next?'<button class="cta sm" data-dep="'+p.k+'">Record deposit</button>':pill('Collecting','mute')))+'</div>';}).join('');
  var fetN=FX.r2(R.filter(function(r){return /^FET/.test(r.type);}).reduce(function(a,r){return a+r.amt;},0)),segN=FX.r2(R.filter(function(r){return /segment/.test(r.type);}).reduce(function(a,r){return a+r.amt;},0));
  var card='<section class="fzq"><div class="fzqh"><div><b>Q4 2026 · Form 720</b><small>Return due Mon, Feb 1, 2027 · the quarter ends Thu, Dec 31, 2026</small>'+(next?'<span class="fzqn">Next deposit '+M(next.amt)+' for '+next.l+' · due '+dl(next.due)+'</span>':'')+'</div>'+pill('Quarter in progress','mute')+'</div>'
   +'<div class="fzqg"><div class="fzql"><div><span>FET 7.5%</span><b>'+M(fetN)+'</b></div><div><span>Domestic segment fee</span><b>'+M(segN)+'</b></div><div><span>International arrival/departure tax</span><b>$0.00</b></div><div><span>Of which reversals</span><b>'+M(revS)+'</b></div><div class="tot"><span>Net to report</span><b>'+M(FX.r2(fetN+segN))+'</b></div>'
   +'<button class="cta-soft sm" data-filing>Record filing</button></div><div class="fzqd"><span class="fzql2">Semimonthly deposits</span>'+depRows+'</div></div></section>';
  var L=R.filter(function(r){return match(tKey(r.t)+' '+r.id+' '+r.type);}).slice().reverse();
  var rows=L.map(function(r){var d=DEPD[r.p.k];return tr([['Q4 2026','Quarter','fzhide'],['<span class="fzb"><b>'+esc(r.t.rt)+'</b><small>'+r.t.ref+' · '+r.id+' · '+ds(r.at)+(r.rev?' · reverses '+r.rev:'')+'</small></span>'],[esc(r.type),'Tax type'],[r.base==null?'—':M(r.base),'Taxable amount','fzn'],[esc(r.rate),'Rate or unit','fzhide'],[M(r.amt),'Amount','fzn'],[r.rev?pill('Reversed','mute'):pill('Collected','ok'),'Status'],[r.p.l,'Deposit period'],[d?pill('Deposited '+ds(d.at),'ok'):pill('Due '+ds(r.p.due),'accent'),'Deposit']],r.rev?'neg':'');});
  var bar='<div class="fzbar2"><p class="kp">Append-only. A refund or cancellation writes a reversing row that points at the original; nothing is edited or deleted.</p><button class="cta-soft sm" data-taxcsv>'+ic('download',14)+'Export CSV</button></div>';
  return card+bar+tbl('fztax',['Quarter','Leg · booking','Tax type','Taxable amount','Rate or unit × pax','Amount','Status','Deposit period','Deposit'],rows,st.q?noMatch():empty('Nothing collected yet','FET and segment fees show here as payments are collected.'));}
function disputesHtml(){return tbl('fzdis',['Booking','Client','Amount','Type','Reason','Evidence due','Status'],[],empty('No disputes','A card chargeback or a disputed wire shows here with its evidence due date. ORBY answers chargebacks with the flight release record: the manifest and PIC acceptance.','','scale'));}
function expensesHtml(){var L=EXP.filter(function(e){return match([e.by,e.tail,e.trip,e.cat,e.note].join(' '));}),w=EXP.filter(function(e){return e.st==='wait';}).length;
  var head='<div class="fzbar2"><p class="kp">Expenses the crew send from the Crew App. Approved expenses are reimbursed in the next payroll; the ones the owner pays back go on their owner statement.'+(w?' <b>'+w+' waiting for approval.</b>':'')+'</p><button class="cta-soft sm" data-addexp>'+ic('plus',14,2.2)+'Add expense</button></div>';
  var rows=L.map(function(e){var s=e.st==='ok'?pill('Approved · reimbursed in next payroll','ok'):(e.st==='rej'?pill('Rejected','mute'):pill('Waiting for approval','accent'));
    var sub=e.st==='rej'&&e.why?'<small>'+esc(e.why)+'</small>':(e.pol?'<small>Ground transport between hotel or home and the FBO on a duty day is reimbursable (expense policy)</small>':'');
    var act=e.st==='wait'?'<span class="fzacts"><button class="cta sm" data-expok="'+e.id+'">Approve</button><button class="cta-soft sm" data-expno="'+e.id+'">Reject</button></span>':'';
    return tr([['<span class="fzb"><b>'+esc(e.by)+'</b><small>'+ds(e.at)+'</small></span>'],['<span class="fzb">'+(e.tail||'—')+'<small>'+(e.trip||'No trip')+'</small></span>','Aircraft · trip'],['<span class="fzb">'+esc(e.cat)+'<small>'+esc(e.note)+'</small></span>','Category'],[M(e.amt),'Amount','fzn'],[e.owner?'Yes':'No','Owner pays back'],['<span class="fzb">'+s+sub+'</span>','','fzd'],[act,'','fzx']],e.st==='wait'?'hot':'');});
  return head+tbl('fzexp',['Submitted by','Aircraft · trip','Category','Amount','Owner pays back','Status',''],rows,st.q?noMatch():empty('No crew expenses','Expenses the crew send from the Crew App show here for approval.'));}

/* ---------- render ---------- */
var WS=one('[data-nws]',root),SUM=one('[data-nsum]',root);
function renderViews(){var w=EXP.filter(function(e){return e.st==='wait';}).length;
  one('[data-nviews]',root).innerHTML=VIEWS.map(function(v){var b=v[0]==='expenses'?w:0;return '<button role="tab" data-nv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b?' <b>'+b+'</b>':'')+'</button>';}).join('');
  var tb=one('[data-nviews]',root),sel=one('[aria-selected="true"]',tb);if(sel&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,sel.offsetLeft-(tb.clientWidth-sel.offsetWidth)/2);
  one('[data-nsw]',root).hidden=st.view==='owners'||st.view==='disputes';}
function renderBody(){WS.innerHTML=({payments:paymentsHtml,payouts:payoutsHtml,invoices:invoicesHtml,owners:ownersHtml,cancellations:cancelHtml,tax:taxHtml,disputes:disputesHtml,expenses:expensesHtml}[st.view])();WS.className='fzws v-'+st.view;}
function render(){SUM.innerHTML=summaryHtml();renderViews();renderBody();}
function setView(v,keepQ){st.view=v;if(!keepQ){st.q='';var i=one('[data-nsearch]',root);if(i)i.value='';}history.replaceState(null,'',v==='payments'?location.pathname:'#'+v);renderViews();renderBody();}

/* ---------- dialogs ---------- */
function invDialog(no){var t=TR.find(function(x){return x.inv===no;});if(!t)return;var v=invVer(t),a=acBy(t.tail),kv=function(k,x){return '<div><span>'+k+'</span><b>'+x+'</b></div>';};
  var ln=function(a,b,c){return '<div class="fzil'+(c||'')+'"><span>'+a+'</span><b>'+b+'</b></div>';};
  var lines=ln('Charter · '+esc(t.rt)+' · Part 135',M(t.sub))+ln('Federal excise tax · 7.5% of '+M(t.sub),M(FX.fet(t)))+ln('Domestic segment fees · '+t.pax+' pax × '+t.legs+' segment'+(t.legs>1?'s':'')+' × $5.30 (2026 rate)',M(FX.seg(t)));
  INC.filter(function(i){return i.ref===t.ref;}).forEach(function(i){var w=i.st==='waived';lines+=ln(esc(i.what)+' · '+i.id+' · receipt attached'+(w?' · waived':''),w?'<s>'+M(i.amt)+'</s>':M(i.amt))+(w?'':ln('Federal excise tax · 7.5% of '+M(i.amt),M(i.fet)));});
  if(t.cx)lines+=ln('Credit note '+t.cx.cn+' · cancellation refund',M(-(FX.total(t)-FX.pen(t))));
  var tot=t.cx?FX.pen(t):invTotal(t);lines+=ln('Total',M(tot),' tot');
  var body='<div class="dkv fzkv">'+kv('Flight',esc(t.rt))+kv('Departs',dl(t.dep)+', 2026 · '+FX.tUTC(t.dep))+kv('Aircraft',t.tail+(a?' · '+a.model:''))+kv('Passengers',t.pax)+kv('Payment',esc(t.pay.m)+(t.pay.card?' · '+esc(t.pay.card):'')+' · '+(FX.paid(t)?'paid':'due '+dl(t.pay.due)))+'</div>'
   +'<div class="fzlines">'+lines+'</div><div class="dsec">Versions</div><div class="fzver">'+v.slice().reverse().map(function(x,k){return '<div><b>v'+x.v+'</b><span>'+dl(x.at)+' · '+esc(x.what)+'</span>'+(k===0?pill('Issued · current','accent'):'')+'</div>';}).join('')+'</div>'
   +'<p class="dm">The amount is recomputed from the lines on each version. A sent version is never edited.</p>'
   +'<p class="dm">Operator in control: <b>Example Air Charter, Inc.</b>, Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3.</p>';
  dialog({wide:true,title:'Invoice '+t.inv+' · version '+v.length,sub:esc(t.cl)+' · '+t.ref+' · version '+v.length+' issued '+dl(v[v.length-1].at)+', 2026',body:body,
   actions:[{label:'Issue new version',cls:'cta-soft sm',onClick:function(el,close){close();reissue(t);return false;}},{label:'Close',cls:'cta-soft sm'},{label:'Email version '+v.length,cls:'cta sm',onClick:function(){toast('Version '+v.length+' of '+t.inv+' emailed to '+t.cl+'.');}}]});}
function reissue(t){var n=invVer(t).length+1;
  dialog({title:'Issue version '+n+' · '+t.inv,sub:'The lines are recomputed from the booking. Version '+(n-1)+' stays on file as sent.',body:'<label class="dlab">Why a new version<textarea class="dfield" rows="3" data-nwhy placeholder="For example: the client asked for their company name on the invoice"></textarea></label><div class="mtogs"><label><input type="checkbox" data-nmail checked><span><b>Email it to the client now</b><small>'+esc(t.cl)+' gets version '+n+' with the reason</small></span></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Issue version '+n,cls:'cta sm',onClick:function(el){var w=one('[data-nwhy]',el).value.trim();if(w.length<4)return err(el,'Say why you’re issuing a new version.');
     S.inv[t.inv]=(S.inv[t.inv]||[]).concat([w]);FX.save();render();toast('Version '+n+' of '+t.inv+' issued'+(one('[data-nmail]',el).checked?' and emailed to '+t.cl:'')+'.');}}]});}
function recordWire(ref){var t=FX.byRef(ref);if(!t)return;var tot=FX.total(t);
  dialog({title:'Record wire · '+t.rt,sub:esc(t.cl)+' · invoice '+t.inv+' · due '+dl(t.pay.due),body:'<div class="dgrid"><label class="dlab">Amount received<input class="dfield" inputmode="decimal" data-wa value="'+tot.toFixed(2)+'"></label><label class="dlab">Bank reference<input class="dfield" data-wr placeholder="As it shows on your bank statement"></label></div><div class="dnote">Record it once it shows in your bank account. A client’s receipt isn’t enough on its own: ORBY finance checks receipts with the bank.</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record wire',cls:'cta sm',onClick:function(el){var a=cents(one('[data-wa]',el).value),r=one('[data-wr]',el).value.trim();
     if(a!==tot)return err(el,'The amount doesn’t match the invoice ('+M(tot)+'). Record the full wire once it has all arrived.');if(r.length<4)return err(el,'Add the bank reference.');
     S.wire[ref]={at:'2026-11-06',ref:r};FX.save();t.pay.st='wire_rcv';t.pay.at='2026-11-06';t.pay.ref=r;render();toast('Wire of '+M(tot)+' recorded for '+t.ref+'. The aircraft hold stays in place.');}}]});}
function osDialog(id){var s=allOS().find(function(x){return x.id===id;});if(!s)return;var o=ownBy(s.owner),c=osOf(s),kv=function(k,x){return '<div><span>'+k+'</span><b>'+x+'</b></div>';};
  var legs=c.legs.length?'<div class="ltbl fzt fzleg"><div class="lth"><span>Booking</span><span>Route</span><span>Date</span><span>Hours</span><span>Revenue</span></div>'+c.legs.map(function(t){return '<div class="ltr"><span>'+t.ref+'</span><span>'+esc(t.rt)+'</span><span>'+ds(t.dep)+'</span><span>'+t.h.toFixed(1)+' h</span><span class="fzn">'+M(t.sub)+'</span></div>';}).join('')+'</div>':'<p class="dm">No legs in the month.</p>';
  var ex=s.st==='draft'?(c.ex.length?'<div class="dsec">Expenses the owner pays back</div><div class="fzlines">'+c.ex.map(function(e){return '<div class="fzil"><span>'+esc(e.cat)+' · '+esc(e.note)+' · '+e.tail+'</span><b>'+M(e.amt)+'</b></div>';}).join('')+'</div>':'<p class="dm">No crew expenses or damage for the owner to pay back this month.</p>'):'';
  var body='<div class="dkv fzkv">'+kv('Charter revenue',M(c.rev))+kv('Federal excise tax',M(c.fet))+kv('Management fee',M(c.mg)+' · '+c.pct+'%')+kv('Expenses',M(c.exp))+kv('Net to owner','<span style="color:var(--accent-text)">'+M(c.net)+'</span>')+kv('Hours',c.h135.toFixed(1)+' Part 135 · '+c.h91.toFixed(1)+' owner Part 91 · 0.0 operator Part 91')+'</div><div class="dsec">Legs in the month</div>'+legs+ex;
  var acts=s.st==='draft'?[{label:'Close',cls:'cta-soft sm'},{label:'Issue to owner',cls:'cta sm',onClick:function(el,close){close();issueOS(s);return false;}}]:[{label:'Close',cls:'cta-soft sm'}];
  dialog({wide:true,title:'Owner statement · '+esc(o.name),sub:FX.mlabel(s.per)+' · '+(s.st==='draft'?'draft, not sent':'issued '+dl(s.at)),body:body,actions:acts});}
function issueOS(s){var o=ownBy(s.owner);dialog({title:'Issue statement to '+esc(o.contact)+'?',sub:o.name+' · '+FX.mlabel(s.per),body:'<p class="dm" style="margin:0">It’s emailed to '+esc(o.email)+' and can’t be prepared again. Owner-paid damage and expenses are billed through it.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Issue statement',cls:'cta sm',onClick:function(){s.st='issued';s.at='2026-11-06';FX.save();render();toast(FX.mlabel(s.per)+' statement issued to '+o.name+'.');}}]});}
function prepDialog(){var per=[['2026-11','November 2026'],['2026-10','October 2026']];
  var tailOpts=function(oid){var o=ownBy(oid);return [['all','All of their aircraft']].concat(o.tails.map(function(r){return [r,r+' · '+model(r)];}));};
  var d=dialog({title:'Prepare owner statement',sub:'From the legs flown in the month, in your operator time zone. Preparing a month again replaces its draft.',
   body:'<div class="dgrid"><label class="dlab">Owner<select class="dfield" data-po>'+opt(OWN.map(function(o){return [o.id,o.name];}),OWN[0].id)+'</select></label><label class="dlab">Month<select class="dfield" data-pm>'+opt(per,'2026-11')+'</select></label></div><div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-pa>'+opt(tailOpts(OWN[0].id),'all')+'</select></label><label class="dlab">Management fee (%)<input class="dfield" inputmode="decimal" data-pf value="'+OWN[0].fee+'"><small class="dm">Of the charter revenue, per the management agreement.</small></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Prepare',cls:'cta sm',onClick:function(el,close){var oid=one('[data-po]',el).value,pm=one('[data-pm]',el).value,a=one('[data-pa]',el).value,f=parseFloat(one('[data-pf]',el).value);
     if(!(f>=0&&f<=50))return err(el,'Enter a management fee between 0 and 50%.');
     if(allOS().some(function(s){return s.owner===oid&&s.per===pm&&s.st==='issued';}))return err(el,FX.mlabel(pm)+' is already issued for this owner. An issued statement can’t be prepared again.');
     S.os=S.os.filter(function(s){return !(s.owner===oid&&s.per===pm);});var s={id:'OS-'+(1040+S.os.length+1),owner:oid,per:pm,st:'draft',tails:a==='all'?null:[a],pct:f};S.os.push(s);FX.save();setView('owners');close();osDialog(s.id);toast('Draft prepared. Review it, then issue it to the owner.');return false;}}]});
  one('[data-po]',d.el).addEventListener('change',function(e){var o=ownBy(e.target.value);one('[data-pa]',d.el).innerHTML=opt(tailOpts(o.id),'all');one('[data-pf]',d.el).value=o.fee;});}
function depDialog(k){var R=taxRows().filter(function(r){return r.p.k===k;}),amt=FX.r2(R.reduce(function(a,r){return a+r.amt;},0)),p=R[0].p;
  dialog({title:'Record deposit · '+p.l,sub:'Form 720 semimonthly deposit · due '+dl(p.due),body:'<div class="dgrid"><label class="dlab">Amount deposited<input class="dfield" inputmode="decimal" data-da value="'+amt.toFixed(2)+'"></label><label class="dlab">EFTPS confirmation<input class="dfield" data-dc placeholder="EFTPS 0000-0000"></label></div><div class="dnote">Record it once EFTPS confirms the payment. The ledger rows for this period are marked deposited.</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record deposit',cls:'cta sm',onClick:function(el){var a=cents(one('[data-da]',el).value),c=one('[data-dc]',el).value.trim();if(a!==amt)return err(el,'The deposit should be '+M(amt)+', the tax collected for '+p.l+'.');if(c.length<6)return err(el,'Add the EFTPS confirmation number.');
     S.dep[k]={at:'2026-11-06',conf:c};DEPD[k]=S.dep[k];FX.save();render();toast('Deposit of '+M(amt)+' recorded for '+p.l+'.');}}]});}
function expReject(e){dialog({title:'Reject expense · '+esc(e.by),sub:e.cat+' · '+M(e.amt)+' · the pilot sees the reason in the Crew App',body:'<label class="dlab">Reason<textarea class="dfield" rows="3" data-xw placeholder="For example: no receipt attached"></textarea></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Reject',cls:'cta sm',onClick:function(el){var w=one('[data-xw]',el).value.trim();if(w.length<4)return err(el,'Give the pilot a reason.');var prev=e.st;e.st='rej';e.why=w;S.exp[e.id]={st:'rej',why:w};FX.save();render();
    toast('Expense rejected.',{action:'Undo',onAction:function(){e.st=prev;delete S.exp[e.id];FX.save();render();}});}}]});}
function expApprove(e){e.st='ok';S.exp[e.id]={st:'ok'};FX.save();render();toast(e.by+'’s '+M(e.amt)+' approved · reimbursed in the next payroll'+(e.owner?' and billed to the owner':'')+'.',{action:'Undo',onAction:function(){e.st='wait';delete S.exp[e.id];FX.save();render();}});}
function addExpense(){var crew=(C||[]).map(function(c){return c.name;});
  dialog({title:'Add expense',sub:'It waits for approval like one sent from the Crew App, and is reimbursed in the next payroll once approved.',
   body:'<div class="dgrid"><label class="dlab">Submitted by<select class="dfield" data-eb>'+opt(crew,crew[0])+'</select></label><label class="dlab">Aircraft<select class="dfield" data-et>'+opt([['','No aircraft']].concat(FL.filter(function(a){return !a.off;}).map(function(a){return [a.reg,a.reg+' · '+a.model];})),'')+'</select></label></div>'
    +'<div class="dgrid"><label class="dlab">Trip<select class="dfield" data-er>'+opt([['','No trip']].concat(TR.filter(function(t){return t.st!=='cx';}).map(function(t){return [t.ref,t.ref+' · '+t.rt];})),'')+'</select></label><label class="dlab">Category<select class="dfield" data-ec>'+opt(['Ground Transportation','Aircraft Parking','Crew Meals','Hotel','Catering','Handling Fees','Other'],'Ground Transportation')+'</select></label></div>'
    +'<div class="dgrid"><label class="dlab">Amount<input class="dfield" inputmode="decimal" data-ea placeholder="0.00"></label><label class="dlab">Currency<select class="dfield" data-ecur>'+opt(['USD'],'USD')+'</select></label><label class="dlab">Spent on<input class="dfield" type="date" data-ed value="2026-11-06" max="2026-11-06"></label></div>'
    +'<label class="dlab">What it was for <span class="lz">(optional)</span><input class="dfield" data-en placeholder="For example: hotel to FBO"></label>'
    +'<div class="mtogs"><label><input type="checkbox" data-eo><span><b>The aircraft owner pays it back</b><small>It goes on their owner statement</small></span></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add expense',cls:'cta sm',onClick:function(el){var a=cents(one('[data-ea]',el).value),d=one('[data-ed]',el).value,tail=one('[data-et]',el).value,trip=one('[data-er]',el).value;
     if(!(a>0))return err(el,'Enter the amount.');if(!d)return err(el,'Enter the day it was spent.');
     if(trip&&!tail){var tt=FX.byRef(trip);tail=tt?tt.tail:'';}
     var own=one('[data-eo]',el).checked;if(own&&!(acBy(tail)&&acBy(tail).owner))return err(el,'Only an aircraft with an owner can be billed back. Choose a managed aircraft.');
     var e={id:'EX-'+(890+S.expNew.length),by:one('[data-eb]',el).value,tail:tail,trip:trip,cat:one('[data-ec]',el).value,note:one('[data-en]',el).value.trim()||'Added by '+ME.name,amt:a,owner:own,st:'wait',at:d};
     S.expNew.push(e);EXP.unshift(e);FX.save();setView('expenses');toast('Expense added. It’s waiting for approval.');}}]});}

/* payout account: new details → two small deposits → confirm. Only the bank, type and last four digits are kept. */
var BANKS={'021000021':'JPMorgan Chase','026009593':'Bank of America','121000248':'Wells Fargo','021000089':'Citibank','011000138':'Bank of America','267084131':'JPMorgan Chase'};
function bankNow(){return S.bank||{name:'JPMorgan Chase',type:'Business checking',last4:'4821',holder:'Example Air Charter, Inc.',since:'Mon, Sep 21, 2026'};}
function aba(r){if(!/^\d{9}$/.test(r))return false;var d=r.split('').map(Number);return (3*(d[0]+d[3]+d[6])+7*(d[1]+d[4]+d[7])+(d[2]+d[5]+d[8]))%10===0;}
function bankDialog(rp){var d=dialog({title:'Change the payout account',sub:'Payouts keep going to •••• '+bankNow().last4+' until the new account is confirmed.',
  body:'<label class="dlab">Account holder<input class="dfield" data-bh value="Example Air Charter, Inc." autocomplete="off"><small class="dm">Must match the legal name on your verification. A different name is reviewed by ORBY finance.</small></label>'
   +'<div class="dgrid"><label class="dlab">Routing number<input class="dfield" data-br inputmode="numeric" maxlength="9" autocomplete="off" placeholder="9 digits"></label><label class="dlab">Account type<select class="dfield" data-bt><option>Business checking</option><option>Business savings</option></select></label></div>'
   +'<div class="dgrid"><label class="dlab">Account number<input class="dfield" data-ba inputmode="numeric" maxlength="17" autocomplete="off" placeholder="4 to 17 digits"></label><label class="dlab">Confirm account number<input class="dfield" data-ba2 inputmode="numeric" maxlength="17" autocomplete="off"></label></div>'
   +'<div class="kinfo">'+ic('info',16)+'<span>ORBY sends two deposits under $1 to the new account. Enter them here to confirm it. ORBY keeps only the bank, account type and last four digits.</span></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send test deposits',cls:'cta sm',onClick:function(el){var h=one('[data-bh]',el).value.trim(),r=one('[data-br]',el).value.replace(/\s/g,''),a=one('[data-ba]',el).value.replace(/\s/g,''),a2=one('[data-ba2]',el).value.replace(/\s/g,''),ty=one('[data-bt]',el).value;
    if(!h)return err(el,'Enter the account holder’s name.');if(!aba(r))return err(el,'That routing number isn’t valid. It has 9 digits; check it on a cheque or with your bank.');
    if(!/^\d{4,17}$/.test(a))return err(el,'Enter the account number: 4 to 17 digits.');if(a!==a2)return err(el,'The two account numbers don’t match.');if(a.slice(-4)===bankNow().last4&&(BANKS[r]||'Bank')===bankNow().name)return err(el,'That is the account payouts already go to.');
    S.bankPend={name:BANKS[r]||'Bank',type:ty,last4:a.slice(-4),holder:h,at:FX.dlong(NOW_ISO)};FX.save();
    one('[data-br]',el).value=one('[data-ba]',el).value=one('[data-ba2]',el).value='';rp();toast('Two small deposits are on their way to •••• '+S.bankPend.last4+'. Payouts stay on •••• '+bankNow().last4+' until you confirm them.');}}]});d.el.classList.add('fzbankdlg');}
function bankVerify(rp){var P=S.bankPend;if(!P)return;var d=dialog({title:'Confirm the deposits',sub:P.name+' · '+P.type+' •••• '+P.last4,
  body:'<p class="dm" style="margin:0">Find two deposits from ORBY on the account’s statement and enter the amounts.</p><div class="dgrid"><label class="dlab">First deposit<span class="fzusd"><em>$</em><input class="dfield" data-d1 inputmode="decimal" placeholder="0.00"></span></label><label class="dlab">Second deposit<span class="fzusd"><em>$</em><input class="dfield" data-d2 inputmode="decimal" placeholder="0.00"></span></label></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Confirm account',cls:'cta sm',onClick:function(el){var ok=function(v){v=v.replace(/[$\s]/g,'');return /^0?\.\d{2}$/.test(v)&&+v>0;};var a=one('[data-d1]',el).value,b=one('[data-d2]',el).value;
    if(!ok(a)||!ok(b))return err(el,'Enter both amounts in cents, like 0.32.');
    var old=bankNow();S.bank={name:P.name,type:P.type,last4:P.last4,holder:P.holder,since:FX.dlong(NOW_ISO)};delete S.bankPend;FX.save();rp();toast('Confirmed. Payouts now go to '+P.name+' •••• '+P.last4+'. ORBY emailed the account owner about the change.');}}]});}
function settingsDialog(){var tab='po',T=Object.assign({},SET);
  var tg=function(k,t,s){return '<label class="fztog"><span><b>'+t+'</b><small>'+s+'</small></span><input type="checkbox" role="switch" data-sk="'+k+'"'+(T[k]?' checked':'')+'></label>';};
  var fld=function(k,lab,hint,attr){return '<label class="dlab">'+lab+'<input class="dfield" data-sk="'+k+'" value="'+esc(T[k])+'"'+(attr||'')+'>'+(hint?'<small class="dm">'+hint+'</small>':'')+'</label>';};
  var sel=function(k,lab,l,hint){return '<label class="dlab">'+lab+'<select class="dfield" data-sk="'+k+'">'+opt(l,T[k])+'</select>'+(hint?'<small class="dm">'+hint+'</small>':'')+'</label>';};
  var pane=function(){var B=bankNow(),P=S.bankPend;if(tab==='po')return '<div class="fzbank">'+ic('bank',18)+'<span><b>'+esc(B.name+' · '+B.type+' •••• '+B.last4)+'</b><small>'+esc(B.holder+' · verified '+B.since)+'</small></span>'+pill(P?'Paid here until the change is confirmed':'Verified','ok')+(P?'':'<button class="cta-soft sm" data-chbank>Change</button>')+'</div>'
  +(P?'<div class="fzbank pend">'+ic('bank',18)+'<span><b>'+esc(P.name+' · '+P.type+' •••• '+P.last4)+'</b><small>Two small deposits sent '+esc(P.at)+'. They arrive in 1–2 business days.</small></span>'+pill('Waiting for deposits','warn')+'<span class="fzbact"><button class="cta sm" data-bverify>Confirm deposits</button><button class="cta-soft sm" data-bcancel>Cancel change</button></span></div>':'')
      +'<div class="dgrid">'+sel('sched','Claimed payouts are paid',['Twice weekly · Mon and Thu','Weekly · Mon','Daily · business days'],'Claim landed, paid flights in Wallet. Next run Mon, Nov 9.')+fld('min','Minimum claim','',' inputmode="numeric"')+'</div>'+fld('email','Payout remittance email')
      +'<div class="kinfo">'+ic('info',16)+'<span>No holdback, instant-payout fee or penalty share: none is in the agreed pricing.</span></div><div class="kinfo">'+ic('info',16)+'<span>Each payout line is net of the ORBY operator fee. A leg carries the fee rate in force on the later of its booking’s accepted date and your agreement start ('+FEE.start+'): '+FEE.steps+'. Wallet and the Payouts tab read the same lines.</span></div>';
    if(tab==='cp')return '<div class="dsec">Accepted from clients</div><div class="fztogs">'+tg('card','Card · Visa, Mastercard, Amex','Authorized at booking, captured on the rule below.')+tg('wire','Wire transfer','Required for trips over the card limit.')+tg('ach','ACH debit','US clients only. Settles in 3 business days.')+tg('pass','Pass card processing fees to the client','Off by default.')+'</div>'
      +'<div class="kinfo">'+ic('info',16)+'<span>Surcharging is subject to card-network caps, state rules and DOT all-in price rules. It stays off by default.</span></div>'
      +'<div class="dgrid">'+fld('sur','Card surcharge','Percent, used only when passing fees on.',' inputmode="decimal"'+(T.pass?'':' disabled'))+fld('limit','Card limit per trip','',' inputmode="numeric"')+'</div><div class="dgrid">'+sel('capture','Capture card',['At booking','72 hours before departure','24 hours before departure'])+fld('wdue','Wire due','Business days before departure.',' inputmode="numeric"')+'</div>'
      +'<div class="dsec">Trips booked weeks out</div>'+sel('reauth','When the authorization would expire first',['Re-authorize the card before the authorization expires','Capture the card before the authorization expires'])+'<div class="dgrid">'+fld('rea','Re-authorize','Days before the authorization expires.',' inputmode="numeric"')+fld('alast','Card authorization lasts','Days, set by the card network.',' disabled')+'</div>'+fld('credits','Client credits expire','Months after issue. Check state rules on stored value.',' inputmode="numeric"')
      +'<div class="fztogs">'+tg('release','Release the aircraft hold if a wire is late','The client is emailed 24 hours before the hold is released.')+tg('charge','Fight chargebacks with the flight release record','ORBY attaches the manifest and PIC acceptance automatically.')+'</div>';
    return '<div class="dgrid">'+fld('prefix','Invoice number prefix')+fld('next','Next number','',' inputmode="numeric"')+'</div><div class="dgrid">'+sel('terms','Payment terms',['Due on receipt','Net 7','Net 15','Net 30'])+fld('ein','Tax ID (EIN)')+'</div>'
      +'<label class="dlab">Footer on every invoice<textarea class="dfield" rows="3" data-sk="footer">'+esc(T.footer)+'</textarea></label><div class="fztogs">'+tg('auto','Send invoices automatically when a quote is accepted','The client gets it with the booking confirmation.')+tg('itin','Attach the trip itinerary to each invoice','Legs, times and passengers, as a second page.')+'</div>'
      +'<div class="kinfo">'+ic('info',16)+'<span>Every invoice lists federal excise tax and segment fees as their own lines and carries the operator-in-control disclosure.</span></div>';};
  var segH=function(){return '<div class="kseg fzseg" role="tablist" aria-label="Settings">'+[['po','Payouts'],['cp','Client payments'],['inv','Invoices']].map(function(x){return '<button role="tab" data-st="'+x[0]+'" aria-selected="'+(tab===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';};
  var grab=function(el){all('[data-sk]',el).forEach(function(i){T[i.dataset.sk]=i.type==='checkbox'?i.checked:i.value;});};
  var d=dialog({wide:true,title:'Payment settings',sub:'How clients pay you, how you claim payouts, and what your invoices say.',body:segH()+'<div data-spane>'+pane()+'</div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save settings',cls:'cta sm',onClick:function(el){grab(el);
     if(!/^\S+@\S+\.\S+$/.test(T.email))return err(el,'Enter a valid remittance email.');if(!(+String(T.min).replace(/[^0-9.]/g,'')>=0))return err(el,'Enter a minimum claim.');if(!T.card&&!T.wire&&!T.ach)return err(el,'Keep at least one way for clients to pay.');
     Object.assign(SET,T);S.set=SET;FX.save();toast('Payment settings saved.');}}]});
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-st]');if(b){grab(d.el);tab=b.dataset.st;one('.fzseg',d.el).outerHTML=segH();one('[data-spane]',d.el).innerHTML=pane();one('.derr',d.el).textContent='';return;}
    var rp=function(){one('[data-spane]',d.el).innerHTML=pane();};if(e.target.closest('[data-chbank]'))bankDialog(rp);if(e.target.closest('[data-bverify]'))bankVerify(rp);if(e.target.closest('[data-bcancel]')){var was=S.bankPend;delete S.bankPend;FX.save();rp();toast('Change cancelled. Payouts stay on •••• '+bankNow().last4+'.',{action:'Undo',onAction:function(){S.bankPend=was;FX.save();rp();}});}});
  d.el.addEventListener('change',function(e){if(e.target.dataset.sk==='pass'){var s=one('[data-sk="sur"]',d.el);if(s)s.disabled=!e.target.checked;}});}
function exportDialog(){var what='payouts',per='2026-11',fmt='csv',lv=true,fb=true;
  var sets=function(){var inP=function(d){return d&&d.slice(0,7)===per;};
    if(what==='payouts'){var L=PO.filter(function(p){return inP(p.paid);});return {n:L.length,lab:'payout',tot:L.reduce(function(a,p){return a+FX.lines().filter(function(l){return l.po===p.id;}).reduce(function(s,l){return s+l.net;},0);},0),totL:'Net to you'};}
    if(what==='payments'){var P=TR.filter(function(t){return FX.paid(t)&&inP(t.pay.at);});return {n:P.length,lab:'payment',tot:P.reduce(function(a,t){return a+FX.total(t);},0),totL:'Collected'};}
    if(what==='invoices'){var I=TR.filter(function(t){return inP(issued(t));});return {n:I.length,lab:'invoice',tot:I.reduce(function(a,t){return a+invTotal(t);},0),totL:'Invoiced'};}
    var R=taxRows().filter(function(r){return inP(r.at);});return {n:R.length,lab:'ledger row',tot:R.reduce(function(a,r){return a+r.amt;},0),totL:'Tax'};};
  var seg=function(k,l,v){return '<div class="kseg sm" role="tablist" data-ex="'+k+'">'+l.map(function(x){return '<button role="tab" data-xv="'+x[0]+'" aria-selected="'+(v===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';};
  var prev=function(){var s=sets();return '<b>'+s.n+' '+s.lab+(s.n===1?'':'s')+'</b><small>'+FX.mlabel(per)+' · '+fmt.toUpperCase()+' · download</small><div><span>'+s.totL+'</span><b>'+M(FX.r2(s.tot))+'</b></div>';};
  var body=function(){return '<div class="fzexg"><div><label class="dlab">What to export</label>'+seg('what',[['payouts','Payouts'],['payments','Payments'],['invoices','Invoices'],['tax','Tax ledger']],what)
    +'<label class="dlab">Period<select class="dfield" data-xper>'+opt([['2026-11','November 2026'],['2026-10','October 2026']],per)+'</select></label><label class="dlab">Format</label>'+seg('fmt',[['pdf','PDF'],['csv','CSV']],fmt)
    +'<div class="fztogs">'+'<label class="fztog"><span><b>Flight-level line items</b></span><input type="checkbox" role="switch" data-xl'+(lv?' checked':'')+'></label><label class="fztog"><span><b>ORBY fee breakdown</b></span><input type="checkbox" role="switch" data-xf'+(fb?' checked':'')+'></label></div></div>'
    +'<div class="fzprev"><span>Preview</span><div data-xprev>'+prev()+'</div></div></div><span class="derr"></span>';};
  var d=dialog({wide:true,title:'Export statements',sub:'Download or send finance records for your accountant or aircraft owners.',body:body(),
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Export',cls:'cta sm',onClick:function(el){var s=sets();if(!s.n)return err(el,'Nothing to export for '+FX.mlabel(per)+'. Choose another period.');
     var L=[];if(what==='payouts'){L.push(['Payout','Paid','Booking','Route','Charter price','ORBY operator fee','Net to you']);PO.filter(function(p){return p.paid.slice(0,7)===per;}).forEach(function(p){FX.lines().filter(function(l){return l.po===p.id;}).forEach(function(l){L.push([p.id,p.paid,l.t.ref,l.t.rt,l.gross,fb?l.fee:'',l.net]);});});}
     else if(what==='payments'){L.push(['Booking','Client','Method','Amount','Paid']);TR.filter(function(t){return FX.paid(t)&&t.pay.at.slice(0,7)===per;}).forEach(function(t){L.push([t.ref,t.cl,t.pay.m,FX.total(t),t.pay.at]);});}
     else if(what==='invoices'){L.push(['Invoice','Booking','Client','Amount','Issued']);TR.filter(function(t){return issued(t).slice(0,7)===per;}).forEach(function(t){L.push([t.inv,t.ref,t.cl,invTotal(t),issued(t)]);});}
     else {L.push(['Row','Booking','Tax type','Taxable amount','Amount','Collected','Deposit period']);taxRows().filter(function(r){return r.at.slice(0,7)===per;}).forEach(function(r){L.push([r.id,r.t.ref,r.type,r.base==null?'':r.base,r.amt,r.at,r.p.l]);});}
     var name='example-air-'+what+'-'+per;
     if(fmt==='csv'){FX.download(name+'.csv',L);toast('Saved '+name+'.csv ('+(L.length-1)+' rows).');return;}
     printTable(FX.mlabel(per)+' · '+({payouts:'Payouts',payments:'Payments',invoices:'Invoices',tax:'Tax ledger'})[what],L);return false;}}]});
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-xv]');if(!b)return;var k=b.closest('[data-ex]').dataset.ex;if(k==='what')what=b.dataset.xv;else fmt=b.dataset.xv;all('[data-xv]',b.parentNode).forEach(function(x){x.setAttribute('aria-selected',x===b);});one('[data-xprev]',d.el).innerHTML=prev();one('.derr',d.el).textContent='';});
  d.el.addEventListener('change',function(e){if(e.target.matches('[data-xper]')){per=e.target.value;one('[data-xprev]',d.el).innerHTML=prev();}if(e.target.matches('[data-xl]'))lv=e.target.checked;if(e.target.matches('[data-xf]'))fb=e.target.checked;});}
function printTable(title,L){dialog({wide:true,title:'Example Air Charter · '+title,sub:'Print it, or save it as a PDF from the print dialog.',body:'<div class="ltbl fzt fzprint"><div class="lth">'+L[0].map(function(h){return '<span>'+esc(h)+'</span>';}).join('')+'</div>'+L.slice(1).map(function(r){return '<div class="ltr">'+r.map(function(c){return '<span>'+esc(typeof c==='number'?M(c):c)+'</span>';}).join('')+'</div>';}).join('')+'</div>',
  actions:[{label:'Close',cls:'cta-soft sm'},{label:'Print or save as PDF',cls:'cta sm',onClick:function(){document.body.classList.add('printing');setTimeout(function(){window.print();document.body.classList.remove('printing');},60);return false;}}]});}
function taxCsv(){var L=[['Row','Quarter','Booking','Route','Tax type','Taxable amount','Rate or unit','Amount','Collected','Status','Deposit period','Reverses']];taxRows().forEach(function(r){L.push([r.id,'Q4 2026',r.t.ref,r.t.rt,r.type,r.base==null?'':r.base,r.rate,r.amt,r.at,r.rev?'Reversed':'Collected',r.p.l,r.rev||'']);});FX.download('form-720-q4-2026-ledger.csv',L);toast('Saved form-720-q4-2026-ledger.csv ('+(L.length-1)+' rows).');}
function moreSheet(){var d=dialog({title:'Finance',sub:'Payments, payouts, taxes and statements',body:'<div class="fsheet"><button data-sa="set">'+ic('gear',18)+'Payment settings</button><button data-sa="exp">'+ic('download',18)+'Export statements</button><button data-sa="wal">'+ic('wallet',18)+'Open Wallet</button><button data-sa="inc">'+ic('receipt',18)+'Open Incidentals</button></div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();({set:settingsDialog,exp:exportDialog,wal:function(){go('wallet');},inc:function(){go('incidentals');}})[b.dataset.sa]();});}

/* ---------- events ---------- */
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-nv]'))){setView(x.dataset.nv);return;}
  if((x=t.closest('[data-inv]'))){invDialog(x.dataset.inv);return;}
  if((x=t.closest('[data-recwire]'))){recordWire(x.dataset.recwire);return;}
  if(t.closest('[data-wallet]')){go('wallet');return;}
  if(t.closest('[data-incs]')){go('incidentals');return;}
  if(t.closest('[data-prep]')){prepDialog();return;}
  if((x=t.closest('[data-os]'))){osDialog(x.dataset.os);return;}
  if(t.closest('[data-policy]')){(window.__orbySoon||toast)('Pricing');return;}
  if((x=t.closest('[data-dep]'))){depDialog(x.dataset.dep);return;}
  if(t.closest('[data-filing]')){toast('Record the filing once the quarter ends on Thu, Dec 31. The return is due Mon, Feb 1, 2027.');return;}
  if(t.closest('[data-taxcsv]')){taxCsv();return;}
  if(t.closest('[data-addexp]')){addExpense();return;}
  if((x=t.closest('[data-expok]'))){expApprove(EXP.find(function(y){return y.id===x.dataset.expok;}));return;}
  if((x=t.closest('[data-expno]'))){expReject(EXP.find(function(y){return y.id===x.dataset.expno;}));return;}
  if(t.closest('[data-nset]')){settingsDialog();return;}
  if(t.closest('[data-nexp]')){exportDialog();return;}
  if(t.closest('[data-nmore]')){moreSheet();return;}});
root.addEventListener('input',function(e){if(e.target.matches('[data-nsearch]')){st.q=e.target.value;renderBody();}});
var HV={payments:1,payouts:1,invoices:1,owners:1,cancellations:1,tax:1,disputes:1,expenses:1,statements:'owners'};
function fromHash(){var h=decodeURIComponent(location.hash.slice(1));var lo=h.toLowerCase();
  if(HV[lo]){st.view=HV[lo]===1?lo:HV[lo];render();return;}
  var t=TR.find(function(x){return x.inv.toLowerCase()===lo||x.ref.toLowerCase()===lo;});render();if(t)setTimeout(function(){invDialog(t.inv);},80);}
fromHash();addEventListener('hashchange',fromHash);
})();

/* finance, wallet and incidentals on desktop: the page fits the screen; only the content area scrolls, the tab bar stays pinned */
(function(){var m=document.querySelector('main.fzpage');if(!m||m.dataset.fzfit)return;
  var pan=m.querySelector(':scope>.fzpanel'),sum=m.querySelector(':scope>[data-nsum],:scope>[data-wsum],:scope>[data-isum]');if(!sum||!pan)return;m.dataset.fzfit='1';
  var sc=document.createElement('div');sc.className='fzscroll';sc.setAttribute('data-fzscroll','');m.insertBefore(sc,sum);[].slice.call(m.children).forEach(function(c){if(c!==sc&&!c.matches('header.fhd'))sc.appendChild(c);});m.classList.add('fzfit');
  var fit=function(){m.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+(window.scrollY||0)))+'px');};
  fit();addEventListener('resize',fit);setTimeout(fit,300);
  m.addEventListener('click',function(e){if(!e.target.closest('.crow2 [role="tab"]'))return;if(innerWidth<1101)return;setTimeout(function(){var top=pan.offsetTop-sc.offsetTop;if(sc.scrollTop>top)sc.scrollTo({top:top,behavior:'smooth'});},20);});})();
