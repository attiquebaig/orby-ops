(function(){
const $=(s,r=document)=>[...r.querySelectorAll(s)], one=(s,r=document)=>r.querySelector(s);
const R=one('.orby');
const show=(el,on)=>{if(!el)return;if(el.dataset.disp===undefined)el.dataset.disp=el.style.display&&el.style.display!=='none'?el.style.display:'';el.style.display=on?el.dataset.disp:'none';};

/* shell */
const tgl=one('.tgl'), panel=one('.panel'), scrim=one('[data-scrim]');
const setRail=o=>{R.classList.toggle('open',o);tgl.setAttribute('aria-expanded',o);tgl.setAttribute('aria-label',o?'Collapse menu':'Expand menu');};
tgl.addEventListener('click',e=>{e.stopPropagation();setRail(!R.classList.contains('open'));});
panel.addEventListener('click',()=>{if(!R.classList.contains('open'))setRail(true);});
if(scrim)scrim.addEventListener('click',()=>setRail(false));
$('.nav, .mbar a').forEach(a=>a.addEventListener('click',e=>{e.stopPropagation();if((a.getAttribute('aria-label')||'')==='More'){e.preventDefault();setRail(!R.classList.contains('open'));return;}if(a.getAttribute('href')==='#')e.preventDefault();}));
const MOON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const SUN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const tb=one('[data-theme]')||one('button[aria-label^="Switch to"]');
tb.addEventListener('click',()=>{const dk=R.classList.toggle('dark');tb.setAttribute('aria-checked',dk?'true':'false');var _sw=tb.querySelector('.msw');if(_sw)_sw.classList.toggle('on',dk);tb.setAttribute('aria-label',dk?'Switch to light theme':'Switch to dark theme');R.style.setProperty('--accent-text',dk?'#B9A4D6':'#4f1e96');R.style.setProperty('--accent-soft',dk?'rgba(79,30,150,.22)':'rgba(79,30,150,.09)');});
})();

/* shared: remember theme across pages, Escape closes the expanded menu */
(function(){var H=document.documentElement;try{var R=document.querySelector('.orby'),tb=document.querySelector('[data-theme]')||document.querySelector('button[aria-label^="Switch to"]'),saved=null;
saved=null;
if(R&&tb){if(saved==='dark'&&!R.classList.contains('dark'))tb.click();
tb.addEventListener('click',function(){try{localStorage.setItem('orby-theme',R.classList.contains('dark')?'dark':'light')}catch(e){}});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&R&&R.classList.contains('open')){var t=document.querySelector('.tgl');if(t){t.click();t.focus();}}});
}finally{H.classList.remove('pre-dark');}})();

/* shell: help panel */
(function(){
var R=document.querySelector('.orby'); if(!R) return;
var btn=document.querySelector('[data-helpbtn]'),pane=document.querySelector('[data-help]'),scrim=document.querySelector('[data-hscrim]');
if(btn&&pane){
  var last=null;
  function show(on){pane.hidden=!on;if(scrim)scrim.hidden=!on;btn.setAttribute('aria-expanded',on?'true':'false');
    if(on){last=document.activeElement;var q=pane.querySelector('[data-hq]');setTimeout(function(){(q||pane).focus()},30);}else if(last&&last.focus){last.focus();}}
  show(false);
  btn.addEventListener('click',function(e){e.stopPropagation();show(pane.hidden);});
  if(scrim)scrim.addEventListener('click',function(){show(false)});
  pane.querySelectorAll('[data-hclose]').forEach(function(b){b.addEventListener('click',function(){show(false)})});
  document.addEventListener('keydown',function(e){
    if(pane.hidden) return;
    if(e.key==='Escape'){e.stopImmediatePropagation();show(false);return;}
    if(e.key==='Tab'){var f=[].slice.call(pane.querySelectorAll('button,input,select,textarea,summary,[href]')).filter(function(x){return x.offsetParent!==null});
      if(!f.length) return; var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
  },true);
  var q=pane.querySelector('[data-hq]'),none=pane.querySelector('[data-hnone]');
  if(q) q.addEventListener('input',function(){var t=q.value.trim().toLowerCase(),any=false;
    pane.querySelectorAll('[data-hsec]').forEach(function(sec){var n=0;sec.querySelectorAll('details').forEach(function(d){var hit=!t||d.textContent.toLowerCase().indexOf(t)>-1;d.hidden=!hit;if(hit)n++;d.open=!!(t&&hit);});sec.hidden=!n;if(n)any=true;});
    if(none) none.style.display=any?'none':'block';});
  var send=pane.querySelector('[data-hsend]'),msg=pane.querySelector('[data-hmsg]'),err=pane.querySelector('[data-herr]'),form=pane.querySelector('[data-hform]'),ok=pane.querySelector('[data-hok]');
  if(send) send.addEventListener('click',function(){if(!msg.value.trim()){err.style.display='block';msg.focus();return;}
    err.style.display='none';form.style.display='none';ok.style.display='flex';});
  if(msg) msg.addEventListener('input',function(){if(msg.value.trim())err.style.display='none'});
}
})();

/* shell: account menu */
(function(){
var b=document.querySelector('[data-prof]'),m=document.querySelector('[data-pmenu]'),sc=document.querySelector('[data-pscrim]');
if(!b||!m) return;
var so=m.querySelector('[data-signout]'); if(so) so.setAttribute('href','../index.html');
if(sc) sc.remove();
var t=0;
function items(){return [].slice.call(m.querySelectorAll('.mi'));}
function open(focusFirst){clearTimeout(t);m.classList.remove('out');m.hidden=false;b.setAttribute('aria-expanded','true');if(focusFirst){var i=items()[0];if(i)i.focus();}}
function close(back){if(m.hidden) return;b.setAttribute('aria-expanded','false');m.classList.add('out');t=setTimeout(function(){m.hidden=true;m.classList.remove('out');},150);if(back)b.focus();}
m.hidden=true;b.setAttribute('aria-expanded','false');
b.addEventListener('click',function(e){e.stopPropagation();if(m.hidden)open(e.detail===0);else close(false);});
b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'&&m.hidden){e.preventDefault();open(true);}});
document.addEventListener('click',function(e){if(!m.hidden&&!m.contains(e.target)&&!b.contains(e.target))close(false);},true);
m.addEventListener('keydown',function(e){var it=items(),i=it.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);}
  else if(e.key==='ArrowDown'){e.preventDefault();it[(i+1)%it.length].focus();}
  else if(e.key==='ArrowUp'){e.preventDefault();it[(i-1+it.length)%it.length].focus();}
  else if(e.key==='Home'){e.preventDefault();it[0].focus();}else if(e.key==='End'){e.preventDefault();it[it.length-1].focus();}
  else if(e.key==='Tab'){close(false);}});
[].forEach.call(m.querySelectorAll('a.mi[href="#"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();close(true);});});
})();

/* shell: notifications, search, Ask ORBY, toasts, dialogs, unbuilt screens */
(function(){
var R=document.querySelector('.orby'); if(!R) return;
var PAGE=/\/requests\//.test(location.pathname)?'requests':(/\/messages\//.test(location.pathname)?'messages':(/\/schedule\//.test(location.pathname)?'schedule':(/\/fleet\//.test(location.pathname)?'fleet':(/\/crew\//.test(location.pathname)?'crew':'overview'))));
function urlFor(go){var p=go.split('#'),pg=p[0],h=p[1]||'';if(pg===PAGE)return '#'+h;return '../'+pg+'/index.html'+(h?'#'+h:'');}
function goTo(go){var u=urlFor(go);if(u.charAt(0)==='#'){if(location.hash===u)window.dispatchEvent(new HashChangeEvent('hashchange'));else location.hash=u;}else location.href=u;}
window.__orbyGo=goTo;
var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};

/* toasts */
var tw=document.createElement('div');tw.className='toasts';tw.setAttribute('role','status');tw.setAttribute('aria-live','polite');R.appendChild(tw);
function toast(msg,opt){opt=opt||{};while(tw.children.length>1)tw.firstChild.remove();var t=document.createElement('div');t.className='toast';var s=document.createElement('span');s.textContent=msg;t.appendChild(s);
  var tm;function close(){clearTimeout(tm);t.classList.add('out');setTimeout(function(){t.remove();},200);}
  if(opt.action){var b=document.createElement('button');b.type='button';b.textContent=opt.action;b.addEventListener('click',function(){close();opt.onAction&&opt.onAction();});t.appendChild(b);}
  tw.appendChild(t);tm=setTimeout(close,opt.ms||(opt.action?7000:4200));return close;}
window.__orbyToast=toast;

/* dialogs */
function dialog(o){[].forEach.call(tw.children,function(t){t.remove();});var sc=document.createElement('div');sc.className='dscrim';var d=document.createElement('div');d.className='dlg'+(o.wide?' wide':'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  var id='dlg'+Math.random().toString(36).slice(2,7);d.setAttribute('aria-labelledby',id);
  d.innerHTML='<div class="dhd"><div><h2 id="'+id+'">'+esc(o.title)+'</h2>'+(o.sub?'<p>'+esc(o.sub)+'</p>':'')+'</div><button class="btn" data-dx="1" aria-label="Close" style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;color:var(--ink2);background:transparent;flex:none"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="dbd"></div><div class="dft"></div>';
  var bd=d.querySelector('.dbd');if(typeof o.body==='string')bd.innerHTML=o.body;else if(o.body)bd.appendChild(o.body);
  var ft=d.querySelector('.dft'),last=document.activeElement;
  function close(){document.removeEventListener('keydown',key,true);sc.remove();document.body.classList.remove('printing');if(last&&last.focus)last.focus();}
  (o.actions||[{label:'Close',cls:'cta-soft'}]).forEach(function(a){var b=document.createElement('button');b.type='button';b.className=a.cls||'cta-soft';if(a.cls&&a.cls.indexOf('cta')===0&&!/ sm/.test(a.cls))b.className+=' sm';b.textContent=a.label;
    b.addEventListener('click',function(){if(a.onClick){var r=a.onClick(d,close);if(r===false)return;}close();});ft.appendChild(b);});
  function key(e){if(e.key==='Escape'){e.stopImmediatePropagation();close();}
    if(e.key==='Tab'){var f=[].slice.call(d.querySelectorAll('button,input,select,textarea,a[href]')).filter(function(x){return x.offsetParent!==null&&!x.disabled;});if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}}
  document.addEventListener('keydown',key,true);sc.addEventListener('mousedown',function(e){if(e.target===sc)close();});d.querySelector('[data-dx]').addEventListener('click',close);
  sc.appendChild(d);R.appendChild(sc);setTimeout(function(){var f=d.querySelector('.dbd input,.dbd select,.dbd textarea')||ft.lastElementChild;if(f)f.focus();},40);
  return {el:d,close:close};}
window.__orbyDialog=dialog;

/* screens that come later in the preview */
function soon(name){if(name==='Messages'){goTo('messages#');return;}if(name==='Schedule'){goTo('schedule#');return;}if(name==='Fleet'){goTo('fleet#');return;}if(name==='Crew'){goTo('crew#');return;}if(name==='Compliance'){goTo('compliance#');return;}if(name==='Logbooks'){goTo('logbooks#');return;}if(name==='Maintenance'){goTo('maintenance#');return;}if(name==='Damage'){goTo('damage#');return;}if(name==='Finance'){goTo('finance#');return;}if(name==='Owner statements'){goTo('finance#owners');return;}if(name==='Wallet'){goTo('wallet#');return;}if(name==='Incidentals'){goTo('incidentals#');return;}if(name==='Clients'){goTo('clients#');return;}if(name==='Pricing'){goTo('pricing#');return;}if(name==='Empty legs'){goTo('empty-legs#');return;}if(name==='ORBY billing'){goTo('billing#');return;}if(name==='Settings'){goTo('settings#');return;}if(name==='Team and roles'){goTo('team#');return;}if(name==='Profile'){goTo('profile#');return;}toast(name+' is coming in a later stage of this preview.');}
window.__orbySoon=soon;
var TEXT=[[/^open the schedule$|^view orb-|^open in schedule$/i,'Schedule'],[/^open in crew$|^open crew$/i,'Crew'],[/^open fleet$|^view aircraft$/i,'Fleet'],[/^review release$|^flight release$/i,'Compliance'],[/^settings$/i,'Settings'],[/^team and roles$/i,'Team and roles'],[/^profile$/i,'Profile'],[/^open conversation/i,'Messages']];
function soonName(a){if(a.dataset.soon)return a.dataset.soon;if(a.dataset.nav)return a.dataset.nav;var g=a.querySelector('.kfoot .go');if(g)return g.textContent.trim();
  if(a.classList.contains('frow'))return 'Schedule';var t=(a.getAttribute('aria-label')||a.textContent||'').replace(/\s+/g,' ').trim();
  for(var i=0;i<TEXT.length;i++)if(TEXT[i][0].test(t))return TEXT[i][1];var att=a.closest('.att');if(att&&/message/i.test(att.textContent))return 'Messages';return '';}
document.addEventListener('click',function(e){var a=e.target.closest('a[href="#"],button[data-soon],[data-soon-btn]');if(!a||!R.contains(a))return;
  if(a.matches('[data-access],[data-go],.ni'))return;
  if(a.getAttribute('aria-label')==='ORBY Ops home'){e.preventDefault();goTo('overview#');return;}
  var n=soonName(a);if(!n)return;e.preventDefault();soon(n);},true);

/* deep links within the overview */
function flash(el){if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}
function onHash(){var h=decodeURIComponent(location.hash.slice(1));if(!h||PAGE!=='overview')return;
  if(/^flight-\d{4}$/.test(h)){var t=h.slice(7,9)+':'+h.slice(9);var r=[].slice.call(document.querySelectorAll('.frow')).find(function(x){return x.textContent.trim().indexOf(t)===0;});flash(r||document.getElementById('flights'));}
  else if(/^crew-/.test(h)){var al=document.querySelector('[data-alert="'+h.slice(5)+'"]');if(al){var all=document.querySelector('[data-atab="all"]');if(all&&all.getAttribute('aria-selected')!=='true')all.click();var tg=al.querySelector('[data-toggle]');if(tg&&tg.getAttribute('aria-expanded')!=='true')tg.click();flash(al);}}
  else if(/^fleet-/.test(h)){var reg=h.slice(6);var row=[].slice.call(document.querySelectorAll('#fleet tbody tr, [aria-labelledby="fleet-h"] tbody tr')).find(function(x){return x.textContent.indexOf(reg)>-1;});flash(row||document.getElementById('fleet'));}
  else if(h==='att-flags'){var ft=document.querySelector('[data-flagtgl]');if(ft&&ft.getAttribute('aria-expanded')!=='true')ft.click();flash(document.querySelector('[aria-labelledby="att-h"]'));}
  else if(h==='crew'||h==='fleet'||h==='flights'){flash(document.getElementById(h));}}
window.addEventListener('hashchange',onHash);setTimeout(onHash,350);

/* notifications */
var nb=document.querySelector('[data-nbtn]'),np=document.querySelector('[data-npanel]');
if(nb&&np){
  var KEY='orby-notif-read',read={};try{read=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(_){}
  var badge=nb.querySelector('.ibdg'),cnt=np.querySelector('[data-ncount]'),mark=np.querySelector('[data-nmark]'),empty=np.querySelector('[data-nempty]'),filt='all';
  var items=[].slice.call(np.querySelectorAll('.nli'));
  function save(){try{localStorage.setItem(KEY,JSON.stringify(read));}catch(_){}}
  function draw(){var unread=0;items.forEach(function(li){var u=!read[li.dataset.nid];li.querySelector('.ni').classList.toggle('unread',u);if(u)unread++;
      li.hidden=(filt==='unread'&&!u)||(filt==='crit'&&!li.dataset.crit);});
    [].forEach.call(np.querySelectorAll('.ngrp'),function(g){g.hidden=!items.some(function(li){return !li.hidden&&li.dataset.grp===g.dataset.ngrp;});});
    var vis=items.some(function(li){return !li.hidden;});empty.hidden=vis;empty.querySelector('b').textContent=filt==='crit'?'No critical alerts':"You're all caught up";
    badge.textContent=unread;badge.hidden=!unread;nb.setAttribute('aria-label','Notifications'+(unread?', '+unread+' new':''));cnt.textContent=unread+' new';cnt.hidden=!unread;mark.disabled=!unread;}
  [].forEach.call(np.querySelectorAll('[data-nf]'),function(b){b.addEventListener('click',function(){filt=b.dataset.nf;[].forEach.call(np.querySelectorAll('[data-nf]'),function(x){x.setAttribute('aria-selected',x===b);});draw();});});
  mark.addEventListener('click',function(){var before=JSON.stringify(read);items.forEach(function(li){read[li.dataset.nid]=1;});save();draw();toast('All notifications marked as read.',{action:'Undo',onAction:function(){read=JSON.parse(before);save();draw();}});});
  items.forEach(function(li){var a=li.querySelector('.ni');li.querySelector('[data-nread]').addEventListener('click',function(e){e.stopPropagation();read[li.dataset.nid]=1;save();draw();});
    a.addEventListener('click',function(e){e.preventDefault();read[li.dataset.nid]=1;save();draw();close(false);if(a.dataset.go)goTo(a.dataset.go);else soon(a.dataset.soon);});});
  var t=0;function open(){clearTimeout(t);np.classList.remove('out');np.hidden=false;nb.setAttribute('aria-expanded','true');var f=np.querySelector('[data-nf="all"]');setTimeout(function(){f&&f.focus();},30);}
  function close(back){if(np.hidden)return;nb.setAttribute('aria-expanded','false');np.classList.add('out');t=setTimeout(function(){np.hidden=true;np.classList.remove('out');},150);if(back)nb.focus();}
  np.hidden=true;nb.setAttribute('aria-haspopup','dialog');nb.setAttribute('aria-expanded','false');draw();
  nb.addEventListener('click',function(e){e.stopPropagation();np.hidden?open():close(false);});
  document.addEventListener('click',function(e){if(!np.hidden&&!np.contains(e.target)&&!nb.contains(e.target)&&!e.target.closest('.toasts'))close(false);},true);
  np.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close(true);}});
}

/* search */
var si=document.querySelector('input[data-search]'),sr=document.querySelector('[data-sres]');
if(si&&sr){
  var IX=[{"g": "flight", "t": "OPF → TEB · 08:15 UTC", "s": "N555EX · Falcon 50 · Blocked", "c": "crit", "go": "overview#flight-0815"}, {"g": "flight", "t": "TEB → VNY · 08:30 UTC", "s": "N50HV · Falcon 50 · Boarding", "c": "flight", "go": "overview#flight-0830"}, {"g": "flight", "t": "OPF → TEB · 11:15 UTC", "s": "N10QR · Gulfstream G550 · Held", "c": "flight", "go": "overview#flight-1115"}, {"g": "flight", "t": "TEB → OPF · 13:30 UTC", "s": "N555EX · Falcon 50 · Blocked", "c": "crit", "go": "overview#flight-1330"}, {"g": "flight", "t": "LAX → SFO · 14:40 UTC", "s": "N88TL · Falcon 2000 · Blocked", "c": "crit", "go": "overview#flight-1440"}, {"g": "flight", "t": "TEB → MIA · 17:20 UTC", "s": "N50OR · Global 6000 · Held", "c": "flight", "go": "overview#flight-1720"}, {"g": "flight", "t": "VNY → LAS · 20:10 UTC", "s": "N110B · Challenger 350 · Scheduled", "c": "flight", "go": "overview#flight-2010"}, {"g": "req", "t": "TEB → VNY", "s": "Ethan Caldwell · New · $94,460.23", "k": "Teterboro → Van Nuys ORBY app ORB-24121 · ORBY app", "go": "requests#teb-vny"}, {"g": "req", "t": "BED → DCA", "s": "Maren Strand · New · $12,863.87", "k": "Bedford → Washington Reagan ORBY app ORB-24120 · ORBY app", "go": "requests#bed-dca"}, {"g": "req", "t": "DAL → SJD → DAL", "s": "Hartwell Capital · New · $48,530.80", "k": "Dallas Love → Los Cabos Direct ORB-24109 · Direct", "go": "requests#dal-sjd"}, {"g": "req", "t": "OPF → TEB", "s": "Skyline Brokers · Quote sent · $53,753.14", "k": "Opa-locka → Teterboro Broker ORB-24117 · Broker", "go": "requests#opf-teb"}, {"g": "req", "t": "LAX → ASE → LAX", "s": "Voss Family Office · Quote sent · $62,530.26", "k": "Los Angeles → Aspen → Los Angeles Direct ORB-24115 · Direct", "go": "requests#lax-ase"}, {"g": "req", "t": "HPN → MIA", "s": "Danish Qureshi · Awaiting payment · $34,970.74", "k": "Westchester → Miami Direct ORB-24105 · Direct", "go": "requests#hpn-mia"}, {"g": "req", "t": "SFO → LAS", "s": "Rafael Ortiz · Confirmed · $13,790.09", "k": "San Francisco → Las Vegas ORBY app ORB-24112 · ORBY app", "go": "requests#sfo-las"}, {"g": "ac", "t": "N555EX", "s": "Falcon 50 · at OPF · Ready", "c": "ok", "k": "Falcon 50 OPF OPF", "go": "fleet#N555EX"}, {"g": "ac", "t": "N50HV", "s": "Falcon 50 · at TEB · Ready", "c": "ok", "k": "Falcon 50 TEB VNY", "go": "fleet#N50HV"}, {"g": "ac", "t": "N10QR", "s": "Gulfstream G550 · at OPF · MEL deferral · expires Sun, Nov 15", "c": "warn", "k": "Gulfstream G550 OPF OPF", "go": "fleet#N10QR"}, {"g": "ac", "t": "N88TL", "s": "Falcon 2000 · at LAX · Ready", "c": "ok", "k": "Falcon 2000 LAX SFO", "go": "fleet#N88TL"}, {"g": "ac", "t": "N50OR", "s": "Global 6000 · at TEB · Ready", "c": "ok", "k": "Global 6000 TEB TEB", "go": "fleet#N50OR"}, {"g": "ac", "t": "N110B", "s": "Challenger 350 · at VNY · Ready", "c": "ok", "k": "Challenger 350 VNY VNY", "go": "fleet#N110B"}, {"g": "ac", "t": "N92VT", "s": "Challenger 604 · at DAL · Grounded · engine oil pressure fluctuation", "c": "crit", "k": "Challenger 604 DAL DAL", "go": "fleet#N92VT"}, {"g": "ac", "t": "N415LJ", "s": "Learjet 75 Liberty · at SFO · On hold · owner request until Sun, Nov 8", "c": "warn", "k": "Learjet 75 Liberty SFO SFO", "go": "fleet#N415LJ"}, {"g": "ac", "t": "N27CJ", "s": "Citation CJ3+ · at TEB · Ready · not sellable, 2 documents missing", "c": "ok", "k": "Citation CJ3+ TEB TEB", "go": "fleet#N27CJ"}, {"g": "crew", "t": "Marcus Hale", "s": "Action needed · would reach 16.0 h on TEB → MIA", "c": "crew", "k": "Captain TEB marcus.hale@exampleair.com", "go": "crew#hale"}, {"g": "crew", "t": "Elena Vasquez", "s": "Action needed · would reach 16.0 h on TEB → MIA", "c": "crew", "k": "First Officer TEB elena.vasquez@exampleair.com", "go": "crew#vasquez"}, {"g": "crew", "t": "Daniel Okafor", "s": "Action needed · reaches 14.4 h at release on OPF → TEB", "c": "crew", "k": "Captain OPF daniel.okafor@exampleair.com", "go": "crew#okafor"}, {"g": "crew", "t": "Ben Carver", "s": "Action needed · rest (135.273) on TEB → MIA", "c": "crew", "k": "Captain OPF ben.carver@exampleair.com", "go": "crew#carver"}, {"g": "crew", "t": "Tomas Reyes", "s": "Captain · TEB", "c": "crew", "k": "Captain TEB tomas.reyes@exampleair.com", "go": "crew#reyes"}, {"g": "crew", "t": "Noah Bennett", "s": "First Officer · TEB", "c": "crew", "k": "First Officer TEB noah.bennett@exampleair.com", "go": "crew#bennett"}, {"g": "crew", "t": "James Whitaker", "s": "Captain · LAX", "c": "crew", "k": "Captain LAX james.whitaker@exampleair.com", "go": "crew#whitaker"}, {"g": "crew", "t": "Sofia Lindqvist", "s": "First Officer · LAX", "c": "crew", "k": "First Officer LAX sofia.lindqvist@exampleair.com", "go": "crew#lindqvist"}, {"g": "crew", "t": "Hannah Brooks", "s": "Watch · not night-current", "c": "crew", "k": "First Officer DAL hannah.brooks@exampleair.com", "go": "crew#brooks"}, {"g": "crew", "t": "Peter Lindgren", "s": "Chief Pilot · TEB", "c": "crew", "k": "Chief Pilot TEB peter.lindgren@exampleair.com", "go": "crew#lindgren"}, {"g": "crew", "t": "Owen Pryce", "s": "Watch · not eligible yet", "c": "crew", "k": "First Officer TEB owen.pryce@exampleair.com", "go": "crew#pryce"}, {"g": "crew", "t": "Grace Holloway", "s": "Flight Attendant · TEB", "c": "crew", "k": "Flight Attendant TEB grace.holloway@exampleair.com", "go": "crew#holloway"}, {"g": "crew", "t": "Lucía Moreno", "s": "Flight Attendant · OPF", "c": "crew", "k": "Flight Attendant OPF lucia.moreno@exampleair.com", "go": "crew#moreno"}, {"g": "client", "t": "Voss Family Office", "s": "Client organization · Direct · home VNY", "k": "travel@vossfamily.example", "go": "clients#c1"}, {"g": "client", "t": "Hartwell Capital", "s": "Client organization · Direct · home DAL", "k": "aviation@hartwellcap.example", "go": "clients#c2"}, {"g": "client", "t": "Mercer Studios", "s": "Client organization · ORBY app · home VNY", "k": "production@mercerstudios.example", "go": "clients#c3"}, {"g": "client", "t": "Skyline Brokers", "s": "Broker · Broker · home OPF", "k": "charters@skylinebrokers.example", "go": "clients#c4"}, {"g": "client", "t": "Tallis Holdings", "s": "Client organization · Direct · home TEB", "k": "ops@tallisholdings.example", "go": "clients#c5"}, {"g": "client", "t": "Ethan Caldwell", "s": "ORBY member · Gold · ORBY app · home TEB", "k": "ethan.caldwell@mail.example", "go": "clients#c6"}, {"g": "client", "t": "Harbor Point Partners", "s": "Client organization · Direct · home TEB", "k": "travel@harborpoint.example", "go": "clients#c7"}, {"g": "client", "t": "Calder Aviation Partners", "s": "Owner and client · Direct · home OPF", "k": "martin@calderaviation.example", "go": "clients#c8"}, {"g": "client", "t": "Maren Strand", "s": "ORBY member · Silver · ORBY app · home BED", "k": "maren.strand@mail.example", "go": "clients#c9"}, {"g": "client", "t": "Ridgeline Ventures", "s": "Owner and client · Direct · home SFO", "k": "sam@ridgeline.example", "go": "clients#c10"}, {"g": "client", "t": "Alder Finch Family Office", "s": "Owner and client · Direct · home TEB", "k": "nora@alderfinch.example", "go": "clients#c11"}, {"g": "client", "t": "Danish Qureshi", "s": "Direct client · Direct · home HPN", "k": "danish.qureshi@mail.example", "go": "clients#c12"}, {"g": "client", "t": "Rafael Ortiz", "s": "ORBY member · Gold · ORBY app · home SFO", "k": "rafael.ortiz@mail.example", "go": "clients#c13"}, {"g": "client", "t": "Kerr Aviation", "s": "Broker · Broker", "k": "desk@kerraviation.example", "go": "clients#c14"}, {"g": "client", "t": "Lucia Fernández", "s": "Direct client · Direct · home MIA", "k": "lucia.fernandez@mail.example", "go": "clients#c15"}, {"g": "client", "t": "Skyline Brokers", "s": "Broker account · Jordan Pike", "k": "ap@skylinebrokers.example", "go": "clients#o1"}, {"g": "client", "t": "Hartwell Capital", "s": "Approved · Priya Hartwell", "k": "ap@hartwellcap.example", "go": "clients#o2"}, {"g": "client", "t": "Tallis Holdings", "s": "Approved · Ines Duarte", "k": "accounts@tallisholdings.example", "go": "clients#o3"}, {"g": "client", "t": "Voss Family Office", "s": "Pending review · Elena Voss", "k": "office@vossfamily.example", "go": "clients#o4"}, {"g": "client", "t": "Mercer Studios", "s": "Approved · Dana Mercer", "k": "ap@mercerstudios.example", "go": "clients#o5"}, {"g": "client", "t": "Calder Aviation Partners", "s": "Approved · Martin Calder", "k": "martin@calderaviation.example", "go": "clients#o6"}, {"g": "client", "t": "Kerr Aviation", "s": "Pending review · Fiona Kerr", "k": "accounts@kerraviation.example", "go": "clients#o7"}, {"g": "inv", "t": "INV-31788", "s": "ORB-24031 · Voss Family Office · VNY → ASE", "k": "ORB-24031 Voss Family Office VNY → ASE N110B", "go": "finance#INV-31788"}, {"g": "inv", "t": "INV-31791", "s": "ORB-24036 · Hartwell Capital · DAL → TEB", "k": "ORB-24036 Hartwell Capital DAL → TEB N92VT", "go": "finance#INV-31791"}, {"g": "inv", "t": "INV-31795", "s": "ORB-24040 · Mercer Studios · LAX → TEB", "k": "ORB-24040 Mercer Studios LAX → TEB N50OR", "go": "finance#INV-31795"}, {"g": "inv", "t": "INV-31798", "s": "ORB-24043 · Skyline Brokers · OPF → HPN", "k": "ORB-24043 Skyline Brokers OPF → HPN N555EX", "go": "finance#INV-31798"}, {"g": "inv", "t": "INV-31802", "s": "ORB-24047 · Tallis Holdings · TEB → PBI", "k": "ORB-24047 Tallis Holdings TEB → PBI N10QR", "go": "finance#INV-31802"}, {"g": "inv", "t": "INV-31806", "s": "ORB-24051 · Ethan Caldwell · TEB → VNY", "k": "ORB-24051 Ethan Caldwell TEB → VNY N50OR", "go": "finance#INV-31806"}, {"g": "inv", "t": "INV-31811", "s": "ORB-24054 · Harbor Point Partners · VNY → SFO", "k": "ORB-24054 Harbor Point Partners VNY → SFO N415LJ", "go": "finance#INV-31811"}, {"g": "inv", "t": "INV-31814", "s": "ORB-24057 · Calder Aviation Partners · OPF → TEB", "k": "ORB-24057 Calder Aviation Partners OPF → TEB N10QR", "go": "finance#INV-31814"}, {"g": "inv", "t": "INV-31818", "s": "ORB-24060 · Maren Strand · BED → ACK", "k": "ORB-24060 Maren Strand BED → ACK N555EX", "go": "finance#INV-31818"}, {"g": "inv", "t": "INV-31822", "s": "ORB-24062 · Ridgeline Ventures · VNY → SJC", "k": "ORB-24062 Ridgeline Ventures VNY → SJC N110B", "go": "finance#INV-31822"}, {"g": "inv", "t": "INV-31825", "s": "ORB-24064 · Alder Finch Family Office · TEB → PBI", "k": "ORB-24064 Alder Finch Family Office TEB → PBI N50OR", "go": "finance#INV-31825"}, {"g": "inv", "t": "INV-31829", "s": "ORB-24078 · Harbor Point Partners · TEB → BOS", "k": "ORB-24078 Harbor Point Partners TEB → BOS N50HV", "go": "finance#INV-31829"}, {"g": "inv", "t": "INV-31833", "s": "ORB-24087 · Skyline Brokers · OPF → HPN", "k": "ORB-24087 Skyline Brokers OPF → HPN N10QR", "go": "finance#INV-31833"}, {"g": "inv", "t": "INV-31834", "s": "ORB-24091 · Voss Family Office · TEB → PBI", "k": "ORB-24091 Voss Family Office TEB → PBI N50OR", "go": "finance#INV-31834"}, {"g": "inv", "t": "INV-31836", "s": "ORB-24065 · Mercer Studios · SFO → VNY", "k": "ORB-24065 Mercer Studios SFO → VNY N88TL", "go": "finance#INV-31836"}, {"g": "inv", "t": "INV-31831", "s": "ORB-24071 · Hartwell Capital · DAL → ASE", "k": "ORB-24071 Hartwell Capital DAL → ASE N92VT", "go": "finance#INV-31831"}, {"g": "inv", "t": "INV-31844", "s": "ORB-24123 · Tallis Holdings · OPF → TEB → OPF", "k": "ORB-24123 Tallis Holdings OPF → TEB → OPF N555EX", "go": "finance#INV-31844"}, {"g": "inv", "t": "INV-31839", "s": "ORB-24118 · Harbor Point Partners · TEB → VNY", "k": "ORB-24118 Harbor Point Partners TEB → VNY N50HV", "go": "finance#INV-31839"}, {"g": "inv", "t": "INV-31838", "s": "ORB-24110 · Calder Aviation Partners · OPF → TEB", "k": "ORB-24110 Calder Aviation Partners OPF → TEB N10QR", "go": "finance#INV-31838"}, {"g": "inv", "t": "INV-31840", "s": "ORB-24116 · Mercer Studios · LAX → SFO", "k": "ORB-24116 Mercer Studios LAX → SFO N88TL", "go": "finance#INV-31840"}, {"g": "inv", "t": "INV-31837", "s": "ORB-24104 · Alder Finch Family Office · TEB → MIA → TEB", "k": "ORB-24104 Alder Finch Family Office TEB → MIA → TEB N50OR", "go": "finance#INV-31837"}, {"g": "inv", "t": "INV-31845", "s": "ORB-24122 · Ridgeline Ventures · VNY → LAS", "k": "ORB-24122 Ridgeline Ventures VNY → LAS N110B", "go": "finance#INV-31845"}, {"g": "inv", "t": "INV-31842", "s": "ORB-24105 · Danish Qureshi · HPN → MIA", "k": "ORB-24105 Danish Qureshi HPN → MIA N88TL", "go": "finance#INV-31842"}, {"g": "inv", "t": "INV-31846", "s": "ORB-24112 · Rafael Ortiz · SFO → LAS", "k": "ORB-24112 Rafael Ortiz SFO → LAS N415LJ", "go": "finance#INV-31846"}, {"g": "sq", "t": "Engine oil pressure fluctuation", "s": "SQ-3318 · N92VT · ATA 79", "k": "SQ-3318 N92VT squawk", "go": "maintenance#SQ-3318"}, {"g": "sq", "t": "Cabin PA system inoperative", "s": "SQ-3309 · N10QR · ATA 23-31", "k": "SQ-3309 N10QR squawk", "go": "maintenance#SQ-3309"}, {"g": "sq", "t": "Left main tire worn to limits", "s": "SQ-3302 · N10QR · ATA 32", "k": "SQ-3302 N10QR squawk", "go": "maintenance#SQ-3302"}, {"g": "page", "t": "Overview", "s": "What needs you today", "go": "overview#"}, {"g": "page", "t": "Requests", "s": "Quotes, bookings and readiness", "go": "requests#"}, {"g": "page", "t": "Messages", "s": "Client, crew and team conversations", "go": "messages#"}, {"g": "page", "t": "Schedule", "s": "Flights, crew and aircraft on a timeline", "go": "schedule#"}, {"g": "page", "t": "Fleet", "s": "Aircraft, status, documents and rates", "go": "fleet#"}, {"g": "page", "t": "Crew", "s": "Roster, duty, approvals and travel", "go": "crew#"}, {"g": "page", "t": "Compliance", "s": "Release, flight risk, permits and safety reports", "go": "compliance#"}, {"g": "page", "t": "Logbooks", "s": "Pilot and aircraft logs", "go": "logbooks#"}, {"g": "page", "t": "Maintenance", "s": "Squawks, inspections, MEL and records", "go": "maintenance#"}, {"g": "page", "t": "Damage and repairs", "s": "Damage reviews, repairs and charges", "go": "damage#"}, {"g": "page", "t": "Finance", "s": "Payments, payouts, invoices and tax", "go": "finance#"}, {"g": "page", "t": "Wallet", "s": "Claim payouts from completed flights", "go": "wallet#"}, {"g": "page", "t": "Incidentals", "s": "Extra trip costs after the flight", "go": "incidentals#"}, {"g": "page", "t": "Clients", "s": "Contacts, organizations and pipeline", "go": "clients#"}, {"g": "page", "t": "Pricing", "s": "Profiles, rates, seasons and fees", "go": "pricing#"}, {"g": "page", "t": "Empty legs", "s": "Return flights, listings and bookings", "go": "empty-legs#"}, {"g": "page", "t": "ORBY billing", "s": "Statements, subscriptions and payment method", "go": "billing#"}, {"g": "page", "t": "Team and roles", "s": "Teammates, permissions and protected records", "go": "team#"}, {"g": "page", "t": "Profile", "s": "Your details, alerts, security and preferences", "go": "profile#"}, {"g": "page", "t": "Settings", "s": "Company, operations, integrations and records", "go": "settings#"}, {"g": "page", "t": "Settings › Company details", "s": "Settings", "k": "settings", "go": "settings#comp"}, {"g": "page", "t": "Settings › Verification", "s": "Settings", "k": "settings", "go": "settings#ver"}, {"g": "page", "t": "Settings › Operations", "s": "Settings", "k": "settings", "go": "settings#ops"}, {"g": "page", "t": "Settings › Milestone alerts", "s": "Settings", "k": "settings", "go": "settings#mile"}, {"g": "page", "t": "Settings › Crew app", "s": "Settings", "k": "settings", "go": "settings#crewapp"}, {"g": "page", "t": "Settings › Airports", "s": "Settings", "k": "settings", "go": "settings#apt"}, {"g": "page", "t": "Settings › Integrations", "s": "Settings", "k": "settings", "go": "settings#int"}, {"g": "page", "t": "Settings › AI", "s": "Settings", "k": "settings", "go": "settings#ai"}, {"g": "page", "t": "Settings › API keys and webhooks", "s": "Settings", "k": "settings", "go": "settings#api"}, {"g": "page", "t": "Settings › Records and retention", "s": "Settings", "k": "settings", "go": "settings#rec"}, {"g": "page", "t": "Settings › Audit log", "s": "Settings", "k": "settings", "go": "settings#audit"}],act=-1,res=[];
  function hl(t,q){var i=t.toLowerCase().indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length));}
  function render(){var q=si.value.trim().toLowerCase();if(!q){sr.hidden=true;si.setAttribute('aria-expanded','false');return;}
    res=IX.filter(function(x){return (x.t+' '+x.s+' '+(x.k||'')).toLowerCase().indexOf(q)>-1;});act=res.length?0:-1;
    var G={flight:'Flights today',ac:'Aircraft',crew:'Crew',req:'Requests',client:'Clients',inv:'Invoices',sq:'Maintenance',page:'Pages and settings'},ICO={"client": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17 8h4M19 6v4\"/></svg>", "inv": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21zM10 8h4M10 12h4\"/></svg>", "sq": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z\"/></svg>", "page": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16v14H4zM4 9h16M8 5v4\"/></svg>", "flight": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.2 21h1.8l4-7.5h4a1.5 1.5 0 0 0 0-3h-4l-4-7.5h-1.8l2 7.5h-4.2L6 8.5H4.5l1.2 3.5-1.2 3.5H6l2-2h4.2z\"/></svg>", "ac": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.2 21h1.8l4-7.5h4a1.5 1.5 0 0 0 0-3h-4l-4-7.5h-1.8l2 7.5h-4.2L6 8.5H4.5l1.2 3.5-1.2 3.5H6l2-2h4.2z\"/></svg>", "crew": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8\"/></svg>", "req": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 13h4l2 3h4l2-3h4M5.5 5h13l1.5 8v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z\"/></svg>"},html='',last='',n=0,shown=[];
    var SC=function(x){var t=x.t.toLowerCase();return t===q?4:(t.indexOf(q)===0?3:(t.indexOf(q)>-1?2:1));},BEST={};res.forEach(function(x){BEST[x.g]=Math.max(BEST[x.g]||0,SC(x));});var BASE=['page','flight','ac','crew','req','client','inv','sq'],ORD=['page','flight','ac','crew','req','client','inv','sq'];ORD.sort(function(a,b){return (BEST[b]||0)-(BEST[a]||0)||BASE.indexOf(a)-BASE.indexOf(b);});ORD.forEach(function(g){var gr=res.filter(function(x){return x.g===g;}).sort(function(a,b){return SC(b)-SC(a);}).slice(0,g==='page'?4:5);if(!gr.length)return;html+='<div class="sgh">'+G[g]+'</div>';
      gr.forEach(function(x){shown.push(x);html+='<button type="button" class="sri" role="option" id="sr'+n+'" data-i="'+n+'"><span class="nic c-'+(x.c||g)+'">'+(ICO[g]||'')+'</span><span style="min-width:0"><b>'+hl(x.t,q)+'</b><small>'+hl(x.s,q)+'</small></span></button>';n++;});});
    res=shown;act=res.length?0:-1;
    sr.innerHTML=res.length?html+'<div class="shint"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div>':'<div class="snone">Nothing in ORBY Ops matches “'+esc(si.value.trim())+'”.</div>';
    sr.hidden=false;si.setAttribute('aria-expanded','true');sel();}
  function sel(){[].forEach.call(sr.querySelectorAll('.sri'),function(b,i){b.setAttribute('aria-selected',i===act);if(i===act){b.scrollIntoView({block:'nearest'});si.setAttribute('aria-activedescendant',b.id);}});}
  function pick(i){var x=res[i];if(!x)return;sr.hidden=true;si.value='';si.blur();goTo(x.go);}
  si.setAttribute('role','combobox');si.setAttribute('aria-controls','sres');si.setAttribute('aria-autocomplete','list');si.setAttribute('aria-expanded','false');sr.id='sres';sr.setAttribute('role','listbox');
  si.addEventListener('input',render);si.addEventListener('focus',function(){if(si.value.trim())render();});
  si.addEventListener('keydown',function(e){if(sr.hidden&&e.key!=='Escape')return;if(e.key==='ArrowDown'){e.preventDefault();act=Math.min(res.length-1,act+1);sel();}else if(e.key==='ArrowUp'){e.preventDefault();act=Math.max(0,act-1);sel();}
    else if(e.key==='Enter'){e.preventDefault();pick(act);}else if(e.key==='Escape'){e.stopPropagation();if(!sr.hidden){sr.hidden=true;}else{si.value='';si.blur();}}});
  sr.addEventListener('mousedown',function(e){var b=e.target.closest('.sri');if(b){e.preventDefault();pick(+b.dataset.i);}});
  document.addEventListener('click',function(e){if(!sr.hidden&&!sr.contains(e.target)&&e.target!==si)sr.hidden=true;});
  document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();si.focus();si.select();}});
}

