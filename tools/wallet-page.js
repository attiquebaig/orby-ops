/* wallet page */
(function(){
var root=document.querySelector('[data-wpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={ok:'M5 12.5l4.5 4.5L19 7.5',wallet:'M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7V6a2 2 0 0 1 2-2h11M16 13.5h.01',bank:'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
 info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',arrow:'M5 12h14M13 6l6 6-6 6',chev:'M9 6l6 6-6 6',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',download:'M12 4v12M7 11l5 5 5-5M4 20h16'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)');
/*@@DATA@@*/
var M=FX.money,dl=FX.dlong,ds=FX.dshort,S=FX.S;
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,i){return '<div class="kempty">'+ic(i||'wallet',22,1.6)+'<b>'+t+'</b><span>'+s+'</span></div>';};
var BANK='JPMorgan Chase •••• 4821',MIN=(S.set&&+String(S.set.min).replace(/[^0-9.]/g,''))||1000,NEXT='2026-11-09';
var st={view:'flights',f:'all',sel:{}};
var key=function(l){return l.kind+':'+(l.inc?l.inc.id:l.t.ref);};
var poOf=function(id){return PO.find(function(p){return p.id===id;});};
var pending=function(p){return FX.D(p.paid)>FX.NOW;};

var tile=function(o){var tag=o.go?'button':'div';return '<'+tag+' class="ztile'+(o.cls?' '+o.cls:'')+'"'+(o.go?' data-tgo="'+o.go+'" aria-label="'+esc(o.lab+': '+o.val+'. '+o.sub)+'"':'')+'><span class="ztl">'+ic(o.i,15)+o.lab+(o.go?'<i class="ztc">'+ic('chev',14,2)+'</i>':'')+'</span><b class="ztv">'+o.val+'</b><small class="zts">'+o.sub+'</small></'+tag+'>';};
function summaryHtml(){var s=FX.sums(),L=FX.lines(),nov=PO.filter(function(p){return p.paid.slice(0,7)==='2026-11'&&!pending(p);}),paidAmt=nov.reduce(function(a,p){return a+L.filter(function(l){return l.po===p.id;}).reduce(function(x,l){return x+l.net;},0);},0),
  proc=PO.filter(pending),procAmt=proc.reduce(function(a,p){return a+L.filter(function(l){return l.po===p.id;}).reduce(function(x,l){return x+l.net;},0);},0);
  return '<div class="ztiles">'+tile({i:'wallet',lab:'Available to claim',val:M(s.readyAmt),sub:s.ready.length?s.ready.length+' landed, paid flight'+(s.ready.length>1?'s':'')+' · after the ORBY fee':'Nothing ready to claim',cls:'pri',go:s.ready.length?'ready':''})
   +tile({i:'clock',lab:'Waiting on clients',val:M(s.waitAmt),sub:s.waitN?s.waitN+' incidental'+(s.waitN>1?'s':'')+' open'+(s.qN?' · '+s.qN+' questioned':''):'Nothing unpaid or disputed',cls:s.qN?'warn':'',go:s.waitN?'incidentals':''})
   +tile({i:'bank',lab:'Paid out · Nov',val:M(FX.r2(paidAmt)),sub:proc.length?M(FX.r2(procAmt))+' processing · '+nov.length+' paid':nov.length+' payout'+(nov.length===1?'':'s')+' · •••• 4821',go:'history'})
   +tile({i:'cal',lab:'Next payout run',val:dl(NEXT),sub:'Twice weekly · min '+M(MIN).replace('.00','')})+'</div>';}
function stLabel(l){var t=l.t;if(l.st==='claimed'){var p=poOf(l.po);return [pill('Claimed','mute'),l.po+(pending(p)?' · pays '+ds(p.paid):' · paid '+ds(p.paid))];}
  if(l.st==='ready')return [pill('Ready to claim','accent'),'Landed and paid'];
  if(l.st==='notyet')return [pill('Paid · not claimable yet','accent2'),'Secured · claimable once the flight would have departed · '+ds(t.dep)];
  return [pill('Waiting on client','warn'),'Payment not cleared yet'];}
function flightsHtml(){var L=FX.lines(),cnt={all:L.length,ready:0,notyet:0,claimed:0};L.forEach(function(l){if(l.st==='ready')cnt.ready++;else if(l.st==='claimed')cnt.claimed++;else cnt.notyet++;});
  var V=L.filter(function(l){return st.f==='all'||(st.f==='notyet'?(l.st==='notyet'||l.st==='waiting'):l.st===st.f);}),ready=L.filter(function(l){return l.st==='ready';});
  Object.keys(st.sel).forEach(function(k){if(!ready.some(function(l){return key(l)===k;}))delete st.sel[k];});
  var seg='<div class="kseg sm wfilt" role="tablist" aria-label="Filter">'+[['all','All'],['ready','Ready to claim'],['notyet','Not claimable yet'],['claimed','Claimed']].map(function(x){return '<button role="tab" data-wf="'+x[0]+'" aria-selected="'+(st.f===x[0])+'">'+x[1]+' <b>'+cnt[x[0]]+'</b></button>';}).join('')+'</div>';
  var tools='<div class="wtools">'+seg+'<span class="wtb"><button class="cta-soft sm" data-selall'+(ready.length?'':' disabled')+'>Select all ready</button></span></div>';
  var rows=V.map(function(l){var t=l.t,k=key(l),s=stLabel(l),can=l.st==='ready',what=l.kind==='penalty'?'cancelled '+ds(t.cx.at)+' · '+FX.tUTC(t.cx.at):(l.kind==='inc'?l.inc.what+' · '+l.inc.id:'landed '+ds(t.dep)+' · '+FX.tUTC(t.dep));
    return '<div class="ltr wrow'+(st.sel[k]?' on':'')+'" role="row">'
     +'<span class="wck">'+(can?'<input type="checkbox" data-wk="'+k+'" aria-label="Select '+esc(t.rt)+'"'+(st.sel[k]?' checked':'')+'>':'')+'</span>'
     +'<span class="fzb"><b>'+esc(t.rt)+'</b><small>'+t.ref+' · '+t.tail+' · '+what+'</small></span>'
     +'<span class="wcl">'+esc(t.cl)+'</span>'
     +'<span class="fzn fzb wch">'+M(l.gross)+'<small>'+(l.kind==='penalty'?'Penalty retained · '+t.cx.pct+'% of '+M(t.sub):(l.kind==='inc'?'Incidental at cost':'Charter price'))+'</small></span>'
     +'<span class="fzn fzb wfe">'+M(-l.fee)+'<small>'+(l.kind==='flight'?FEE.now+'% of '+M(l.gross):'0% · '+(l.kind==='penalty'?'retained penalty':'billed at cost'))+'</small></span>'
     +'<span class="fzn wnet"><b>'+M(l.net)+'</b></span>'
     +'<span class="fzb wst">'+s[0]+'<small>'+s[1]+'</small></span>'
     +'<span class="wpo">'+(l.po?'<button class="fzlink" data-po="'+l.po+'">'+l.po+'</button>':'')+'</span></div>';});
  var n=Object.keys(st.sel).length,amt=FX.r2(ready.filter(function(l){return st.sel[key(l)];}).reduce(function(a,l){return a+l.net;},0));
  var bar='<div class="wbar'+(n?' on':'')+'" aria-live="polite"><span><b>'+n+' selected</b><small>'+M(amt)+' to '+BANK+' · paid Mon, Nov 9</small></span><button class="cta-soft sm" data-clear>Clear</button><button class="cta sm" data-claimsel>Claim selected</button></div>';
  var head='<div class="ltbl fzt wtbl" role="table"><div class="lth" role="row"><span></span><span>Flight</span><span>Client</span><span>Charter price</span><span>Operator fee</span><span>Net to you</span><span>Status</span><span>Payout</span></div>';
  return tools+(V.length?head+rows.join('')+'</div>':empty(st.f==='ready'?'Nothing ready to claim':'Nothing here','A flight becomes claimable once it has landed and the client’s payment has cleared.'))+bar
   +'<div class="kinfo wfoot">'+ic('info',16)+'<span>You can claim a flight once it has landed and the client’s payment has cleared. Each line is the charter price less the ORBY operator fee; there is no holdback and no instant-payout fee: neither is in the agreed pricing. Finance shows the same payout lines.</span></div>';}
function historyHtml(){var L=FX.lines(),P=PO.slice().sort(function(a,b){return a.at<b.at?1:-1;});
  var rows=P.map(function(p){var ls=L.filter(function(l){return l.po===p.id;}),amt=FX.r2(ls.reduce(function(a,l){return a+l.net;},0));
    return '<div class="ltr" role="row"><span class="fzb"><button class="fzlink" data-po="'+p.id+'">'+p.id+'</button><small>Claimed '+ds(p.at)+'</small></span><span class="fzb">'+ls.length+' line'+(ls.length===1?'':'s')+'<small>'+ls.map(function(l){return l.t.ref;}).join(', ')+'</small></span><span class="fzn"><b>'+M(amt)+'</b></span><span>Standard</span><span>'+BANK+'</span><span>'+(pending(p)?pill('Processing · pays '+ds(p.paid),'accent'):pill('Paid '+ds(p.paid),'ok'))+'</span></div>';});
  return '<div class="ltbl fzt whist" role="table"><div class="lth" role="row"><span>Payout</span><span>Lines</span><span>Amount</span><span>Speed</span><span>Deposited to</span><span>Status</span></div>'+rows.join('')+'</div>';}
var WS=one('[data-wws]',root),SUM=one('[data-wsum]',root);
function render(){SUM.innerHTML=summaryHtml();var s=FX.sums();
  one('[data-wviews]',root).innerHTML=[['flights','Completed flights'],['history','Claim history']].map(function(v){return '<button role="tab" data-wv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(v[0]==='flights'&&s.ready.length?' <b>'+s.ready.length+'</b>':'')+'</button>';}).join('');
  var ca=one('[data-wclaimall]',root);if(ca){ca.disabled=!s.ready.length;}
  WS.innerHTML=st.view==='flights'?flightsHtml():historyHtml();}
function claim(list){var amt=FX.r2(list.reduce(function(a,l){return a+l.net;},0));if(!list.length)return;
  if(amt<MIN){toast('The minimum claim is '+M(MIN).replace('.00','')+'. Select more flights, or change it in Finance › Payment settings.');return;}
  var body='<div class="fzlines">'+list.map(function(l){return '<div class="fzil"><span>'+esc(l.t.rt)+' · '+l.t.ref+(l.kind==='penalty'?' · penalty':'')+'</span><b>'+M(l.net)+'</b></div>';}).join('')+'<div class="fzil tot"><span>To '+BANK+'</span><b>'+M(amt)+'</b></div></div><p class="dm">Paid in the next payout run, '+dl(NEXT)+', at standard speed. Each line is already net of the ORBY operator fee.</p>';
  dialog({title:'Claim '+list.length+' flight'+(list.length>1?'s':''),sub:'Example Air Charter, Inc. · '+BANK+' · verified',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Claim '+M(amt),cls:'cta sm',onClick:function(){
    var id='PO-'+(5509+S.claims.length),c={id:id,at:'2026-11-06',paid:NEXT,refs:list.filter(function(l){return l.kind!=='inc';}).map(function(l){return l.t.ref;})};
    list.forEach(function(l){if(l.kind==='inc')l.inc.po=id;else l.t.po=id;});PO.push(c);S.claims.push(c);
    S.inc.forEach(function(i){list.forEach(function(l){if(l.inc&&l.inc.id===i.id)i.po=id;});});FX.save();st.sel={};render();
    toast(id+' claimed · '+M(amt)+' pays '+dl(NEXT)+'.');}}]});}
