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
var PAGE=/\/requests\//.test(location.pathname)?'requests':(/\/messages\//.test(location.pathname)?'messages':(/\/schedule\//.test(location.pathname)?'schedule':(/\/fleet\//.test(location.pathname)?'fleet':'overview')));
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

/* fleet page */
(function(){
var D={"now": "2026-11-06T08:00:00Z", "ac": [{"reg": "N555EX", "model": "Falcon 50", "sn": "252", "year": 1994, "seats": 9, "mtow": 40780, "payload": 2730, "wb": "Weighed Feb 2024", "base": "OPF", "loc": "OPF", "hours": 18412.6, "cycles": 11903, "eng": [{"pos": "Engine 1", "model": "TFE731-40", "hours": 7204.1, "cycles": 5120}, {"pos": "Engine 2", "model": "TFE731-40", "hours": 7188.5, "cycles": 5108}, {"pos": "Engine 3", "model": "TFE731-40", "hours": 7190.0, "cycles": 5111}], "apu": null, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Jun 2019", "regExp": "Jun 2026", "reweigh": "Wed, Feb 28, 2027", "rate": 5200, "pos": 4100, "instant": true, "listed": true, "owner": {"name": "Example Aircraft Holdings LLC", "contact": "Lena Ortiz", "email": "lena@exampleholdings.example", "hours": 6.2, "trips": 2}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 12, "squawks": [], "mel": [], "due": [{"t": "Phase 2 inspection", "d": "Due in 41 h (airframe hours)", "sev": "info"}]}, {"reg": "N50HV", "model": "Falcon 50", "sn": "276", "year": 1996, "seats": 9, "mtow": 40780, "payload": 2690, "wb": "Weighed Jan 2025", "base": "VNY", "loc": "TEB", "hours": 16288.3, "cycles": 10422, "eng": [{"pos": "Engine 1", "model": "TFE731-40", "hours": 6102.4, "cycles": 4421}, {"pos": "Engine 2", "model": "TFE731-40", "hours": 6110.2, "cycles": 4425}, {"pos": "Engine 3", "model": "TFE731-40", "hours": 6098.7, "cycles": 4418}], "apu": null, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Mar 2020", "regExp": "Mar 2027", "reweigh": "Mon, Jan 31, 2028", "rate": 5100, "pos": 4000, "instant": false, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 9, "squawks": [], "mel": [], "due": []}, {"reg": "N10QR", "model": "Gulfstream G550", "sn": "5214", "year": 2009, "seats": 14, "mtow": 91000, "payload": 6200, "wb": "Weighed Aug 2023", "base": "OPF", "loc": "OPF", "hours": 9204.8, "cycles": 4380, "eng": [{"pos": "Engine 1", "model": "BR710 C4-11", "hours": 9204.8, "cycles": 4380}, {"pos": "Engine 2", "model": "BR710 C4-11", "hours": 9204.8, "cycles": 4380}], "apu": {"model": "RE220", "hours": 6420}, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Aug 2021", "regExp": "Aug 2028", "reweigh": "Tue, Aug 31, 2027", "rate": 11800, "pos": 9200, "instant": false, "listed": true, "owner": {"name": "Calder Aviation Partners", "contact": "Martin Calder", "email": "martin@calderaviation.example", "hours": 0, "trips": 0}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 18, "squawks": [], "mel": [{"item": "Cabin PA system inoperative (ATA 23-31)", "cat": "C", "exp": "Sun, Nov 15", "note": "Category C, 10 calendar days from Nov 5. Placard confirmed. Corrective action not yet scheduled."}], "due": []}, {"reg": "N88TL", "model": "Falcon 2000", "sn": "187", "year": 2002, "seats": 10, "mtow": 35800, "payload": 2400, "wb": "Weighed Dec 2023", "base": "SFO", "loc": "LAX", "hours": 12110.2, "cycles": 8040, "eng": [{"pos": "Engine 1", "model": "CFE738-1-1B", "hours": 6020.5, "cycles": 4310}, {"pos": "Engine 2", "model": "CFE738-1-1B", "hours": 6033.1, "cycles": 4318}], "apu": {"model": "GTCP36-150", "hours": 5110}, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Jan 2022", "regExp": "Jan 2029", "reweigh": "Thu, Dec 31, 2026", "rate": 6900, "pos": 5200, "instant": true, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 11, "squawks": [], "mel": [], "due": [{"t": "Reweigh (135.185)", "d": "Due Thu, Dec 31, 2026", "sev": "warn"}]}, {"reg": "N50OR", "model": "Global 6000", "sn": "9718", "year": 2016, "seats": 13, "mtow": 99500, "payload": 5900, "wb": "Weighed Jun 2024", "base": "TEB", "loc": "TEB", "hours": 4320.5, "cycles": 1612, "eng": [{"pos": "Engine 1", "model": "BR710A2-20", "hours": 4320.5, "cycles": 1612}, {"pos": "Engine 2", "model": "BR710A2-20", "hours": 4320.5, "cycles": 1612}], "apu": {"model": "RE220", "hours": 2210}, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Apr 2023", "regExp": "Apr 2030", "reweigh": "Fri, Jun 30, 2028", "rate": 13500, "pos": 10200, "instant": false, "listed": true, "owner": {"name": "Alder Finch Family Office", "contact": "Nora Alder", "email": "nora@alderfinch.example", "hours": 11.4, "trips": 3}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 22, "squawks": [], "mel": [], "due": [{"t": "Phase 1 inspection", "d": "Due in 38 h (airframe hours)", "sev": "info"}]}, {"reg": "N110B", "model": "Challenger 350", "sn": "20412", "year": 2019, "seats": 9, "mtow": 40600, "payload": 3400, "wb": "Weighed Oct 2024", "base": "VNY", "loc": "VNY", "hours": 2840.1, "cycles": 1904, "eng": [{"pos": "Engine 1", "model": "HTF7350", "hours": 2840.1, "cycles": 1904}, {"pos": "Engine 2", "model": "HTF7350", "hours": 2840.1, "cycles": 1904}], "apu": {"model": "RE100", "hours": 1880}, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Feb 2024", "regExp": "Feb 2031", "reweigh": "Wed, Mar 31, 2027", "rate": 7600, "pos": 5800, "instant": true, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 14, "squawks": [], "mel": [], "due": [{"t": "Engine figures to review", "d": "From ORB-24121 flight log: maintenance accepts or corrects them", "sev": "info"}]}, {"reg": "N92VT", "model": "Challenger 604", "sn": "5521", "year": 2002, "seats": 10, "mtow": 47600, "payload": 3100, "wb": "Weighed May 2024", "base": "DAL", "loc": "DAL", "hours": 10988.4, "cycles": 6210, "eng": [{"pos": "Engine 1", "model": "CF34-3B", "hours": 9912.0, "cycles": 5880}, {"pos": "Engine 2", "model": "CF34-3B", "hours": 9870.4, "cycles": 5861}], "apu": {"model": "GTCP36-150", "hours": 6640}, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Sep 2020", "regExp": "Sep 2027", "reweigh": "Mon, May 31, 2027", "rate": 6600, "pos": 5000, "instant": false, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 8, "squawks": [{"id": "SQ-3318", "ata": "ATA 79", "text": "Engine oil pressure fluctuation (ATA 79)", "aw": true, "opened": "Thu, Nov 5 · 21:40 UTC", "by": "James Whitaker (PIC)", "state": "Grounded by maintenance"}], "mel": [], "due": [{"t": "Scheduled inspection", "d": "Booked Sun, Nov 8 – Mon, Nov 9 (in-house)", "sev": "info"}]}, {"reg": "N415LJ", "model": "Learjet 75 Liberty", "sn": "75-0318", "year": 2021, "seats": 6, "mtow": 21500, "payload": 1600, "wb": "Weighed Jul 2025", "base": "SFO", "loc": "SFO", "hours": 1512.7, "cycles": 1188, "eng": [{"pos": "Engine 1", "model": "TFE731-40BR", "hours": 1512.7, "cycles": 1188}, {"pos": "Engine 2", "model": "TFE731-40BR", "hours": 1512.7, "cycles": 1188}], "apu": null, "prog": "Manufacturer’s program (CAMP)", "regIssued": "Nov 2021", "regExp": "Nov 2028", "reweigh": "Wed, Jul 31, 2030", "rate": 4300, "pos": 3300, "instant": true, "listed": true, "owner": {"name": "Ridgeline Ventures", "contact": "Sam Okoye", "email": "sam@ridgeline.example", "hours": 3.1, "trips": 1}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 10, "squawks": [], "mel": [], "due": [], "hold": {"reason": "Owner request", "until": "2026-11-08T18:00:00Z", "note": "Owner Part 91 flight this weekend", "by": "Morgan Ellery"}}, {"reg": "N27CJ", "model": "Citation CJ3+", "sn": "525B-0712", "year": 2018, "seats": 7, "mtow": 13870, "payload": 1450, "wb": "Weighed Sep 2025", "base": "TEB", "loc": "TEB", "hours": 2214.0, "cycles": 1960, "eng": [{"pos": "Engine 1", "model": "FJ44-3A", "hours": 2214.0, "cycles": 1960}, {"pos": "Engine 2", "model": "FJ44-3A", "hours": 2214.0, "cycles": 1960}], "apu": null, "prog": "Not set", "regIssued": "Oct 2025", "regExp": "Oct 2032", "reweigh": "Tue, Sep 30, 2028", "rate": 3900, "pos": 3000, "instant": false, "listed": false, "imported": "Imported from Avinode Thu, Nov 5", "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": false}, {"t": "Conformity inspection", "on": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": false}], "photos": 6, "squawks": [], "mel": [], "due": [{"t": "Inspection program not set", "d": "Set it in Maintenance before the first release", "sev": "warn"}]}, {"reg": "N06SW", "model": "Phenom 300", "sn": "50500411", "year": 2017, "seats": 7, "mtow": 18387, "payload": 1400, "wb": "Weighed Apr 2024", "base": "VNY", "loc": "VNY", "hours": 3120.9, "cycles": 2690, "eng": [{"pos": "Engine 1", "model": "PW535E", "hours": 3120.9, "cycles": 2690}, {"pos": "Engine 2", "model": "PW535E", "hours": 3120.9, "cycles": 2690}], "apu": null, "prog": "Manufacturer’s program (CAMP)", "regIssued": "May 2022", "regExp": "May 2029", "reweigh": "Sun, Apr 30, 2028", "rate": 3600, "pos": 2800, "instant": false, "listed": false, "off": "Off the fleet since Sat, Oct 31", "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 7, "squawks": [], "mel": [], "due": []}], "trips": [{"reg": "N88TL", "from": "VNY", "to": "LAX", "start": "2026-11-05T01:55:00Z", "end": "2026-11-05T02:39:00Z", "ref": "ORB-24065-2", "kind": "pos", "crew": true, "id": "p0"}, {"reg": "N555EX", "from": "OPF", "to": "TEB", "start": "2026-11-06T08:15:00Z", "end": "2026-11-06T11:00:00Z", "ref": "ORB-24123", "kind": "trip", "crew": false, "id": "e1"}, {"reg": "N555EX", "from": "TEB", "to": "OPF", "start": "2026-11-06T13:30:00Z", "end": "2026-11-06T16:15:00Z", "ref": "ORB-24123-2", "kind": "trip", "crew": false, "id": "e2"}, {"reg": "N50HV", "from": "TEB", "to": "VNY", "start": "2026-11-06T08:30:00Z", "end": "2026-11-06T14:20:00Z", "ref": "ORB-24118", "kind": "trip", "crew": true, "id": "e3"}, {"reg": "N10QR", "from": "OPF", "to": "TEB", "start": "2026-11-06T11:15:00Z", "end": "2026-11-06T14:00:00Z", "ref": "ORB-24110", "kind": "trip", "crew": true, "id": "e4"}, {"reg": "N10QR", "from": "TEB", "to": "OPF", "start": "2026-11-06T16:00:00Z", "end": "2026-11-06T18:45:00Z", "ref": "ORB-24110", "kind": "pos", "crew": true, "id": "e4p"}, {"reg": "N88TL", "from": "LAX", "to": "SFO", "start": "2026-11-06T14:40:00Z", "end": "2026-11-06T15:55:00Z", "ref": "ORB-24116", "kind": "trip", "crew": true, "id": "e5"}, {"reg": "N50OR", "from": "TEB", "to": "MIA", "start": "2026-11-06T17:20:00Z", "end": "2026-11-06T20:15:00Z", "ref": "ORB-24104", "kind": "trip", "crew": true, "id": "e6"}, {"reg": "N110B", "from": "VNY", "to": "LAS", "start": "2026-11-06T20:10:00Z", "end": "2026-11-06T21:00:00Z", "ref": "ORB-24122", "kind": "trip", "crew": false, "id": "e7"}, {"reg": "N50OR", "from": "MIA", "to": "TEB", "start": "2026-11-07T15:00:00Z", "end": "2026-11-07T17:50:00Z", "ref": "ORB-24104-2", "kind": "trip", "crew": true, "id": "e8"}, {"reg": "N88TL", "from": "SFO", "to": "HPN", "start": "2026-11-09T17:00:00Z", "end": "2026-11-09T22:10:00Z", "ref": "ORB-24105", "kind": "pos", "crew": true, "id": "e9p"}, {"reg": "N415LJ", "from": "SFO", "to": "LAS", "start": "2026-11-10T00:30:00Z", "end": "2026-11-10T01:40:00Z", "ref": "ORB-24112", "kind": "trip", "crew": false, "id": "e10"}, {"reg": "N88TL", "from": "HPN", "to": "MIA", "start": "2026-11-10T15:00:00Z", "end": "2026-11-10T17:50:00Z", "ref": "ORB-24105", "kind": "trip", "crew": true, "id": "e9"}, {"reg": "N88TL", "from": "MIA", "to": "SFO", "start": "2026-11-11T14:00:00Z", "end": "2026-11-11T19:40:00Z", "ref": "ORB-24105", "kind": "pos", "crew": false, "id": "e9r"}, {"reg": "N10QR", "from": "OPF", "to": "TEB", "start": "2026-11-13T16:00:00Z", "end": "2026-11-13T18:45:00Z", "ref": "ORB-24117", "kind": "hold", "crew": false, "id": "h1"}], "avinode": [{"reg": "N733XP", "model": "Hawker 800XP", "base": "HPN", "seats": 8}, {"reg": "N618PC", "model": "Pilatus PC-24", "base": "BED", "seats": 8}], "models": ["Falcon 50", "Falcon 2000", "Gulfstream G550", "Global 6000", "Challenger 350", "Challenger 604", "Learjet 75 Liberty", "Citation CJ3+", "Phenom 300", "Hawker 800XP", "Pilatus PC-24"], "sell": ["D085 listing", "Conformity inspection", "Insurance certificate"], "docs": ["Insurance certificate", "D085 listing", "Conformity inspection", "Registration certificate", "Weighing report", "OpSpecs (PDF)"]}, ICON={"email": "M4 6h16v12H4zM4 7l8 6 8-6", "app": "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2", "wa": "M20 11.5a8 8 0 0 1-11.8 7.1L4 20l1.4-4A8 8 0 1 1 20 11.5zM9 9.5c.4 2.4 2.6 4.6 5 5l1.2-1.2-1.8-.9-.9.8a4 4 0 0 1-2.2-2.2l.8-.9-.9-1.8z", "spark": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z", "more": "M5 12h.01M12 12h.01M19 12h.01", "info": "M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "back": "M15 18l-6-6 6-6", "clip": "M20 12.5l-7.8 7.8a5 5 0 0 1-7-7L13 5.5a3.3 3.3 0 0 1 4.7 4.7L10 18a1.7 1.7 0 0 1-2.3-2.3L15 8.3", "send": "M4 12l16-8-6 16-2-7z", "doc": "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6", "pin": "M9 4h6l-1 5 3 3H7l3-3zM12 12v8", "mute": "M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6", "link": "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1", "search": "M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z", "plus": "M12 5v14M5 12h14", "close": "M6 6l12 12M18 6L6 18", "ok": "M5 12.5l4.5 4.5L19 7.5", "warn": "M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "arrow": "M5 12h14M13 6l6 6-6 6", "crew": "M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8", "lock": "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3", "bank": "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18", "cal": "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", "plane": "M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z", "wrench": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z", "left": "M15 18l-6-6 6-6", "right": "M9 6l6 6-6 6", "user": "M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "clock": "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "pin2": "M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "shield": "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z", "tag": "M3 12V4h8l10 10-8 8zM7.5 8.5h.01", "chev": "M9 6l6 6-6 6", "upload": "M12 16V4M7 9l5-5 5 5M4 20h16", "hold": "M10 4H6v16h4zM18 4h-4v16h4z", "edit": "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", "image": "M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15.5 9.5h.01", "sync": "M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4", "gauge": "M12 14l4-4M4.9 19a9 9 0 1 1 14.2 0", "dollar": "M12 3v18M16.5 7.5c-.8-1.2-2.4-2-4.5-2-2.8 0-4.5 1.4-4.5 3.2 0 4.3 9 2.3 9 6.6 0 1.8-1.8 3.2-4.5 3.2-2.3 0-4-.9-4.8-2.3", "off": "M5 12h14", "doc2": "M14 3H6v18h12V7zM14 3v4h4", "x": "M6 6l12 12M18 6 6 18", "building": "M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01"};
var root=document.querySelector('[data-fpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo,soon=window.__orbySoon||function(n){toast(n+' is coming in a later stage of this preview.');};
var NOW=Date.parse(D.now),HOUR=36e5,DAY=864e5,AC=D.ac,TRIPS=D.trips.map(function(t){return Object.assign({},t,{s:Date.parse(t.start),e:Date.parse(t.end)});});
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],p2=function(n){return (n<10?'0':'')+n;};
var hm=function(t){var d=new Date(t);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var dl=function(t){var d=new Date(t);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var when=function(t){return Math.floor(t/DAY)===Math.floor(NOW/DAY)?'Today '+hm(t):dl(t)+' · '+hm(t);};
var money=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
var num=function(n,d){return Number(n).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});};
var acBy=function(r){return AC.find(function(a){return a.reg===r;});};
var st={sel:null,filter:'all',q:'',tab:'over',sort:'status'};

/* ---------- rules (from the product) ---------- */
function status(a){if(a.off)return {k:'off',t:'Off the fleet',c:'mute'};
  var mx=a.squawks.some(function(s){return s.aw&&s.state==='Grounded by maintenance';})?{k:'grounded',t:'Grounded',c:'alert'}:(a.mel.length?{k:'mel',t:'MEL deferral',c:'warn'}:{k:'ready',t:'Ready',c:'ok'});
  if(a.hold&&Date.parse(a.hold.until)>NOW)return {k:'hold',t:'On hold',c:'accent',mx:mx};return mx;}
function missing(a){return D.sell.filter(function(t){var d=a.docs.find(function(x){return x.t===t;});return !d||!d.on;});}
function sellable(a){return !a.off&&!missing(a).length;}
function nextTrips(a){return TRIPS.filter(function(t){return t.reg===a.reg&&t.e>NOW;}).sort(function(x,y){return x.s-y.s;});}
function issue(a){var s=status(a);if(a.off)return {t:a.off,c:'mute'};if(s.k==='grounded')return {t:a.squawks[0].text,c:'alert'};
  if(s.k==='hold')return {t:'Held · '+a.hold.reason+' until '+dl(Date.parse(a.hold.until)),c:'mute'};
  if(!sellable(a))return {t:'Not sellable · '+missing(a).length+' document'+(missing(a).length>1?'s':'')+' missing',c:'warn'};
  if(s.k==='mel')return {t:'MEL deferral expires '+a.mel[0].exp,c:'warn'};
  var w=a.due.find(function(d){return d.sev==='warn';});if(w)return {t:w.t+' · '+w.d.replace(/^Due /,''),c:'warn'};return null;}
var FIL=[['all','All','',function(a){return !a.off;}],['ready','Ready','ok',function(a){return !a.off&&status(a).k==='ready';}],['mel','MEL deferral','warn',function(a){return status(a).k==='mel';}],
  ['grounded','Grounded','alert',function(a){return status(a).k==='grounded';}],['hold','On hold','accent',function(a){return status(a).k==='hold';}],['unsell','Not sellable','warn',function(a){return !a.off&&!sellable(a);}],['off','Off the fleet','',function(a){return !!a.off;}]];

/* ---------- list ---------- */
var L=one('[data-flist]',root),DT=one('[data-fdet]',root),WS=one('[data-fws]',root);
function visible(){var f=FIL.find(function(x){return x[0]===st.filter;})[3],q=st.q.trim().toLowerCase();
  var v=AC.filter(function(a){return f(a)&&(!q||(a.reg+' '+a.model+' '+a.base+' '+a.loc+' '+(a.owner?a.owner.name:'')).toLowerCase().indexOf(q)>-1);});
  var rank={grounded:0,hold:1,mel:2,ready:3,off:4};
  if(st.sort==='status')v.sort(function(x,y){return rank[status(x).k]-rank[status(y).k]||(sellable(x)?1:0)-(sellable(y)?1:0)||x.reg.localeCompare(y.reg);});else v.sort(function(x,y){return x.reg.localeCompare(y.reg);});return v;}
function renderChips(){one('[data-fchips]',root).innerHTML=FIL.map(function(f){var n=AC.filter(f[3]).length;if(!n&&f[0]!=='all')return '';return '<button type="button" data-ff="'+f[0]+'" aria-pressed="'+(st.filter===f[0])+'">'+(f[2]?'<i class="'+f[2]+'"></i>':'')+f[1]+' <b>'+n+'</b></button>';}).join('');}
function renderList(){var v=visible(),box=one('[data-fls]',L);one('[data-flcount]',L).textContent=v.length+' aircraft';
  if(!v.length){box.innerHTML='<div class="fempty"><b>No aircraft match</b><span>'+(st.q?'Nothing matches “'+esc(st.q)+'”. Try a tail number, type or airport.':'No aircraft in this filter.')+'</span></div>';return;}
  box.innerHTML=v.map(function(a){var s=status(a),n=nextTrips(a)[0],is=issue(a);
    return '<button class="fxr'+(a.reg===st.sel?' sel':'')+'" data-reg="'+a.reg+'" aria-current="'+(a.reg===st.sel)+'"><span class="fav">'+ic('plane',18)+'</span><span class="frb"><span class="t"><b>'+a.reg+'</b><span>'+esc(a.model)+'</span><span class="fpill '+s.c+'">'+s.t+'</span></span>'
      +'<span class="l">At '+a.loc+(a.loc===a.base?' (home)':' · home '+a.base)+(n&&!a.off?' · Next '+(Math.floor(n.s/DAY)===Math.floor(NOW/DAY)?hm(n.s):dl(n.s).replace(/^\w+, /,''))+' '+n.from+'→'+n.to:'')+'</span>'
      +(is?'<span class="i '+is.c+'">'+(is.c!=='mute'?ic('warn',11,2.4):'')+esc(is.t)+'</span>':'')+'</span><span class="chev">'+ic('chev',16,2)+'</span></button>';}).join('');}

/* ---------- detail ---------- */
var TABS=[['over','Overview'],['mx','Maintenance'],['docs','Documents'],['rates','Rates and listing'],['owner','Owner']];
function head(a){var s=status(a),sell=sellable(a);
  return '<div class="fapp"><button class="back" data-fback aria-label="Back to Fleet">'+ic('left',20,2.2)+'Fleet</button><span class="sp"></span><button class="mib" data-fmore aria-label="Actions for '+a.reg+'">'+ic('more',20,2.4)+'</button></div>'
   +'<div class="fdh"><span class="fav lg">'+ic('plane',22)+'</span><span class="tt"><h2>'+a.reg+' <span class="fpill lg '+s.c+'">'+s.t+'</span>'+(!a.off&&!sell?'<span class="fpill lg warn">Not sellable</span>':'')+'</h2><p>'+esc(a.model)+' · SN '+esc(a.sn)+' · '+a.year+' · At '+a.loc+(a.loc===a.base?' (home)':' · home '+a.base)+'</p></span>'
   +'<span class="acts">'+(a.off?'<button class="cta sm" data-putback>Put back on the fleet</button>':(a.hold?'<button class="cta-soft sm" data-relhold>Release hold</button>':'<button class="cta-soft sm" data-addhold>'+ic('hold',14)+'Add hold</button>')+'<button class="cta-soft sm" data-edit>'+ic('edit',14)+'Edit</button>')
   +'<button class="mib" data-fmore aria-haspopup="menu" aria-expanded="false" aria-label="More actions">'+ic('more',20,2.4)+'</button>'+menuHtml(a)+'</span></div>'
   +'<div class="ftabs" role="tablist">'+TABS.map(function(t){var badge=t[0]==='mx'?(a.squawks.length+a.mel.length):(t[0]==='docs'?missing(a).length:0);return '<button role="tab" data-fltab="'+t[0]+'" aria-selected="'+(st.tab===t[0])+'">'+t[1]+(badge?' <b>'+badge+'</b>':'')+'</button>';}).join('')+'</div><div class="fdiv"></div>';}
function actions(a){if(a.off)return [['putback','plus','Put back on the fleet']];
  return [a.hold?['relhold','hold','Release hold']:['addhold','hold','Add hold'],['edit','edit','Edit aircraft'],['squawk','warn','Log a squawk'],['upload','upload','Upload a document'],['rates','dollar','Edit rates'],['sched','cal','Open in Schedule'],['takeoff','off','Take off the fleet','dng']];}
function menuHtml(a){return '<div class="fmenu" data-fmenu role="menu" hidden>'+actions(a).map(function(x,i){return (x[3]?'<hr>':'')+'<button class="mi'+(x[3]?' dng':'')+'" role="menuitem" data-fa="'+x[0]+'">'+ic(x[1])+x[2]+'</button>';}).join('')+'</div>';}
function li(icn,cls,b,small,right){return '<div class="fli"><span class="ic '+(cls||'')+'">'+ic(icn,15)+'</span><span class="b"><b>'+b+'</b>'+(small?'<small>'+small+'</small>':'')+'</span>'+(right?'<span class="r">'+right+'</span>':'')+'</div>';}
function statusCard(a){var s=status(a),items='';
  a.squawks.forEach(function(q){items+=li('warn',q.aw?'alert':'warn',esc(q.text),'Squawk '+q.id+' · '+esc(q.state)+' · reported by '+esc(q.by)+', '+esc(q.opened));});
  a.mel.forEach(function(m){items+=li('doc2','warn','MEL deferral · '+esc(m.item),esc(m.note)+' Expires '+esc(m.exp)+'.');});
  a.due.forEach(function(d){items+=li('clock',d.sev==='warn'?'warn':'',esc(d.t),esc(d.d));});
  if(!items)items=li('ok','ok','Nothing open','No open squawks, deferrals or items due.');
  var n='';if(s.k==='hold')n='<div class="fnote"><span><b>On hold: '+esc(a.hold.reason)+'</b>, until '+dl(Date.parse(a.hold.until))+' · '+hm(Date.parse(a.hold.until))+' UTC. '+esc(a.hold.note||'')+' Added by '+esc(a.hold.by)+'.'+(s.mx&&s.mx.k!=='ready'?' Maintenance status underneath: '+s.mx.t+'.':'')+'</span></div>';
  if(s.k==='grounded')n='<div class="fnote alert"><span><b>Grounded by maintenance.</b> Only the maintenance return-to-service workflow can clear a grounding, signed by a certificated person in their own session. Ops can add a hold but cannot mark this aircraft ready.</span></div>';
  return '<div class="fcard full"><h3>Status<button class="mlink" data-soon="Maintenance">Open Maintenance '+ic('arrow',13,2)+'</button></h3>'+n+'<p>Status comes from maintenance: squawks, deferrals and items due. Ops can add a hold on top of it.</p><div class="flistx">'+items+'</div></div>';}
function sellCard(a){var m=missing(a);if(a.off)return '';
  return '<div class="fcard"><h3>Sellable'+(m.length?'':' <span class="fpill ok">Yes</span>')+'</h3>'+(m.length?'<p>'+(a.imported?esc(a.imported)+'. ':'')+'It becomes sellable as soon as the lines below are clear.</p>':'<p>Listed on the ORBY marketplace'+(a.listed?' and Avinode':'')+'.</p>')
    +'<div class="fchk">'+D.sell.map(function(t){var ok=m.indexOf(t)<0;return '<div><i class="'+(ok?'':'no')+'">'+ic(ok?'ok':'close',12,2.6)+'</i><span>'+t+'</span>'+(ok?'<small style="color:var(--mute)">On file</small>':'<button class="mlink" data-upload="'+esc(t)+'">Upload</button>')+'</div>';}).join('')+'</div></div>';}
function nowCard(a){var n=nextTrips(a);
  return '<div class="fcard"><h3>Where and next<button class="mlink" data-fsched>Schedule '+ic('arrow',13,2)+'</button></h3><div class="fbig"><div><span>Now at</span><b>'+a.loc+'</b><small>'+(a.loc===a.base?'Home base':'Home '+a.base)+'</small></div><div><span>Next</span><b>'+(n[0]?hm(n[0].s):'—')+'</b><small>'+(n[0]?(Math.floor(n[0].s/DAY)===Math.floor(NOW/DAY)?'Today':dl(n[0].s))+' · '+n[0].from+' → '+n[0].to:'Nothing scheduled')+'</small></div></div>'
    +(n.length?'<div class="flistx">'+n.slice(0,4).map(function(t){return li(t.kind==='pos'?'plane':(t.kind==='hold'?'hold':'plane'),t.kind==='hold'?'accent':'',t.from+' → '+t.to+' · '+when(t.s)+' UTC',(t.kind==='pos'?'Positioning · ':(t.kind==='hold'?'Tentative hold · ':''))+t.ref+(t.kind!=='hold'&&!t.crew?' · crew not assigned':''));}).join('')+'</div>':'')+'</div>';}
function specCard(a){return '<div class="fcard"><h3>Aircraft<button class="mlink" data-edit>Edit '+ic('edit',13)+'</button></h3><div class="fkv"><span>Type</span><b>'+esc(a.model)+'</b><span>Serial number</span><b>'+esc(a.sn)+'</b><span>Year</span><b>'+a.year+'</b><span>Cabin seats (this layout)</span><b>'+a.seats+'</b><span>MTOW</span><b>'+num(a.mtow)+' lb</b><span>Max payload</span><b>'+num(a.payload)+' lb</b><span>Weight and balance basis</span><b>'+esc(a.wb)+'</b><span>Home base</span><b>'+a.base+'</b></div></div>';}
function airCard(a){return '<div class="fcard"><h3>Airframe hours and cycles</h3><div class="fbig"><div><span>Airframe hours</span><b>'+num(a.hours,1)+'</b><small>From crew flight logs</small></div><div><span>Airframe cycles</span><b>'+num(a.cycles)+'</b><small>Updated today</small></div></div></div>';}
function tabOver(a){return '<div class="fgrid">'+statusCard(a)+nowCard(a)+(sellable(a)||a.off?airCard(a):sellCard(a))+specCard(a)+(sellable(a)&&!a.off?sellCard(a):airCard(a))+'</div>';}
function tabMx(a){var eng='<table class="ftbl"><thead><tr><th>Engine</th><th>Hours</th><th>Cycles</th></tr></thead><tbody>'+a.eng.map(function(e){return '<tr><td><b>'+e.pos+'</b><br><small style="color:var(--mute)">'+esc(e.model)+'</small></td><td>'+num(e.hours,1)+'</td><td>'+num(e.cycles)+'</td></tr>';}).join('')+(a.apu?'<tr><td><b>APU</b><br><small style="color:var(--mute)">'+esc(a.apu.model)+'</small></td><td>'+num(a.apu.hours)+'</td><td>—</td></tr>':'')+'</tbody></table>';
  var sq=a.squawks.length?a.squawks.map(function(q){return li('warn',q.aw?'alert':'warn',esc(q.text),q.id+' · '+esc(q.state)+' · '+esc(q.opened));}).join(''):li('ok','ok','No open squawks.','');
  var mel=a.mel.length?a.mel.map(function(m){return li('doc2','warn',esc(m.item),'Category '+m.cat+' · expires '+esc(m.exp)+'. '+esc(m.note));}).join(''):li('ok','ok','No MEL items in effect.','');
  var due=[{t:'Reweigh (135.185)',d:'Due '+a.reweigh,s:''},{t:'Registration',d:'Issued '+a.regIssued+' · expires '+a.regExp,s:''},{t:'Inspection program',d:a.prog,s:a.prog==='Not set'?'warn':''}].concat(a.due.map(function(x){return {t:x.t,d:x.d,s:x.sev};}));
  return '<div class="fgrid"><div class="fcard full"><div class="fnote"><span>Status comes from maintenance: squawks, deferrals and items due. Ops can add a hold on top of it. Squawks are dispositioned, deferrals signed and returns to service recorded in Maintenance.</span></div></div>'
   +'<div class="fcard"><h3>Squawks<button class="mlink" data-fa="squawk">'+ic('plus',13,2.2)+'Log a squawk</button></h3><div class="flistx">'+sq+'</div></div>'
   +'<div class="fcard"><h3>MEL deferrals</h3><div class="flistx">'+mel+'</div></div>'
   +'<div class="fcard"><h3>Items due</h3><div class="flistx">'+due.map(function(d){return li('clock',d.s==='warn'?'warn':'',esc(d.t),esc(d.d));}).join('')+'</div></div>'
   +'<div class="fcard"><h3>Engines and APU</h3>'+airCard(a).replace('<div class="fcard"><h3>Airframe hours and cycles</h3>','').replace(/<\/div>$/,'')+eng+'</div></div>';}
function tabDocs(a){return '<div class="fgrid"><div class="fcard full"><h3>Documents<button class="mlink" data-fa="upload">'+ic('upload',13,2)+'Upload</button></h3><div class="flistx">'+a.docs.map(function(d){var sellDoc=D.sell.indexOf(d.t)>-1;
    return li('doc2',d.on?'':'warn',esc(d.t),d.on?'On file · '+esc(d.date)+(sellDoc?' · needed to sell':''):'Not on file'+(sellDoc?' · needed before it can be sold':''),d.on?'<button class="mlink" data-doc="'+esc(d.t)+'">View</button><button class="mlink" data-upload="'+esc(d.t)+'">Replace</button>':'<button class="cta-soft sm" data-upload="'+esc(d.t)+'">'+ic('upload',13,2)+'Upload</button>');}).join('')+'</div></div>'
   +'<div class="fcard full"><h3>Photos · '+a.photos+'<button class="mlink" data-addphotos>'+ic('plus',13,2.2)+'Add photos</button></h3>'+photoGrid(a)+'<p>Shown to clients and brokers with the listing. The first photo is the cover.</p></div></div>';}
/* photos: new uploads show first; the rest are the photos already on file */
var PH={};
function photoGrid(a){var up=PH[a.reg]||[],shown=up.slice(0,4).map(function(x,i){return '<span class="has"><img src="'+x.url+'" alt="'+esc(x.name)+'">'+(i===0?'<em>Cover</em>':'')+'</span>';}),old=a.photos-up.length,room=4-shown.length;
  for(var i=0;i<Math.min(room-(a.photos>4?1:0),old);i++)shown.push('<span>'+ic('image',22)+'</span>');
  if(a.photos>4)shown.push('<span class="more">+'+(a.photos-shown.length)+'</span>');
  if(!a.photos)return '<button type="button" class="fpempty" data-addphotos>'+ic('image',22)+'<b>No photos yet</b><small>Add a few so clients can see the cabin.</small></button>';
  return '<div class="fphotos">'+shown.join('')+'</div>';}
function photosDialog(a){var picked=[];
  var grid=function(){return picked.length?'<div class="fpick">'+picked.map(function(x,i){return '<span><img src="'+x.url+'" alt=""><button type="button" class="fpx" data-pxrm="'+i+'" aria-label="Remove '+esc(x.name)+'">'+ic('x',13,2.4)+'</button></span>';}).join('')+'</div>':'';};
  var d=dialog({title:'Add photos · '+a.reg,sub:'JPG, PNG or HEIC, up to 10 MB each. Clients see them with the listing.',
   body:'<label class="fdrop" data-fdrop><input type="file" accept="image/*" multiple data-pfiles hidden>'+ic('image',26)+'<b>Drop photos here or <u>choose files</u></b><small>Cabin, seating, galley and exterior work best.</small></label><div data-pgrid></div><span class="derr" data-perr></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add photos',cls:'cta sm',onClick:function(el){if(!picked.length){one('[data-perr]',el).textContent='Choose at least one photo.';return false;}
     var n=picked.length;PH[a.reg]=picked.concat(PH[a.reg]||[]);a.photos+=n;render();
     toast(n+(n>1?' photos':' photo')+' added to '+a.reg+'.',{action:'Undo',onAction:function(){PH[a.reg]=PH[a.reg].slice(n);a.photos-=n;render();}});}}]});
  var el=d.el,add=function(files){var bad=0;[].slice.call(files).forEach(function(f){if(!/^image\//.test(f.type)||f.size>10485760){bad++;return;}if(picked.length<20)picked.push({name:f.name,url:URL.createObjectURL(f)});});
    one('[data-pgrid]',el).innerHTML=grid();one('[data-perr]',el).textContent=bad?bad+(bad>1?' files weren’t added: ':' file wasn’t added: ')+'use an image under 10 MB.':'';};
  one('[data-pfiles]',el).addEventListener('change',function(e){add(e.target.files);e.target.value='';});
  var dz=one('[data-fdrop]',el);['dragenter','dragover'].forEach(function(k){dz.addEventListener(k,function(e){e.preventDefault();dz.classList.add('on');});});['dragleave','drop'].forEach(function(k){dz.addEventListener(k,function(e){e.preventDefault();dz.classList.remove('on');});});
  dz.addEventListener('drop',function(e){if(e.dataTransfer&&e.dataTransfer.files)add(e.dataTransfer.files);});
  el.addEventListener('click',function(e){var b=e.target.closest('[data-pxrm]');if(b){picked.splice(+b.dataset.pxrm,1);one('[data-pgrid]',el).innerHTML=grid();}});}
function tabRates(a){return '<div class="fgrid"><div class="fcard"><h3>Rates<button class="mlink" data-fa="rates">'+ic('edit',13)+'Edit</button></h3><div class="fbig"><div><span>Hourly rate</span><b>'+money(a.rate)+'</b><small>Per flight hour</small></div><div><span>Positioning rate</span><b>'+money(a.pos)+'</b><small>Per hour, no passengers</small></div></div><p>Brokers see these rates on your Avinode listing.</p></div>'
   +'<div class="fcard"><h3>Listing</h3><div class="fli"><span class="ic accent">'+ic('sync',15)+'</span><span class="b"><b>Avinode</b><small>'+(a.listed?'Listed with these rates':'Not listed yet')+'</small></span><span class="r"><span class="fpill '+(a.listed?'ok':'mute')+'">'+(a.listed?'Listed':'Not listed')+'</span></span></div>'
   +'<div class="fli"><span class="ic accent">'+ic('spark',15)+'</span><span class="b"><b>Instant Book for this aircraft</b><small>Clients book at these rates without a quote, when the aircraft is free and sellable.</small></span><span class="r"><button class="ftog" role="switch" data-instant aria-checked="'+(!!a.instant)+'" aria-label="Instant Book"'+(sellable(a)?'':' disabled')+'></button></span></div></div>'+sellCard(a)+'</div>';}
function tabOwner(a){var o=a.owner;if(!o)return '<div class="fgrid"><div class="fcard full"><h3>Owner</h3><p>Owned by your company. No owner statements or owner trips for this aircraft.</p><div><button class="cta-soft sm" data-edit>'+ic('plus',13,2.2)+'Add an owner</button></div></div></div>';
  return '<div class="fgrid"><div class="fcard"><h3>Registered owner<button class="mlink" data-edit>Edit '+ic('edit',13)+'</button></h3><div class="fkv"><span>Registered owner</span><b>'+esc(o.name)+'</b><span>Owner contact</span><b>'+esc(o.contact)+'</b><span>Owner email</span><b>'+esc(o.email)+'</b></div><p>Gets statements and approves owner trips.</p></div>'
   +'<div class="fcard"><h3>This month</h3><div class="fbig"><div><span>Owner hours</span><b>'+num(o.hours,1)+'</b><small>Owner Part 91 flights</small></div><div><span>Owner trips</span><b>'+o.trips+'</b><small>November</small></div></div>'+(o.hours?'':'<p>Nobody flew this aircraft this month.</p>')+'<div><button class="cta-soft sm" data-soon="Owner statements">Owner statements</button></div></div></div>';}
function renderDetail(){var a=acBy(st.sel);if(!a){DT.innerHTML='<div class="fempty" style="margin:auto"><b>Select an aircraft</b><span>Status, maintenance, documents, rates and owner, one aircraft at a time.</span></div>';return;}
  var body=st.tab==='mx'?tabMx(a):(st.tab==='docs'?tabDocs(a):(st.tab==='rates'?tabRates(a):(st.tab==='owner'?tabOwner(a):tabOver(a))));
  var y=(one('.fdb',DT)||{}).scrollTop||0,same=DT.dataset.view===a.reg+st.tab;
  DT.innerHTML=head(a)+'<div class="fdb">'+(a.off?'<div class="fnote" style="margin-bottom:18px"><span><b>'+esc(a.off)+'.</b> Its records stay on file, read-only. Put it back on the fleet to fly and sell it again.</span></div>':'')+body+'</div>';DT.dataset.view=a.reg+st.tab;if(same)one('.fdb',DT).scrollTop=y;}
function render(){renderChips();renderList();renderDetail();}
function select(reg,push){st.sel=reg;st.tab='over';if(push!==false)WS.classList.add('open');history.replaceState(null,'','#'+reg);render();var d=one('.fdb',DT);if(d)d.scrollTop=0;}

/* ---------- dialogs ---------- */
function snap(){return JSON.parse(JSON.stringify(AC));}
function restore(s){AC.length=0;s.forEach(function(x){AC.push(x);});render();}
var dtl=function(t){var d=new Date(t);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate())+'T'+p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
function holdDialog(a){var st0=status(a);
  dialog({title:'Add hold · '+a.reg,sub:'Ops can add a hold on top of maintenance status. The aircraft can’t be sold or released while it is held.',
    body:'<div class="fpick">'+[['Owner request','The owner needs the aircraft'],['Insurance review','Waiting on the insurer'],['Other','Say why in the note']].map(function(x,i){return '<label><input type="radio" name="hr" value="'+x[0]+'"'+(i?'':' checked')+'><span><b>'+x[0]+'</b><small>'+x[1]+'</small></span></label>';}).join('')+'</div>'
     +'<div class="dgrid"><label class="dlab">Until (UTC)<input class="dfield" type="datetime-local" data-hu value="'+dtl(NOW+2*DAY)+'"></label><label class="dlab"><span>Note <span style="font-weight:400;color:var(--mute)">(optional)</span></span><input class="dfield" data-hn placeholder="Visible to your team"></label></div>'
     +(st0.k==='grounded'?'<div class="dnote">The grounding stays until maintenance returns the aircraft to service.</div>':'')+(nextTrips(a).filter(function(t){return t.kind!=='hold';}).length?'<div class="dwarn">'+a.reg+' has '+nextTrips(a).filter(function(t){return t.kind!=='hold';}).slice(0,3).map(function(t){return t.ref+' '+t.from+' → '+t.to+' on '+dl(t.s);}).join(', ')+'. Check them on the Schedule if the hold covers them.</div>':'')+'<span class="derr" data-holderr></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add hold',cls:'cta sm',onClick:function(el){var u=Date.parse(one('[data-hu]',el).value+':00Z'),r=one('input[name=hr]:checked',el).value,n=one('[data-hn]',el).value.trim();
      if(isNaN(u)||u<=NOW){one('[data-holderr]',el).textContent='Pick a time after now.';return false;}if(r==='Other'&&!n){one('[data-holderr]',el).textContent='Say why in the note.';return false;}
      var k=snap();a.hold={reason:r,until:new Date(u).toISOString(),note:n,by:'Morgan Ellery'};render();toast(a.reg+' is on hold until '+dl(u)+'.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function releaseHold(a){dialog({title:'Release the hold on '+a.reg+'?',sub:a.hold.reason+' · until '+dl(Date.parse(a.hold.until)),body:'<p style="margin:0">The aircraft goes back to its maintenance status ('+(status(Object.assign({},a,{hold:null})).t)+') and can be sold and released again.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Release hold',cls:'cta sm',onClick:function(){var k=snap();a.hold=null;render();toast('Hold released on '+a.reg+'.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function formBody(a){var o=(a&&a.owner)||{};var f=function(l,attr,v,ph,cls,type){return '<label class="dlab'+(cls?' '+cls:'')+'">'+l+'<input class="dfield" '+attr+' value="'+esc(v==null?'':v)+'"'+(ph?' placeholder="'+ph+'"':'')+(type?' type="'+type+'"':'')+'></label>';};
  return '<p class="fsec">Aircraft</p><div class="dgrid">'+f('Tail number','data-ft'+(a?' disabled':''),a?a.reg:'','N123AB')+'<label class="dlab">Type<select class="dfield" data-fm>'+D.models.map(function(m){return '<option'+(a&&a.model===m?' selected':'')+'>'+m+'</option>';}).join('')+'</select></label>'+f('Serial number','data-fsn',a?a.sn:'','')+f('Home base','data-fb maxlength="4"',a?a.base:'','TEB')+'</div>'
   +'<p class="fsec">Cabin and weights</p><div class="dgrid">'+f('Cabin seats (this layout)','data-fse inputmode="numeric"',a?a.seats:'','8')+f('MTOW (lb)','data-fmt inputmode="numeric"',a?a.mtow:'','30000')+f('Max payload (lb)','data-fpl inputmode="numeric"',a?a.payload:'','2500')+f('Weight and balance basis','data-fwb',a?a.wb:'','Weighed Jan 2026')+'</div>'
   +(a?'':'<p class="fsec">Airframe baseline</p><div class="dgrid">'+f('Airframe hours','data-fh inputmode="decimal"','','1234.5')+f('Airframe cycles','data-fc inputmode="numeric"','','980')+f('Registration issued (month)','data-fri type="month"','','','')+f('Insurance reference','data-fir','','Policy number')+'</div>')
   +'<p class="fsec">Owner <span style="font-weight:500;text-transform:none;letter-spacing:0">(optional, for managed aircraft)</span></p><div class="dgrid">'+f('Registered owner','data-fon',o.name,'Company or person','full')+f('Owner contact','data-foc',o.contact,'Name')+f('Owner email','data-foe',o.email,'name@example.com','','email')+'</div><span class="derr" data-ferr></span>';}
function readForm(el,isNew){var v=function(s){var x=one(s,el);return x?x.value.trim():'';},err=function(t){one('[data-ferr]',el).textContent=t;return null;};
  var t=v('[data-ft]').toUpperCase();if(isNew){if(!t)return err('Enter a tail number.');if(!/^N[0-9A-Z]{1,5}$/.test(t))return err('Use a US registration, like N123AB.');if(acBy(t))return err(t+' is already in your fleet.');}
  var se=v('[data-fse]'),mt=v('[data-fmt]'),pl=v('[data-fpl]');if(!/^\d+$/.test(se)||!/^\d+$/.test(mt))return err('Seats and MTOW are whole numbers.');if(pl&&!/^\d+$/.test(pl))return err('Max payload is a whole number.');
  var b=v('[data-fb]').toUpperCase();if(!/^[A-Z0-9]{3,4}$/.test(b))return err('Enter the home base airport code, like TEB.');
  var out={reg:t,model:v('[data-fm]'),sn:v('[data-fsn]')||'—',base:b,seats:+se,mtow:+mt,payload:+(pl||0),wb:v('[data-fwb]')||'Not on file'};
  if(isNew){var h=v('[data-fh]'),c=v('[data-fc]');if(!h||isNaN(+h))return err('Enter the airframe hours.');if(!/^\d+$/.test(c))return err('Enter the airframe cycles.');out.hours=+h;out.cycles=+c;out.regIssued=v('[data-fri]')||'—';}
  var on=v('[data-fon]');out.owner=on?{name:on,contact:v('[data-foc]'),email:v('[data-foe]'),hours:0,trips:0}:null;return out;}
function addDialog(){dialog({wide:true,title:'Add an aircraft',sub:'It starts not sellable until the D085 listing and conformity inspection are on file.',body:formBody(null),actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add aircraft',cls:'cta sm',onClick:function(el){var r=readForm(el,true);if(!r)return false;
  var k=snap();AC.push(Object.assign(r,{year:new Date(NOW).getUTCFullYear(),loc:r.base,eng:[],apu:null,prog:'Not set',regExp:'—',reweigh:'—',rate:0,pos:0,instant:false,listed:false,imported:'Added just now',photos:0,squawks:[],mel:[],due:[{t:'Inspection program not set',d:'Set it in Maintenance before the first release',sev:'warn'}],
    docs:D.docs.map(function(d){return {t:d,on:false};})}));st.filter='all';select(r.reg,!matchMedia('(min-width:1101px)').matches?true:false);
  toast(r.reg+' added. Not sellable until D085 and conformity are on file.',{action:'Undo',onAction:function(){restore(k);st.sel=null;render();}});}}]});}
function editDialog(a){var dl2=dialog({wide:true,title:'Edit aircraft · '+a.reg,sub:a.model+' · SN '+a.sn,body:formBody(a),actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save changes',cls:'cta sm',onClick:function(el){var r=readForm(el,false);if(!r)return false;
  var k=snap();['model','sn','base','seats','mtow','payload','wb'].forEach(function(x){a[x]=r[x];});if(r.owner)a.owner=Object.assign({hours:0,trips:0},a.owner||{},r.owner);else a.owner=null;render();toast('Aircraft updated. Dispatch checks the new weights on the next release.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function importDialog(){var have=D.avinode.filter(function(x){return !acBy(x.reg);});
  if(!have.length){dialog({title:'Import from Avinode',body:'<div class="fempty" style="padding:20px"><b>Everything in Avinode is already here.</b><span>New aircraft you add in Avinode show here.</span></div>',actions:[{label:'Done',cls:'cta-soft sm'}]});return;}
  dialog({title:'Import from Avinode',sub:'Aircraft on your Avinode account that aren’t in ORBY yet. They come in as not sellable.',body:'<div class="fpick">'+have.map(function(x){return '<label><input type="checkbox" value="'+x.reg+'" checked><span><b>'+x.reg+' · '+esc(x.model)+'</b><small>'+x.base+' · '+x.seats+' seats</small></span></label>';}).join('')+'</div><div class="dnote">Hours and cycles are replaced by your tracking partner on the next sync. The aircraft starts not sellable.</div><span class="derr" data-ierr></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Import',cls:'cta sm',onClick:function(el){var pick=all('.fpick input:checked',el).map(function(i){return i.value;});if(!pick.length){one('[data-ierr]',el).textContent='Pick at least one aircraft.';return false;}
      var k=snap();pick.forEach(function(r){var x=D.avinode.find(function(y){return y.reg===r;});AC.push({reg:x.reg,model:x.model,sn:'—',year:'—',seats:x.seats,mtow:0,payload:0,wb:'Not on file',base:x.base,loc:x.base,hours:0,cycles:0,eng:[],apu:null,prog:'Not set',regIssued:'—',regExp:'—',reweigh:'—',rate:0,pos:0,instant:false,listed:true,imported:'Imported from Avinode just now',owner:null,photos:0,squawks:[],mel:[],due:[{t:'Inspection program not set',d:'Set it in Maintenance before the first release',sev:'warn'}],docs:D.docs.map(function(d){return {t:d,on:d==='Registration certificate'};})});});
      st.filter='unsell';render();toast(pick.length+' aircraft imported from Avinode as not sellable.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function squawkDialog(a){dialog({title:'Log a squawk · '+a.reg,sub:'Maintenance decides airworthiness. Dispatch sees it on the next release check for this aircraft.',
  body:'<label class="dlab">What’s wrong<textarea class="dfield" data-sq rows="3" placeholder="What the crew or ground team saw"></textarea></label><div class="dgrid"><label class="dlab"><span>ATA chapter <span style="font-weight:400;color:var(--mute)">(optional)</span></span><input class="dfield" data-sa placeholder="ATA 21"></label><label class="dlab"><span>Where <span style="font-weight:400;color:var(--mute)">(optional)</span></span><input class="dfield" data-sw placeholder="Cabin, left wing…"></label></div>'
   +'<div class="fpick"><label><input type="radio" name="aw" value="1"><span><b>Affects airworthiness</b><small>Maintenance reviews it before the next release</small></span></label><label><input type="radio" name="aw" value="0" checked><span><b>Not an airworthiness item</b><small>Cabin or cosmetic, for example</small></span></label></div><span class="derr" data-serr></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Log squawk',cls:'cta sm',onClick:function(el){var t=one('[data-sq]',el).value.trim();if(t.length<6){one('[data-serr]',el).textContent='Add a note for the squawk.';return false;}
    var k=snap(),aw=one('input[name=aw]:checked',el).value==='1',ata=one('[data-sa]',el).value.trim();a.squawks.push({id:'SQ-'+(3400+a.squawks.length+Math.floor(Math.random()*90)),ata:ata,text:t+(ata?' ('+ata+')':''),aw:aw,opened:'Just now',by:'Morgan Ellery',state:'Awaiting maintenance disposition'});st.tab='mx';render();
    toast('Squawk logged. Maintenance decides airworthiness.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function uploadDialog(a,doc){dialog({title:'Upload a document · '+a.reg,sub:'PDF or photo, up to 10 MB.',
  body:'<label class="dlab">Document<select class="dfield" data-ud>'+a.docs.map(function(d){return '<option'+(d.t===doc?' selected':'')+'>'+d.t+'</option>';}).join('')+'</select></label><label class="dlab">File<input class="dfield" type="file" data-uf accept=".pdf,image/*" style="padding-top:10px"></label><label class="dlab"><span>Expires <span style="font-weight:400;color:var(--mute)">(if it does)</span></span><input class="dfield" type="date" data-ue></label><span class="derr" data-uerr></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Upload',cls:'cta sm',onClick:function(el){var f=one('[data-uf]',el);if(!f.files.length){one('[data-uerr]',el).textContent='Choose a file.';return false;}
    var k=snap(),t=one('[data-ud]',el).value,was=sellable(a),d=a.docs.find(function(x){return x.t===t;});d.on=true;d.date='Uploaded just now';if(!was&&sellable(a)){a.listed=true;a.imported=null;}render();
    toast(!was&&sellable(a)?t+' on file. '+a.reg+' is sellable now.':t+' on file.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function ratesDialog(a){dialog({title:'Edit rates · '+a.reg,sub:'Brokers see these rates on your Avinode listing.',
  body:'<div class="dgrid"><label class="dlab">Hourly rate (USD)<input class="dfield" data-rh inputmode="numeric" value="'+(a.rate||'')+'" placeholder="5000"></label><label class="dlab">Positioning rate (USD)<input class="dfield" data-rp inputmode="numeric" value="'+(a.pos||'')+'" placeholder="4000"></label></div><span class="derr" data-rerr></span>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save rates',cls:'cta sm',onClick:function(el){var h=one('[data-rh]',el).value.replace(/[,$\s]/g,''),p=one('[data-rp]',el).value.replace(/[,$\s]/g,'');
    if(!/^\d+$/.test(h)||+h<100){one('[data-rerr]',el).textContent='Enter the hourly rate in whole dollars.';return false;}if(!/^\d+$/.test(p)||+p<100){one('[data-rerr]',el).textContent='Enter the positioning rate in whole dollars.';return false;}
    var k=snap();a.rate=+h;a.pos=+p;render();toast('Rates saved. Avinode shows them on the next sync.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function takeOff(a){var tr=nextTrips(a).filter(function(t){return t.kind!=='hold';});
  dialog({title:'Take '+a.reg+' off the fleet?',sub:a.model+' · '+a.base,body:'<p style="margin:0">It leaves your fleet today. Its records stay on file, read-only. Aircraft join and leave your subscription with your fleet, prorated by the day.</p>'+(tr.length?'<div class="dwarn">'+a.reg+' has '+tr.length+' trip'+(tr.length>1?'s':'')+' on the schedule: '+tr.slice(0,3).map(function(t){return t.ref+' on '+dl(t.s);}).join(', ')+'. Reassign them on the Schedule.</div>':''),
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Take off the fleet',cls:'danger',onClick:function(){var k=snap();a.off='Off the fleet since today';a.hold=null;st.filter='off';render();toast(a.reg+' is off the fleet.',{action:'Undo',onAction:function(){restore(k);st.filter='all';render();}});}}]});}
function putBack(a){dialog({title:'Put '+a.reg+' back on the fleet?',body:'<p style="margin:0">It is available again from today, and ORBY bills it from today (prorated by the day). Its maintenance status and documents carry over.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Put back on the fleet',cls:'cta sm',onClick:function(){var k=snap();a.off=null;st.filter='all';render();toast(a.reg+' is back on the fleet.',{action:'Undo',onAction:function(){restore(k);}});}}]});}
function sheet(a){var d=dialog({title:a.reg,sub:a.model,body:'<div class="fsheet">'+actions(a).map(function(x){return '<button data-fa="'+x[0]+'" class="'+(x[3]||'')+'">'+ic(x[1],18)+x[2]+'</button>';}).join('')+'</div>',actions:[{label:'Cancel',cls:'cta-soft sm'}]});
  one('.fsheet',d.el).addEventListener('click',function(e){var b=e.target.closest('[data-fa]');if(!b)return;d.close();setTimeout(function(){act(b.dataset.fa,a);},60);});}
function act(k,a){if(k==='addhold')holdDialog(a);else if(k==='relhold')releaseHold(a);else if(k==='edit')editDialog(a);else if(k==='squawk')squawkDialog(a);else if(k==='upload')uploadDialog(a);else if(k==='rates')ratesDialog(a);
  else if(k==='sched')go('schedule#');else if(k==='takeoff')takeOff(a);else if(k==='putback')putBack(a);}

/* ---------- events ---------- */
function closeMenu(){var m=one('[data-fmenu]',DT);if(m&&!m.hidden){m.hidden=true;all('[data-fmore]',DT).forEach(function(b){b.setAttribute('aria-expanded','false');});}}
document.addEventListener('click',function(e){if(!e.target.closest('[data-fmore],[data-fmenu]'))closeMenu();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.querySelector('.dscrim')){var m=one('[data-fmenu]',DT);if(m&&!m.hidden){closeMenu();return;}if(WS.classList.contains('open')&&matchMedia('(max-width:1100px)').matches){WS.classList.remove('open');}}});
root.addEventListener('click',function(e){var t=e.target,a=acBy(st.sel),x;
  if((x=t.closest('[data-ff]'))){st.filter=x.dataset.ff;render();return;}
  if((x=t.closest('[data-reg]'))){select(x.dataset.reg);return;}
  if(t.closest('[data-fadd]')){addDialog();return;}
  if(t.closest('[data-fimport]')){importDialog();return;}
  if(t.closest('[data-fback]')){WS.classList.remove('open');history.replaceState(null,'',location.pathname);var r=one('[data-reg="'+st.sel+'"]',L);r&&r.focus();return;}
  if(!a)return;
  if((x=t.closest('[data-fltab]'))){st.tab=x.dataset.fltab;renderDetail();one('.fdb',DT).scrollTop=0;return;}
  if((x=t.closest('[data-fmore]'))){if(matchMedia('(max-width:760px)').matches||!x.closest('.acts')){sheet(a);return;}var m=one('[data-fmenu]',DT);m.hidden=!m.hidden;x.setAttribute('aria-expanded',!m.hidden);if(!m.hidden)one('.mi',m).focus();return;}
  if((x=t.closest('[data-fa]'))){closeMenu();act(x.dataset.fa,a);return;}
  if(t.closest('[data-addhold]')){holdDialog(a);return;}
  if(t.closest('[data-relhold]')){releaseHold(a);return;}
  if(t.closest('[data-edit]')){editDialog(a);return;}
  if(t.closest('[data-putback]')){putBack(a);return;}
  if(t.closest('[data-fsched]')){go('schedule#');return;}
  if(t.closest('[data-addphotos]')){photosDialog(a);return;}if((x=t.closest('[data-upload]'))){uploadDialog(a,x.dataset.upload);return;}
  if((x=t.closest('[data-doc]'))){dialog({wide:true,title:x.dataset.doc+' · '+a.reg,sub:'On file',body:'<div class="doc" style="min-height:240px;display:flex;flex-direction:column;gap:10px"><b style="font-size:15.5px">'+esc(x.dataset.doc)+'</b><span class="dm">'+a.reg+' · '+esc(a.model)+'</span><span class="dm" style="margin-top:auto">Sample workspace: a preview of the document shows here.</span></div>',actions:[{label:'Close',cls:'cta-soft sm'}]});return;}
  if((x=t.closest('[data-instant]'))){if(x.disabled)return;var k=snap();a.instant=!a.instant;render();toast('Instant Book is '+(a.instant?'on':'off')+' for '+a.reg+'.',{action:'Undo',onAction:function(){restore(k);}});return;}
  if((x=t.closest('[data-soon]'))){soon(x.dataset.soon);return;}});
one('[data-fsearch]',root).addEventListener('input',function(e){st.q=e.target.value;renderList();});
one('[data-fsort]',root).addEventListener('change',function(e){st.sort=e.target.value;renderList();});
function fit(){var de=document.documentElement;de.style.setProperty('--mtop',Math.max(0,Math.round(root.getBoundingClientRect().top+scrollY))+'px');
  var mb=one('.mbar'),bh=0;if(mb&&getComputedStyle(mb).display!=='none'&&mb.getBoundingClientRect().height>0)bh=innerHeight-mb.getBoundingClientRect().top;de.style.setProperty('--mbot',(bh?bh+14:24)+'px');}
fit();addEventListener('resize',fit);addEventListener('load',fit);
/* fleet map (phone) */
var FMAP={SFO:[46,112,'b'],VNY:[104,168,'r'],LAX:[66,226,'b'],LAS:[172,138,'b'],ASE:[262,100,'b'],DAL:[340,212,'b'],TEB:[530,100,'b'],HPN:[556,66,'l'],OPF:[468,214,'l'],MIA:[488,262,'l']};
var FMR={alert:0,warn:1,accent:2,ok:3,mute:4},FMC={alert:'var(--alert)',warn:'var(--warn)',accent:'var(--accent)',ok:'var(--ok)',mute:'var(--mute)'};
var _fmVis=visible;st.ap=st.ap||'';
visible=function(){var v=_fmVis();return st.ap?v.filter(function(a){return a.loc===st.ap;}):v;};
function fmGroups(){var g={};_fmVis().forEach(function(a){if(!FMAP[a.loc])return;(g[a.loc]=g[a.loc]||[]).push(a);});
  Object.keys(g).forEach(function(k){g[k].sort(function(x,y){return FMR[status(x).c]-FMR[status(y).c];});});return g;}
function fmTrips(){return TRIPS.filter(function(t){return t.kind!=='hold'&&t.e>NOW&&t.s<NOW+DAY&&FMAP[t.from]&&FMAP[t.to]&&acBy(t.reg)&&!acBy(t.reg).off;});}
function fmSvg(big){var g=fmGroups(),tr=fmTrips(),fs=big?17:21,K=big?1.75:1,P=function(k){var p=FMAP[k];return [p[0],Math.round(54+(p[1]-54)*K),p[2]];},s='<svg viewBox="0 54 600 '+Math.round(248*K)+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Where the fleet is now">';
  s+='<g class="fmg">';for(var x=100;x<600;x+=100)s+='<line x1="'+x+'" y1="54" x2="'+x+'" y2="'+Math.round(54+248*K)+'"/>';for(var y=110;y<300;y+=70)s+='<line x1="0" y1="'+Math.round(54+(y-54)*K)+'" x2="600" y2="'+Math.round(54+(y-54)*K)+'"/>';s+='</g>';
  tr.forEach(function(t,i){var a=P(t.from),b=P(t.to),mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-Math.max(28,Math.abs(a[0]-b[0])*.22);
    s+='<path class="fmr'+(t.kind==='pos'?' pos':'')+'" d="M'+a[0]+' '+a[1]+' Q'+mx+' '+my+' '+b[0]+' '+b[1]+'" style="animation-delay:'+(i*.15)+'s"/>';});
  Object.keys(FMAP).forEach(function(k){var p=P(k),l=g[k];
    if(!l){if(tr.some(function(t){return t.from===k||t.to===k;}))s+='<g class="fmo"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5"/><text x="'+(p[2]==='l'?p[0]-11:(p[2]==='r'?p[0]+11:p[0]))+'" y="'+(p[2]==='b'?p[1]+fs:p[1]+fs*.3)+'" text-anchor="'+(p[2]==='l'?'end':(p[2]==='r'?'start':'middle'))+'" font-size="'+(fs-4)+'">'+k+'</text></g>';return;}
    var c=status(l[0]).c,on=st.ap===k,r=big?15:17,d=p[2],lx=d==='r'?p[0]+r+6:(d==='l'?p[0]-r-6:p[0]),ly=d==='b'?p[1]+r+fs+1:p[1]+fs*.34,an=d==='r'?'start':(d==='l'?'end':'middle');
    s+='<g class="fmp'+(on?' on':'')+(st.ap&&!on?' dim':'')+'" data-fmap="'+k+'" role="button" tabindex="0" aria-label="'+k+': '+l.length+' aircraft"><circle class="fmhl" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(r+7)+'" style="fill:'+FMC[c]+'"/><circle class="fmdt" cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" style="fill:'+FMC[c]+'"/><text class="fmn" x="'+p[0]+'" y="'+(p[1]+fs*.36)+'" font-size="'+fs+'">'+l.length+'</text><text class="fmlb" text-anchor="'+an+'" x="'+lx+'" y="'+ly+'" font-size="'+(fs-2)+'">'+k+'</text></g>';});
  return s+'</svg>';}
var FMX='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var FMCLR='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var fmBox=document.createElement('section');fmBox.className='fmapc rv';fmBox.setAttribute('aria-label','Fleet map');fmBox.style.animationDelay='.06s';
one('.frow2',root).insertAdjacentElement('afterend',fmBox);
function fmLegend(){var n={ok:0,warn:0,alert:0,accent:0};_fmVis().forEach(function(a){var c=status(a).c;if(n[c]!=null)n[c]++;});
  return [['ok','Ready'],['warn','MEL'],['alert','Grounded'],['accent','On hold']].filter(function(x){return n[x[0]];}).map(function(x){return '<span><i style="background:'+FMC[x[0]]+'"></i>'+x[1]+' '+n[x[0]]+'</span>';}).join('');}
function fmRender(){var g=fmGroups(),aps=Object.keys(g).length,n=_fmVis().filter(function(a){return FMAP[a.loc];}).length,tr=fmTrips().length;
  fmBox.innerHTML='<div class="fmh"><span class="live" aria-hidden="true"></span><div class="t"><b>Live map</b><small>'+n+' aircraft · '+aps+' airport'+(aps===1?'':'s')+(tr?' · '+tr+' upcoming':'')+'</small></div><button class="fmx" data-fmexp aria-label="Open the full map">'+FMX+'</button></div>'
    +'<div class="fmv">'+fmSvg(false)+'</div><div class="fml">'+fmLegend()+'</div>';
  var c=one('[data-flcount]',L);if(c&&st.ap){c.innerHTML='<button class="fmf" data-fmclear>At '+st.ap+' · '+visible().length+FMCLR+'</button>';}}
var _fmRL=renderList;renderList=function(){_fmRL();fmRender();};
function fmPick(k){st.ap=st.ap===k?'':k;renderList();var f=one('.fls',L);if(f)f.scrollTop=0;}
function fmSheet(){var g=fmGroups(),keys=Object.keys(g).sort(function(a,b){return FMR[status(g[a][0]).c]-FMR[status(g[b][0]).c]||g[b].length-g[a].length;});
  var d=dialog({title:'Live map',sub:'Positions as of '+new Date(NOW).toISOString().slice(11,16)+' UTC · tap an airport to filter the list',wide:true,
    body:'<div class="fmbig">'+fmSvg(true)+'</div><div class="fml">'+fmLegend()+'</div><div class="fmgl">'+keys.map(function(k){return '<div class="fmgr"><button class="fmgh'+(st.ap===k?' on':'')+'" data-fmgo="'+k+'"><b>'+k+'</b><small>'+g[k].length+' aircraft</small><span>'+(st.ap===k?'Showing':'Show in list')+'</span></button>'
      +g[k].map(function(a){var s=status(a),n=nextTrips(a).filter(function(t){return t.kind!=='hold';})[0];return '<button class="fmac" data-fmac="'+a.reg+'"><i style="background:'+FMC[s.c]+'"></i><span><b>'+a.reg+'</b><small>'+esc(a.model)+' · '+s.t+'</small></span><em>'+(n?n.from+' → '+n.to+'<small>'+when(n.s)+' UTC</small>':'<small>Nothing scheduled</small>')+'</em></button>';}).join('')+'</div>';}).join('')+'</div>',
    actions:[{label:'Close',cls:'cta-soft sm'}]});
  d.el.classList.add('fmdlg');
  d.el.addEventListener('click',function(e){var x=e.target.closest('[data-fmap],[data-fmgo]');if(x){d.close();fmPick(x.dataset.fmap||x.dataset.fmgo);return;}
    x=e.target.closest('[data-fmac]');if(x){d.close();st.ap='';select(x.dataset.fmac);}});}
root.addEventListener('click',function(e){var x=e.target.closest('[data-fmap]');if(x&&fmBox.contains(x)){fmPick(x.dataset.fmap);return;}
  if(e.target.closest('[data-fmexp]')||(e.target.closest('.fmv')&&!x)){fmSheet();return;}
  if(e.target.closest('[data-fmclear]')){st.ap='';renderList();return;}
  if(fmBox.classList.contains('mini')&&e.target.closest('.fmh .t')){var f=one('.fls',L);if(f)f.scrollTo({top:0,behavior:'smooth'});}});
root.addEventListener('keydown',function(e){var x=e.target.closest&&e.target.closest('[data-fmap]');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();x.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
/* collapse the map into a strip while the list scrolls */
(function(){var f=one('.fls',L),sc=[f,L].filter(Boolean);sc.forEach(function(el){el.addEventListener('scroll',function(){var y=el.scrollTop;if(y>40&&!fmBox.classList.contains('mini'))fmBox.classList.add('mini');else if(y<6&&fmBox.classList.contains('mini'))fmBox.classList.remove('mini');},{passive:true});});})();
matchMedia('(max-width:760px)').addEventListener('change',function(m){if(!m.matches&&st.ap){st.ap='';renderList();}});
/* end fleet map */
function fromHash(){var h=decodeURIComponent(location.hash.slice(1)).toUpperCase();if(acBy(h)){st.sel=h;if(acBy(h).off)st.filter='off';WS.classList.add('open');}else if(!st.sel&&matchMedia('(min-width:1101px)').matches){var v=visible();st.sel=v[0]&&v[0].reg;}render();}
window.addEventListener('hashchange',fromHash);fromHash();
})();

/* mobile app layer */
(function(){
  var PHONE = matchMedia('(max-width:760px)');
  var R = document.querySelector('.orby'); if(!R) return;
  var TOP = document.querySelector('header.top'), BAR = document.querySelector('nav.mbar');
  var path = location.pathname.replace(/index\.html$/,'');
  var PAGE = /\/requests\/$/.test(path)?'Requests':/\/messages\/$/.test(path)?'Messages':/\/schedule\/$/.test(path)?'Schedule':/\/fleet\/$/.test(path)?'Fleet':'Overview';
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
