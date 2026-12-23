/* incidentals page */
(function(){
var root=document.querySelector('[data-ipage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
 chat:'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',card:'M3 6h18v12H3zM3 10h18M7 15h3',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',chev:'M9 6l6 6-6 6',doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
/*@@DATA@@*/
var ME={name:'Morgan Ellery'};
var M=FX.money,dl=FX.dlong,ds=FX.dshort,S=FX.S;
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var empty=function(t,s,i){return '<div class="kempty">'+ic(i||'ok',22,1.6)+'<b>'+t+'</b><span>'+s+'</span></div>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var cents=function(v){v=String(v).replace(/[^0-9.]/g,'');return v?Math.round(parseFloat(v)*100)/100:NaN;};
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var TYPES=['De-icing','Additional catering','Landing, handling or FBO fees','Hangar','Ground transport change','Crew hotel (separately stated)','Crew waiting time','Other'];
var st={view:'open',q:'',sel:null};
var addH=function(iso,h){var d=FX.D(iso);d.setUTCHours(d.getUTCHours()+h);return d.toISOString();};
var landed=function(t){return addH(t.dep,t.h);};
var openUntil=function(t){var d=FX.D(landed(t));d.setUTCDate(d.getUTCDate()+INCSET.open);return d.toISOString();};
var closed=function(t){return !!(S.closed['trip:'+t.ref]);};
var trips=function(){return TR.filter(function(t){return t.st==='flown'&&FX.D(openUntil(t))>FX.NOW;});};
var linesOf=function(t){return INC.filter(function(i){return i.ref===t.ref;});};
var ex=function(t){return t.pay.m==='Card';};
var nextId=function(){var n=1043+S.inc.length;return 'IN-'+n;};
var winEnd=function(i){return addH(i.sent,INCSET.win);};

var tile=function(o){var tag=o.go?'button':'div';return '<'+tag+' class="ztile'+(o.cls?' '+o.cls:'')+'"'+(o.go?' data-tgo="'+o.go+'" aria-label="'+esc(o.lab+': '+o.val+'. '+o.sub)+'"':'')+'><span class="ztl">'+ic(o.i,15)+o.lab+(o.go?'<i class="ztc">'+ic('chev',14,2)+'</i>':'')+'</span><b class="ztv">'+o.val+'</b><small class="zts">'+o.sub+'</small></'+tag+'>';};
function summaryHtml(){var T=trips().filter(function(t){return !closed(t);}),rev=INC.filter(function(i){return i.st==='review'||i.st==='kept';}),q=INC.filter(function(i){return i.st==='questioned';}),col=INC.filter(function(i){return i.st==='charged'||i.st==='paid';}),sum=function(L){return M(FX.r2(L.reduce(function(a,i){return a+i.amt+i.fet;},0)));};
  return '<div class="ztiles">'+tile({i:'chat',lab:'Questioned',val:q.length?q.length+' to answer':'None',sub:q.length?sum(q)+' · the client is waiting on you':'No client questions',cls:q.length?'warn':'',go:q.length?'questioned':''})
   +tile({i:'clock',lab:'Waiting on review',val:sum(rev),sub:rev.length+' line'+(rev.length===1?'':'s')+' · '+INCSET.win+' h question window',go:rev.length?'open':''})
   +tile({i:'receipt',lab:'Open for incidentals',val:T.length+' trip'+(T.length===1?'':'s'),sub:'Open '+INCSET.open+' days after landing',go:'open'})
   +tile({i:'ok',lab:'Collected',val:sum(col),sub:col.length+' line'+(col.length===1?'':'s')+' charged or paid'})+'</div>';}
function lineStatus(i){
  if(i.st==='review'&&i.over)return [pill('Waits for client approval','warn'),'Over the '+M(INCSET.cap)+' per-trip cap · not auto-charged'];
  if(i.st==='review')return [pill('Waiting on review','accent'),'Question window until '+dl(winEnd(i))+' · '+FX.tUTC(winEnd(i))];
  if(i.st==='questioned')return [pill('Questioned','warn'),'Answer the client to keep or waive it'];
  if(i.st==='kept')return [pill('Kept · awaiting payment','accent'),'Charged to the card on file after the window'];
  if(i.st==='waived')return [pill('Waived · credit note '+i.cn,'mute'),''];
  if(i.st==='charged')return [pill('Collected','ok'),'Charged to the card on file '+ds(i.done)+(i.po?' · in '+i.po:'')];
  return [pill('Paid','ok'),'Paid by the client'];}
function lineHtml(i){var s=lineStatus(i),w=i.st==='waived';
  return '<div class="iline'+(i.st==='questioned'?' q':'')+'"><div class="izb"><b>'+esc(i.what)+' <span class="lz">'+i.id+'</span></b><small>'+esc(i.vendor||'')+' · receipt attached · sent '+dl(i.sent)+' · '+FX.tUTC(i.sent)+'</small>'
   +(i.msg?'<small class="imsg">“'+esc(i.msg)+'”</small>':'')
   +(i.q?'<span class="iq">'+ic('chat',14)+'<span><b>Client · '+dl(i.q.at)+' · '+FX.tUTC(i.q.at)+'</b>“'+esc(i.q.text)+'”</span></span>':'')
   +(i.ans?'<small>Your answer: '+esc(i.ans.text)+' · '+(i.ans.dec==='kept'?'kept':'waived')+' by '+esc(i.ans.by)+' · '+dl(i.ans.at)+'</small>':'')
   +(i.st==='questioned'?'<span class="iacts"><button class="cta sm" data-ikeep="'+i.id+'">Keep with an explanation</button><button class="cta-soft sm" data-iwaive="'+i.id+'">Waive it</button></span>':'')
   +'</div><div class="izr">'+s[0]+(s[1]?'<small>'+s[1]+'</small>':'')+'<b>'+(w?'<s>'+M(i.amt+i.fet)+'</s>':M(i.amt+i.fet))+'</b><small>incl. '+M(i.fet)+' FET</small></div></div>';}
function tripCard(t){var L=linesOf(t),v=FX.versions(t),a=acBy(t.tail),open=!closed(t);
  var head='<div class="ith"><div><h3>'+t.ref+' · '+esc(t.rt)+' · '+t.tail+(a?' '+a.model:'')+'</h3><small>Landed (IN) '+dl(landed(t))+' · '+FX.tUTC(landed(t))+' · Part 135 charter · '+esc(t.cl)+' · pays by '+t.pay.m+(t.pay.m==='Card'?' · paid at booking':' · wire received')+(open?' · open for incidentals until '+dl(openUntil(t)):' · closed')+'</small>'
    +(ex(t)?'<span class="ichip">'+ic('card',13)+'Card on file: '+esc(t.pay.card)+' · saved for later charges</span>':'<span class="ichip mute">'+ic('doc',13)+'No card saved · each incidental goes on the invoice with a pay link</span>')+'</div>'
    +(open?'<div class="itha"><button class="cta sm" data-iadd="'+t.ref+'">'+ic('plus',14,2.2)+'Add incidental</button><button class="cta-soft sm" data-iclose="'+t.ref+'">Close trip</button></div>':'')+'</div>';
  var charter='<div class="iline base"><div class="izb"><b>Charter · '+t.inv+'</b><small>'+(t.pay.m==='Card'?'Paid by card at booking':'Paid by wire')+' · incl. '+M(FX.fet(t))+' FET and '+M(FX.seg(t))+' segment fees</small></div><div class="izr"><b>'+M(FX.total(t))+'</b></div></div>';
  var tot=FX.r2(FX.total(t)+FX.incOf(t).reduce(function(a,i){return a+i.amt+i.fet;},0));
  var total='<div class="iline tot"><div class="izb"><b>Trip total · '+t.inv+' v'+v.length+'</b><small>Charter plus '+L.length+' supplemental line'+(L.length===1?'':'s')+'; each change issues a new version, earlier versions stay on file</small></div><div class="izr"><b>'+M(tot)+'</b></div></div>';
  var log='<div class="ilog">'+v.slice().reverse().map(function(x){return '<span>v'+x.v+' · '+dl(x.at)+' · '+esc(x.what)+'</span>';}).join('')+'</div>';
  return '<section class="itrip" id="trip-'+t.ref+'">'+head+'<div class="ilines">'+charter+L.map(lineHtml).join('')+total+'</div>'+log+'</section>';}
function compactRow(t){return '<div class="ltr irow" role="row"><span class="fzb"><b>'+esc(t.rt)+'</b><small>'+t.ref+' · '+t.tail+' · landed '+ds(landed(t))+'</small></span><span class="fzb">'+esc(t.cl)+'<small>'+(ex(t)?esc(t.pay.card):'Wire · pay link')+'</small></span><span class="fzb">Open until '+ds(openUntil(t))+'<small>'+Math.ceil((FX.D(openUntil(t))-FX.NOW)/864e5)+' days left</small></span><span class="fzx"><button class="cta-soft sm" data-iadd="'+t.ref+'">'+ic('plus',14,2.2)+'Add incidental</button></span></div>';}
var match=function(t){var q=st.q.trim().toLowerCase();return !q||[t.ref,t.rt,t.cl,t.tail,t.inv].join(' ').toLowerCase().indexOf(q)>-1;};
function openHtml(){var T=trips().filter(function(t){return !closed(t)&&match(t);}).sort(function(a,b){return a.dep<b.dep?1:-1;}),withL=T.filter(function(t){return linesOf(t).length;}),rest=T.filter(function(t){return !linesOf(t).length;});
  if(!T.length)return st.q?empty('No trips match “'+esc(st.q)+'”','Try a booking number, route, client or tail.','search'):empty('No trips open for incidentals','A trip opens for incidentals when it lands and stays open '+INCSET.open+' days.','receipt');
  return withL.map(tripCard).join('')+(rest.length?'<div class="isec"><span>Other open trips · no incidentals yet</span></div><div class="ltbl fzt itbl" role="table">'+rest.map(compactRow).join('')+'</div>':'');}
function questionedHtml(){var Q=INC.filter(function(i){return i.st==='questioned';});
  if(!Q.length)return empty('Nothing questioned','When a client questions a charge it shows here so you can keep it with an explanation or waive it.');
  return Q.map(function(i){return tripCard(FX.byRef(i.ref));}).join('');}
function closedHtml(){var C=TR.filter(function(t){return closed(t);});
  if(!C.length)return empty('No closed trips','Close a trip once nothing more will be added. It also closes by itself '+INCSET.open+' days after landing.','lock');
  return C.map(function(t){var c=S.closed['trip:'+t.ref];return tripCard(t).replace('</small></div>','</small><span class="ichip mute">'+ic('lock',13)+'Closed '+dl(c.at)+' by '+esc(c.by)+'</span></div>');}).join('');}
var NOTICE='<details class="inotice"><summary><span><b>What clients agree to when they book</b><small>Shown at checkout, on every quote and on the trip page · incidentals notice v3</small></span>'+'<i>'+ic('chev',16)+'</i></summary><div class="inb">'
 +'<div><b>Fees that can change your price</b><p>Peak holiday dates (for example Fri, Dec 18, 2026 – Jan 4, 2027) and special events carry fees that are shown on your quote before you pay. Where de-icing or hangar is likely (for example winter departures from the Northeast), your quote shows it as a possible extra with an estimate.</p></div>'
 +'<div><b>Incidentals after your flight (notice v3)</b><p data-inot></p></div>'
 +'<div><b>Damage</b><p data-idmg></p></div>'
 +'<small class="dm">Clients accept this notice, with its version, before they pay, and saving a card for later charges is a separate tick. Edit the windows, cap and FET defaults in Incidental settings. Peak and special-event fees are set in Pricing.</small></div></details>';
var WS=one('[data-iws]',root),SUM=one('[data-isum]',root);
function render(){SUM.innerHTML=summaryHtml();var q=INC.filter(function(i){return i.st==='questioned';}).length;
  one('[data-iviews]',root).innerHTML=[['open','Open for incidentals'],['questioned','Questioned'],['closed','Closed trips']].map(function(v){return '<button role="tab" data-iv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(v[0]==='questioned'&&q?' <b>'+q+'</b>':'')+'</button>';}).join('');
  one('[data-isw]',root).hidden=st.view!=='open';
  WS.innerHTML=(st.view==='open'?openHtml():st.view==='questioned'?questionedHtml():closedHtml())+NOTICE;
  one('[data-inot]',WS).textContent='Some costs are only known after the flight: de-icing, extra catering you order on board, changes to handling, hangar or ground transport, and crew waiting time. Example Air Charter, Inc. adds them to this trip as a new version of your invoice, with the receipt, and tells you right away. You have '+INCSET.win+' hours to question a charge. If you don’t, and you saved a card for this, it is charged and you get a receipt by email. Together these charges are capped at '+M(INCSET.cap)+' per trip; anything above that waits for your approval.';
  one('[data-idmg]',WS).textContent='If something on the aircraft is damaged during your trip, we send you the photos taken before and after the flight, the repair quote and the clause of your charter agreement. You have '+INCSET.dmg+' days to question it, and nothing is charged without your authorization of that amount.';
  if(st.sel){var el=document.getElementById('trip-'+st.sel);st.sel=null;if(el){el.scrollIntoView({block:'start'});el.classList.add('flash');}}}
function setView(v){st.view=v;history.replaceState(null,'',v==='open'?location.pathname:'#'+v);render();}

/* add an incidental */
function addDialog(ref){var t=FX.byRef(ref);if(!t)return;var aps=t.rt.split(' → ').filter(function(x,k,a){return a.indexOf(x)===k;}),trip=FX.incOf(t).filter(function(i){return i.st!=='waived';}).reduce(function(a,i){return a+i.amt+i.fet;},0);
  var body='<div class="dgrid"><label class="dlab">What<select class="dfield" data-it>'+opt(TYPES,'De-icing')+'</select></label><label class="dlab">Airport<select class="dfield" data-iap>'+opt(aps,aps[aps.length-1])+'</select></label></div>'
   +'<div class="dgrid"><label class="dlab">Vendor<input class="dfield" data-iv2 placeholder="e.g. Signature TEB"></label><label class="dlab">Receipt currency<select class="dfield" data-icur>'+opt(['USD','CAD','EUR','MXN'],'USD')+'</select></label></div>'
   +'<div class="dgrid"><label class="dlab">Amount on the receipt<input class="dfield" inputmode="decimal" data-iamt placeholder="1500.00"></label><label class="dlab">Amount before FET (USD, the trip’s currency)<input class="dfield" inputmode="decimal" data-iusd placeholder="0.00"><small class="dm" data-ipay>The client pays $0.00 with 7.5% FET.</small></label></div>'
   +'<label class="fztog"><span><b>Add federal excise tax (7.5%)</b><small>Defaults per type from your tax adviser’s table (Incidental settings). Separately stated non-transport costs can be excluded.</small></span><input type="checkbox" role="switch" data-ifet checked></label>'
   +'<label class="dlab">Message to the client<textarea class="dfield" rows="2" data-imsg placeholder="e.g. De-icing was needed before departure at TEB: Type I and Type IV fluid."></textarea></label>'
   +'<label class="iup"><input type="file" accept="application/pdf,image/*" data-ifile hidden>'+ic('upload',18)+'<b data-ifn>Attach the receipt</b><small>Required. A PDF or a photo. The client sees it with the charge</small></label>'
   +'<p class="dm">Damage repairs are charged from Damage &amp; repairs, with the before and after photos and the client’s authorization.</p>'
   +'<label class="fztog"><span><b>Email the client now</b><small>They get the receipt and a pay link, with '+INCSET.win+' hours to pay or question it.'+(ex(t)?' Then you can charge the card on file.':'')+'</small></span><input type="checkbox" role="switch" data-imail checked></label>'
   +'<div class="dsec">The client sees</div><div class="iprev" data-iprev></div><span class="derr"></span>';
  var d=dialog({wide:true,title:'Add incidental · '+t.ref,sub:esc(t.rt)+' · '+t.tail+' · landed '+dl(landed(t))+' · '+FX.tUTC(landed(t))+' · '+esc(t.cl),body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send to client',cls:'cta sm',onClick:function(el){
    var ty=one('[data-it]',el).value,usd=cents(one('[data-iusd]',el).value),rc=cents(one('[data-iamt]',el).value),msg=one('[data-imsg]',el).value.trim(),f=one('[data-ifile]',el).files[0];
    if(!(rc>0))return err(el,'Enter the amount on the receipt.');if(!(usd>0))return err(el,'Enter the amount in USD.');if(msg.length<8)return err(el,'Tell the client what the charge is for.');if(!f)return err(el,'Attach the receipt. The client sees it with the charge.');
    var fet=one('[data-ifet]',el).checked?FX.r2(usd*0.075):0,ap=one('[data-iap]',el).value,mail=one('[data-imail]',el).checked;
    var i={id:nextId(),ref:t.ref,type:ty,what:ty+' at '+ap,airport:ap,vendor:one('[data-iv2]',el).value.trim()||'Vendor not given',amt:usd,fet:fet,msg:msg,file:f.name,sent:'2026-11-06T08:'+('0'+(12+S.inc.length)).slice(-2)+':00Z',st:'review',over:trip+usd+fet>INCSET.cap};
    INC.push(i);S.inc.push(i);FX.save();st.view='open';st.sel=t.ref;history.replaceState(null,'',location.pathname);render();
    toast(i.id+' added as '+t.inv+' v'+FX.versions(t).length+(mail?' and emailed to '+t.cl:'')+'.'+(i.over?' It’s over the '+M(INCSET.cap)+' cap, so it waits for the client’s approval.':''));}}]});
  var el=d.el,upd=function(){var ty=one('[data-it]',el).value,cur=one('[data-icur]',el).value,rc=cents(one('[data-iamt]',el).value),u=one('[data-iusd]',el);
    if(cur==='USD'){u.value=isNaN(rc)?'':rc.toFixed(2);u.readOnly=true;}else u.readOnly=false;
    var usd=cents(u.value)||0,fet=one('[data-ifet]',el).checked?FX.r2(usd*0.075):0,ap=one('[data-iap]',el).value;
    one('[data-ipay]',el).textContent='The client pays '+M(FX.r2(usd+fet))+(fet?' with 7.5% FET.':' (no FET).');
    var over=trip+usd+fet>INCSET.cap;
    one('[data-iprev]',el).innerHTML='<b>Additional charge on your '+esc(t.rt)+' trip ('+t.ref+')</b><p>Hi '+esc(t.cl)+', there’s an additional '+esc(ty.toLowerCase())+' charge at '+esc(ap)+' of <b>'+M(FX.r2(usd+fet))+'</b>. You can see the receipt and pay it securely on the page in this email, or question it, within '+INCSET.win+' hours.'+(ex(t)&&!over?' After that it is charged to your card on file ('+esc(t.pay.card)+'), as agreed in your charter agreement.':(over?' It is over the '+M(INCSET.cap)+' per-trip cap, so it waits for your approval.':''))+'</p>';};
  el.addEventListener('input',upd);el.addEventListener('change',function(e){if(e.target.matches('[data-it]'))one('[data-ifet]',el).checked=!!INCSET.fet[e.target.value];if(e.target.matches('[data-ifile]')){var f=e.target.files[0];one('[data-ifn]',el).textContent=f?f.name:'Attach the receipt';}upd();});upd();}
function answer(id,dec){var i=INC.find(function(x){return x.id===id;}),t=FX.byRef(i.ref);
  var keep=dec==='kept';
  dialog({title:(keep?'Keep ':'Waive ')+i.id+' · '+M(i.amt+i.fet),sub:esc(t.cl)+' questioned it: “'+esc(i.q.text)+'”',
   body:'<label class="dlab">'+(keep?'Your explanation to the client':'Note to the client')+'<textarea class="dfield" rows="3" data-ians placeholder="'+(keep?'For example: the new time reached us 40 minutes before departure; the crew was already on duty.':'For example: thanks, we’ve removed the charge.')+'"></textarea></label><p class="dm">'+(keep?'It stays on the invoice as a new version'+(ex(t)?' and is charged to the card on file once the client’s window ends.':'; the client pays it from the link.'):'A credit note is issued and the invoice gets a new version. Nothing is charged.')+'</p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:keep?'Keep and send':'Waive and send',cls:'cta sm',onClick:function(el){var a=one('[data-ians]',el).value.trim();if(a.length<4)return err(el,keep?'Explain why the charge stands.':'Add a short note to the client.');
     var prev=JSON.stringify({st:i.st,ans:i.ans||null,cn:i.cn||null});i.ans={at:'2026-11-06T08:'+('0'+(20+S.inc.length)).slice(-2)+':00Z',by:ME.name,text:a,dec:dec};i.st=keep?'kept':'waived';if(!keep)i.cn='CN-'+(4103+Object.keys(S.closed).length);
     S.closed['inc:'+i.id]={st:i.st,ans:i.ans,cn:i.cn||null};FX.save();render();
     toast(keep?i.id+' kept. The client gets your explanation.':i.id+' waived · credit note '+i.cn+'.',{action:'Undo',onAction:function(){var o=JSON.parse(prev);i.st=o.st;i.ans=o.ans||undefined;i.cn=o.cn||undefined;delete S.closed['inc:'+i.id];FX.save();render();}});}}]});}