function poDialog(id){var p=poOf(id);if(!p)return;var ls=FX.lines().filter(function(l){return l.po===id;}),amt=FX.r2(ls.reduce(function(a,l){return a+l.net;},0));
  dialog({title:'Payout '+id,sub:'Claimed '+dl(p.at)+' · '+(pending(p)?'pays '+dl(p.paid):'paid '+dl(p.paid))+' · standard',body:'<div class="fzlines">'+ls.map(function(l){return '<div class="fzil"><span>'+esc(l.t.rt)+' · '+l.t.ref+' · '+M(l.gross)+' less '+M(l.fee)+' fee</span><b>'+M(l.net)+'</b></div>';}).join('')+'<div class="fzil tot"><span>Deposited to '+BANK+'</span><b>'+M(amt)+'</b></div></div>',
   actions:[{label:'Close',cls:'cta-soft sm'},{label:'Download CSV',cls:'cta sm',onClick:function(){var L=[['Payout','Booking','Route','Charter price','ORBY operator fee','Net to you']];ls.forEach(function(l){L.push([id,l.t.ref,l.t.rt,l.gross,l.fee,l.net]);});FX.download(id.toLowerCase()+'.csv',L);toast('Saved '+id.toLowerCase()+'.csv.');return false;}}]});}
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-tgo]'))){var g=x.dataset.tgo;if(g==='incidentals'){go('incidentals');return;}if(g==='ready'){st.view='flights';st.f='ready';}else st.view='history';history.replaceState(null,'',st.view==='history'?'#history':location.pathname);render();one('[data-wws]',root).scrollIntoView({behavior:'smooth',block:'start'});return;}
  if((x=t.closest('[data-wv]'))){st.view=x.dataset.wv;history.replaceState(null,'',st.view==='history'?'#history':location.pathname);render();return;}
  if((x=t.closest('[data-wf]'))){st.f=x.dataset.wf;render();return;}
  if(t.closest('[data-selall]')){FX.lines().filter(function(l){return l.st==='ready';}).forEach(function(l){st.sel[key(l)]=1;});render();return;}
  if(t.closest('[data-clear]')){st.sel={};render();return;}
  if(t.closest('[data-claimsel]')){claim(FX.lines().filter(function(l){return l.st==='ready'&&st.sel[key(l)];}));return;}
  if(t.closest('[data-wclaimall]')){claim(FX.lines().filter(function(l){return l.st==='ready';}));return;}
  if((x=t.closest('[data-po]'))){poDialog(x.dataset.po);return;}
  if(t.closest('[data-wfin]')){go('finance#payouts');return;}
  if((x=t.closest('.wrow'))&&!t.closest('input,button')){var c=one('[data-wk]',x);if(c){c.checked=!c.checked;c.dispatchEvent(new Event('change',{bubbles:true}));}}});