/* Ask ORBY */
var ab=document.querySelector('[data-askbtn]'),ap=document.querySelector('[data-ask]'),asc=document.querySelector('[data-ascrim]');
if(ab&&ap){
  var QL={"blocked": "Which flights are blocked today?", "duty": "Who is close to a duty limit?", "quotes": "Which quotes are waiting on clients?", "revenue": "How did revenue do in the last 30 days?"},th=ap.querySelector('[data-athread]'),form=ap.querySelector('[data-aform]'),inp=ap.querySelector('[data-ain]'),ANS={"blocked": "<p style=\"margin:0\">Four flights are blocked today. Each needs a crew fix before release.</p><ul><li><b>08:15 UTC · OPF → TEB · N555EX</b><span>Crew not assigned: no Falcon 50 crew is free.</span></li><li><b>13:30 UTC · TEB → OPF · N555EX</b><span>Crew not assigned (ORB-24123-2, added leg).</span></li><li><b>14:40 UTC · LAX → SFO · N88TL</b><span>Crew qualifications: Sofia Lindqvist not vetted (TSA renewal pending).</span></li><li><b>20:10 UTC · VNY → LAS · N110B</b><span>PIC not assigned: two-pilot crew under the OpSpecs.</span></li></ul><p style=\"margin:0\">Two more are held for the 14 h company duty limit: 11:15 OPF → TEB and 17:20 TEB → MIA.</p><a href=\"#\" data-go=\"overview#flights\">Open upcoming flights →</a><span class=\"asrc\">Sources: Schedule · flight release checks</span>", "duty": "<p style=\"margin:0\">Four crew need action before their next release:</p><ul><li><b>Marcus Hale and Elena Vasquez</b><span>Would reach 16.0 h on TEB → MIA (ORB-24104), over the 14 h company limit. That departure is held.</span></li><li><b>Daniel Okafor</b><span>Reaches 14.4 h at release 14:25 UTC on OPF → TEB (ORB-24099).</span></li><li><b>Ben Carver</b><span>Rest requirement (135.273) on TEB → MIA (ORB-24104).</span></li></ul><a href=\"#\" data-go=\"overview#crew-hale\">Open crew alerts →</a><span class=\"asrc\">Sources: Crew duty and rest · GOM 14 h · Part 135</span>", "quotes": "<p style=\"margin:0\">Two quotes are with clients:</p><ul><li><b>OPF → TEB · Skyline Brokers</b><span>Quote v2 · $53,753.14 · not opened yet. The hold on N10QR ends Sat, Nov 7 · 22:00 UTC.</span></li><li><b>LAX → ASE → LAX · Voss Family Office</b><span>$62,530.26 · two passenger names to follow. The hold ends Thu, Nov 12 · 22:00 UTC.</span></li></ul><p style=\"margin:0\">Three new requests also need your quote. TEB → VNY passes every check and is ready to send.</p><a href=\"#\" data-go=\"requests#opf-teb\">Open in Requests →</a><span class=\"asrc\">Sources: Requests · aircraft holds</span>", "revenue": "<p style=\"margin:0\"><b>$573K</b> in the last 30 days, up 61% on the previous 30 days.</p><p style=\"margin:0\">That’s the charter price before tax for flights flown. Federal excise tax, segment fees and the ORBY operator fee aren’t included.</p><a href=\"#\" data-go=\"finance#\">Open Finance →</a><span class=\"asrc\">Sources: Finance · flights flown</span>"},lastA=null;
  function show(on){ap.hidden=!on;if(asc)asc.hidden=!on;ab.setAttribute('aria-expanded',on);if(on){lastA=document.activeElement;setTimeout(function(){inp.focus();},40);}else if(lastA&&lastA.focus)lastA.focus();}
  show(false);ab.addEventListener('click',function(e){e.stopPropagation();show(ap.hidden);});
  if(asc)asc.addEventListener('click',function(){show(false);});ap.querySelector('[data-aclose]').addEventListener('click',function(){show(false);});
  document.addEventListener('keydown',function(e){if(!ap.hidden&&e.key==='Escape'){e.stopImmediatePropagation();show(false);}},true);
  function match(q){q=q.toLowerCase();if(/block|held|hold|delay|today.*flight|flight/.test(q))return 'blocked';if(/duty|rest|legal|limit|tired|hours/.test(q))return 'duty';if(/quote|waiting|client|request|broker/.test(q))return 'quotes';if(/revenue|money|earn|sales|income|30 days/.test(q))return 'revenue';return '';}
  function ask(q,key){var intro=th.querySelector('[data-aintro]');if(intro)intro.remove();
    var u=document.createElement('div');u.className='aq';u.textContent=q;th.appendChild(u);
    var ty=document.createElement('div');ty.className='atyping';ty.innerHTML='<i></i><i></i><i></i>';th.appendChild(ty);th.scrollTop=th.scrollHeight;
    setTimeout(function(){ty.remove();var a=document.createElement('div');a.className='aa';var k=key||match(q);
      a.innerHTML=k&&ANS[k]?ANS[k]:'<p style="margin:0">In this sample workspace I can answer questions about today’s flights, crew duty limits, open quotes and revenue. In ORBY Ops I answer from all your workspace data and always link to the source.</p>';
      th.appendChild(a);[].forEach.call(a.querySelectorAll('[data-go]'),function(l){l.addEventListener('click',function(e){e.preventDefault();show(false);goTo(l.dataset.go);});});
      var more=document.createElement('div');more.className='achips';Object.keys(ANS).filter(function(x){return x!==k;}).slice(0,2).forEach(function(x){var c=document.createElement('button');c.className='achip';c.type='button';c.textContent=QL[x]||x;c.dataset.aq2=x;c.addEventListener('click',function(){more.remove();ask(c.textContent,x);});more.appendChild(c);});
      th.appendChild(more);th.scrollTop=th.scrollHeight;},650);}
  [].forEach.call(ap.querySelectorAll('[data-aq]'),function(c){c.addEventListener('click',function(){ask(c.textContent,c.dataset.aq);});});
  form.addEventListener('submit',function(e){e.preventDefault();var q=inp.value.trim();if(!q)return;inp.value='';[].forEach.call(th.querySelectorAll('.achips'),function(x){if(!x.closest('[data-aintro]'))x.remove();});ask(q,'');});
}
})();