function closeTrip(ref){var t=FX.byRef(ref),open=linesOf(t).filter(function(i){return i.st==='questioned';});
  if(open.length){toast('Answer the questioned line on '+t.ref+' first.');return;}
  dialog({title:'Close '+t.ref+' for incidentals?',sub:esc(t.rt)+' · '+esc(t.cl),body:'<p class="dm" style="margin:0">Nothing more can be added to this trip. Lines already sent stay as they are and are still charged or paid as usual.</p>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Close trip',cls:'cta sm',onClick:function(){S.closed['trip:'+ref]={at:'2026-11-06',by:ME.name};FX.save();render();toast(t.ref+' closed for incidentals.',{action:'Undo',onAction:function(){delete S.closed['trip:'+ref];FX.save();render();}});}}]});}
function settingsDialog(){var T=JSON.parse(JSON.stringify(INCSET)),changed=false;
  var rows=TYPES.map(function(ty){return '<div class="ltr"><span>'+esc(ty)+'</span><span><label class="ifet"><input type="checkbox" data-ift="'+esc(ty)+'"'+(T.fet[ty]?' checked':'')+'>Taxable</label></span><span class="dm">None · billed at cost</span></div>';}).join('')+'<div class="ltr"><span>Damage repair</span><span><label class="ifet"><input type="checkbox" disabled>Not taxable (compensation, not transportation)</label></span><span class="dm">None · billed at cost</span></div>';
  var d=dialog({wide:true,title:'Incidental settings',sub:'How charges after a trip are billed.',
   body:'<div class="dgrid"><label class="dlab">Question window (hours)<input class="dfield" inputmode="numeric" data-is="win" value="'+T.win+'"><small class="dm">At least 24 h. Time the client has to question a charge before a stored card is charged.</small></label><label class="dlab">Damage question window (days)<input class="dfield" inputmode="numeric" data-is="dmg" value="'+T.dmg+'"><small class="dm">Damage is never auto-charged; the client authorizes the amount.</small></label></div>'
    +'<div class="dgrid"><label class="dlab">Auto-charge cap per trip (USD)<input class="dfield" inputmode="numeric" data-is="cap" value="'+T.cap+'"><small class="dm">Above this, charges wait for the client’s approval.</small></label><label class="dlab">Trips stay open for incidentals (days after landing)<input class="dfield" inputmode="numeric" data-is="open" value="'+T.open+'"></label></div>'
    +'<label class="fztog"><span><b>Charge a stored card automatically</b><small>Only when the client saved a card for later charges at checkout. Off: every line goes on the invoice.</small></span><input type="checkbox" role="switch" data-isauto'+(T.auto?' checked':'')+'></label>'
    +'<div class="dsec">FET and ORBY fee by type</div><div class="ltbl fzt ifett"><div class="lth"><span>Type</span><span>FET (7.5%)</span><span>ORBY operator fee · set by ORBY</span></div>'+rows+'</div>'
    +'<p class="dm" data-isign>Table signed off by Harbor CPA (tax adviser) on '+dl(T.signed)+', '+T.signed.slice(0,4)+'. Changing a row needs a new sign-off date. Which types carry the ORBY operator fee is set by ORBY, not here; incidentals billed at cost carry none.</p>'
    +'<label class="dlab" data-isd hidden>New sign-off date from your tax adviser<input class="dfield" type="date" data-isdate max="2026-11-06"></label><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){var v={};all('[data-is]',el).forEach(function(i){v[i.dataset.is]=parseInt(i.value,10);});
     if(!(v.win>=24))return err(el,'The question window must be at least 24 hours.');if(!(v.dmg>=1))return err(el,'Give the client at least 1 day to question damage.');if(!(v.cap>=0))return err(el,'Enter the auto-charge cap.');if(!(v.open>=1))return err(el,'Trips must stay open at least 1 day.');
     var nf={};all('[data-ift]',el).forEach(function(c){nf[c.dataset.ift]=c.checked;});
     if(changed){var sd=one('[data-isdate]',el).value;if(!sd)return err(el,'You changed the FET table. Add the new sign-off date from your tax adviser.');T.signed=sd;}
     Object.assign(INCSET,v,{auto:one('[data-isauto]',el).checked,fet:nf,signed:T.signed});S.incset=INCSET;FX.save();render();toast('Incidental settings saved.');}}]});
  d.el.addEventListener('change',function(e){if(e.target.matches('[data-ift]')){changed=all('[data-ift]',d.el).some(function(c){return c.checked!==!!T.fet[c.dataset.ift];});one('[data-isd]',d.el).hidden=!changed;}});}