root.addEventListener('change',function(e){var c=e.target.closest('[data-wk]');if(!c)return;if(c.checked)st.sel[c.dataset.wk]=1;else delete st.sel[c.dataset.wk];var y=scrollY;render();scrollTo(0,y);});
function fromHash(){var h=location.hash.slice(1).toLowerCase();if(h==='history')st.view='history';else if(h==='ready'){st.view='flights';st.f='ready';}render();}
fromHash();addEventListener('hashchange',fromHash);
})();

/* finance, wallet and incidentals on desktop: the page fits the screen; only the content area scrolls, the tab bar stays pinned */
(function(){var m=document.querySelector('main.fzpage');if(!m||m.dataset.fzfit)return;
  var pan=m.querySelector(':scope>.fzpanel'),sum=m.querySelector(':scope>[data-nsum],:scope>[data-wsum],:scope>[data-isum]');if(!sum||!pan)return;m.dataset.fzfit='1';
  var sc=document.createElement('div');sc.className='fzscroll';sc.setAttribute('data-fzscroll','');m.insertBefore(sc,sum);[].slice.call(m.children).forEach(function(c){if(c!==sc&&!c.matches('header.fhd'))sc.appendChild(c);});m.classList.add('fzfit');
  var fit=function(){m.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+(window.scrollY||0)))+'px');};
  fit();addEventListener('resize',fit);setTimeout(fit,300);
  m.addEventListener('click',function(e){if(!e.target.closest('.crow2 [role="tab"]'))return;if(innerWidth<1101)return;setTimeout(function(){var top=pan.offsetTop-sc.offsetTop;if(sc.scrollTop>top)sc.scrollTo({top:top,behavior:'smooth'});},20);});})();