/* crew page */
(function(){
var root=document.querySelector('[data-cpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6L6 18',ok:'M5 12.5l4.5 4.5L19 7.5',warn:'M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',arrow:'M5 12h14M13 6l6 6-6 6',
 left:'M15 18l-6-6 6-6',right:'M9 6l6 6-6 6',chev:'M9 6l6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',email:'M4 6h16v12H4zM4 7l8 6 8-6',chat:'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
 cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',plane:'M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z',
 doc:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',download:'M12 4v12M7 11l5 5 5-5M4 20h16',hold:'M10 4H6v16h4zM18 4h-4v16h4z',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z',
 lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',app:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',rules:'M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4',
 sick:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM9 10h.01M15 10h.01M8.5 16c1.8-1.6 5.2-1.6 7 0',bed:'M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01',
 hotel:'M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01',car:'M5 17h14M6 17v2M18 17v2M4 13l2-5h12l2 5v4H4zM7.5 14.5h.01M16.5 14.5h.01',
 search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z',book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',user:'M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
 users:'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8',
 bell:'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',train:'M4 19V6l8-3 8 3v13M9 19v-5h6v5M4 19h16',filter:'M4 6h16M7 12h10M10 18h4',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo;
var PHONE=matchMedia('(max-width:760px)'),NARROW=matchMedia('(max-width:1100px)');
/* ---------- sample data: consistent with Overview, Schedule and Fleet (Fri, Nov 6, 2026 · 08:00 UTC) ---------- */
var NOW=Date.parse('2026-11-06T08:00:00Z'),TODAY='2026-11-06',PUB='2026-11-20';
var C=[
 {id:'hale',name:'Marcus Hale',role:'Captain',seat:'PIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'marcus.hale@exampleair.com',mobile:'+1 201 555 0181',avail:'duty',now:'Flying ORB-24118 · TEB → VNY · boarding',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Would reach 16.0 h at release on TEB → MIA (ORB-24104). That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.8,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:38 UTC',app:'Crew App last synced 07:58 UTC · iPhone'},
  caps:{q:186.4,q2:352.0,y:701.3},d7:14.2,offq:11,restq:9,
  rec:[{type:'Falcon 50',day:[9,9],night:[4,4],lapse:'Fri, Jan 29, 2027'},{type:'Global 6000',day:[5,5],night:[3,3],lapse:'Mon, Jan 4, 2027'}],
  exp:{total:9410,pic:6120,type:2340,l90:118.6,ldg:27,l12:512.4},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings DA-50, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Apr 2, 2026 · age 48',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Fri, Apr 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Tue, Aug 14, 2029'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Sat, Sep 12, 2026',by:'Check airman P. Lindgren'},{t:'135.299 line check',d:'Tue, Jun 9, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent ground training · GOM rev 13',d:'Mon, Mar 2, 2026',by:'Training manager'}],app:true},
 {id:'vasquez',name:'Elena Vasquez',role:'First Officer',seat:'SIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'elena.vasquez@exampleair.com',mobile:'+1 201 555 0164',avail:'duty',now:'Flying ORB-24118 · TEB → VNY · boarding',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Would reach 16.0 h at release on TEB → MIA (ORB-24104). That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.8,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:40 UTC',app:'Crew App last synced 07:56 UTC · Android'},
  caps:{q:181.9,q2:340.2,y:668.0},d7:14.2,offq:11,restq:9,
  rec:[{type:'Falcon 50',day:[8,8],night:[3,3],lapse:'Sat, Jan 23, 2027'},{type:'Global 6000',day:[4,4],night:[3,3],lapse:'Mon, Jan 4, 2027'}],
  exp:{total:3820,pic:410,type:1260,l90:116.2,ldg:12,l12:498.7},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · SIC privileges DA-50, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Nov 21, 2025 · age 34',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Mon, Nov 30, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sun, Mar 3, 2030'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Thu, Aug 20, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent ground training · GOM rev 13',d:'Mon, Mar 2, 2026',by:'Training manager'}],app:true},
 {id:'okafor',name:'Daniel Okafor',role:'Captain',seat:'PIC',base:'OPF',types:['Gulfstream G550','Falcon 50'],email:'daniel.okafor@exampleair.com',mobile:'+1 305 555 0147',avail:'duty',now:'On duty since 00:01 UTC · OPF → TEB at 11:15',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Reaches 14.4 h at release 14:25 UTC on OPF → TEB (ORB-24110). That departure is held.',val:'14.4 / 14 h',rule:'Company policy · GOM',ref:'ORB-24110'},
  duty:{on:true,now:7.9,report:'00:01',rel:14.4,relAt:'14:25',ft:0.0,ftPlan:2.7,rest:12.0,finish:'14:25',from:'Sat, Nov 7 · 00:25',fit:'Fit for duty · declared 23:52 UTC',app:'Crew App last synced 07:49 UTC · iPhone'},
  caps:{q:241.7,q2:455.3,y:903.6},d7:21.6,offq:9,restq:7,
  rec:[{type:'Gulfstream G550',day:[11,11],night:[5,5],lapse:'Thu, Jan 28, 2027'},{type:'Falcon 50',day:[3,3],night:[3,3],lapse:'Sun, Dec 20, 2026'}],
  exp:{total:12480,pic:8960,type:3410,l90:142.3,ldg:31,l12:701.8},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings GV, DA-50',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Jul 14, 2026 · age 52',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Jan 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Wed, May 22, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Wed, Jul 22, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent simulator · FlightSafety',d:'Tue, Nov 13, 2026 · booked',by:'FlightSafety Miami'}],app:true},
 {id:'carver',name:'Ben Carver',role:'Captain',seat:'PIC',base:'OPF',types:['Gulfstream G550','Global 6000'],email:'ben.carver@exampleair.com',mobile:'+1 305 555 0172',avail:'duty',now:'On duty since 04:43 UTC · OPF → TEB at 11:15 (SIC)',
  alert:{lvl:'action',t:'Rest requirement (135.273)',s:'Company duty limit (GOM 14 h) on TEB → MIA (ORB-24104): 16.0 h at release. That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.7,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:35 UTC',app:'Crew App last synced 07:31 UTC · iPhone'},
  caps:{q:238.2,q2:447.9,y:889.1},d7:20.9,offq:10,restq:8,
  rec:[{type:'Gulfstream G550',day:[7,7],night:[3,3],lapse:'Mon, Jan 11, 2027'},{type:'Global 6000',day:[4,4],night:[3,3],lapse:'Sat, Dec 26, 2026'}],
  exp:{total:10950,pic:7300,type:2890,l90:139.0,ldg:22,l12:688.2},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings GV, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Sep 3, 2026 · age 45',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Fri, Sep 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Thu, Feb 7, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Mon, Jun 15, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'reyes',name:'Tomas Reyes',role:'Captain',seat:'PIC',base:'TEB',types:['Global 6000','Falcon 2000'],email:'tomas.reyes@exampleair.com',mobile:'+1 201 555 0133',avail:'rest',now:'In rest until 09:40 UTC · reports 16:20 for TEB → MIA',
  duty:{on:false,report:'16:20',rel:4.4,relAt:'20:45',ft:0.0,ftPlan:2.9,rest:10.3,finish:'Sat, Nov 7 · 06:45',from:'09:40 UTC today',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:12 UTC · Android'},
  caps:{q:212.0,q2:398.5,y:811.4},d7:16.8,offq:10,restq:8,
  rec:[{type:'Global 6000',day:[8,8],night:[4,4],lapse:'Wed, Jan 20, 2027'},{type:'Falcon 2000',day:[3,3],night:[3,3],lapse:'Fri, Dec 18, 2026'}],
  exp:{total:8870,pic:5410,type:2120,l90:128.4,ldg:19,l12:640.0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings BD-700, DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam May 19, 2026 · age 41',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, May 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sat, Oct 12, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Fri, Oct 2, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'bennett',name:'Noah Bennett',role:'First Officer',seat:'SIC',base:'TEB',types:['Global 6000','Falcon 2000'],email:'noah.bennett@exampleair.com',mobile:'+1 201 555 0190',avail:'rest',now:'In rest until 09:40 UTC · reports 16:20 for TEB → MIA',
  issue:{c:'warn',t:'Day off Tue, Nov 10 conflicts with ORB-24105 HPN → MIA'},
  duty:{on:false,report:'16:20',rel:4.4,relAt:'20:45',ft:0.0,ftPlan:2.9,rest:10.3,finish:'Sat, Nov 7 · 06:45',from:'09:40 UTC today',fit:'Not declared yet · asked at report',app:'Crew App last synced 06:58 UTC · iPhone'},
  caps:{q:205.3,q2:377.1,y:760.2},d7:16.8,offq:11,restq:9,
  rec:[{type:'Global 6000',day:[6,6],night:[3,3],lapse:'Sun, Jan 10, 2027'},{type:'Falcon 2000',day:[3,3],night:[3,3],lapse:'Fri, Dec 18, 2026'}],
  exp:{total:2960,pic:240,type:880,l90:124.9,ldg:10,l12:612.3},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges BD-700, DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Feb 10, 2026 · age 29',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Feb 28, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Mon, Jul 1, 2031'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Tue, Sep 1, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'whitaker',name:'James Whitaker',role:'Captain',seat:'PIC',base:'LAX',types:['Falcon 2000'],email:'james.whitaker@exampleair.com',mobile:'+1 310 555 0126',avail:'avail',now:'Reports 13:40 UTC · LAX → SFO at 14:40',
  duty:{on:false,report:'13:40',rel:2.8,relAt:'16:25',ft:0.0,ftPlan:1.3,rest:29.0,finish:'Sat, Nov 7 · 03:40',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:40 UTC · iPhone'},
  caps:{q:166.8,q2:310.0,y:622.7},d7:9.4,offq:12,restq:10,
  rec:[{type:'Falcon 2000',day:[10,10],night:[4,4],lapse:'Tue, Jan 26, 2027'}],
  exp:{total:7640,pic:5020,type:2480,l90:101.7,ldg:24,l12:530.8},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type rating DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Aug 8, 2026 · age 44',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Tue, Aug 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Fri, Nov 8, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Thu, Jul 30, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'lindqvist',name:'Sofia Lindqvist',role:'First Officer',seat:'SIC',base:'LAX',types:['Falcon 2000'],email:'sofia.lindqvist@exampleair.com',mobile:'+1 310 555 0158',avail:'block',now:'Not vetted · TSA renewal pending',
  issue:{c:'alert',t:'Not vetted: TSA renewal pending. Blocks LAX → SFO (ORB-24116) at 14:40.'},
  duty:{on:false,report:'13:40',rel:2.8,relAt:'16:25',ft:0.0,ftPlan:1.3,rest:29.0,finish:'Sat, Nov 7 · 03:40',from:'Now',fit:'Reported sick for tomorrow · 07:10 UTC',app:'Crew App last synced 07:10 UTC · iPhone'},
  caps:{q:160.2,q2:298.4,y:590.9},d7:9.4,offq:10,restq:8,
  rec:[{type:'Falcon 2000',day:[7,7],night:[3,3],lapse:'Fri, Jan 15, 2027'}],
  exp:{total:2310,pic:120,type:940,l90:98.2,ldg:9,l12:501.1},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Mar 25, 2026 · age 31',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Wed, Mar 31, 2027'},{t:'Passport',st:'ok',sub:'Sweden',basis:'Printed date on the passport',exp:'Thu, Jun 6, 2030'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA renewal pending · submitted Oct 28',st:'no',p:'Not vetted'}],
  train:[{t:'135.293 competency check',d:'Wed, Aug 5, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'brooks',name:'Hannah Brooks',role:'First Officer',seat:'SIC',base:'DAL',types:['Challenger 604','Challenger 350'],email:'hannah.brooks@exampleair.com',mobile:'+1 214 555 0119',avail:'avail',now:'Reports 13:05 UTC · DAL → BUR by airline, then VNY → LAS',
  alert:{lvl:'watch',t:'Not night-current',s:'Day-current only (Challenger 604, DAL). No night legs until recency is restored.',val:'1 of 3',rule:'61.55',ref:''},
  duty:{on:false,report:'13:05',rel:8.4,relAt:'21:30',ft:0.0,ftPlan:0.8,rest:38.5,finish:'Sat, Nov 7 · 07:30',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 06:22 UTC · Android'},
  caps:{q:120.5,q2:240.6,y:481.0},d7:6.1,offq:11,restq:9,
  rec:[{type:'Challenger 604',day:[6,6],night:[1,1],lapse:'Wed, Oct 28, 2026',nightLapsed:true},{type:'Challenger 350',day:[4,4],night:[0,0],lapse:'Mon, Oct 12, 2026',nightLapsed:true}],
  exp:{total:2140,pic:90,type:760,l90:61.0,ldg:10,l12:402.5},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges CL-604, CL-350',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Jun 30, 2026 · age 30',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Wed, Jun 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Tue, Apr 1, 2031'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Fri, May 15, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'lindgren',name:'Peter Lindgren',role:'Chief Pilot',seat:'PIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'peter.lindgren@exampleair.com',mobile:'+1 201 555 0123',avail:'avail',now:'Ground duty · Chief Pilot office',
  duty:{on:false,report:'—',rel:0,relAt:'',ft:0.0,ftPlan:0,rest:14.0,finish:'—',from:'Now',fit:'Fit for duty · declared 06:30 UTC',app:'Crew App last synced 07:50 UTC · iPhone'},
  caps:{q:88.0,q2:160.3,y:312.5},d7:3.1,offq:12,restq:10,
  rec:[{type:'Falcon 50',day:[4,4],night:[3,3],lapse:'Thu, Dec 31, 2026'},{type:'Global 6000',day:[3,3],night:[3,3],lapse:'Tue, Dec 15, 2026'}],
  exp:{total:15200,pic:11800,type:4100,l90:46.3,ldg:7,l12:240.0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings DA-50, BD-700 · check airman',basis:'Airman certificate · does not expire'},{t:'Medical',st:'due',sub:'Class 1st · exam Nov 12, 2025 · age 58',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Mon, Nov 30, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sat, Sep 9, 2028'}],
  quals:[{t:'135.243 status',s:'PIC qualified · check airman (135.337)',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Mon, Apr 20, 2026',by:'FAA inspector'}],app:true},
 {id:'pryce',name:'Owen Pryce',role:'First Officer',seat:'SIC',base:'TEB',types:['Falcon 50'],email:'owen.pryce@exampleair.com',mobile:'+1 201 555 0102',avail:'inelig',now:'Initial training · ground school',
  alert:{lvl:'watch',t:'Not eligible yet',s:'Pre-employment test result and PRD review pending. Cannot be assigned.',val:'2 of 8',rule:'Part 120',ref:''},
  duty:null,caps:{q:0,q2:0,y:0},d7:0,offq:null,restq:null,rec:[],
  exp:{total:1480,pic:310,type:0,l90:0,ldg:0,l12:0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · multi-engine, instrument',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Oct 6, 2026 · age 27',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Oct 31, 2027'},{t:'Passport',st:'missing',sub:'',basis:'Printed date on the passport'}],
  quals:[{t:'135.243 status',s:'135.245 SIC qualifications not on file',st:'pending',p:'Pending'},{t:'Part 120 drug and alcohol',s:'Pre-employment result not on file',st:'pending',p:'Pending'}],
  elig:[{t:'Part 120 pre-employment test · negative result',on:false},{t:'Prior-employer drug and alcohol records review (49 CFR 40.25)',on:false},{t:'Pilot Records Database review (Part 111)',on:false},{t:'Pilot certificate verified',on:true},{t:'Medical verified',on:true},{t:'Initial training',on:false,s:'In progress · ground school'},{t:'135.293(a) knowledge test and (b) competency check',on:false},{t:'135.245 SIC qualifications',on:false}],
  train:[{t:'Initial ground training · indoctrination',d:'Started Mon, Nov 2, 2026',by:'Training manager'}],app:true},
 {id:'holloway',name:'Grace Holloway',role:'Flight Attendant',seat:'FA',base:'TEB',types:['Global 6000','Gulfstream G550'],email:'grace.holloway@exampleair.com',mobile:'+1 201 555 0177',avail:'avail',now:'Reports 16:20 UTC · TEB → MIA (cabin)',
  duty:{on:false,fa:true,report:'16:20',rel:4.4,relAt:'20:45',rest:16.0,finish:'Sat, Nov 7 · 06:45',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:20 UTC · iPhone'},
  offq:12,restq:null,
  docs:[{t:'FA training record',st:'due',sub:'135.295 initial · recurrent Nov 2025',basis:'Validity period · 12 months from completion',exp:'Fri, Nov 27, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Wed, Jan 15, 2031'}],
  quals:[{t:'135.295 initial training and competency check',s:'Completed Nov 2023',st:'ok',p:'On file'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'}],
  train:[{t:'Recurrent cabin training · emergency equipment',d:'Fri, Nov 28, 2025',by:'Training manager'}],app:true},
 {id:'moreno',name:'Lucía Moreno',role:'Flight Attendant',seat:'FA',base:'OPF',types:['Gulfstream G550','Falcon 50'],email:'lucia.moreno@exampleair.com',mobile:'+1 305 555 0109',avail:'off',now:'Day off · back Sun, Nov 8',
  duty:{on:false,fa:true,report:'—',rel:0,relAt:'',rest:52.0,finish:'—',from:'Sun, Nov 8 · 00:00',fit:'—',app:'Crew App last synced Thu 21:14 UTC · Android'},
  offq:13,restq:null,
  docs:[{t:'FA training record',st:'ok',sub:'135.295 recurrent Jun 2026',basis:'Validity period · 12 months from completion',exp:'Wed, Jun 30, 2027'},{t:'Passport',st:'ok',sub:'Spain',basis:'Printed date on the passport',exp:'Sat, Mar 22, 2031'}],
  quals:[{t:'135.295 initial training and competency check',s:'Completed Jan 2024',st:'ok',p:'On file'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'}],
  train:[{t:'Recurrent cabin training · emergency equipment',d:'Tue, Jun 16, 2026',by:'Training manager'}],app:true}
];
/* calendar: k = trip · rsv · rest · off · pto · ptoq · sick · trn · gd · dh · offer */
var EV=[];
function ev(c,k,s,e,t,x){EV.push(Object.assign({id:'v'+EV.length,c:c,k:k,s:s,e:e||s,t:t||''},x||{}));}
(function(){var d=function(n){return '2026-11-'+(n<10?'0':'')+n;};
 var pat=function(c,list){list.forEach(function(x){ev(c,x[0],d(x[1]),d(x[2]||x[1]),x[3],x[4]);});};
 pat('lindgren',[['gd',2,6,'Chief Pilot · office'],['off',7,8],['rsv',9,13],['off',14,15],['gd',16,20,'Chief Pilot · office'],['pto',23,25,'Thanksgiving',{approved:'Peter Lindgren'}]]);
 pat('okafor',[['rsv',2],['trip',3,3,'OPF → HPN',{ref:'ORB-24087',to:'HPN'}],['rest',4],['off',5],['trip',6,6,'OPF → TEB · 11:15',{ref:'ORB-24110',to:'TEB',held:true}],['rest',7],['off',8,9],['rsv',10,12],['trn',13,13,'Recurrent simulator · FlightSafety'],['off',14,15],['rsv',16,20]]);
 pat('carver',[['rsv',2,4],['off',5],['trip',6,6,'OPF → TEB · 11:15 (SIC)',{ref:'ORB-24110',to:'TEB',held:true}],['rest',7],['rsv',8,10],['ptoq',11,12,'Time off · Family event'],['rsv',13],['off',14,15],['rsv',16,20]]);
 pat('hale',[['rsv',2,3],['off',4,5],['trip',6,6,'TEB → VNY · 08:30',{ref:'ORB-24118',to:'VNY'}],['dh',7,7,'BUR → JFK · B6 624'],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20]]);
 pat('vasquez',[['rsv',2,3],['off',4,5],['trip',6,6,'TEB → VNY · 08:30',{ref:'ORB-24118',to:'VNY'}],['dh',7,7,'BUR → JFK · B6 624'],['off',8,9],['rsv',10,15],['off',16,17],['rsv',18,20]]);
 pat('reyes',[['trip',3,3,'TEB → PBI',{ref:'ORB-24091',to:'PBI'}],['rest',4],['off',5],['trip',6,6,'TEB → MIA · 17:20',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00',{ref:'ORB-24104-2',to:'TEB'}],['off',8,9],['trip',10,10,'HPN → MIA · 15:00',{ref:'ORB-24105',to:'MIA'}],['rest',11],['rsv',12,13],['off',14,15],['rsv',16,20]]);
 pat('bennett',[['rsv',2,4],['off',5],['trip',6,6,'TEB → MIA · 17:20',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00',{ref:'ORB-24104-2',to:'TEB'}],['off',8],['off',10,10,'Day off',{approved:'Peter Lindgren'}],['trip',10,10,'HPN → MIA · 15:00',{ref:'ORB-24105',to:'MIA'}],['rsv',11,13],['off',14,15],['rsv',16,20]]);
 pat('whitaker',[['rsv',2,4],['trip',5,5,'VNY → LAX · positioning',{ref:'ORB-24065-2',to:'LAX'}],['trip',6,6,'LAX → SFO · 14:40',{ref:'ORB-24116',to:'SFO',held:true}],['off',7,8],['trip',9,9,'SFO → HPN · positioning',{ref:'ORB-24105',to:'HPN'}],['dh',10,10,'HPN → LAX · DL 1180'],['off',11,12],['rsv',13],['off',14,15],['rsv',16,20],['pto',23,25,'Thanksgiving',{approved:'Peter Lindgren'}]]);
 pat('lindqvist',[['rsv',2,4],['trip',5,5,'VNY → LAX · positioning',{ref:'ORB-24065-2',to:'LAX'}],['trip',6,6,'LAX → SFO · 14:40',{ref:'ORB-24116',to:'SFO',held:true}],['sick',7,7,'Reported sick · 07:10 UTC'],['trip',9,9,'SFO → HPN · positioning',{ref:'ORB-24105',to:'HPN'}],['dh',10,10,'HPN → LAX · DL 1180'],['off',11,12],['rsv',13],['off',14,15],['rsv',16,20]]);
 pat('brooks',[['rsv',2,5],['dh',6,6,'DAL → BUR · AA 2417'],['trip',6,6,'VNY → LAS · 20:10 (SIC)',{ref:'ORB-24122',to:'LAS'}],['rest',7],['dh',7,7,'LAS → DAL · WN 1874'],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20]]);
 pat('pryce',[['trn',2,6,'Initial training · ground school'],['off',7,8],['trn',9,13,'Initial training · simulator'],['off',14,15],['trn',16,18,'135.293 checks']]);
 pat('holloway',[['rsv',2,4],['off',5],['trip',6,6,'TEB → MIA · 17:20 (cabin)',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00 (cabin)',{ref:'ORB-24104-2',to:'TEB'}],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20],['ptoq',23,27,'Vacation']]);
 pat('moreno',[['rsv',2,5],['off',6,7],['rsv',8,12],['offer',13,13,'OPF → TEB · tentative',{ref:'ORB-24117',to:'TEB'}],['off',14,15],['rsv',16,20]]);
})();
var REQ=[
 {id:'r1',c:'carver',type:'Time off',s:'2026-11-11',e:'2026-11-12',note:'Family event',sent:'Thu, Nov 5 · 18:20 UTC',st:'pending'},
 {id:'r2',c:'holloway',type:'Vacation',s:'2026-11-23',e:'2026-11-27',note:'Family holiday',sent:'Wed, Nov 4 · 09:12 UTC',st:'pending'},
 {id:'r3',c:'lindqvist',type:'Sick',s:'2026-11-07',e:'2026-11-07',note:'Reported in the crew app',sent:'Fri, Nov 6 · 07:10 UTC',st:'effective'},
 {id:'r4',c:'bennett',type:'Day off',s:'2026-11-10',e:'2026-11-10',note:'No reason given',sent:'Mon, Nov 2 · 14:03 UTC',st:'approved',by:'Peter Lindgren'},
 {id:'r5',c:'whitaker',type:'Vacation',s:'2026-11-23',e:'2026-11-25',note:'Thanksgiving',sent:'Fri, Oct 23 · 16:40 UTC',st:'approved',by:'Peter Lindgren'}
];
var DOCQ=[
 {id:'q1',c:'vasquez',t:'Medical',sub:'Class 1st · exam Nov 4, 2026',up:'Thu, Nov 5, 2026',exp:'Tue, Nov 30, 2027',basis:'Derived from exam date, class and age (14 CFR 61.23)',file:'Photo · 2.1 MB'},
 {id:'q2',c:'holloway',t:'FA training record',sub:'135.295 recurrent · completed Oct 30, 2026',up:'Wed, Nov 4, 2026',exp:'Sun, Oct 31, 2027',basis:'Validity period · 12 months from completion',file:'PDF · 310 KB'}
];
var TRV=[
 {id:'t1',c:'brooks',k:'Airline',det:'AA 2417 · DAL → BUR',when:'2026-11-06T13:05:00Z',why:'Positioning for ORB-24122',ref:'AA 2417 · conf QX7P2L'},
 {id:'t2',c:'brooks',k:'Hotel',det:'Hyatt Regency · Las Vegas · 1 night',when:'2026-11-06T21:30:00Z',why:'Rest after ORB-24122',ref:'Conf 88310472'},
 {id:'t3',c:'brooks',k:'Airline',det:'WN 1874 · LAS → DAL',when:'2026-11-07T15:10:00Z',why:'Return to base',ref:'WN 1874 · conf 9KD3FA'},
 {id:'t4',c:'hale',k:'Airline',det:'B6 624 · BUR → JFK',when:'2026-11-07T16:00:00Z',why:'Return after ORB-24118',ref:'B6 624 · conf HN4Z1Q',with:'vasquez'},
 {id:'t5',c:'whitaker',k:'Airline',det:'DL 1180 · HPN → LAX',when:'2026-11-10T12:30:00Z',why:'Return after positioning ORB-24105',ref:'DL 1180 · conf GG82LM',with:'lindqvist'}
];
var NOTE=[
 {id:'n1',subj:'N10QR cabin PA inoperative (MEL 23-31)',body:'Brief passengers by voice before taxi. Placard is in place. Maintenance plans the fix before Sun, Nov 15.',pri:true,ack:true,sent:'Thu, Nov 5 · 16:40 UTC',by:'Morgan Ellery',
  to:[['okafor','ack','17:02 UTC'],['carver','opened','18:15 UTC'],['moreno','delivered','16:41 UTC']]},
 {id:'n2',subj:'GOM revision 14: winter operations',body:'De-icing holdover tables and cold-weather altimeter corrections are updated. Read section 8.4 before your next duty.',pri:false,ack:true,sent:'Mon, Nov 2 · 10:00 UTC',by:'Peter Lindgren',
  to:[['hale','ack','Nov 2'],['vasquez','ack','Nov 2'],['okafor','ack','Nov 3'],['carver','ack','Nov 2'],['reyes','ack','Nov 3'],['bennett','ack','Nov 4'],['whitaker','ack','Nov 2'],['lindqvist','opened','Nov 5'],['brooks','ack','Nov 3'],['pryce','delivered','Nov 2']]}
];
var RULES={reg:[['Flight time in any 24 consecutive hours · one pilot','135.267(b)','8','h'],['Flight time in any 24 consecutive hours · two pilots','135.267(b)','10','h'],['Rest: 10 consecutive hours in the 24 h before planned completion','135.267(d)','10','h'],['Regularly assigned duty period, only under the 135.267(c) scheme','135.267(c)','14','h'],['Flight time in a calendar quarter','135.267(a)','500','h'],['Flight time in two consecutive quarters','135.267(a)','800','h'],['Flight time in a calendar year','135.267(a)','1,400','h'],['Rest periods of 24 consecutive hours per quarter','135.267(f)','13',''],['Extended rest after a beyond-control exceedance (≤ 30 / 30 to 60 / > 60 min over)','135.267(e)','11 / 12 / 16','h'],['Flight attendant scheduled duty period','135.273','14','h'],['Flight attendant rest after a duty period of 14 h or less','135.273','9','h']],
 co:[{t:'Duty period',v:14,u:'h',a:'Block release'},{t:'Flight time in 7 days',v:34,u:'h',a:'Block release'},{t:'Report before departure',v:45,u:'min',a:'Warn dispatch'}],fatigue:true,sic:'By aircraft type and seats (135.99)'};

var DAY=864e5,WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MOL=['January','February','March','April','May','June','July','August','September','October','November','December'];
var p2=function(n){return (n<10?'0':'')+n;};
var d2n=function(iso){return Date.parse(iso+'T00:00:00Z');},n2d=function(n){var d=new Date(n);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate());};
var addD=function(iso,k){return n2d(d2n(iso)+k*DAY);};
var dl=function(iso){var d=new Date(d2n(iso));return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var dshort=function(iso){var d=new Date(d2n(iso));return MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var range=function(s,e){return s===e?dl(s):(s.slice(0,7)===e.slice(0,7)?dl(s)+' – '+WD[new Date(d2n(e)).getUTCDay()]+', '+dshort(e):dl(s)+' – '+dl(e));};
var hm=function(t){var d=new Date(t);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var whenT=function(t){var iso=n2d(t);return (iso===TODAY?'Today':dl(iso))+' · '+hm(t)+' UTC';};
var num=function(n,d){return Number(n).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});};
var ini=function(n){return n.split(/\s+/).map(function(x){return x.charAt(0);}).join('').slice(0,2).toUpperCase();};
var first=function(c){return c.name.split(' ')[0];};
var by=function(id){return C.find(function(c){return c.id===id;});};
var pilot=function(c){return c.seat!=='FA';};
var st={dx:{},view:'roster',sel:null,tab:'today',filter:'all',q:'',cs:'2026-11-01',cm:'month',cg:'all',conf:false,mday:TODAY};
var snap=function(){return JSON.stringify({C:C,EV:EV,REQ:REQ,DOCQ:DOCQ,TRV:TRV,NOTE:NOTE,RULES:RULES});};
var restore=function(s){var o=JSON.parse(s);[['C',C],['EV',EV],['REQ',REQ],['DOCQ',DOCQ],['TRV',TRV],['NOTE',NOTE]].forEach(function(x){x[1].length=0;o[x[0]].forEach(function(y){x[1].push(y);});});Object.assign(RULES,o.RULES);render();};
var undoT=function(msg,k){toast(msg,{action:'Undo',onAction:function(){restore(k);}});};

/* ---------- rules ---------- */
function evOn(c,iso){return EV.filter(function(e){return e.c===c.id&&e.s<=iso&&e.e>=iso;});}
function isTrip(e){return e.k==='trip'||e.k==='offer';}
function conflictOn(c,iso){var l=evOn(c,iso);return l.some(function(e){return e.k==='trip';})&&l.some(function(e){return e.k==='off'||e.k==='pto'||e.k==='sick';});}
function conflicts(c){var out=[];for(var i=0;i<45;i++){var d=addD('2026-11-01',i);if(conflictOn(c,d))out.push(d);}return out;}
function stat(c){if(c.hold)return {k:'hold',t:'On hold',c:'accent'};
  if(c.avail==='inelig')return {k:'inelig',t:'Not eligible yet',c:'warn'};
  if(evOn(c,TODAY).some(function(e){return e.k==='sick';})||c.avail==='sick')return {k:'sick',t:c.sickKind==='Fatigued'?'Fatigued':'Sick',c:'alert'};
  if(c.avail==='block')return {k:'block',t:'Not cleared',c:'alert'};
  return {duty:{k:'duty',t:'On duty',c:'duty'},avail:{k:'avail',t:'Available',c:'ok'},rest:{k:'rest',t:'In rest',c:'mute'},off:{k:'off',t:'Day off',c:'mute'}}[c.avail]||{k:'avail',t:'Available',c:'ok'};}
function alertOf(c){return c.alert&&!c.alert.cleared?c.alert:null;}
function legal(c){var s=stat(c),a=alertOf(c);
  if(s.k==='inelig')return {c:'warn',t:'Not eligible for safety-sensitive duty',s:c.elig.filter(function(x){return x.on;}).length+' of '+c.elig.length+' on file. Can be listed and trained, never assigned.'};
  if(s.k==='hold')return {c:'accent',t:'On hold · cannot be assigned',s:c.hold.reason+'. Added by '+c.hold.by+'. The Crew App tells them to contact the Director of Operations.'};
  if(s.k==='sick')return {c:'alert',t:(c.sickKind||'Sick')+' · off assignment',s:'Reported '+(c.sickAt||'today')+'. It took effect at once; an approver reviews it afterward.'};
  if(s.k==='block')return {c:'alert',t:'Not cleared for release',s:c.issue.t};
  if(a&&a.lvl==='action')return {c:'alert',t:a.t,s:a.s};
  if(a)return {c:'warn',t:a.t,s:a.s};
  return {c:'ok',t:pilot(c)?'Legal under 135.267':'Legal under 135.273',s:pilot(c)?'Flight time in 24 h, the rest look-back and the cumulative caps all pass.':'Scheduled duty and rest pass for cabin crew.'};}
function rank(c){var a=alertOf(c),s=stat(c);if(a&&a.lvl==='action')return 0;if(s.k==='block'||s.k==='sick')return 1;if(a)return 2;if(c.issue)return 3;return {duty:4,avail:5,rest:6,hold:7,off:8,inelig:9}[s.k]||5;}
function pend(){return REQ.filter(function(r){return r.st==='pending';}).length+DOCQ.length;}
function dueDocs(){var o=[];C.forEach(function(c){(c.docs||[]).forEach(function(d){if(d.st==='due')o.push({c:c,d:d});});});return o;}
var FIL=[['all','All',''],['action','Action','alert',function(c){return rank(c)<=1;}],['watch','Watch','warn',function(c){return rank(c)===2||rank(c)===3||stat(c).k==='inelig';}],
 ['duty','On duty','accent',function(c){return stat(c).k==='duty';}],['avail','Available','ok',function(c){return stat(c).k==='avail';}],['rest','Rest and off','',function(c){var k=stat(c).k;return k==='rest'||k==='off'||k==='hold';}]];
function visible(){var f=FIL.find(function(x){return x[0]===st.filter;}),q=st.q.trim().toLowerCase();
  return C.filter(function(c){return (!f[3]||f[3](c))&&(!q||(c.name+' '+c.role+' '+c.seat+' '+c.base+' '+(c.types||[]).join(' ')).toLowerCase().indexOf(q)>-1);})
   .sort(function(a,b){return rank(a)-rank(b)||a.name.localeCompare(b.name);});}

/* ---------- shared bits ---------- */
function av(c,cls){var s=stat(c);return '<span class="cav '+(cls||'')+'" aria-hidden="true">'+ini(c.name)+'<i class="'+s.c+'"></i></span>';}
function seat(c){return '<span class="cseat">'+c.seat+'</span>';}
function pill(t,c,lg){return '<span class="fpill '+(c||'')+(lg?' lg':'')+'">'+esc(t)+'</span>';}
function tag(t){return '<span class="ctag">'+esc(t)+'</span>';}
function dx(id,title,summary,body,def,cls){return '<div class="fcard'+(cls?' '+cls:'')+'"><h3>'+title+(summary&&/fpill/.test(summary)?summary:'')+'</h3>'+body+'</div>';}
function stats(list){return '<div class="cstats">'+list.map(function(s){return '<div class="'+(s[3]||'')+'"><span>'+s[0]+'</span><b>'+s[1]+'</b>'+(s[2]?'<small>'+s[2]+'</small>':'')+'</div>';}).join('')+'</div>';}
function row(c){var s=stat(c),a=alertOf(c),line=a?{c:a.lvl==='action'?'alert':'warn',t:a.t}:(c.issue?c.issue:null);
  return '<button class="fxr cxr'+(c.id===st.sel?' sel':'')+'" data-cid="'+c.id+'" aria-current="'+(c.id===st.sel)+'">'+av(c)+'<span class="frb"><span class="t"><b>'+esc(c.name)+'</b><span class="csub">'+c.seat+' · '+c.base+'</span>'+pill(s.t,s.c)+'</span>'
   +(line?'<span class="i '+line.c+'">'+ic('warn',12,2.4)+'<span>'+esc(line.t)+'</span></span>':'<span class="l">'+esc(c.now||c.role)+'</span>')+'</span><span class="chev">'+ic('chev',16,2)+'</span></button>';}
function li(icn,cls,b,small,right){return '<div class="fli"><span class="ic '+(cls||'')+'">'+ic(icn,15)+'</span><span class="b"><b>'+b+'</b>'+(small?'<small>'+small+'</small>':'')+'</span>'+(right?'<span class="r">'+right+'</span>':'')+'</div>';}
function empty(t,s){return '<div class="fempty"><b>'+t+'</b><span>'+s+'</span></div>';}
var CODE={trip:['','Trip'],offer:['','Offered'],rsv:['RSV','Reserve'],rest:['REST','Rest day'],off:['OFF','Day off'],pto:['PTO','Approved time off'],ptoq:['PTO?','Time off requested'],sick:['SICK','Sick or fatigued'],trn:['TRN','Training'],gd:['GND','Ground duty'],dh:['DH','Positioning travel']};
function chip(e,small){if(isTrip(e))return '<span class="cch '+e.k+(e.held?' held':'')+'" title="'+esc(e.t+(e.ref?' · '+e.ref:''))+'">'+ic('plane',small?10:11,2)+esc(e.to||'')+'</span>';
  return '<span class="cch '+e.k+'" title="'+esc(CODE[e.k][1]+(e.t?' · '+e.t:''))+'">'+CODE[e.k][0]+'</span>';}
function dayMain(l){var o=['trip','sick','offer','pto','ptoq','off','trn','gd','dh','rest','rsv'];return l.slice().sort(function(a,b){return o.indexOf(a.k)-o.indexOf(b.k);});}
function evText(e){if(isTrip(e))return (e.k==='offer'?'Offered · ':'')+e.t+(e.ref?' · '+e.ref:'')+(e.held?' · release held':'');var s=CODE[e.k][1];return s+(e.t&&e.t!==s?' · '+e.t:'')+(e.approved?' · approved by '+e.approved:'');}

/* ---------- header ---------- */
var VIEWS=[['roster','Roster'],['cal','Duty calendar'],['appr','Approvals'],['travel','Travel'],['notes','Notices']];
function renderViews(){one('[data-cviews]',root).innerHTML=VIEWS.map(function(v){var b=v[0]==='appr'?pend():0;return '<button role="tab" data-cv="'+v[0]+'" aria-selected="'+(st.view===v[0])+'">'+v[1]+(b?' <b>'+b+'</b>':'')+'</button>';}).join('');
  var fs=one('[data-cfslot]',root);if(fs){if(st.view==='roster'){var fo=FIL.map(function(f){var n=f[3]?C.filter(f[3]).length:C.length;return '<option value="'+f[0]+'"'+(st.filter===f[0]?' selected':'')+'>'+(f[0]==='all'?'All crew':f[1])+' · '+n+'</option>';}).join('');fs.innerHTML='<label class="cfsel">'+ic('filter',15)+'<select data-cfsel aria-label="Show crew">'+fo+'</select>'+ic('chev',14,2)+'</label>';fs.hidden=false;}else{fs.innerHTML='';fs.hidden=true;}}
  var tb=one('[data-cviews]',root),sel=one('[aria-selected="true"]',tb);if(sel&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=Math.max(0,sel.offsetLeft-(tb.clientWidth-sel.offsetWidth)/2);
  var sw=one('[data-csw]',root);sw.hidden=!(st.view==='roster'||(st.view==='cal'&&!PHONE.matches));}

/* ---------- roster ---------- */
function rosterHtml(){var v=visible(),opts=FIL.map(function(f){var n=f[3]?C.filter(f[3]).length:C.length;return '<option value="'+f[0]+'"'+(st.filter===f[0]?' selected':'')+'>'+(f[0]==='all'?'All crew':f[1])+' · '+n+'</option>';}).join('');
  var list='';
  if(!v.length)list=empty('No crew match',st.q?'Nothing matches “'+esc(st.q)+'”. Try a name, base, type or role.':'No crew in this filter.');
  else if(st.filter==='all'&&!st.q){[['act','Needs action',function(c){return rank(c)<=1;},true],['watch','Watch',function(c){var r=rank(c);return r===2||r===3;},true],['rest','Cleared and legal',function(c){return rank(c)>3;},false]].forEach(function(x){var l=v.filter(x[2]);if(!l.length)return;
      var k='grp-'+x[0],o=st.dx[k]!==undefined?st.dx[k]:x[3];
      list+='<details class="cgrp2" data-dx="'+k+'"'+(o?' open':'')+'><summary class="cgh"><span>'+x[1]+'</span><span class="cgn '+(x[0]==='act'?'alert':(x[0]==='watch'?'warn':''))+'">'+l.length+'</span>'+(x[0]==='rest'?'<span class="cgs">'+l.map(function(c){return c.name.split(' ')[0];}).slice(0,4).join(', ')+(l.length>4?' and '+(l.length-4)+' more':'')+'</span>':'')+'<i class="dxc" aria-hidden="true"></i></summary>'+l.map(row).join('')+'</details>';});}
  else list=v.map(row).join('');
  st.fopts=opts;return '<div class="flist clist"><div class="fls" data-cls>'+list+'</div></div>';}
function detHead(c){var s=stat(c),lg=legal(c);
  return '<div class="fapp"><button class="back" data-cback aria-label="Back to Crew">'+ic('left',20,2.2)+'Crew</button><span class="sp"></span><button class="mib" data-cmorec aria-label="Actions for '+esc(c.name)+'">'+ic('more',20,2.4)+'</button></div>'
   +'<div class="fdh cdh">'+av(c,'lg')+'<span class="tt"><h2>'+esc(c.name)+' '+pill(s.t,s.c,true)+'</h2><p>'+esc(c.role)+' · '+c.seat+' · base '+c.base+'</p></span>'
   +'<span class="acts"><button class="cta-soft sm" data-cmsg1>'+ic('email',14)+'Message</button><button class="mib" data-cmorec aria-haspopup="menu" aria-expanded="false" aria-label="More actions">'+ic('more',20,2.4)+'</button>'+menuHtml(c)+'</span></div>'
   +'<div class="cqa" role="group" aria-label="Quick actions"><button data-cmsg1>'+ic('email',20)+'<span>Message</span></button><button data-cchat>'+ic('chat',20)+'<span>Chat</span></button><button data-cev1>'+ic('cal',20)+'<span>Event</span></button></div>'
   +'<div class="clegal '+lg.c+'"><span class="ci">'+ic(lg.c==='ok'?'ok':(lg.c==='accent'?'hold':'warn'),15,2.2)+'</span><span><b>'+esc(lg.t)+'</b><small>'+esc(lg.s)+'</small></span>'+(alertOf(c)&&alertOf(c).ref?'<button class="mlink" data-csched>Schedule '+ic('arrow',13,2)+'</button>':'')+'</div>'
   +'<div class="ftabs ctabs" role="tablist">'+TABS(c).map(function(t){return '<button role="tab" data-ctab="'+t[0]+'" aria-selected="'+(st.tab===t[0])+'">'+t[1]+(t[2]?' <b>'+t[2]+'</b>':'')+'</button>';}).join('')+'</div><div class="fdiv"></div>';}
function TABS(c){var dq=DOCQ.filter(function(q){return q.c===c.id;}).length+(c.docs||[]).filter(function(d){return d.st!=='ok';}).length;
  var qb=(c.elig?c.elig.filter(function(x){return !x.on;}).length:0)+(c.quals||[]).filter(function(q){return q.st==='no';}).length+(c.rec||[]).filter(function(r){return r.nightLapsed;}).length;
  return [['today','Today'],['limits',pilot(c)?'Limits':'Duty and rest'],['quals','Qualifications',qb],['docs','Documents',dq],['sched','Schedule']];}
function actions(c){return [['msg','email','Message '+first(c)],['chat','chat','Open chat in Messages'],['event','cal','Add calendar event'],['travel','plane','Book travel'],['sick','sick','Report sick or fatigued'],
  pilot(c)?['log','download','Download logbook (CSV)']:null,['monthly','doc','Monthly records'],['app','app','Crew App account'],c.hold?['relhold','hold','Release hold']:['hold','hold','Put on hold','dng']].filter(Boolean);}
function menuHtml(c){return '<div class="fmenu" data-cmenu role="menu" hidden>'+actions(c).map(function(x){return (x[3]?'<hr>':'')+'<button class="mi'+(x[3]?' dng':'')+'" role="menuitem" data-ca="'+x[0]+'">'+ic(x[1])+x[2]+'</button>';}).join('')+'</div>';}

function ring(v,max,lab){var r=34,cf=2*Math.PI*r,p=Math.max(0,Math.min(1,v/max));return '<div class="cring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="'+r+'" class="tr"/><circle cx="40" cy="40" r="'+r+'" class="fg" stroke-dasharray="'+(cf*p)+' '+cf+'" transform="rotate(-90 40 40)"/></svg><span><b>'+lab+'</b><small>of '+max+' h</small></span></div>';}
function kv(rows){return '<div class="ckv">'+rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+r[1]+(r[2]?'<small>'+r[2]+'</small>':'')+'</b></div>';}).join('')+'</div>';}
function tabToday(c){var d=c.duty,a=alertOf(c),h='';
  if(c.elig&&stat(c).k==='inelig')h+=eligCard(c);
  if(d){var ftTot=(d.ft||0)+(d.ftPlan||0),over=d.rel>RULES.co[0].v,fa=!pilot(c)||d.fa;
    var more=kv([pilot(c)&&!fa?['Flight time · 24 h',num(ftTot,1)+' of 10 h',num(d.ft,1)+' h flown + '+num(d.ftPlan,1)+' h planned · 135.267(b)']:null,
       ['Rest must start by',esc(d.finish),''],['Available from',esc(d.from),''],['Fit for duty',esc(d.fit),''],['Crew app',esc(d.app),'Duty figures current on device']].filter(Boolean));
    h+='<div class="fcard full"><h3>Duty today'+(a&&a.val?'<span class="fpill '+(a.lvl==='action'?'alert':'warn')+'">'+esc(a.val)+'</span>':'')+'</h3>'
     +stats([['Duty now',d.on?num(d.now,1)+' h':'—',d.on?'of '+RULES.co[0].v+' h · since '+d.report:(d.report&&d.report!=='—'?'Reports '+d.report+' UTC':'No duty today')],
       ['At release',d.rel?num(d.rel,1)+' h':'—',d.relAt?d.relAt+' UTC':'',over?'alert':''],['Last rest',num(d.rest,1)+' h',pilot(c)?'10 h needed':'9 h needed']])
     +more+'</div>';}
  var nx=EV.filter(function(e){return e.c===c.id&&e.e>=TODAY&&e.k!=='rsv'&&e.k!=='rest';}).sort(function(x,y){return x.s<y.s?-1:1;});
  h+='<div class="fcard"><h3>Next up<button class="mlink" data-ctab="sched">Schedule '+ic('arrow',13,2)+'</button></h3>'+(nx.length?'<div class="flistx">'+nx.slice(0,3).map(function(e){return li(isTrip(e)||e.k==='dh'?'plane':(e.k==='trn'?'book':'cal'),e.held?'warn':(e.k==='sick'?'alert':(isTrip(e)?'accent':'')),esc(evText(e)),e.s===TODAY?'Today':range(e.s,e.e));}).join('')+'</div>':'<p>Nothing on the roster yet.</p>')+'</div>';
  h+=dx('contact','Contact',esc(c.mobile),kv([['Email','<a class="clink" href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a>'],['Mobile','<a class="clink" href="tel:'+esc(c.mobile.replace(/\s/g,''))+'">'+esc(c.mobile)+'</a>'],['Base',c.base],['Crew app',c.app?'Account active':'No account yet']]),false);
  return '<div class="fgrid">'+h+'</div>';}
function bar(lab,t,v,max){var p=Math.min(100,v/max*100),cls=p>=90?'alert':(p>=75?'warn':'');return '<div class="cbar"><div class="h"><span>'+lab+' '+tag(t)+'</span><b>'+num(v,1)+' h <small>of '+num(max)+' h</small></b></div><div class="tk"><i class="'+cls+'" style="width:'+Math.max(1.5,p)+'%"></i></div></div>';}
function tabLimits(c){var h='';
  if(pilot(c)){var cp=c.caps||{q:0,q2:0,y:0},out=(c.outside||[]).reduce(function(s,x){return s+x.h;},0);
    h+='<div class="fcard full"><h3>Cumulative caps · 135.267(a)<span class="fpill ok">Within</span></h3>'+bar('This quarter · Q4 2026','135.267(a)(1)',cp.q+out,500)+bar('Two consecutive quarters','135.267(a)(2)',cp.q2+out,800)+bar('Calendar year 2026','135.267(a)(3)',cp.y+out,1400)
     +'<p class="cdim2">Block time, OUT to IN (14 CFR 1.1), including declared outside flying. Warned at 90%.</p></div>';
    h+=dx('gom','Company policy · GOM',num(c.d7||0,1)+' of '+RULES.co[1].v+' h in 7 days',kv([['Duty period today',c.duty&&c.duty.on?num(c.duty.now,1)+' of '+RULES.co[0].v+' h':'0.0 of '+RULES.co[0].v+' h',RULES.co[0].a],['Flight time in 7 days',num(c.d7||0,1)+' of '+RULES.co[1].v+' h',RULES.co[1].a],['Report before departure',RULES.co[2].v+' min',RULES.co[2].a]]),false);
    h+=dx('restq','Rest periods this quarter',c.restq==null?'—':c.restq+' of 13',stats([['24 h rest periods',c.restq==null?'—':c.restq+' of 13','135.267(f)'],['Days off in Q4',c.offq==null?'—':String(c.offq),'Oct 1 to today']]),false);
    h+=dx('scheme','Flight time scheme','135.267(b) and (d)','<p>8 h one pilot / 10 h two pilots in any 24 consecutive hours, with 10 consecutive hours of rest in the 24 h before planned completion. Operator setting.</p><div><button class="cta-soft sm" data-crules>Duty limit rules</button></div>',false);
    h+=dx('outside','Outside flying',(c.outside||[]).length?num(out,1)+' h declared':'None declared',((c.outside||[]).length?'<div class="flistx">'+c.outside.map(function(o){return li('plane','',esc(o.op)+' · '+num(o.h,1)+' h',esc(dl(o.d))+' · counts in the 135.267(a) totals');}).join('')+'</div>':'<p>Flying for other operators counts in the 135.267(a) totals.</p>')+'<div><button class="cta-soft sm" data-cout>'+ic('plus',13,2.2)+'Declare outside flying</button></div>',false);
    h+=dx('exc','Beyond-control exceedance · 135.267(e)',(c.exc||[]).length?c.exc.length+' recorded':'None recorded',((c.exc||[]).length?'<div class="flistx">'+c.exc.map(function(x){return li('clock','warn','Exceeded by '+x.m+' · '+esc(dl(x.d)),'Extended rest of '+x.r+' h before the next duty.');}).join('')+'</div>':'<p>When circumstances beyond the crew’s control extend a duty period, record it here. ORBY adds the extended rest (11, 12 or 16 h) before the next release.</p>')+'<div><button class="cta-soft sm" data-cexc>Record exceedance</button></div>',false);
  }else{var d=c.duty||{};
    h+='<div class="fcard full"><h3>Cabin crew · 135.273</h3>'+stats([['Scheduled duty today',d.rel?num(d.rel,1)+' h':'—',d.report&&d.report!=='—'?'of 14 h · reports '+d.report:'No duty today'],['Rest before duty',num(d.rest||0,1)+' h','9 h needed'],['Days off in Q4',c.offq==null?'—':String(c.offq),'Oct 1 to today']])+'<p class="cdim2">Positioning and crew travel count as duty, never as rest.</p></div>';}
  return '<div class="fgrid">'+h+'</div>';}
function eligCard(c){var n=c.elig.filter(function(x){return x.on;}).length;
  return '<div class="fcard full"><h3>Eligibility for safety-sensitive duty<span class="fpill '+(n===c.elig.length?'ok':'warn')+'">'+n+' of '+c.elig.length+' on file</span></h3>'
   +(n<c.elig.length?'<div class="fnote warn"><span><b>Not eligible for safety-sensitive duty.</b> Can be listed and trained, never assigned, until every item below is on file.</span></div>':'')
   +'<div class="flistx">'+c.elig.map(function(x,i){return li(x.on?'ok':'clock',x.on?'ok':'warn',esc(x.t),x.on?'On file':(x.s?esc(x.s):'Not on file yet'),x.on?'<span class="fpill ok">On file</span>':'<button class="cta-soft sm" data-celig="'+i+'">Mark on file</button>');}).join('')+'</div></div>';}
function tabQuals(c){var h='';
  if(c.elig)h+=eligCard(c);
  var qb=(c.quals||[]).filter(function(q){return q.st!=='ok';}).length;
  h+=dx('quals','Qualifications',qb?pill(qb+' to clear',qb&&(c.quals||[]).some(function(q){return q.st==='no';})?'alert':'warn'):pill('All on file','ok'),'<div class="flistx">'+(c.quals||[]).map(function(q){return li(q.st==='ok'?'shield':'warn',q.st==='ok'?'ok':(q.st==='no'?'alert':'warn'),esc(q.t),esc(q.s),pill(q.p,q.st==='ok'?'ok':(q.st==='no'?'alert':'warn')));}).join('')+'</div><p class="cdim2">'+(pilot(c)?'Type ratings don’t expire; the checks in type do. '+(c.types&&c.types.length?'Types: '+esc(c.types.join(', '))+'.':''):'Cabin crew qualify under 135.295 for each aircraft type they serve.')+'</p>',true,'full');
  if(pilot(c)&&c.rec){var lapsed=c.rec.some(function(r){return r.nightLapsed;});
    h+=dx('rec','Recency · 135.247',!c.rec.length?'Nothing logged yet':(lapsed?pill('Day only','warn'):pill('Current','ok')),(c.rec.length?'<div class="flistx">'+c.rec.map(function(r){var nOk=!r.nightLapsed;
      return li('clock',nOk?'ok':'warn',esc(r.type),'Day '+r.day[0]+'/'+r.day[1]+' · night '+r.night[0]+'/'+r.night[1]+' takeoffs/landings in 90 days<br>'+(nOk?'Current until '+esc(r.lapse):'Night lapsed '+esc(r.lapse)),nOk?pill('Current','ok'):pill('No night legs','warn'));}).join('')+'</div>':'<p>No takeoffs or landings logged with ORBY yet.</p>')
     +'<div class="crow"><span><b>Current from flying outside ORBY</b><small>Set this when the pilot’s last 3 takeoffs and landings were flown outside ORBY.</small></span><button class="ftog" role="switch" data-crec aria-checked="'+(!!c.ext247)+'" aria-label="Current on takeoffs and landings flown outside ORBY"></button></div>',lapsed);
    var e=c.exp;h+=dx('exp','Flight experience',num(e.total)+' h total',stats([['Total time',num(e.total)+' h','PIC '+num(e.pic)+' h'],[c.types&&c.types[0]?esc(c.types[0]):'Main type',num(e.type)+' h','In type'],['Last 90 days',num(e.l90,1)+' h',e.ldg+' landings']])+'<div><button class="cta-soft sm" data-clog>'+ic('download',13,2)+'Download logbook</button></div>',false);}
  h+=dx('train','Training and sign-offs',(c.train||[]).length+' record'+((c.train||[]).length===1?'':'s'),'<div class="flistx">'+(c.train||[]).map(function(t){return li('book','',esc(t.t),esc(t.d)+' · '+esc(t.by));}).join('')+'</div><div><button class="cta-soft sm" data-ctrain>'+ic('plus',13,2.2)+'Log training</button></div>',false,pilot(c)?'':'full');
  return '<div class="fgrid">'+h+'</div>';}
function docPill(d){return d.st==='ok'?pill('Verified','ok'):(d.st==='due'?pill('Expires '+d.exp.replace(/^\w+, /,''),'warn'):(d.st==='wait'?pill('Waiting for your check','accent'):pill('Not on file','mute')));}
function tabDocs(c){var q=DOCQ.filter(function(x){return x.c===c.id;});
  return '<div class="fgrid">'+(q.length?'<div class="fcard full"><h3>Uploaded in the crew app<span class="fpill accent">'+q.length+' to check</span></h3><div class="flistx">'+q.map(qRow).join('')+'</div></div>':'')
   +'<div class="fcard full"><h3>Documents<button class="mlink" data-cadddoc>'+ic('upload',13,2)+'Add</button></h3><div class="flistx">'+(c.docs||[]).map(function(d){return li('doc',d.st==='ok'?'':(d.st==='due'?'warn':'alert'),esc(d.t),d.st==='missing'?'Not on file':(d.exp?'Expires '+esc(d.exp):'Does not expire'),docPill(d)+(d.st!=='ok'?'<button class="mlink" data-cadddoc="'+esc(d.t)+'">Upload</button>':''));}).join('')+'</div><p class="cdim2">Expiry comes from each document type’s rule. <button class="mlink inl" data-cexp>Expiry rules</button></p></div></div>';}
function qRow(q){var c=by(q.c);return '<div class="fli cq"><span class="ic accent">'+ic('doc',15)+'</span><span class="b"><b>'+esc(c.name)+' · '+esc(q.t)+'</b><small>'+esc(q.sub)+' · expires '+esc(q.exp)+'</small><small>Uploaded '+esc(q.up)+' · '+esc(q.file)+' · scanned, no malware found</small></span><span class="r"><button class="mlink" data-qopen="'+q.id+'">Open</button><button class="cta-soft sm" data-qrej="'+q.id+'">Reject</button><button class="cta sm" data-qver="'+q.id+'">Verify</button></span></div>';}
function strip(c,n){var h='';for(var i=0;i<n;i++){var d=addD(TODAY,i),l=dayMain(evOn(c,d)),cf=conflictOn(c,d),dd=new Date(d2n(d));
    h+='<button class="csd'+(d>PUB?' unpub':'')+(cf?' conf':'')+(i===0?' today':'')+'" data-cday="'+d+'" data-cfor="'+c.id+'" aria-label="'+dl(d)+': '+esc(l.length?l.map(evText).join(', '):(d>PUB?'Not published':'Nothing scheduled'))+'"><small>'+WD[dd.getUTCDay()].charAt(0)+'</small><b>'+dd.getUTCDate()+'</b>'+(l.length?chip(l[0],true):'<span class="cch none"></span>')+'</button>';}
  return '<div class="cstrip">'+h+'</div>';}
function tabSched(c){var up=EV.filter(function(e){return e.c===c.id&&e.e>=TODAY&&isTrip(e);}).sort(function(x,y){return x.s<y.s?-1:1;});
  var to=REQ.filter(function(r){return r.c===c.id;}),tv=TRV.filter(function(t){return t.c===c.id||t.with===c.id;}),cf=conflicts(c);
  return '<div class="fgrid"><div class="fcard full"><h3>Next 14 days<button class="mlink" data-ccal="'+c.id+'">Calendar '+ic('arrow',13,2)+'</button></h3>'+strip(c,14)
   +(cf.length?'<div class="fnote alert"><span><b>Conflict on '+cf.map(dl).join(', ')+'.</b> A day off, time off or sick day falls on a day with a trip. Reassign the trip on the Schedule.</span></div>':'')+'</div>'
   +'<div class="fcard"><h3>Assignments<button class="mlink" data-csched>Schedule '+ic('arrow',13,2)+'</button></h3>'+(up.length?'<div class="flistx">'+up.map(function(e){return li('plane',e.held?'warn':'accent',esc(e.t),(e.s===TODAY?'Today':dl(e.s))+' · '+esc(e.ref||'')+(e.k==='offer'?' · offered':'')+(e.held?' · release held':''));}).join('')+'</div>':'<p>'+(stat(c).k==='inelig'?'Not offered any trips until eligible.':'No trips offered.')+'</p>')+'</div>'
   +dx('tot','Time off and travel',(to.length+tv.length)?(to.length+tv.length)+' item'+((to.length+tv.length)===1?'':'s'):'Nothing booked',(to.length||tv.length?'<div class="flistx">'+to.map(function(r){return li(r.type==='Sick'||r.type==='Fatigued'?'sick':'cal',r.st==='pending'?'accent':(r.type==='Sick'||r.type==='Fatigued'?'alert':''),esc(r.type)+' · '+range(r.s,r.e),esc(r.note),reqPill(r));}).join('')+tv.map(function(t){return li(t.k==='Hotel'?'hotel':(t.k==='Ground transport'?'car':'plane'),'',esc(t.det),whenT(Date.parse(t.when))+' · '+esc(t.why));}).join('')+'</div>':'<p>Nothing requested or booked.</p>'),to.some(function(r){return r.st==='pending';}))+'</div>';}
function reqPill(r){return r.st==='pending'?pill('Waiting for approval','accent'):(r.st==='approved'?pill('Approved','ok'):(r.st==='declined'?pill('Declined','mute'):pill('In effect','alert')));}
function detailHtml(){var c=by(st.sel);if(!c)return '<div class="fdet cdet">'+empty('Select a crew member','Duty, legality, qualifications, documents and schedule, one person at a time.')+'</div>';
  var tabs=TABS(c).map(function(t){return t[0];});if(tabs.indexOf(st.tab)<0)st.tab='today';
  var body=st.tab==='limits'?tabLimits(c):(st.tab==='quals'?tabQuals(c):(st.tab==='docs'?tabDocs(c):(st.tab==='sched'?tabSched(c):tabToday(c))));
  var an=st.anim;st.anim=false;return '<div class="fdet cdet'+(an?' anim':'')+'" data-cdet>'+detHead(c)+'<div class="fdb" data-cdb>'+body+'</div></div>';}

/* ---------- calendar ---------- */
function calDays(){var n=st.cm==='month'?new Date(Date.UTC(+st.cs.slice(0,4),+st.cs.slice(5,7),0)).getUTCDate():(st.cm==='2w'?14:7),o=[];for(var i=0;i<n;i++)o.push(addD(st.cs,i));return o;}
function calCrew(){var q=st.q.trim().toLowerCase();return C.filter(function(c){if(st.cg==='pilots'&&!pilot(c))return false;if(st.cg==='cabin'&&pilot(c))return false;if(st.cg==='avail'&&stat(c).k!=='avail')return false;
  if(st.conf&&!conflicts(c).length)return false;return !q||(c.name+' '+c.base+' '+c.role).toLowerCase().indexOf(q)>-1;}).sort(function(a,b){return (pilot(b)-pilot(a))||(a.seat==='PIC'?0:1)-(b.seat==='PIC'?0:1)||a.name.localeCompare(b.name);});}
function calLabel(){var d=calDays(),a=new Date(d2n(d[0]));if(st.cm==='month')return MOL[a.getUTCMonth()]+' '+a.getUTCFullYear();return dshort(d[0])+' – '+dshort(d[d.length-1])+', '+d[d.length-1].slice(0,4);}
function calBar(){return '<div class="ccbar"><div class="cnav"><button class="ib" data-cmv="-1" aria-label="Previous">'+ic('left',18,2)+'</button><b data-clabel>'+calLabel()+'</b><button class="ib" data-cmv="1" aria-label="Next">'+ic('right',18,2)+'</button><button class="mlink" data-ctoday>Today</button></div>'
   +'<span class="sp"></span><label class="cfsel sm"><select data-cgsel aria-label="Show">'+[['all','Everyone'],['pilots','Pilots'],['cabin','Cabin'],['avail','Available']].map(function(g){return '<option value="'+g[0]+'"'+(st.cg===g[0]?' selected':'')+'>'+g[1]+'</option>';}).join('')+'</select>'+ic('chev',14,2)+'</label>'
   +'<select class="csel" data-cmode aria-label="Calendar range"><option value="month"'+(st.cm==='month'?' selected':'')+'>Month</option><option value="2w"'+(st.cm==='2w'?' selected':'')+'>2 weeks</option><option value="week"'+(st.cm==='week'?' selected':'')+'>Week</option></select>'
   +'<button type="button" class="ctoggle" data-cconf aria-pressed="'+st.conf+'"><i></i>Conflicts</button><button class="cta sm" data-cevent>'+ic('plus',14,2.2)+'Event</button></div>';}
function legend(){var o=st.dx.legend;return '<details class="clegw" data-dx="legend"'+(o?' open':'')+'><summary>Legend<span class="cutc">Times in UTC · hatched days are not published</span><i class="dxc" aria-hidden="true"></i></summary><div class="clegend">'+['rsv','rest','off','pto','ptoq','sick','trn','gd','dh'].map(function(k){return '<span><span class="cch '+k+'">'+CODE[k][0]+'</span>'+CODE[k][1]+'</span>';}).join('')+'<span><span class="cch trip">'+ic('plane',11,2)+'MIA</span>Trip · arrival</span><span><span class="cch trip held">'+ic('plane',11,2)+'TEB</span>Release held</span><span><span class="cch offer">'+ic('plane',11,2)+'TEB</span>Offered</span><span><span class="cch confx"></span>Conflict</span><span><span class="cch unp"></span>Not published</span></div></details>';}
function calGrid(){var days=calDays(),cr=calCrew(),wide=st.cm!=='month';
  var hd='<tr><th class="cn" scope="col">Crew · '+cr.length+'</th><th class="co" scope="col" title="Days off this quarter">Off Q4</th>'+days.map(function(d){var x=new Date(d2n(d)),we=x.getUTCDay()%6===0;return '<th scope="col" class="'+(we?'we':'')+(d===TODAY?' td':'')+'"><b>'+x.getUTCDate()+'</b><small>'+WD[x.getUTCDay()]+'</small></th>';}).join('')+'</tr>';
  var bd=cr.map(function(c){var s=stat(c);return '<tr><th scope="row" class="cn"><button class="cnm" data-cid="'+c.id+'" data-cgo="1">'+av(c,'sm')+'<span><b>'+esc(c.name)+'</b><small>'+seat(c)+c.base+' · <em class="'+s.c+'">'+s.t+'</em></small></span></button></th><td class="co">'+(c.offq==null?'—':c.offq)+'</td>'
    +days.map(function(d){var l=dayMain(evOn(c,d)),x=new Date(d2n(d)),we=x.getUTCDay()%6===0,cf=conflictOn(c,d);
      return '<td class="'+(we?'we':'')+(d===TODAY?' td':'')+(d>PUB?' unp':'')+(cf?' conf':'')+'"><button class="ccell" data-cday="'+d+'" data-cfor="'+c.id+'" aria-label="'+esc(c.name)+', '+dl(d)+': '+esc(l.length?l.map(evText).join(', '):(d>PUB?'not published':'nothing scheduled'))+'">'+(l.length?chip(l[0])+(wide&&l[1]?chip(l[1]):'')+(l.length>(wide?2:1)?'<i class="cmore">+'+(l.length-(wide?2:1))+'</i>':''):'')+'</button></td>';}).join('')+'</tr>';}).join('');
  return '<div class="ccal'+(wide?' wide':'')+'"><table class="cgrid"><thead>'+hd+'</thead><tbody>'+(bd||'<tr><td colspan="'+(days.length+2)+'">'+empty('No crew match','Change the filter or the search.')+'</td></tr>')+'</tbody></table></div>';}
function weekOf(iso){var d=new Date(d2n(iso)),k=(d.getUTCDay()+6)%7;return addD(iso,-k);}
function agenda(){var ws=weekOf(st.mday),h='<div class="cweek"><button class="ib" data-cwk="-7" aria-label="Previous week">'+ic('left',18,2)+'</button><div class="cwd">';
  for(var i=0;i<7;i++){var d=addD(ws,i),x=new Date(d2n(d)),has=C.some(function(c){return conflictOn(c,d);});h+='<button data-cmd="'+d+'" aria-pressed="'+(d===st.mday)+'" class="'+(d===TODAY?'today':'')+(d>PUB?' unp':'')+'"><small>'+WD[x.getUTCDay()].charAt(0)+'</small><b>'+x.getUTCDate()+'</b>'+(has?'<i></i>':'')+'</button>';}
  h+='</div><button class="ib" data-cwk="7" aria-label="Next week">'+ic('right',18,2)+'</button></div>';
  var cr=calCrew(),d=st.mday;h+='<div class="cagh"><b>'+(d===TODAY?'Today · ':'')+dl(d)+'</b>'+(d>PUB?'<span class="fpill mute">Not published</span>':'')+'</div>';
  var grp={work:[],free:[],off:[]};cr.forEach(function(c){var l=dayMain(evOn(c,d));var k=!l.length||l[0].k==='rsv'?'free':(['off','pto','ptoq','sick','rest'].indexOf(l[0].k)>-1?'off':'work');grp[k].push([c,l]);});
  [['work','Flying, training and duty'],['free','Reserve and unassigned'],['off','Off, rest and time off']].forEach(function(g){if(!grp[g[0]].length)return;h+='<div class="cgh">'+g[1]+' <span>'+grp[g[0]].length+'</span></div><div class="cagl">'+grp[g[0]].map(function(x){var c=x[0],l=x[1],cf=conflictOn(c,d);
      return '<button class="cagr'+(cf?' conf':'')+'" data-cday="'+d+'" data-cfor="'+c.id+'">'+av(c,'sm')+'<span class="b"><b>'+esc(c.name)+' '+seat(c)+'</b><small>'+(l.length?esc(l.map(evText).join(' · ')):(d>PUB?'Not published':'Nothing scheduled'))+'</small>'+(cf?'<em>'+ic('warn',11,2.4)+'Conflict · reassign the trip</em>':'')+'</span>'+(l.length?chip(l[0]):'')+'</button>';}).join('')+'</div>';});
  return h;}
function calHtml(){return '<div class="cpanel ccalp">'+calBar()+(PHONE.matches?agenda():calGrid()+legend())+'</div>';}

/* ---------- approvals, travel, notices ---------- */
function reqRow(r){var c=by(r.c),sick=r.type==='Sick'||r.type==='Fatigued';
  return '<div class="fli creq'+(r.st==='pending'?' pend':'')+'"><span class="ic '+(sick?'alert':(r.st==='pending'?'accent':''))+'">'+ic(sick?'sick':'cal',15)+'</span><span class="b"><b><button class="clinkb" data-cid="'+c.id+'" data-cgo="1">'+esc(c.name)+'</button> · '+esc(r.type)+'</b><small>'+range(r.s,r.e)+' · '+esc(r.note||'No reason given')+'<br>Sent '+esc(r.sent)+(r.by?' · '+(r.st==='declined'?'declined':'approved')+' by '+esc(r.by):'')+'</small>'+(r.st==='pending'&&tripClash(r).length?'<em class="cwarn">'+ic('warn',11,2.4)+'Has '+tripClash(r).map(function(e){return e.ref;}).join(', ')+' on these days</em>':'')+'</span><span class="r">'+(r.st==='pending'?'<button class="cta-soft sm" data-rdec="'+r.id+'">Decline</button><button class="cta sm" data-rapp="'+r.id+'">Approve</button>':reqPill(r))+'</span></div>';}
function tripClash(r){return EV.filter(function(e){return e.c===r.c&&e.k==='trip'&&e.s<=r.e&&e.e>=r.s;});}
function apprHtml(){var pr=REQ.filter(function(r){return r.st==='pending';}),dr=REQ.filter(function(r){return r.st!=='pending';}),due=dueDocs();
  var grp=function(k,t,n,body,def,cls){var o=st.dx[k]!==undefined?st.dx[k]:def;return '<details class="cgrp2" data-dx="'+k+'"'+(o?' open':'')+'><summary class="cgh"><span>'+t+'</span><span class="cgn '+(cls||'')+'">'+n+'</span><i class="dxc" aria-hidden="true"></i></summary><div class="flistx">'+body+'</div></details>';};
  return '<div class="cpanes"><section class="cpanel"><div class="cph"><span><h2>Time off and sick calls</h2><p>Time off waits for approval. A sick or fatigued report skips approval and takes effect now.</p></span><button class="cta-soft sm" data-csick>'+ic('sick',14)+'Sick or fatigued</button></div>'
   +grp('a-pend','Waiting for you',pr.length,pr.length?pr.map(reqRow).join(''):'<p class="cnone">No requests waiting.</p>',true,pr.length?'accent':'')
   +(dr.length?grp('a-done','Decided and in effect',dr.length,dr.map(reqRow).join(''),false):'')+'</section>'
   +'<section class="cpanel"><div class="cph"><span><h2>Crew documents</h2><p>Nothing changes on the record until you verify it.</p></span><button class="cta-soft sm" data-cexp>Expiry rules</button></div>'
   +grp('a-docs','Waiting for your check',DOCQ.length,DOCQ.length?DOCQ.map(qRow).join(''):'<p class="cnone">Nothing to check.</p>',true,DOCQ.length?'accent':'')
   +grp('a-due','Expiring in 30 days',due.length,due.length?due.map(function(x){return '<div class="fli"><span class="ic warn">'+ic('clock',15)+'</span><span class="b"><b><button class="clinkb" data-cid="'+x.c.id+'" data-cgo="1">'+esc(x.c.name)+'</button> · '+esc(x.d.t)+'</b><small>Expires '+esc(x.d.exp)+'</small></span><span class="r"><button class="cta-soft sm" data-cremind="'+x.c.id+'|'+esc(x.d.t)+'">Ask for the new one</button></span></div>';}).join(''):'<p class="cnone">Nothing expiring soon.</p>',due.length>0,due.length?'warn':'')+'</section></div>';}
function travelHtml(){var l=TRV.slice().sort(function(a,b){return a.when<b.when?-1:1;}),days={};l.forEach(function(t){var d=t.when.slice(0,10);(days[d]=days[d]||[]).push(t);});
  return '<section class="cpanel"><div class="cph"><span><h2>Crew travel</h2><p>Positioning and crew travel always count as duty, never as rest.</p></span><button class="cta sm" data-ctravel>'+ic('plus',14,2.2)+'Book travel</button></div>'
   +(l.length?Object.keys(days).map(function(d){return '<div class="cgh">'+(d===TODAY?'Today · ':'')+dl(d)+' <span>'+days[d].length+'</span></div><div class="flistx">'+days[d].map(function(t){var c=by(t.c),w=t.with?by(t.with):null;
      return '<div class="fli"><span class="ic accent">'+ic(t.k==='Hotel'?'hotel':(t.k==='Ground transport'?'car':'plane'),15)+'</span><span class="b"><b>'+esc(t.det)+'</b><small><button class="clinkb" data-cid="'+c.id+'" data-cgo="1">'+esc(c.name)+'</button>'+(w?' and <button class="clinkb" data-cid="'+w.id+'" data-cgo="1">'+esc(w.name)+'</button>':'')+' · '+esc(t.why)+(t.ref?' · '+esc(t.ref):'')+'</small></span><span class="r"><b class="ctime">'+hm(Date.parse(t.when))+' UTC</b>'+pill(t.k,t.k==='Hotel'?'mute':'accent')+'</span></div>';}).join('')+'</div>';}).join(''):empty('No travel booked','Book airline seats, hotels and ground transport for positioning crew.'))+'</section>';}
function noteHtml(){var acked=NOTE.every(function(n){return n.to.every(function(x){return x[1]==='ack';});}),open=NOTE.reduce(function(s,n){return s+n.to.filter(function(x){return x[1]!=='ack';}).length;},0);
  return '<section class="cpanel"><div class="cph"><span><h2>Crew notices</h2><p>Priority notes go straight to the crew app, with receipts for each person.</p></span><button class="cta sm" data-cmsg>'+ic('email',14)+'Message crew</button></div>'
   +'<div class="cstat"><span>'+NOTE.length+' sent</span><span class="'+(acked?'ok':'warn')+'">'+(acked?'All acknowledged':open+' still to acknowledge')+'</span></div>'
   +(NOTE.length?NOTE.map(function(n){var a=n.to.filter(function(x){return x[1]==='ack';}).length,left=n.to.filter(function(x){return x[1]!=='ack';}),k='note-'+n.id;
      return '<details class="cnote" data-dx="'+k+'"'+(st.dx[k]?' open':'')+'><summary><span class="ic '+(n.pri?'alert':'accent')+'">'+ic(n.pri?'bell':'email',15)+'</span><span class="b"><b>'+esc(n.subj)+'</b><small>'+(n.pri?'Priority · ':'')+esc(n.sent)+' · '+n.to.length+' crew</small></span>'+(n.ack?pill(a+'/'+n.to.length+' acknowledged',a===n.to.length?'ok':'warn'):pill('No acknowledgement','mute'))+'</summary>'
       +'<div class="cnb"><p>'+esc(n.body)+'</p><p class="cdim2">Sent by '+esc(n.by)+'</p><div class="crc">'+n.to.map(function(x){var c=by(x[0]);return '<span class="'+x[1]+'">'+av(c,'xs')+esc(c.name)+'<em>'+(x[1]==='ack'?'Acknowledged':(x[1]==='opened'?'Opened':'Delivered'))+' '+esc(x[2])+'</em></span>';}).join('')+'</div>'
       +(left.length&&n.ack?'<div><button class="cta-soft sm" data-cnrem="'+n.id+'">'+ic('bell',14)+'Remind '+left.length+' who haven’t acknowledged</button></div>':'')+'</div></details>';}).join(''):empty('No crew messages yet','Message crew from here or from Messages.'))+'</section>';}
/* ---------- render ---------- */
var WS=one('[data-cws]',root);
function render(){renderViews();var y=(one('[data-cdb]',WS)||{}).scrollTop||0,ly=(one('[data-cls]',WS)||{}).scrollTop||0,same=WS.dataset.view===st.view+'|'+st.sel+'|'+st.tab;
  WS.className='cws v-'+st.view+(st.view==='roster'&&st.sel&&WS.classList.contains('open')?' open':'');
  WS.innerHTML=st.view==='roster'?'<div class="cros">'+rosterHtml()+detailHtml()+'</div>':(st.view==='cal'?calHtml():(st.view==='appr'?apprHtml():(st.view==='travel'?travelHtml():noteHtml())));
  if(same){var a=one('[data-cdb]',WS),b=one('[data-cls]',WS);if(a&&!PHONE.matches)a.scrollTop=y;if(b)b.scrollTop=ly;}WS.dataset.view=st.view+'|'+st.sel+'|'+st.tab;
  var ct=one('.ctabs',WS),cs=ct&&one('[aria-selected="true"]',ct);if(cs&&ct.scrollWidth>ct.clientWidth)ct.scrollLeft=Math.max(0,cs.offsetLeft-(ct.clientWidth-cs.offsetWidth)/2);
  appbar();if(st.view==='cal'&&!PHONE.matches){var g=one('.ccal',WS),t=one('th.td',WS),co=one('thead .co',WS);if(g&&t&&co&&!same){var pv=t.previousElementSibling&&t.previousElementSibling.previousElementSibling;if(pv&&!pv.classList.contains('co'))t=pv;g.scrollLeft=Math.max(0,t.offsetLeft-(co.offsetLeft+co.offsetWidth));}}}
var pushed=function(){return st.view==='roster'&&st.sel&&WS.classList.contains('open')&&NARROW.matches;};
function appbar(){document.body.classList.toggle('cpush',!!pushed());}
function select(id,push){st.sel=id;st.tab='today';st.view='roster';st.anim=push!==false&&NARROW.matches;if(push!==false)WS.classList.add('open');history.replaceState(null,'','#'+id);render();if(NARROW.matches&&push!==false)scrollTo({top:0});var d=one('[data-cdb]',WS);if(d)d.scrollTop=0;}
function back(){WS.classList.remove('open');history.replaceState(null,'',location.pathname);render();var r=one('[data-cid="'+st.sel+'"]',WS);if(r){r.focus({preventScroll:true});r.scrollIntoView({block:'center'});}}
function setView(v){st.view=v;WS.classList.remove('open');history.replaceState(null,'',v==='roster'?location.pathname:'#'+{cal:'calendar',appr:'approvals',travel:'travel',notes:'notices'}[v]);render();scrollTo({top:0});}

/* ---------- dialogs ---------- */
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(k===v?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var crewSel=function(id,f){return '<label class="dlab">Crew member<select class="dfield" data-dc>'+opt(C.filter(f||function(){return true;}).map(function(c){return [c.id,c.name+' · '+c.role];}),id)+'</select></label>';};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
function eventDialog(id,iso){iso=iso||TODAY;dialog({title:'Add calendar event',sub:'Trips are assigned on the Schedule board. Use this for reserve, rest, days off, time off, training and ground duty.',
  body:crewSel(id||(st.sel||C[0].id))+'<div class="dgrid"><label class="dlab">Event<select class="dfield" data-dk>'+opt([['rsv','Reserve'],['rest','Rest day'],['off','Day off'],['pto','Time off'],['trn','Training'],['gd','Ground duty']],'rsv')+'</select></label><label class="dlab"><span>Note <span class="dopt2">(optional)</span></span><input class="dfield" data-dn placeholder="e.g. Recurrent simulator at FlightSafety"></label><label class="dlab">From<input class="dfield" type="date" data-ds value="'+iso+'"></label><label class="dlab">To<input class="dfield" type="date" data-de value="'+iso+'"></label></div>'
   +'<div class="dnote">An event replaces reserve or rest on those days. A day off on a day with a trip is flagged as a conflict until the trip is reassigned.</div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add to calendar',cls:'cta sm',onClick:function(el){var c=by(one('[data-dc]',el).value),k=one('[data-dk]',el).value,s=one('[data-ds]',el).value,e=one('[data-de]',el).value||s;
    if(!s)return err(el,'Pick a start date.');if(e<s)return err(el,'The end date is before the start date.');
    var x=snap();EV=EV.filter(function(v){return !(v.c===c.id&&(v.k==='rsv'||v.k==='rest')&&v.s>=s&&v.e<=e);});ev(c.id,k,s,e,one('[data-dn]',el).value.trim(),k==='pto'?{approved:'Morgan Ellery'}:null);
    var cf=[];for(var d=s;d<=e;d=addD(d,1))if(conflictOn(c,d))cf.push(d);render();
    if(cf.length)toast(CODE[k][1]+' added for '+first(c)+'. Conflict on '+cf.map(dshort).join(', ')+': reassign the trip on the Schedule.',{action:'Undo',onAction:function(){restore(x);}});else undoT(CODE[k][1]+' added for '+first(c)+', '+range(s,e)+'.',x);}}]});}
function sickDialog(id){var d=dialog({title:'Sick or fatigued report',sub:'Not a time-off request. It skips approval and takes effect now.',
  body:crewSel(id||st.sel||C[0].id,function(c){return stat(c).k!=='inelig';})+'<div class="dlab">Report<div class="cseg" role="radiogroup"><label><input type="radio" name="sk" value="Sick" checked><span>Sick</span></label><label><input type="radio" name="sk" value="Fatigued"><span>Fatigued</span></label></div></div>'
   +'<label class="dlab"><span>Expected back <span class="dopt2">(optional)</span></span><input class="dfield" data-db placeholder="e.g. Nov 8 or unknown"></label><label class="dlab"><span>Note for ops <span class="dopt2">(optional)</span></span><textarea class="dfield" rows="2" data-dn></textarea></label>'
   +'<div class="dwarn">They come off assignment at once and ops is notified now as a critical alert. An approver reviews it afterward. Nobody is asked to justify a fitness call before it counts.</div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Report and notify ops',cls:'danger sm',onClick:function(el){var c=by(one('[data-dc]',el).value),k=one('input[name=sk]:checked',el).value,x=snap();
    var tr=EV.filter(function(e){return e.c===c.id&&e.k==='trip'&&e.s===TODAY;});c.avail='sick';c.sickKind=k;c.sickAt='today · '+hm(NOW)+' UTC';ev(c.id,'sick',TODAY,TODAY,k+' · reported by ops');
    REQ.unshift({id:'r'+Date.now(),c:c.id,type:k,s:TODAY,e:TODAY,note:one('[data-dn]',el).value.trim()||'Reported by ops'+(one('[data-db]',el).value.trim()?' · back '+one('[data-db]',el).value.trim():''),sent:'Fri, Nov 6 · '+hm(NOW)+' UTC',st:'effective'});
    render();toast(first(c)+' is off assignment. Ops notified'+(tr.length?'; '+tr.map(function(e){return e.ref;}).join(', ')+' needs new crew.':'.'),{action:'Undo',onAction:function(){restore(x);}});}}]});
  return d;}
function travelDialog(id){dialog({title:'Book crew travel',sub:'Positioning and crew travel always count as duty, never as rest.',
  body:'<div class="dgrid">'+crewSel(id||st.sel||C[0].id).replace('class="dlab"','class="dlab"')+'<label class="dlab">Type<select class="dfield" data-dk>'+opt(['Airline','Hotel','Ground transport'],'Airline')+'</select></label></div><label class="dlab">Details<input class="dfield" data-dd placeholder="e.g. DL 402 TEB → MIA, or Marriott TEB"></label>'
   +'<div class="dgrid"><label class="dlab">When (UTC)<input class="dfield" type="date" data-ds value="'+TODAY+'"></label><label class="dlab">Time (UTC)<input class="dfield" type="time" data-dt value="12:00"></label></div><label class="dlab"><span>Reason <span class="dopt2">(optional)</span></span><input class="dfield" data-dr placeholder="Positioning for…"></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save travel',cls:'cta sm',onClick:function(el){var c=by(one('[data-dc]',el).value),k=one('[data-dk]',el).value,det=one('[data-dd]',el).value.trim(),s=one('[data-ds]',el).value,t=one('[data-dt]',el).value||'12:00';
    if(det.length<3)return err(el,'Add the flight, hotel or transport details.');if(!s)return err(el,'Pick a date.');var x=snap();
    TRV.push({id:'t'+Date.now(),c:c.id,k:k,det:det,when:s+'T'+t+':00Z',why:one('[data-dr]',el).value.trim()||'Crew travel',ref:''});if(k!=='Hotel')ev(c.id,'dh',s,s,det);render();undoT(k+' booked for '+first(c)+'. It counts as duty.',x);}}]});}
function msgDialog(ids){ids=ids||[];var d=dialog({title:'Message crew',sub:'Goes straight to the crew app. It does not wait behind client-message approval.',
  body:'<div class="dlab">To<div class="cqsel">'+[['all','Everyone'],['pilots','Pilots'],['cabin','Cabin'],['duty','On duty now']].map(function(x){return '<button type="button" class="achip" data-qs="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div><div class="cto">'+C.map(function(c){return '<label><input type="checkbox" class="ckb" value="'+c.id+'"'+(ids.indexOf(c.id)>-1?' checked':'')+'><span>'+esc(c.name)+'<small>'+esc(c.role)+' · '+c.base+'</small></span></label>';}).join('')+'</div></div>'
   +'<div class="dgrid"><div class="dlab">Priority<div class="cseg" role="radiogroup"><label><input type="radio" name="mp" value="0"><span>Normal</span></label><label><input type="radio" name="mp" value="1" checked><span>Priority</span></label></div></div><div class="dlab">Acknowledgement<label class="crow sm"><span><small>Crew press Acknowledge in the app. You see who has and who has not.</small></span><button type="button" class="ftog" role="switch" data-mack aria-checked="true" aria-label="Crew must acknowledge"></button></label></div></div>'
   +'<label class="dlab">Subject<input class="dfield" data-ms></label><label class="dlab">Message<textarea class="dfield" rows="4" data-mb></textarea></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send',cls:'cta sm',onClick:function(el){var to=all('.cto input:checked',el).map(function(i){return i.value;}),s=one('[data-ms]',el).value.trim(),b=one('[data-mb]',el).value.trim();
    if(!to.length)return err(el,'Pick at least one crew member.');if(!s)return err(el,'Add a subject.');if(!b)return err(el,'Write the message.');var x=snap(),ack=one('[data-mack]',el).getAttribute('aria-checked')==='true';
    NOTE.unshift({id:'n'+Date.now(),subj:s,body:b,pri:one('input[name=mp]:checked',el).value==='1',ack:ack,sent:'Fri, Nov 6 · '+hm(NOW)+' UTC',by:'Morgan Ellery',to:to.map(function(i){return [i,'delivered','just now'];})});render();undoT('Sent to '+to.length+' crew in the crew app.',x);}}]});
  var el=d.el;el.addEventListener('click',function(e){var q=e.target.closest('[data-qs]');if(q){var f={all:function(){return true;},pilots:pilot,cabin:function(c){return !pilot(c);},duty:function(c){return stat(c).k==='duty';}}[q.dataset.qs];
      all('.cto input',el).forEach(function(i){i.checked=f(by(i.value));});}var t=e.target.closest('[data-mack]');if(t)t.setAttribute('aria-checked',t.getAttribute('aria-checked')!=='true');});}
function rulesDialog(){dialog({wide:true,title:'Duty limit rules',sub:'Checked before every release. Company limits can be stricter than Part 135, never looser. The Part 135 limits are fixed; each save to the company rows is in the audit log.',
  body:'<div class="crules"><div class="crh">'+ic('lock',14)+'<b>Regulatory · 135.267 and 135.273</b><span>Loaded from the CFR, confirmed by your compliance reviewer. Read-only.</span></div>'+RULES.reg.map(function(r){return '<div class="crr"><span>'+esc(r[0])+tag(r[1])+'</span><b>'+r[2]+(r[3]?' '+r[3]:'')+'</b><em>'+ic('lock',12)+'Blocks release</em></div>';}).join('')
   +'<div class="crh"><b>Company policy · GOM</b><span>Your own limits. Moving one for a flight needs Override company duty policy.</span></div>'+RULES.co.map(function(r,i){return '<div class="crr ed"><span>'+esc(r.t)+tag('Company policy · GOM')+'</span><label class="cin"><input class="dfield" inputmode="numeric" data-rv="'+i+'" value="'+r.v+'" aria-label="'+esc(r.t)+'"><i>'+r.u+'</i></label><select class="dfield" data-ra="'+i+'" aria-label="When exceeded">'+opt(['Block release','Warn dispatch'],r.a)+'</select></div>';}).join('')
   +'<div class="dnote">Scheme in use: <b>135.267(b) and (d)</b>. 8 h one pilot / 10 h two pilots in any 24 consecutive hours, with 10 consecutive hours of rest in the 24 h before planned completion. Change it in Settings › Operations.</div><div class="dnote">Transportation that is not local in character, required by the operator to or from a duty airport, is not rest (135.263(d)). Counting it and positioning legs as duty is company policy.</div>'
   +'<label class="dlab">Second in command · when a release needs an SIC<select class="dfield" data-rs>'+opt(['By aircraft type and seats (135.99)','Always two pilots'],RULES.sic)+'</select></label>'
   +'<div class="crow"><span><b>Ask for a fatigue check-in when duty passes 12 h</b><small>Crew answer three questions in the ORBY crew app.</small></span><button type="button" class="ftog" role="switch" data-rf aria-checked="'+RULES.fatigue+'" aria-label="Fatigue check-in"></button></div></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save company rules',cls:'cta sm',onClick:function(el){var v=all('[data-rv]',el).map(function(i){return i.value.trim();});
    if(!/^\d+$/.test(v[0])||+v[0]>14)return err(el,'The company duty period is a whole number of hours, 14 or less.');if(!/^\d+$/.test(v[1])||+v[1]<1)return err(el,'Flight time in 7 days is a whole number of hours.');if(!/^\d+$/.test(v[2]))return err(el,'Report time is a whole number of minutes.');
    var x=snap();RULES.co.forEach(function(r,i){r.v=+v[i];r.a=one('[data-ra="'+i+'"]',el).value;});RULES.sic=one('[data-rs]',el).value;RULES.fatigue=one('[data-rf]',el).getAttribute('aria-checked')==='true';render();undoT('Company rules saved. The next release check uses them.',x);}}]}).el.addEventListener('click',function(e){var t=e.target.closest('[data-rf]');if(t)t.setAttribute('aria-checked',t.getAttribute('aria-checked')!=='true');});}
function expDialog(){dialog({title:'Document expiry rules',sub:'How each document type expires. The expiry check and alerts read these rules; nobody types a date that the document doesn’t carry.',
  body:'<div class="flistx">'+[['Pilot certificate','Airman certificate · does not expire','No expiry'],['Medical','Derived, not typed: exam date, class and age at the exam, for the privilege used (14 CFR 61.23) · ends on the last day of the month','Derived (61.23)'],['Passport','Printed date on the passport','Printed date'],['FA training record','Validity period · 12 months from completion','Validity period']].map(function(r){return li('doc','',r[0],r[1],pill(r[2],'accent'));}).join('')+'</div><div class="dnote">Platform defaults. Aircraft registration and insurance are tracked on each aircraft in Fleet.</div>',actions:[{label:'Close',cls:'cta-soft sm'}]});}
function addDialog(){var f=function(l,a,ph,t){return '<label class="dlab">'+l+'<input class="dfield" '+a+(ph?' placeholder="'+ph+'"':'')+(t?' type="'+t+'"':'')+'></label>';};
  dialog({wide:true,title:'Add crew member',sub:'They get an invite to the ORBY crew app to finish their profile.',
  body:'<div class="dgrid">'+f('Full name','data-an','')+'<label class="dlab">Role<select class="dfield" data-ar>'+opt(['Captain','First Officer','Flight Attendant'],'Captain')+'</select></label><label class="dlab">Base<select class="dfield" data-ab>'+opt(['TEB','OPF','VNY','LAX','DAL','MIA','LAS'],'TEB')+'</select></label>'+f('Type ratings or aircraft','data-at','e.g. G550 · Global 6000')
   +'<label class="dlab">Medical class<select class="dfield" data-amc>'+opt(['1st','2nd','3rd','Not required (cabin)'],'1st')+'</select></label>'+f('Medical exam date','data-amd','','date')+f('Age at the exam','data-aage inputmode="numeric"','')+f('Email','data-ae','name@company.com','email')+f('<span>Mobile <span class="dopt2">(optional)</span></span>','data-am','+1 201 555 0100','tel')+'</div>'
   +'<p class="fsec">Flight experience · historical times</p><p class="cdim">Hours before joining, from the pilot’s logbook or previous operator records. Legs they fly in ORBY add to these.</p><div class="dgrid">'+f('Total time (h)','data-ht inputmode="decimal"','')+f('PIC (h)','data-hp inputmode="decimal"','')+f('Time in the main type (h)','data-hy inputmode="decimal"','')+f('Night (h)','data-hn inputmode="decimal"','')+'</div>'
   +'<div class="dnote"><b>Added as not eligible for safety-sensitive duty.</b> They can be listed and trained, never assigned, until the items for their role are on file: a negative Part 120 pre-employment result and the prior-employer drug and alcohol records review (49 CFR 40.25); for pilots, the Pilot Records Database review (Part 111), a verified certificate and medical, initial training and the 135.293 checks; flight attendants: 135.295 initial training and the competency check.</div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add to roster',cls:'cta sm',onClick:function(el){var v=function(s){return one(s,el).value.trim();},n=v('[data-an]'),e=v('[data-ae]'),r=v('[data-ar]');
    if(n.split(/\s+/).length<2)return err(el,'Enter the full name.');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return err(el,'Enter a valid email for the crew app invite.');
    var fa=r==='Flight Attendant',id=n.toLowerCase().split(/\s+/).pop().replace(/[^a-z]/g,'')+(by(n.toLowerCase().split(/\s+/).pop())?Date.now()%1000:''),x=snap();
    C.push({id:id,name:n,role:r,seat:fa?'FA':(r==='Captain'?'PIC':'SIC'),base:v('[data-ab]'),types:v('[data-at]')?v('[data-at]').split(/[·,]/).map(function(s){return s.trim();}).filter(Boolean):[],email:e,mobile:v('[data-am]')||'—',avail:'inelig',now:'Invited to the crew app · not eligible yet',
      alert:{lvl:'watch',t:'Not eligible yet',s:'Items for the role are not on file yet. Cannot be assigned.',val:'',rule:'Part 120',ref:''},duty:null,caps:{q:0,q2:0,y:0},d7:0,offq:null,restq:null,rec:fa?null:[],
      exp:{total:+v('[data-ht]')||0,pic:+v('[data-hp]')||0,type:+v('[data-hy]')||0,l90:0,ldg:0,l12:0},docs:fa?[{t:'FA training record',st:'missing',sub:'',basis:'Validity period · 12 months from completion'},{t:'Passport',st:'missing',sub:'',basis:'Printed date on the passport'}]:[{t:'Pilot certificate',st:'missing',sub:'',basis:'Airman certificate · does not expire'},{t:'Medical',st:'missing',sub:'',basis:'Derived from exam date, class and age (14 CFR 61.23)'},{t:'Passport',st:'missing',sub:'',basis:'Printed date on the passport'}],
      quals:[{t:'Part 120 drug and alcohol',s:'Pre-employment result not on file',st:'pending',p:'Pending'}],
      elig:(fa?['Part 120 pre-employment test · negative result','Prior-employer drug and alcohol records review (49 CFR 40.25)','135.295 initial training','Competency check']:['Part 120 pre-employment test · negative result','Prior-employer drug and alcohol records review (49 CFR 40.25)','Pilot Records Database review (Part 111)','Pilot certificate verified','Medical verified','Initial training','135.293(a) knowledge test and (b) competency check',r==='Captain'?'135.243 certificate and experience':'135.245 SIC qualifications'].concat(r==='Captain'?['135.297 instrument proficiency check (IFR)','135.299 line check before the first PIC trip']:[])).map(function(t){return {t:t,on:false};}),
      train:[],app:false});
    st.filter='all';st.q='';select(id,NARROW.matches);undoT(n+' added as not eligible yet. The crew app invite is on its way to '+e+'.',x);}}]});}
function holdDialog(c){dialog({title:'Put '+first(c)+' on hold',sub:'They can’t be assigned or accept a trip until the hold is lifted. The Crew App tells them to contact the Director of Operations.',
  body:'<label class="dlab">Reason<textarea class="dfield" rows="3" data-hr placeholder="e.g. Pending a check ride after the incident review"></textarea></label>'+(EV.some(function(e){return e.c===c.id&&e.k==='trip'&&e.e>=TODAY;})?'<div class="dwarn">'+first(c)+' has '+EV.filter(function(e){return e.c===c.id&&e.k==='trip'&&e.e>=TODAY;}).map(function(e){return e.ref;}).join(', ')+'. Reassign them on the Schedule.</div>':'')+'<span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Put on hold',cls:'danger sm',onClick:function(el){var r=one('[data-hr]',el).value.trim();if(r.length<4)return err(el,'Say why. The reason is in the audit log.');var x=snap();c.hold={reason:r,by:'Morgan Ellery'};render();undoT(c.name+' is on hold.',x);}}]});}
function releaseHold(c){dialog({title:'Lift the hold on '+first(c)+'?',sub:c.hold.reason,body:'<p style="margin:0">They can be assigned and accept trips again. Every other check still applies at release.</p>',actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Lift hold',cls:'cta sm',onClick:function(){var x=snap();c.hold=null;render();undoT('Hold lifted on '+c.name+'.',x);}}]});}
function appDialog(c){if(c.app){dialog({title:'Crew App account · '+c.name,sub:'They sign in to the ORBY crew app with '+c.email+'.',body:'<div class="flistx">'+li('app','ok','Account active',esc(c.duty&&c.duty.app||'Signed in'))+li('shield','','Two-step sign-in','On · code by text to '+esc(c.mobile))+'</div><div class="dnote">ORBY never asks crew for their password by email or phone. A reset sends a temporary password; they choose a new one at sign-in.</div>',
    actions:[{label:'Close',cls:'cta-soft sm'},{label:'Send password reset',cls:'cta sm',onClick:function(){toast('Password reset sent to '+c.email+'.');}}]});return;}
  dialog({title:'Crew App account · '+c.name,sub:'They sign in to the ORBY crew app with this email and the temporary password you give them.',body:'<div class="dgrid"><label class="dlab">Email<input class="dfield" data-ue type="email" value="'+esc(c.email)+'"></label><label class="dlab">Temporary password<input class="dfield" data-up type="password" placeholder="At least 10 characters" autocomplete="new-password"></label></div><span class="derr"></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Create account',cls:'cta sm',onClick:function(el){var e=one('[data-ue]',el).value.trim(),p=one('[data-up]',el).value;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return err(el,'Enter a valid email.');if(p.length<10)return err(el,'The temporary password needs at least 10 characters.');
      var x=snap();c.app=true;c.email=e;render();undoT('Crew App account created for '+first(c)+'. Give them the temporary password yourself.',x);}}]});}
function logbook(c){var rows=[['Date','Aircraft','Route','Ref','Block (h)','Day ldg','Night ldg','Seat']];EV.filter(function(e){return e.c===c.id&&e.k==='trip'&&e.s<=TODAY;}).forEach(function(e){rows.push([e.s,'',e.t.split(' · ')[0],e.ref,'',e.k==='trip'?1:0,0,c.seat]);});
  rows.push(['Totals to date','','','',c.exp?c.exp.total:0,'','','']);var csv=rows.map(function(r){return r.map(function(v){v=String(v);return /[",]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',');}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=c.name.toLowerCase().replace(/[^a-z]+/g,'-')+'-logbook.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);
  toast('Saved '+a.download+' ('+(rows.length-1)+' rows).');}
function monthly(c){var cp=c.caps||{q:0};dialog({wide:true,title:'Monthly records · '+c.name,sub:'Flight and duty records kept for 135.63. Print or save as PDF.',
  body:'<div class="dgrid"><label class="dlab">Month<select class="dfield" data-mm>'+opt(['November 2026 (to date)','October 2026','September 2026'],'October 2026')+'</select></label></div><div class="doc"><div class="drow"><span><b style="font-size:15.5px">'+esc(c.name)+'</b><br><span class="dm">'+esc(c.role)+' · '+c.seat+' · base '+c.base+'</span></span><span class="dm">Example Air · Part 135</span></div><table><tbody>'
   +(pilot(c)?'<tr><td>Flight time (block)</td><td>'+num(cp.q*0.48,1)+' h</td></tr><tr><td>Duty periods</td><td>18</td></tr><tr><td>Longest duty period</td><td>12.6 h</td></tr><tr><td>Shortest rest before a duty</td><td>10.4 h</td></tr><tr><td>24 h rest periods</td><td>5</td></tr><tr><td>Landings (day / night)</td><td>21 / 6</td></tr>':'<tr><td>Duty periods</td><td>14</td></tr><tr><td>Longest scheduled duty</td><td>11.8 h</td></tr><tr><td>Shortest rest after duty</td><td>10.2 h</td></tr>')
   +'<tr class="dtot"><td>Limits exceeded</td><td>None</td></tr></tbody></table><div class="dsec">Source</div><span class="dm">Movement times from the crew app and the flight log. Sample workspace figures.</span></div>',
  actions:[{label:'Close',cls:'cta-soft sm'},{label:'Print or save as PDF',cls:'cta sm',onClick:function(){document.body.classList.add('printing');setTimeout(function(){window.print();document.body.classList.remove('printing');},60);return false;}}]});}
function outsideDialog(c){dialog({title:'Declare outside flying · '+first(c),sub:'Commercial flying for other operators counts in the 135.267(a) quarter, two-quarter and year totals.',
  body:'<label class="dlab">Operator<input class="dfield" data-oo placeholder="Operator name"></label><div class="dgrid"><label class="dlab">Date<input class="dfield" type="date" data-od value="'+addD(TODAY,-2)+'"></label><label class="dlab">Flight time (h)<input class="dfield" data-oh inputmode="decimal" placeholder="2.4"></label></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Declare',cls:'cta sm',onClick:function(el){var o=one('[data-oo]',el).value.trim(),h=parseFloat(one('[data-oh]',el).value),d=one('[data-od]',el).value;if(!o)return err(el,'Name the operator.');if(!(h>0&&h<24))return err(el,'Enter the flight time in hours.');if(!d||d>TODAY)return err(el,'Pick a date up to today.');
    var x=snap();(c.outside=c.outside||[]).push({op:o,h:h,d:d});render();undoT(num(h,1)+' h added to '+first(c)+'’s 135.267(a) totals.',x);}}]});}
function excDialog(c){dialog({title:'Beyond-control exceedance · '+first(c),sub:'135.267(e): a duty period extended by circumstances beyond the crew’s control.',
  body:'<div class="dgrid"><label class="dlab">Duty date<input class="dfield" type="date" data-xd value="'+addD(TODAY,-1)+'"></label><label class="dlab">Exceeded by<select class="dfield" data-xm>'+opt([['30','30 minutes or less · 11 h rest'],['60','More than 30 to 60 minutes · 12 h rest'],['61','More than 60 minutes · 16 h rest']],'30')+'</select></label></div><label class="dlab">What happened<textarea class="dfield" rows="3" data-xn placeholder="Weather, ATC hold, mechanical…"></textarea></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record',cls:'cta sm',onClick:function(el){if(one('[data-xn]',el).value.trim().length<4)return err(el,'Say what happened. It goes in the audit log.');var m=one('[data-xm]',el).value,x=snap();
    (c.exc=c.exc||[]).push({d:one('[data-xd]',el).value,m:m==='30'?'≤ 30 min':(m==='60'?'30 to 60 min':'over 60 min'),r:m==='30'?11:(m==='60'?12:16)});render();undoT('Exceedance recorded. The next release checks the extended rest.',x);}}]});}
function trainDialog(c){dialog({title:'Log training · '+first(c),sub:'Checks and sign-offs count toward eligibility and the 135.293, 135.297 and 135.299 due dates.',
  body:'<label class="dlab">Item<select class="dfield" data-tt>'+opt(pilot(c)?['135.293 competency check','135.297 instrument proficiency check','135.299 line check','Recurrent ground training','Manual sign-off · GOM revision']:['135.295 recurrent training','Competency check','Manual sign-off · GOM revision'])+'</select></label><div class="dgrid"><label class="dlab">Completed<input class="dfield" type="date" data-td value="'+TODAY+'"></label><label class="dlab">Check airman or instructor<input class="dfield" data-tb placeholder="Name"></label></div><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Log training',cls:'cta sm',onClick:function(el){var b=one('[data-tb]',el).value.trim(),d=one('[data-td]',el).value;if(!b)return err(el,'Name the check airman or instructor.');if(!d||d>TODAY)return err(el,'Pick a date up to today.');var x=snap();
    (c.train=c.train||[]).unshift({t:one('[data-tt]',el).value,d:dl(d)+', '+d.slice(0,4),by:b});render();undoT('Training logged for '+first(c)+'.',x);}}]});}
function docDialog(c,t){dialog({title:'Add a document · '+first(c),sub:'PDF or photo, up to 10 MB. The expiry comes from the document type’s rule.',
  body:'<label class="dlab">Document<select class="dfield" data-dt>'+opt((c.docs||[]).map(function(d){return d.t;}),t)+'</select></label><label class="dlab">File<input class="dfield" type="file" data-df accept=".pdf,image/*" style="padding-top:10px"></label><span class="derr"></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add and verify',cls:'cta sm',onClick:function(el){if(!one('[data-df]',el).files.length)return err(el,'Choose a file.');var x=snap(),d=c.docs.find(function(y){return y.t===one('[data-dt]',el).value;});
    d.st='ok';d.sub=(d.sub||'')+(d.sub?' · ':'')+'added just now';if(c.elig){c.elig.forEach(function(it){if((d.t==='Medical'&&it.t==='Medical verified')||(d.t==='Pilot certificate'&&it.t==='Pilot certificate verified'))it.on=true;});checkElig(c);}render();undoT(d.t+' verified for '+first(c)+'.',x);}}]});}
function checkElig(c){if(c.elig&&c.elig.every(function(x){return x.on;})&&c.avail==='inelig'){c.avail='avail';c.alert=null;c.now='Eligible · ready to be assigned';c.quals.forEach(function(q){if(q.st==='pending'){q.st='ok';q.p='On file';q.s='On file';}});return true;}return false;}
function dayDialog(c,iso){var l=dayMain(evOn(c,iso)),cf=conflictOn(c,iso),d=dialog({title:c.name+' · '+dl(iso),sub:c.role+' · base '+c.base+(iso===TODAY?' · today':''),
  body:(cf?'<div class="dwarn"><b>Conflict.</b> A day off, time off or sick day falls on a day with a trip. Reassign the trip on the Schedule.</div>':'')+(l.length?'<div class="flistx">'+l.map(function(e){return li(isTrip(e)||e.k==='dh'?'plane':(e.k==='sick'?'sick':'cal'),e.k==='sick'?'alert':(isTrip(e)?(e.held?'warn':'accent'):''),esc(evText(e)),e.s===e.e?'All day':range(e.s,e.e));}).join('')+'</div>':'<p style="margin:0;color:var(--mute)">'+(iso>PUB?'This day isn’t published yet.':'Nothing scheduled.')+'</p>'),
  actions:[{label:'Crew details',cls:'cta-soft sm',onClick:function(){setTimeout(function(){select(c.id);},40);}}].concat(l.some(isTrip)?[{label:'Open in Schedule',cls:'cta-soft sm',onClick:function(){go('schedule#');}}]:[]).concat([{label:'Add event',cls:'cta sm',onClick:function(){setTimeout(function(){eventDialog(c.id,iso);},40);}}])});return d;}
function sheet(title,sub,list,cb){var d=dialog({title:title,sub:sub,body:'<div class="fsheet">'+list.map(function(x){return '<button data-sa="'+x[0]+'" class="'+(x[3]||'')+'">'+ic(x[1],18)+esc(x[2])+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-sa]');if(!b)return;d.close();setTimeout(function(){cb(b.dataset.sa);},60);});}
function act(k,c){if(k==='msg')msgDialog([c.id]);else if(k==='chat')go('messages#');else if(k==='event')eventDialog(c.id);else if(k==='travel')travelDialog(c.id);else if(k==='sick')sickDialog(c.id);else if(k==='log')logbook(c);
  else if(k==='monthly')monthly(c);else if(k==='app')appDialog(c);else if(k==='hold')holdDialog(c);else if(k==='relhold')releaseHold(c);}
function pageAct(k){if(k==='rules')rulesDialog();else if(k==='msg')msgDialog();else if(k==='exp')expDialog();else if(k==='sick')sickDialog();else if(k==='travel')travelDialog();else if(k==='event')eventDialog();else if(k==='add')addDialog();}

/* ---------- events ---------- */
function closeMenu(){var m=one('[data-cmenu]',WS);if(m&&!m.hidden){m.hidden=true;all('[data-cmorec]',WS).forEach(function(b){b.setAttribute('aria-expanded','false');});}}
document.addEventListener('click',function(e){if(!e.target.closest('[data-cmorec],[data-cmenu]'))closeMenu();},true);
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim,.msheet'))return;var m=one('[data-cmenu]',WS);if(m&&!m.hidden){closeMenu();return;}if(pushed())back();});
root.addEventListener('click',function(e){var t=e.target,x,c=by(st.sel);
  if((x=t.closest('[data-cv]'))){setView(x.dataset.cv);return;}
  if(t.closest('[data-crules]')){rulesDialog();return;}if(t.closest('[data-cmsg]')){msgDialog();return;}if(t.closest('[data-cadd]')){addDialog();return;}if(t.closest('[data-cexp]')){expDialog();return;}
  if(t.closest('[data-csick]')){sickDialog();return;}if(t.closest('[data-ctravel]')){travelDialog();return;}if(t.closest('[data-cevent]')){eventDialog();return;}
  if(t.closest('[data-cpmore]')){sheet('Crew','Rules, notices and reports',[['msg','email','Message crew'],['rules','rules','Duty limit rules'],['exp','doc','Document expiry rules'],['event','cal','Add calendar event'],['travel','plane','Book crew travel'],['sick','sick','Report sick or fatigued']],pageAct);return;}
  if((x=t.closest('[data-cf]'))){st.filter=x.dataset.cf;render();return;}
  if((x=t.closest('[data-cday]'))){dayDialog(by(x.dataset.cfor),x.dataset.cday);return;}
  if((x=t.closest('[data-cid]'))){select(x.dataset.cid);return;}
  if((x=t.closest('[data-cmv]'))){var k=+x.dataset.cmv;if(st.cm==='month'){var d=new Date(d2n(st.cs));d.setUTCMonth(d.getUTCMonth()+k);st.cs=n2d(d.getTime()).slice(0,8)+'01';}else st.cs=addD(st.cs,k*(st.cm==='2w'?14:7));render();return;}
  if(t.closest('[data-ctoday]')){st.cs=st.cm==='month'?TODAY.slice(0,8)+'01':weekOf(TODAY);st.mday=TODAY;render();return;}
  if((x=t.closest('[data-cg]'))){st.cg=x.dataset.cg;render();return;}if(t.closest('[data-cconf]')){st.conf=!st.conf;render();return;}
  if((x=t.closest('[data-cwk]'))){st.mday=addD(st.mday,+x.dataset.cwk);render();return;}if((x=t.closest('[data-cmd]'))){st.mday=x.dataset.cmd;render();return;}
  if((x=t.closest('[data-rapp]'))){var r=REQ.find(function(y){return y.id===x.dataset.rapp;}),k2=snap();r.st='approved';r.by='Morgan Ellery';EV=EV.filter(function(v){return !(v.c===r.c&&v.k==='ptoq'&&v.s===r.s);});ev(r.c,r.type==='Day off'?'off':'pto',r.s,r.e,r.note,{approved:'Morgan Ellery'});
    var cl=tripClash(r);render();toast(r.type+' approved for '+by(r.c).name+'. It’s on the schedule now'+(cl.length?'; '+cl.map(function(v){return v.ref;}).join(', ')+' is flagged as a conflict.':'.'),{action:'Undo',onAction:function(){restore(k2);}});return;}
  if((x=t.closest('[data-rdec]'))){var r2=REQ.find(function(y){return y.id===x.dataset.rdec;});dialog({title:'Decline '+r2.type.toLowerCase()+' for '+first(by(r2.c))+'?',sub:range(r2.s,r2.e),body:'<label class="dlab"><span>Reason <span class="dopt2">(they see it in the crew app)</span></span><textarea class="dfield" rows="3" data-dr placeholder="e.g. Minimum crew on those days"></textarea></label>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Decline',cls:'danger sm',onClick:function(el){var k3=snap();r2.st='declined';r2.by='Morgan Ellery';r2.note=(one('[data-dr]',el).value.trim()||r2.note);EV=EV.filter(function(v){return !(v.c===r2.c&&v.k==='ptoq'&&v.s===r2.s);});render();undoT('Declined. '+first(by(r2.c))+' sees it in the crew app.',k3);}}]});return;}
  if((x=t.closest('[data-qver]'))){var q=DOCQ.find(function(y){return y.id===x.dataset.qver;}),qc=by(q.c),k4=snap(),dd=qc.docs.find(function(y){return y.t===q.t;});if(dd){dd.st='ok';dd.exp=q.exp;dd.sub=q.sub;}DOCQ.splice(DOCQ.indexOf(q),1);render();undoT(q.t+' verified for '+qc.name+'. New expiry '+q.exp+'.',k4);return;}
  if((x=t.closest('[data-qrej]'))){var q2=DOCQ.find(function(y){return y.id===x.dataset.qrej;});dialog({title:'Reject this '+q2.t.toLowerCase()+'?',sub:by(q2.c).name+' · uploaded '+q2.up,body:'<label class="dlab">Why<select class="dfield" data-qr>'+opt(['Unreadable or cut off','Wrong document','Expired','Name doesn’t match the crew record'])+'</select></label><div class="dnote">They get a note in the crew app to upload it again. The record doesn’t change.</div>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Reject',cls:'danger sm',onClick:function(){var k5=snap();DOCQ.splice(DOCQ.indexOf(q2),1);render();undoT('Rejected. '+first(by(q2.c))+' is asked to upload it again.',k5);}}]});return;}
  if((x=t.closest('[data-qopen]'))){var q3=DOCQ.find(function(y){return y.id===x.dataset.qopen;});dialog({wide:true,title:q3.t+' · '+by(q3.c).name,sub:'Uploaded '+q3.up+' in the crew app',body:'<div class="doc" style="min-height:240px;display:flex;flex-direction:column;gap:10px"><b style="font-size:15.5px">'+esc(q3.t)+'</b><span class="dm">'+esc(q3.sub)+'</span><span class="dm">Expires '+esc(q3.exp)+' · '+esc(q3.basis)+'</span><span class="dm" style="margin-top:auto">Sample workspace: a preview of the document shows here.</span></div>',actions:[{label:'Close',cls:'cta-soft sm'}]});return;}
  if((x=t.closest('[data-cremind]'))){var pr=x.dataset.cremind.split('|'),rc=by(pr[0]),k6=snap();NOTE.unshift({id:'n'+Date.now(),subj:'Upload your new '+pr[1].toLowerCase(),body:'Your '+pr[1].toLowerCase()+' on file expires soon. Upload the new one in the crew app so dispatch can keep assigning you.',pri:false,ack:true,sent:'Fri, Nov 6 · '+hm(NOW)+' UTC',by:'Morgan Ellery',to:[[rc.id,'delivered','just now']]});render();undoT('Asked '+first(rc)+' for the new '+pr[1].toLowerCase()+' in the crew app.',k6);return;}
  if((x=t.closest('[data-cnrem]'))){var n=NOTE.find(function(y){return y.id===x.dataset.cnrem;});toast('Reminder sent to '+n.to.filter(function(y){return y[1]!=='ack';}).length+' crew.');return;}
  if(t.closest('[data-cback]')){back();return;}
  if(!c)return;
  if((x=t.closest('[data-ctab]'))){st.tab=x.dataset.ctab;render();var b=one('[data-cdb]',WS);if(b)b.scrollTop=0;if(PHONE.matches){var tb=one('.ctabs',WS);if(tb&&tb.getBoundingClientRect().top<70)tb.scrollIntoView({block:'start'});}return;}
  if((x=t.closest('[data-cmorec]'))){if(NARROW.matches||!x.closest('.acts')){sheet(c.name,c.role+' · '+c.base,actions(c),function(k){act(k,c);});return;}var m=one('[data-cmenu]',WS);m.hidden=!m.hidden;x.setAttribute('aria-expanded',!m.hidden);if(!m.hidden)one('.mi',m).focus();return;}
  if((x=t.closest('[data-ca]'))){closeMenu();act(x.dataset.ca,c);return;}
  if(t.closest('[data-cmsg1]')){msgDialog([c.id]);return;}if(t.closest('[data-cev1]')){eventDialog(c.id);return;}if(t.closest('[data-cchat]')){go('messages#');return;}
  if(t.closest('[data-csched]')){go('schedule#');return;}if((x=t.closest('[data-ccal]'))){st.q='';one('[data-csearch]',root).value='';st.cs=TODAY.slice(0,8)+'01';st.mday=TODAY;setView('cal');return;}
  if(t.closest('[data-clog]')){logbook(c);return;}if(t.closest('[data-cout]')){outsideDialog(c);return;}if(t.closest('[data-cexc]')){excDialog(c);return;}if(t.closest('[data-ctrain]')){trainDialog(c);return;}
  if((x=t.closest('[data-cadddoc]'))){docDialog(c,x.dataset.cadddoc);return;}
  if((x=t.closest('[data-celig]'))){var k7=snap(),it=c.elig[+x.dataset.celig];it.on=true;var done=checkElig(c);if(c.alert&&!done)c.alert.val=c.elig.filter(function(y){return y.on;}).length+' of '+c.elig.length;render();undoT(done?first(c)+' is eligible now and can be assigned.':it.t.split(' · ')[0]+' marked on file.',k7);return;}
  if((x=t.closest('[data-crec]'))){var k8=snap();c.ext247=!c.ext247;render();undoT(c.ext247?'Marked current from flying outside ORBY. It’s in the audit log.':'Cleared. Recency comes from legs flown in ORBY.',k8);return;}});
var SI=one('[data-csearch]',root);SI.addEventListener('input',function(){st.q=SI.value;var y=one('[data-cls]',WS);render();});
root.addEventListener('change',function(e){if(e.target.matches('[data-cfsel]')){st.filter=e.target.value;render();}});
WS.addEventListener('toggle',function(e){var d=e.target;if(d&&d.dataset&&d.dataset.dx)st.dx[d.dataset.dx]=d.open;},true);
WS.addEventListener('change',function(e){if(e.target.matches('[data-cfsel]')){st.filter=e.target.value;render();return;}if(e.target.matches('[data-cgsel]')){st.cg=e.target.value;render();return;}if(e.target.matches('[data-cmode]')){st.cm=e.target.value;st.cs=st.cm==='month'?st.cs.slice(0,8)+'01':weekOf(st.cs<=TODAY&&addD(st.cs,31)>TODAY?TODAY:st.cs);render();}});
function fit(){var de=document.documentElement;de.style.setProperty('--mtop',Math.max(0,Math.round(root.getBoundingClientRect().top+scrollY))+'px');}
fit();addEventListener('resize',fit);addEventListener('load',fit);
var lastPhone=PHONE.matches;addEventListener('resize',function(){if(PHONE.matches!==lastPhone){lastPhone=PHONE.matches;render();}else appbar();});
var VH={calendar:'cal',approvals:'appr',travel:'travel',notices:'notes',roster:'roster'};
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toLowerCase().replace(/^crew-/,'');if(by(h)){st.view='roster';st.sel=h;st.tab='today';WS.classList.add('open');}else if(VH[h]){st.view=VH[h];}
  if(!st.sel&&!NARROW.matches){st.sel=visible()[0].id;}render();}
window.addEventListener('hashchange',fromHash);fromHash();
})();

/* mobile app layer */
(function(){
  var PHONE = matchMedia('(max-width:760px)');
  var R = document.querySelector('.orby'); if(!R) return;
  var TOP = document.querySelector('header.top'), BAR = document.querySelector('nav.mbar');
  var path = location.pathname.replace(/index\.html$/,'');
  var PAGE = /\/requests\/$/.test(path)?'Requests':/\/messages\/$/.test(path)?'Messages':/\/schedule\/$/.test(path)?'Schedule':/\/fleet\/$/.test(path)?'Fleet':/\/crew\/$/.test(path)?'Crew':'Overview';
  var TABS = ['Overview','Requests','Messages','Schedule'];
  var MORE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  /* the real navigation, read from the sidebar so the phone never shows anything the product doesn't have */
  var NAV = [].slice.call(document.querySelectorAll('aside nav a.nav, .railbox a.nav')).map(function(a){
    var lab = a.getAttribute('aria-label')||a.textContent.trim(), m = lab.match(/^(.*?),\s*(\d+)\s+new$/);
    var name = m?m[1]:lab, svg = a.querySelector('svg');
    return {name:name, badge:m?+m[2]:0, href:a.getAttribute('href')||'#', svg:svg?svg.outerHTML.replace(/\s(width|height)="[^"]*"/g,''):'' , el:a};
  });
  function item(n){for(var i=0;i<NAV.length;i++)if(NAV[i].name===n)return NAV[i];return null;}
  function open(it){
    if(it.href && it.href!=='#'){location.href=it.href;return;}
    if(it.name===PAGE){scrollTo({top:0,behavior:'smooth'});return;}
    if(window.__orbySoon) window.__orbySoon(it.name); else it.el.click();
  }
  /* bottom navigation bar */
  function buildBar(){
    if(!BAR) return;
    var h='';
    TABS.forEach(function(n){var it=item(n); if(!it) return;
      h+='<a class="mtab" href="'+esc(it.href)+'" data-mt="'+esc(n)+'"'+(n===PAGE?' aria-current="page"':'')+' aria-label="'+esc(n+(it.badge?', '+it.badge+' new':''))+'"><span class="mi">'+it.svg+'</span><span class="ml">'+esc(n)+'</span>'+(it.badge?'<span class="mbadge">'+it.badge+'</span>':'')+'</a>';});
    var inMore = TABS.indexOf(PAGE)<0, moreBadge = NAV.filter(function(x){return TABS.indexOf(x.name)<0;}).reduce(function(s,x){return s+x.badge;},0);
    h+='<button type="button" class="mtab" data-mt="More" aria-haspopup="dialog"'+(inMore?' aria-current="page"':'')+' aria-label="More'+(moreBadge?', '+moreBadge+' new':'')+'"><span class="mi">'+MORE_ICON+'</span><span class="ml">'+(inMore?esc(PAGE):'More')+'</span>'+(moreBadge?'<span class="mbadge">'+moreBadge+'</span>':'')+'</button>';
    BAR.innerHTML = h; BAR.removeAttribute('style');
    BAR.style.position='fixed';
    BAR.addEventListener('click',function(e){
      var t=e.target.closest('.mtab'); if(!t) return;
      if(t.dataset.mt==='More'){e.preventDefault();moreSheet();return;}
      var it=item(t.dataset.mt); if(it && it.href==='#'){e.preventDefault();open(it);}
      else if(t.dataset.mt===PAGE){e.preventDefault();scrollTo({top:0,behavior:'smooth'});}
    });
  }
  /* More sheet */
  var sheetOpen=null;
  function moreSheet(){
    if(sheetOpen) return;
    var rest = NAV.filter(function(x){return TABS.indexOf(x.name)<0;});
    var dark = R.classList.contains('dark');
    var scrim=document.createElement('div'); scrim.className='msheet-scrim';
    var s=document.createElement('div'); s.className='msheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-label','More');
    var g = rest.map(function(it){return '<button type="button" class="mgi" data-mg="'+esc(it.name)+'"'+(it.name===PAGE?' aria-current="page"':'')+'><span class="ic">'+it.svg+'</span><span class="lb">'+esc(it.name)+'</span>'+(it.badge?'<span class="mbadge">'+it.badge+'</span>':'')+'</button>';}).join('');
    var ask=document.querySelector('[data-askbtn]'), help=document.querySelector('[data-helpbtn]')||document.querySelector('button[aria-label^="Help"]');
    var rows='';
    if(ask) rows+='<button type="button" class="mrowb" data-mr="ask"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>Ask ORBY<span class="sp"></span></button>';
    if(help) rows+='<button type="button" class="mrowb" data-mr="help"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.2-2.4 3.8M12 17h.01"/></svg>Help and support<span class="sp"></span></button>';
    rows+='<button type="button" class="mrowb" data-mr="theme" role="switch" aria-checked="'+dark+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>Dark mode<span class="sp"></span><span class="sw'+(dark?' on':'')+'"></span></button>';
    s.innerHTML='<div class="grab" aria-hidden="true"></div><div class="mhd"><h2>More</h2></div><div class="mbd"><div class="mgrid">'+g+'</div><div class="msec">App</div><div class="mlist">'+rows+'</div></div>';
    R.appendChild(scrim); R.appendChild(s);
    requestAnimationFrame(function(){requestAnimationFrame(function(){scrim.classList.add('on');s.classList.add('on');});});
    var prevFocus=document.activeElement; setTimeout(function(){var f=s.querySelector('.mgi');f&&f.focus({preventScroll:true});},320);
    function close(after){scrim.classList.remove('on');s.style.transform='';s.classList.remove('on');sheetOpen=null;document.removeEventListener('keydown',key);
      setTimeout(function(){scrim.remove();s.remove();if(after)after();else if(prevFocus&&prevFocus.focus)prevFocus.focus({preventScroll:true});},300);}
    function key(e){if(e.key==='Escape'){e.stopPropagation();close();}}
    document.addEventListener('keydown',key);
    sheetOpen=close;
    scrim.addEventListener('click',function(){close();});
    s.addEventListener('click',function(e){
      var b=e.target.closest('[data-mg]'); if(b){var it=item(b.dataset.mg); close(function(){open(it);}); return;}
      var r=e.target.closest('[data-mr]'); if(!r) return;
      if(r.dataset.mr==='ask') close(function(){ask.click();});
      else if(r.dataset.mr==='help') close(function(){help.click();});
      else if(r.dataset.mr==='theme'){var tb=document.querySelector('[data-theme]')||document.querySelector('button[aria-label^="Switch to"]'); if(tb) tb.click();
        var d=R.classList.contains('dark'); r.setAttribute('aria-checked',d); r.querySelector('.sw').classList.toggle('on',d);}
    });
    /* drag down to dismiss */
    var y0=null,dy=0;
    function start(e){y0=(e.touches?e.touches[0]:e).clientY;dy=0;s.style.transition='none';}
    function move(e){if(y0===null)return;dy=Math.max(0,(e.touches?e.touches[0]:e).clientY-y0);s.style.transform='translateY('+dy+'px)';if(e.cancelable)e.preventDefault();}
    function end(){if(y0===null)return;y0=null;s.style.transition='';if(dy>90)close();else s.style.transform='';}
    [s.querySelector('.grab'),s.querySelector('.mhd')].forEach(function(h){h.addEventListener('touchstart',start,{passive:true});h.addEventListener('touchmove',move,{passive:false});h.addEventListener('touchend',end);h.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'){start(e);var mv=function(ev){move(ev);},up=function(){end();removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};addEventListener('pointermove',mv);addEventListener('pointerup',up);}});});
  }
  window.__orbyMore = moreSheet;
  /* app bar: hairline once scrolled, page title once the large title has scrolled away */
  function appBar(){
    if(!TOP) return;
    var h1=document.querySelector('main h1');
    if(h1 && !TOP.querySelector('.mtitle')){var t=document.createElement('span');t.className='mtitle';t.setAttribute('aria-hidden','true');t.textContent=h1.textContent.trim();TOP.appendChild(t);}
    function onScroll(){var y=scrollY;TOP.classList.toggle('scrolled',y>4);if(h1){var b=h1.getBoundingClientRect().bottom;TOP.classList.toggle('titled',PHONE.matches&&b<TOP.getBoundingClientRect().bottom-4);}}
    addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }
  /* chip and tab rows that should swipe sideways on phones */
  function scrollRows(){
    var sel=['.ftrack','.rtabs'];
    sel.forEach(function(q){[].forEach.call(document.querySelectorAll(q),function(el){el.classList.add('hscroll');});});
    [].forEach.call(document.querySelectorAll('.hscroll'),function(el){
      el.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&PHONE.matches)b.scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'});});
    });
  }
  /* the tab bar's height changes when a chat opens: let pages refit */
  var mws=document.querySelector('.mws');
  if(mws && window.MutationObserver) new MutationObserver(function(){dispatchEvent(new Event('resize'));}).observe(mws,{attributes:true,attributeFilter:['class']});
  /* Overview fleet list: say so when a filter leaves nothing to show */
  var ft=document.querySelector('table.ft');
  if(ft && window.MutationObserver){var em=document.createElement('p');em.className='ftempty';em.textContent='No aircraft in this view.';em.hidden=true;ft.parentNode.insertBefore(em,ft.nextSibling);
    var chk=function(){var rows=[].slice.call(ft.querySelectorAll('tbody tr'));em.hidden=!rows.length||rows.some(function(r){return r.style.display!=='none';});};
    new MutationObserver(chk).observe(ft.querySelector('tbody')||ft,{attributes:true,subtree:true,attributeFilter:['style']});chk();}
  buildBar(); appBar(); scrollRows();
  dispatchEvent(new Event('resize'));
})();

/* mobile app layer: pushed screens. Back, title and the screen's actions live in the app bar, like a native app bar */
(function(){
  var PHONE=matchMedia('(max-width:760px)'),TOP=document.querySelector('header.top');if(!TOP||TOP.querySelector('.mback'))return;
  var shown=function(el){return !!(el&&el.getClientRects().length);};
  var CFG=[
    {label:'Crew',test:function(){return document.body.classList.contains('cpush');},scope:'.cdet',back:'[data-cback]',title:'.cdh h2',more:'.cdh .acts [data-cmorec]'},
    {label:'Fleet',test:function(){var w=document.querySelector('.fws');return !!(w&&w.classList.contains('open'));},scope:'.fdet',back:'[data-fback]',title:'.fdh h2',more:'.fdh .acts [data-fmore]'},
    {label:'Requests',test:function(){var g=document.querySelector('.rqgrid');return !!(g&&g.classList.contains('sd'));},scope:'.rqdetail',back:'.backbtn',title:'.dh'},
    {label:'Schedule',test:function(){var b=document.querySelector('[data-sboard]');return !!(b&&b.classList.contains('dopen'));},scope:'.sdrawer',back:'[data-sclose]',title:'.sdh h2'},
    {label:'Messages',test:function(){var w=document.querySelector('[data-mws]');return !!(w&&w.classList.contains('open'));},scope:'[data-mthread]',back:'[data-mback]',title:'.mth .who b'}];
  var back=document.createElement('button');back.type='button';back.className='mback';
  back.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var more=document.createElement('button');more.type='button';more.className='mmore';more.hidden=true;more.setAttribute('aria-label','More actions');
  more.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01"/></svg>';
  var logo=TOP.querySelector(':scope>a');if(logo)logo.parentNode.insertBefore(back,logo.nextSibling);else TOP.insertBefore(back,TOP.firstChild);TOP.appendChild(more);
  var cur=null,was=false;
  function scope(c){var l=[].slice.call(document.querySelectorAll(c.scope));return l.find(shown)||l[0]||document;}
  function title(c){var hs=[].slice.call(scope(c).querySelectorAll(c.title)),h=hs.find(shown)||hs[0];if(!h)return '';var t='';[].forEach.call(h.childNodes,function(n){if(n.nodeType===3||(n.nodeType===1&&!/pill|chip|badge|tag/i.test(n.className||'')))t+=n.textContent;});return t.replace(/\s+/g,' ').trim();}
  function sync(){var c=null;if(PHONE.matches)for(var i=0;i<CFG.length;i++)if(CFG[i].test()){c=CFG[i];break;}
    var on=!!c,mt=TOP.querySelector('.mtitle');document.body.classList.toggle('mpush',on);TOP.classList.toggle('pushed',on);
    if(on){back.setAttribute('aria-label','Back to '+c.label);if(!mt){mt=document.createElement('span');mt.className='mtitle';TOP.appendChild(mt);}
      if(mt.dataset.pt===undefined)mt.dataset.pt=mt.textContent;var t=title(c)||c.label;if(mt.textContent!==t)mt.textContent=t;
      more.hidden=!(c.more&&scope(c).querySelector(c.more));if(!was)scrollTo(0,0);}
    else{more.hidden=true;if(mt&&mt.dataset.pt!==undefined){mt.textContent=mt.dataset.pt;delete mt.dataset.pt;}}
    cur=c;was=on;}
  back.addEventListener('click',function(){if(!cur)return;var b=scope(cur).querySelector(cur.back)||document.querySelector(cur.back);if(b)b.click();});
  more.addEventListener('click',function(e){e.stopPropagation();if(!cur||!cur.more)return;var b=scope(cur).querySelector(cur.more);if(b)b.click();});
  var q=0;new MutationObserver(function(m){if(m.every(function(x){return x.target===TOP||TOP.contains(x.target);}))return;if(q)return;q=requestAnimationFrame(function(){q=0;sync();});}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  if(PHONE.addEventListener)PHONE.addEventListener('change',sync);else PHONE.addListener(sync);sync();
})();

/* progressive disclosure for detail screens: secondary cards fold to one line, passed checks fold into one row */
(function(){
  var main=document.querySelector('main');if(!main)return;
  var OPEN={},q=0;
  var FOLD=['Aircraft','Airframe hours and cycles','Engines and APU','Items due','MEL deferrals','Photos','Owner','Registered owner','This month','Listing'];
  function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
  function cards(){[].forEach.call(main.querySelectorAll('.fdet .fcard:not([data-fold])'),function(c){var h=c.querySelector(':scope>h3');if(!h)return;var t=txt(h.firstChild&&h.firstChild.nodeType===3?h.firstChild:h).replace(/\s*(Edit|Open Maintenance|Schedule|Upload|Log a squawk)\s*$/,'');
      var name=(h.firstChild&&h.firstChild.nodeType===3?h.firstChild.textContent:t).replace(/·.*$/,'').trim();
      if(FOLD.indexOf(name)<0){c.setAttribute('data-fold','0');return;}
      c.setAttribute('data-fold','1');var b=c.querySelector('.fkv b, .fbig b, .fli b, table td b');var s=document.createElement('span');s.className='xsum';s.textContent=b?txt(b):'';
      var ch=document.createElement('i');ch.className='xchev';ch.setAttribute('aria-hidden','true');h.insertBefore(s,h.querySelector('button')||null);h.appendChild(ch);
      h.setAttribute('role','button');h.tabIndex=0;var set=function(o){c.classList.toggle('xcol',!o);h.setAttribute('aria-expanded',o);};set(!!OPEN[name]);
      var flip=function(e){if(e.target.closest('button'))return;OPEN[name]=c.classList.contains('xcol');set(OPEN[name]);};
      h.addEventListener('click',flip);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(e);}});});}
  function checks(){[].forEach.call(main.querySelectorAll('.chk'),function(k){var p=k.parentElement;if(!p||p.dataset.xok||p.closest('.xok'))return;
      var ok=[].slice.call(p.children).filter(function(x){return x.classList.contains('chk')&&/✓/.test(txt(x.firstElementChild));});
      p.dataset.xok='1';if(ok.length<2)return;
      var d=document.createElement('details');d.className='xok';d.innerHTML='<summary><span class="xokic">✓</span><span><b>'+ok.length+' checks passed</b><small>'+ok.map(function(x){return txt(x.querySelector(':scope>div>span'));}).join(' · ')+'</small></span><i class="xchev" aria-hidden="true"></i></summary>';
      var box=document.createElement('div');box.className='xokb';d.appendChild(box);p.insertBefore(d,ok[0]);ok.forEach(function(x){box.appendChild(x);});});}
  function run(){q=0;checks();}
  new MutationObserver(function(){if(!q)q=requestAnimationFrame(run);}).observe(main,{childList:true,subtree:true});run();
})();

/* mobile tab bar: a dot that glides to the chosen tab, with a soft ripple where you tap */
(function(){
  var BAR=document.querySelector('nav.mbar'),R=document.querySelector('.orby');if(!BAR||BAR.dataset.mdot)return;BAR.dataset.mdot='1';
  var PHONE=matchMedia('(max-width:760px)'),RM=matchMedia('(prefers-reduced-motion:reduce)');
  var dot=document.createElement('span');dot.className='mdot';dot.setAttribute('aria-hidden','true');
  var tabs=function(){return [].slice.call(BAR.querySelectorAll('.mtab'));};
  var cur=function(){return BAR.querySelector('.mtab[aria-current="page"]')||tabs()[0];};
  function place(t,instant){if(!t||!PHONE.matches)return;if(!dot.parentNode)BAR.appendChild(dot);var b=BAR.getBoundingClientRect(),r=t.getBoundingClientRect();
    if(instant)dot.style.transition='none';dot.style.transform='translateX('+Math.round(r.left-b.left+r.width/2-3)+'px)';dot.style.opacity='1';if(instant){void dot.offsetWidth;dot.style.transition='';}}
  function ripple(t,e){if(RM.matches)return;var r=t.getBoundingClientRect(),s=document.createElement('span');s.className='mrip';
    s.style.left=((e.clientX||r.left+r.width/2)-r.left)+'px';s.style.top=((e.clientY||r.top+r.height/2)-r.top)+'px';t.appendChild(s);setTimeout(function(){s.remove();},650);}
  BAR.addEventListener('pointerdown',function(e){var t=e.target.closest('.mtab');if(t)ripple(t,e);});
  BAR.addEventListener('click',function(e){var t=e.target.closest('.mtab');if(!t)return;place(t);tabs().forEach(function(x){x.classList.toggle('mgo',x===t);});
    var href=t.getAttribute('href');
    if(t.tagName==='A'&&href&&href!=='#'&&t.getAttribute('aria-current')!=='page'&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)&&!RM.matches){e.preventDefault();e.stopImmediatePropagation();setTimeout(function(){location.href=href;},380);}},true);
  /* back to the current page's tab when the More sheet closes */
  if(R)new MutationObserver(function(){if(!R.querySelector('.msheet')){tabs().forEach(function(x){x.classList.remove('mgo');});place(cur());}}).observe(R,{childList:true});
  new MutationObserver(function(){if(!dot.parentNode||!BAR.contains(dot)){place(cur(),true);}}).observe(BAR,{childList:true});
  addEventListener('resize',function(){place(cur(),true);});addEventListener('pageshow',function(){tabs().forEach(function(x){x.classList.remove('mgo');});place(cur(),true);});
  if(PHONE.addEventListener)PHONE.addEventListener('change',function(){place(cur(),true);});
  requestAnimationFrame(function(){place(cur(),true);});
})();
/* mobile app layer: back to the previous screen. Every screen except Overview (home) gets a back button in the app bar */
(function(){
  var TOP=document.querySelector('header.top');if(!TOP||TOP.dataset.nb)return;TOP.dataset.nb='1';
  var NAMES={overview:'Overview',requests:'Requests',messages:'Messages',schedule:'Schedule',fleet:'Fleet',crew:'Crew',compliance:'Compliance',logbooks:'Logbooks',maintenance:'Maintenance',damage:'Damage',finance:'Finance',wallet:'Wallet',incidentals:'Incidentals',clients:'Clients',pricing:'Pricing','empty-legs':'Empty legs',billing:'ORBY billing',settings:'Settings',profile:'Profile',team:'Team and roles'};
  var m=location.pathname.match(/\/(overview|requests|messages|schedule|fleet|crew|compliance|logbooks|maintenance|damage|finance|wallet|incidentals|clients|pricing|empty-legs|billing|settings|profile|team)\//),key=m?m[1]:'overview';
  var ss={get:function(k){try{return sessionStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{sessionStorage.setItem(k,v);}catch(e){}},del:function(k){try{sessionStorage.removeItem(k);}catch(e){}}};
  var stack=[];try{stack=JSON.parse(ss.get('orby-stack')||'[]')||[];}catch(e){stack=[];}
  var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{},wentBack=ss.get('orby-back')===key||nav.type==='back_forward';ss.del('orby-back');
  if(key==='overview')stack=['overview'];
  else if(wentBack){while(stack.length&&stack[stack.length-1]!==key)stack.pop();if(!stack.length)stack=['overview',key];}
  else if(stack[stack.length-1]!==key)stack.push(key);
  if(stack[0]!=='overview')stack.unshift('overview');
  stack=stack.slice(-20);ss.set('orby-stack',JSON.stringify(stack));
  addEventListener('pageshow',function(e){if(e.persisted)ss.set('orby-stack',JSON.stringify(stack));});
  if(key==='overview')return;
  var prev=stack.length>1?stack[stack.length-2]:'overview';
  var b=TOP.querySelector('.mback');
  if(!b){b=document.createElement('button');b.type='button';b.className='mback';b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    var logo=TOP.querySelector(':scope>a');if(logo)logo.parentNode.insertBefore(b,logo.nextSibling);else TOP.insertBefore(b,TOP.firstChild);}
  var lab=document.createElement('span');lab.className='mbl';lab.textContent=NAMES[prev];b.appendChild(lab);
  TOP.classList.add('rootback');
  var label=function(){if(!TOP.classList.contains('pushed'))b.setAttribute('aria-label','Back to '+NAMES[prev]);};label();
  new MutationObserver(label).observe(TOP,{attributes:true,attributeFilter:['class']});
  b.addEventListener('click',function(e){if(TOP.classList.contains('pushed'))return;e.stopImmediatePropagation();
    ss.set('orby-back',prev);var ref='';try{ref=document.referrer?new URL(document.referrer).pathname:'';}catch(x){}
    if(history.length>1&&ref.indexOf('/'+prev+'/')>-1)history.back();else location.href='../'+prev+'/index.html';});
})();

/* menu-anim: Play-style tab bar. The tapped tab is selected at once (indicator grows, outline icon fills in purple), then the page follows */
(function(){
  var BAR=document.querySelector('nav.mbar');if(!BAR||window.__orbyMenuAnim)return;window.__orbyMenuAnim=1;
  var PH=matchMedia('(max-width:760px)'),RM=matchMedia('(prefers-reduced-motion: reduce)');
  var home=null,busy=false;
  function tabs(){return [].slice.call(BAR.querySelectorAll('.mtab'));}
  function current(){return BAR.querySelector('.mtab[aria-current="page"]')||tabs()[0];}
  function sel(t){if(!BAR.classList.contains('has-mind'))BAR.classList.add('has-mind');tabs().forEach(function(x){if(x.classList.contains('on')!==(x===t))x.classList.toggle('on',x===t);});}
  function reset(){home=current();if(home)sel(home);}
  BAR.addEventListener('pointerdown',function(e){var t=e.target.closest('.mtab');if(!t||!PH.matches)return;t.classList.add('press');if(t.dataset.mt!=='More')sel(t);},true);
  ['pointerup','pointercancel','pointerleave'].forEach(function(k){BAR.addEventListener(k,function(){setTimeout(function(){tabs().forEach(function(x){x.classList.remove('press');});},k==='pointerup'?140:0);},true);});
  BAR.addEventListener('click',function(e){var t=e.target.closest('a.mtab');if(!t||!PH.matches||busy)return;
    if(t.getAttribute('aria-current')==='page'||t.getAttribute('href')==='#'||e.metaKey||e.ctrlKey||e.shiftKey)return;
    sel(t);if(RM.matches)return;e.preventDefault();e.stopImmediatePropagation();busy=true;var href=t.href;setTimeout(function(){location.href=href;},380);},true);
  /* More: selected while its sheet is open, back to the current page if nothing was chosen */
  var mo=new MutationObserver(function(){var open=!!document.querySelector('.msheet');var m=BAR.querySelector('[data-mt="More"]');
    if(open){if(m)sel(m);}else if(!busy&&home)sel(home);});
  mo.observe(document.body,{childList:true});var RT=document.querySelector('.orby');if(RT)mo.observe(RT,{childList:true});
  new MutationObserver(function(){if(!BAR.querySelector('.mtab.on'))reset();}).observe(BAR,{childList:true});
  addEventListener('pageshow',function(){busy=false;reset();});
  reset();
})();
/* mobile menu icons: one consistent rounded line set for the tab bar and the More sheet */
(function(){
  if(window.__orbyIcons)return;window.__orbyIcons=1;
  var P={
   Overview:'<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M15 21v-7a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v7"/>',
   Requests:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
   Messages:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
   Schedule:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M16 2.5v4M8 2.5v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
   More:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
   Fleet:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
   Crew:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
   Compliance:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
   Logbooks:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
   Maintenance:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
   Damage:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/>',
   Finance:'<path d="M3 21h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3l8 5H4z"/>',
   Wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-3a2 2 0 0 0 0 4h3v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>',
   Incidentals:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
   Clients:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
   Pricing:'<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><path d="M7.5 7.5h.01"/>',
   'Empty legs':'<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18z"/>',
   'ORBY billing':'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
   'Ask ORBY':'<path d="M9.94 14.06 12 21l2.06-6.94L21 12l-6.94-2.06L12 3 9.94 9.94 3 12z"/><path d="M19 3v4M17 5h4"/>',
   'Help and support':'<circle cx="12" cy="12" r="9.5"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
   'Dark mode':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'};
  /* filled versions for the selected state: solid ORBY purple, details cut out in the indicator colour */
  var F={
   Overview:'<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><rect class="c" x="10.1" y="14" width="3.8" height="7.6" rx=".6"/>',
   Requests:'<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path class="c" d="M20.6 12H16l-2 3h-4l-2-3H3.4"/>',
   Messages:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path class="c" d="M8 12h.01M12 12h.01M16 12h.01" stroke-width="2.4"/>',
   Schedule:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path class="s" d="M16 2.5v4M8 2.5v4"/><path class="c" d="M3.9 10h16.2M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" stroke-width="1.9"/>',
   More:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
   Fleet:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
   Crew:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z"/><circle cx="9" cy="7" r="4"/><path class="s" d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
   Compliance:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path class="c" d="m9 12 2 2 4-4" stroke-width="2"/>',
   Logbooks:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/><path class="c" d="M12 8.5v11" stroke-width="1.5"/>',
   Maintenance:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
   Damage:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path class="c" d="M12 9v4M12 17h.01" stroke-width="2"/>',
   Finance:'<path d="M12 3l8 5H4z"/><path class="s" d="M3 21h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/>',
   Wallet:'<rect x="3" y="5" width="18" height="15" rx="2.5"/><path class="s" d="M17 5V4.5A1.5 1.5 0 0 0 15.5 3H5a2 2 0 0 0-2 2"/><circle class="c" cx="16.6" cy="12.6" r="1.3"/>',
   Incidentals:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path class="c" d="M8 8h8M8 12h8M8 16h5"/>',
   Clients:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"/><path class="s" d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path class="c" d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
   Pricing:'<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><path class="c" d="M7.5 7.5h.01" stroke-width="2.6"/>',
   'Empty legs':'<path class="s" d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18z"/>',
   'ORBY billing':'<rect x="2" y="5" width="20" height="14" rx="3"/><path class="c" d="M2.9 10h18.2M6 15h4"/>',
   'Ask ORBY':'<path d="M9.94 14.06 12 21l2.06-6.94L21 12l-6.94-2.06L12 3 9.94 9.94 3 12z"/><path class="s" d="M19 3v4M17 5h4"/>',
   'Help and support':'<circle cx="12" cy="12" r="9.5"/><path class="c" d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" stroke-width="1.9"/>',
   'Dark mode':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'};
  var fsvg=function(n,s){return F[n]?'<svg class="fico" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+F[n]+'</svg>':'';};
  var svg=function(n,s){return '<svg class="oico" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';};
  var swap=function(el,n,s){if(!el||!P[n]||el.querySelector('svg.oico'))return;var old=el.querySelector('svg');if(old)old.outerHTML=svg(n,s)+fsvg(n,s);else el.insertAdjacentHTML('afterbegin',svg(n,s)+fsvg(n,s));if(F[n])el.classList.add('has-f');};
  function bar(){[].forEach.call(document.querySelectorAll('nav.mbar .mtab'),function(t){var n=t.getAttribute('data-mt'),l=((t.querySelector('.ml')||{}).textContent||'').trim();/* the More tab shows the current page when it is one of the More pages */if(n==='More'&&l&&l!=='More'&&P[l])n=l;if(n&&P[n])swap(t.querySelector('.mi'),n,22);});}
  function sheet(s){[].forEach.call(s.querySelectorAll('[data-mg]'),function(g){swap(g.querySelector('.ic'),g.getAttribute('data-mg'),21);});
    [].forEach.call(s.querySelectorAll('.mrowb'),function(r){var t=r.textContent.trim();Object.keys(P).forEach(function(k){if(t.indexOf(k)===0)swap(r,k,20);});});}
  bar();new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches('.msheet'))sheet(n);else if(n.querySelector){var s=n.querySelector('.msheet');if(s)sheet(s);if(n.matches('nav.mbar')||n.querySelector('nav.mbar'))bar();}});});}).observe(document.body,{childList:true,subtree:true});
  var nb=document.querySelector('nav.mbar');if(nb)new MutationObserver(bar).observe(nb,{childList:true,subtree:true});
})();
/* tbtitle: every page except Overview keeps its title in the top bar; on phones the page actions sit in the top bar too */
(function(){
  var main=document.querySelector('main.main');if(!main||/\/(overview|requests)\//.test(location.pathname)||window.__orbyTb)return;window.__orbyTb=1;
  var hd=main.querySelector(':scope>header'),h=hd&&hd.querySelector(':scope>h1');if(!h)return;var name=h.textContent.trim();
  document.body.classList.add('tbpage','tbx');
  var top=document.querySelector('header.top');if(!top)return;
  if(!top.querySelector('.tbtitle')){var t=document.createElement('span');t.className='tbtitle';t.textContent=name;var ws=top.querySelector(':scope>[data-dc-tpl="10"]')||top.querySelector(':scope>a');if(ws&&ws.nextSibling)top.insertBefore(t,ws.nextSibling);else top.appendChild(t);}
  function mt(){if(top.classList.contains('pushed'))return;var m=top.querySelector('.mtitle');if(!m){m=document.createElement('span');m.className='mtitle';top.appendChild(m);}if(m.textContent!==name)m.textContent=name;}
  mt();new MutationObserver(mt).observe(top,{attributes:true,attributeFilter:['class']});
})();
/* tab bars that scroll sideways: fade the edge with more tabs, keep the chosen tab in view */
(function(){if(window.__tabfade)return;window.__tabfade=1;
  function upd(t){var o=t.scrollWidth>t.clientWidth+2;t.toggleAttribute('data-ovl',o&&t.scrollLeft>2);t.toggleAttribute('data-ovr',o&&t.scrollLeft<t.scrollWidth-t.clientWidth-2);}
  function all(){[].forEach.call(document.querySelectorAll('[role="tablist"],.bchips,.fchips,.satt'),function(t){if(!t.__tf){t.__tf=1;t.addEventListener('scroll',function(){upd(t);},{passive:true});}upd(t);var s=t.querySelector('[aria-selected="true"]');if(s&&t.scrollWidth>t.clientWidth+2&&!t.__tfs){t.__tfs=1;t.scrollLeft=Math.max(0,s.offsetLeft-(t.clientWidth-s.offsetWidth)/2);upd(t);}});}
  document.addEventListener('click',function(e){var b=e.target.closest('[role="tab"]'),t=b&&b.closest('[role="tablist"]');if(!t)return;setTimeout(function(){if(t.scrollWidth>t.clientWidth+2)t.scrollTo({left:Math.max(0,b.offsetLeft-(t.clientWidth-b.offsetWidth)/2),behavior:'smooth'});setTimeout(all,350);},30);});
  addEventListener('resize',all);new MutationObserver(function(){clearTimeout(all.t);all.t=setTimeout(all,120);}).observe(document.documentElement,{childList:true,subtree:true});setTimeout(all,300);})();
/* sidebar toggle lives in the top bar, before the logo, so the menu starts at the top of the sidebar */
(function(){if(window.__sbtgl)return;window.__sbtgl=1;function mv(){var b=document.querySelector('aside.panel>.tgl,aside.panel>[data-tgl]'),h=document.querySelector('header.top');if(!b||!h)return;b.classList.add('tgl-top');b.removeAttribute('style');b.title='Show or hide menu labels';h.insertBefore(b,h.firstElementChild);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mv);else mv();})();
/* name-pill widths: each label grows to its own measured width, so the pill opens at an even pace */
(function(){if(window.__orbyPillW)return;window.__orbyPillW=1;
  function m(){var n=document.querySelector('nav.mbar');if(!n)return;[].forEach.call(n.querySelectorAll('.mtab .ml'),function(l){var c=l.cloneNode(true);c.style.cssText='position:absolute;visibility:hidden;max-width:none;width:auto;white-space:nowrap;animation:none;transition:none';l.parentNode.appendChild(c);var w=Math.ceil(c.getBoundingClientRect().width);c.remove();if(w)l.style.setProperty('--lw',(w+2)+'px');});}
  function q(){var n=document.querySelector('nav.mbar');if(!n)return;try{if(sessionStorage.getItem('orby-np')){sessionStorage.removeItem('orby-np');n.classList.add('np-quiet');}}catch(e){}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('nav.mbar a.mtab');if(a&&a.getAttribute('href')&&a.getAttribute('href')!=='#'){try{sessionStorage.setItem('orby-np','1');}catch(x){}}},true);}
  function go(){m();q();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(m);addEventListener('resize',m);})();
/* m-header: phone notifications sheet (scrim, slide-down close, drag to close) */
(function(){if(window.__orbyNpSheet)return;window.__orbyNpSheet=1;var PH=matchMedia('(max-width:760px)'),RM=matchMedia('(prefers-reduced-motion:reduce)');
  function init(){var np=document.querySelector('.npop'),nb=document.querySelector('[data-nbtn]');if(!np||!nb)return;var wrap=np.parentNode,tm=0,closing=0;
    var sc=document.createElement('div');sc.className='npscrim';sc.setAttribute('aria-hidden','true');wrap.insertBefore(sc,np);
    function isOpen(){return nb.getAttribute('aria-expanded')==='true';}
    function sync(){var o=isOpen()&&PH.matches;if(o)document.documentElement.classList.add('np-sheet');sc.classList.toggle('on',o);document.documentElement.classList.toggle('np-open',o);
      if(isOpen()&&closing){clearTimeout(tm);closing=0;np.classList.remove('mout');np.style.removeProperty('--npdy');}}
    new MutationObserver(sync).observe(nb,{attributes:true,attributeFilter:['aria-expanded']});
    new MutationObserver(function(){if(!PH.matches||RM.matches){if(np.hidden)document.documentElement.classList.remove('np-sheet');return;}
      if(np.hidden&&!closing&&!isOpen()&&np.dataset.shown){closing=1;np.hidden=false;np.classList.add('mout');
        tm=setTimeout(function(){np.hidden=true;np.classList.remove('mout');np.style.transform='';np.style.removeProperty('--npdy');closing=0;delete np.dataset.shown;document.documentElement.classList.remove('np-sheet');},150);}
      else if(!np.hidden&&!closing){np.dataset.shown='1';}
      if(np.hidden&&!closing)document.documentElement.classList.remove('np-sheet');}).observe(np,{attributes:true,attributeFilter:['hidden']});
    function shut(){if(isOpen())nb.click();}
    sc.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();shut();});
    var y0=null,dy=0;
    np.addEventListener('touchstart',function(e){if(!PH.matches)return;var head=e.target.closest('.nhead')||e.touches[0].clientY-np.getBoundingClientRect().top<56;var l=np.querySelector('.nlist');if(!head&&!(l&&l.contains(e.target)&&l.scrollTop<=0))return;y0=e.touches[0].clientY;dy=0;},{passive:true});
    np.addEventListener('touchmove',function(e){if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);if(dy>4){np.classList.add('drag');np.style.transform='translateY('+dy+'px)';}},{passive:true});
    np.addEventListener('touchend',function(){if(y0==null)return;y0=null;np.classList.remove('drag');
      if(dy>90){np.style.setProperty('--npdy',dy+'px');np.style.transform='';shut();}
      else if(dy>0){np.classList.add('snap');np.style.transform='';setTimeout(function(){np.classList.remove('snap');},320);}dy=0;});
    PH.addEventListener('change',sync);sync();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
/* phone: page title uses the room the header actions leave */
(function(){var mq=matchMedia('(max-width:760px)');
function fit(){var t=document.querySelector('.mtitle');if(!t)return;if(!mq.matches){t.style.right='';return;}
  var tl=t.getBoundingClientRect().left,L=innerWidth;[].forEach.call(document.querySelectorAll('header.top button,header.top a,header.top [role="button"]'),function(b){var r=b.getBoundingClientRect();if(!r.width||r.left<=tl+4||getComputedStyle(b).visibility==='hidden')return;if(r.left<L)L=r.left;});
  t.style.setProperty('right',Math.max(8,Math.round(innerWidth-L+6))+'px','important');}
addEventListener('load',function(){fit();setTimeout(fit,400);});addEventListener('resize',fit);if(document.readyState!=='loading')setTimeout(fit,50);})();
/* tables: every header follows its column's alignment (right for amounts, centre for toggles) */
(function(){if(window.__thal)return;window.__thal=1;
  var side=function(c){var s=getComputedStyle(c),col=s.flexDirection.indexOf('column')===0;if(/right|end/.test(s.textAlign))return 'R';
    if(s.display.indexOf('flex')>-1){if(col&&/end/.test(s.alignItems))return 'R';if(!col&&/end/.test(s.justifyContent))return 'R';if(!col&&/center/.test(s.justifyContent))return 'C';}
    if(/center/.test(s.textAlign))return 'C';if(/end/.test(s.justifySelf))return 'R';if(/center/.test(s.justifySelf))return 'C';return 'L';};
  function run(){[].forEach.call(document.querySelectorAll('.ltbl'),function(T){var H=null,rows=[];for(var i=0;i<T.children.length;i++){var x=T.children[i];if(x.classList.contains('lth'))H=x;else if(x.classList.contains('ltr')&&x.offsetParent&&rows.length<8)rows.push(x);}
    if(!H||!H.offsetParent||!rows.length||getComputedStyle(H).display==='none')return;
    [].forEach.call(H.children,function(h,i){var cells=rows.map(function(r){return r.children[i];}).filter(function(c){return c&&(c.textContent.trim()||c.querySelector('button,.ftog,input'));});if(!cells.length)return;
      var al=cells.map(side),R=al.filter(function(a){return a==='R';}).length,C=al.filter(function(a){return a==='C';}).length,w=R>cells.length/2?'R':(C>cells.length/2?'C':'L');
      if(h.classList.contains('thr')!==(w==='R'))h.classList.toggle('thr',w==='R');if(h.classList.contains('thc')!==(w==='C'))h.classList.toggle('thc',w==='C');});});}
  var tm,go=function(){clearTimeout(tm);tm=setTimeout(run,80);};
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});addEventListener('resize',go);setTimeout(run,250);})();
/* tables: space after amount columns, action buttons centred in their row */
(function(){if(window.__tsep)return;window.__tsep=1;
  var side=function(c){var s=getComputedStyle(c),col=s.flexDirection.indexOf('column')===0;if(/right|end/.test(s.textAlign))return 'R';
    if(s.display.indexOf('flex')>-1){if(col&&/end/.test(s.alignItems))return 'R';if(!col&&/end/.test(s.justifyContent))return 'R';if(!col&&/center/.test(s.justifyContent))return 'C';}
    if(/center/.test(s.textAlign))return 'C';if(/end/.test(s.justifySelf))return 'R';if(/center/.test(s.justifySelf))return 'C';return 'L';};
  var isAct=function(c){if(!c||!c.children.length)return false;var t=c.cloneNode(true);[].forEach.call(t.querySelectorAll('button,a.cta,a.cta-soft,.ftog,input,label'),function(x){x.remove();});
    return !t.textContent.trim()&&!!c.querySelector('button,a.cta,a.cta-soft,.ftog');};
  var tog=function(el,k,on){if(el&&el.classList.contains(k)!==on)el.classList.toggle(k,on);};
  function run(){[].forEach.call(document.querySelectorAll('.ltbl'),function(T){var H=null,rows=[];for(var i=0;i<T.children.length;i++){var x=T.children[i];if(x.classList.contains('lth'))H=x;else if(x.classList.contains('ltr'))rows.push(x);}
    if(!H||!H.offsetParent||!rows.length||getComputedStyle(H).display==='none')return;var vis=rows.filter(function(r){return r.offsetParent;}).slice(0,8);if(!vis.length)return;
    var n=H.children.length,al=[];
    for(var i=0;i<n;i++){var cs=vis.map(function(r){return r.children[i];}).filter(function(c){return c&&(c.textContent.trim()||c.querySelector('button,.ftog,input'));});
      var a=cs.map(side),R=a.filter(function(v){return v==='R';}).length,C=a.filter(function(v){return v==='C';}).length;al.push(!cs.length?'-':R>cs.length/2?'R':(C>cs.length/2?'C':'L'));}
    for(i=0;i<n;i++){var sep=al[i]==='R'&&i+1<n&&(al[i+1]==='L'||al[i+1]==='C');tog(H.children[i],'tnsep',sep);
      rows.forEach(function(r){var c=r.children[i];tog(c,'tnsep',sep);tog(c,'tact',isAct(c));});}});}
  var tm,go=function(){clearTimeout(tm);tm=setTimeout(run,90);};
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});addEventListener('resize',go);setTimeout(run,300);})();
/* audit fixes: sidebar position, phone back arrow, tab position, add button and tap areas */
(function(){if(window.__orbyAF)return;window.__orbyAF=1;
  var PH=matchMedia('(max-width:760px)'),$=function(s,r){return (r||document).querySelector(s);};
  /* the sidebar opens with the current page in view */
  function side(){var p=$('aside.panel'),a=p&&p.querySelector('a.nav.on');if(!a||PH.matches)return;var r=a.getBoundingClientRect(),q=p.getBoundingClientRect(),b=Math.min(q.bottom,innerHeight);
    if(r.bottom>b-12)p.scrollTop+=r.bottom-b+24;else if(r.top<q.top)p.scrollTop-=q.top-r.top+12;}
  addEventListener('load',function(){side();setTimeout(side,400);});
  /* phone, Settings: the back arrow closes the open section first */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('header.top .mback');if(!b||!PH.matches)return;var k=$('[data-back2]');
    if(k&&k.offsetParent){e.preventDefault();e.stopImmediatePropagation();k.click();}},true);
  /* phone: a tap beside a small checkbox still counts */
  document.addEventListener('click',function(e){if(!PH.matches||!e.target.classList||!e.target.classList.contains('axnc'))return;var i=$('input:not(:disabled)',e.target);if(i)i.click();});
  /* phone: when tab content starts below the screen, bring the tabs up so the change is visible */
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('main [role=tab]');if(!t||!PH.matches)return;var L=t.closest('[role=tablist]');
    setTimeout(function(){if(!L.isConnected)return;var y=L.getBoundingClientRect().top;if(y>innerHeight*.5)scrollBy({top:y-70,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});},60);});
  /* phone: the floating add button steps aside while scrolling down; content fades out behind the tab bar */
  var fade=null;function marks(){if(!PH.matches)return;[].forEach.call(document.querySelectorAll('main header .cta,main>.cta'),function(c){var f=getComputedStyle(c).position==='fixed';if(c.classList.contains('af-fab')!==f)c.classList.toggle('af-fab',f);});
    var bar=$('.mbar');if(!bar)return;if(!fade){fade=document.createElement('div');fade.className='af-fade';fade.setAttribute('aria-hidden','true');bar.parentNode.insertBefore(fade,bar);}
    var s=getComputedStyle(bar),on=s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.1&&bar.getBoundingClientRect().top<innerHeight-10;if(fade.hidden===on)fade.hidden=!on;}
  var tm;function later(){clearTimeout(tm);tm=setTimeout(marks,120);}
  new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});addEventListener('resize',later);setTimeout(marks,200);
  var last=new WeakMap();document.addEventListener('scroll',function(e){if(!PH.matches)return;var n=e.target===document?document.scrollingElement:e.target;if(!n||n.scrollHeight-n.clientHeight<80||(n!==document.scrollingElement&&n.clientHeight<200))return;
    var y=n.scrollTop,l=last.get(n)||0;if(Math.abs(y-l)<8)return;last.set(n,y);var end=y>n.scrollHeight-n.clientHeight-40;document.body.classList.toggle('fabhide',y>l&&y>40&&!end);},{capture:true,passive:true});
})();
/* m-showmore: phone only, long finance lists show 8 rows then "Show all" */
(function(){if(window.__orbyShowMore)return;window.__orbyShowMore=1;var PH=matchMedia('(max-width:760px)'),N=8,busy=0;
  function searching(t){var p=t.closest('.fzpanel');var i=p&&p.querySelector('.ssearch input');return i&&i.value.trim();}
  function one(t){var rows=[].slice.call(t.querySelectorAll(':scope>.ltr'));var nx=t.nextElementSibling,btn=nx&&nx.classList.contains('mxmore')?nx:null;
    var on=PH.matches&&!t.dataset.mxAll&&rows.length>N+2&&!searching(t);
    rows.forEach(function(r,i){var h=on&&i>=N;if(r.classList.contains('mxh')!==h)r.classList.toggle('mxh',h);});
    if(!on){if(btn)btn.remove();return;}
    if(!btn){btn=document.createElement('button');btn.type='button';btn.className='mxmore';t.parentNode.insertBefore(btn,t.nextSibling);
      btn.addEventListener('click',function(){t.dataset.mxAll=1;run();});}
    var txt='Show all '+rows.length;if(btn.textContent!==txt)btn.textContent=txt;}
  function run(){if(busy)return;busy=1;try{[].forEach.call(document.querySelectorAll('.fzpage:is([data-npage],[data-wpage],[data-ipage]) .ltbl.fzt'),one);}finally{setTimeout(function(){busy=0;},0);}}
  function init(){var m=document.querySelector('[data-npage],[data-wpage],[data-ipage]')||document.querySelector('main');if(!m)return;setTimeout(run,0);new MutationObserver(function(){if(!busy)run();}).observe(m,{childList:true,subtree:true});
    document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('.ssearch'))setTimeout(run,0);});PH.addEventListener('change',run);addEventListener('load',run);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