root.addEventListener('click',function(e){var t=e.target,x;
  if((x=t.closest('[data-tgo]'))){setView(x.dataset.tgo);one('[data-iws]',root).scrollIntoView({behavior:'smooth',block:'start'});return;}
  if((x=t.closest('[data-iv]'))){setView(x.dataset.iv);return;}
  if((x=t.closest('[data-iadd]'))){addDialog(x.dataset.iadd);return;}
  if((x=t.closest('[data-iclose]'))){closeTrip(x.dataset.iclose);return;}
  if((x=t.closest('[data-ikeep]'))){answer(x.dataset.ikeep,'kept');return;}
  if((x=t.closest('[data-iwaive]'))){answer(x.dataset.iwaive,'waived');return;}
  if(t.closest('[data-iset]')){settingsDialog();return;}
  if(t.closest('[data-ifin]')){go('finance#invoices');return;}});
root.addEventListener('input',function(e){if(e.target.matches('[data-isearch]')){st.q=e.target.value;render();}});
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)),lo=h.toLowerCase();if(lo==='questioned'||lo==='closed')st.view=lo;else{var t=TR.find(function(x){return x.ref.toLowerCase()===lo;});if(t){st.view=closed(t)?'closed':'open';st.sel=t.ref;}}render();}
fromHash();addEventListener('hashchange',fromHash);
})();

/* finance, wallet and incidentals on desktop: the page fits the screen; only the content area scrolls, the tab bar stays pinned */
(function(){var m=document.querySelector('main.fzpage');if(!m||m.dataset.fzfit)return;
  var pan=m.querySelector(':scope>.fzpanel'),sum=m.querySelector(':scope>[data-nsum],:scope>[data-wsum],:scope>[data-isum]');if(!sum||!pan)return;m.dataset.fzfit='1';
  var sc=document.createElement('div');sc.className='fzscroll';sc.setAttribute('data-fzscroll','');m.insertBefore(sc,sum);[].slice.call(m.children).forEach(function(c){if(c!==sc&&!c.matches('header.fhd'))sc.appendChild(c);});m.classList.add('fzfit');
  var fit=function(){m.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+(window.scrollY||0)))+'px');};
  fit();addEventListener('resize',fit);setTimeout(fit,300);
  m.addEventListener('click',function(e){if(!e.target.closest('.crow2 [role="tab"]'))return;if(innerWidth<1101)return;setTimeout(function(){var top=pan.offsetTop-sc.offsetTop;if(sc.scrollTop>top)sc.scrollTo({top:top,behavior:'smooth'});},20);});})();