/* theme: kept per tab and window, and changed only by the theme toggle (no syncing between open copies of the app) */
(function(){
  var R=document.querySelector('.orby');if(!R||window.__orbyTheme)return;window.__orbyTheme=1;
  var KEY='orby-theme-tab',PREF='orby-theme-pref',RX=/(?:^|;)orby-theme=(dark|light|system)/,MQ=matchMedia('(prefers-color-scheme: dark)');
  function ok(v){return v==='dark'||v==='light'||v==='system'?v:null;}
  /* this tab's choice first, then the last choice made anywhere; light until someone chooses */
  function read(){var v=null;try{v=sessionStorage.getItem(KEY);}catch(e){}if(!v){var m=RX.exec(window.name||'');if(m)v=m[1];}if(!ok(v)){try{v=localStorage.getItem(PREF);}catch(e){}}return ok(v)||'light';}
  function write(v,keep){try{sessionStorage.setItem(KEY,v);}catch(e){}try{var n=(window.name||'').replace(RX,'').replace(/^;|;$/g,'');window.name=(n?n+';':'')+'orby-theme='+v;}catch(e){}if(keep)try{localStorage.setItem(PREF,v);}catch(e){}}
  var self=0;
  function apply(v){var dk=v==='dark'||(v==='system'&&MQ.matches);if(R.classList.contains('dark')===dk)return;
    var tb=document.querySelector('[data-theme]')||document.querySelector('button[aria-label^="Switch to"]');self=1;if(tb)tb.click();self=0;
    if(R.classList.contains('dark')!==dk)R.classList.toggle('dark',dk);}
  apply(read());write(read());
  /* record the toggle, and only the toggle */
  var tb=document.querySelector('[data-theme]');
  if(tb)tb.addEventListener('click',function(){if(self)return;setTimeout(function(){write(R.classList.contains('dark')?'dark':'light',1);dispatchEvent(new Event('orby-theme'));},0);});
  window.__orbyThemeMode={get:read,set:function(v){if(!ok(v))return;write(v,1);apply(v);}};
  var follow=function(){if(read()==='system')apply('system');};if(MQ.addEventListener)MQ.addEventListener('change',follow);
  addEventListener('pageshow',function(e){if(e.persisted)apply(read());});
})();
/* orby-type-scale-v1 */
