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

/* messages page */
(function(){
var DATA=[{"id": "c2", "name": "Jordan Pike", "org": "Skyline Brokers", "contact": "jordan@skylinebrokers.example", "chans": ["Email"], "req": "opf-teb", "ref": "ORB-24117", "route": "OPF → TEB", "date": "Fri, Nov 13", "unread": true, "time": "07:52", "chips": [["Quote v2 sent", "accent"]], "preview": "Charters desk: can you confirm catering for 4 on the Nov 13 flight?", "msgs": [["out", "Morgan Ellery", "Hi Jordan,\n\nQuote v1 for Opa-locka (OPF) → Teterboro (TEB) on Fri, Nov 13: $33,606.78 all-in, with federal excise tax and segment fees. N10QR is held until Nov 7 at 17:00 EST (22:00 UTC).\n\nBest regards,\nMorgan Ellery · Example Air Charter", "Nov 5 · 14:05 UTC · Sent"], ["doc", "out", "Quote-ORB-24117-v1.pdf", "Quote v1 · withdrawn", "Nov 5 · 14:05 UTC"], ["out", "Morgan Ellery", "Hi Jordan,\n\nRevised quote v2: $53,753.14 all-in. It now includes the TEB → OPF positioning on Thu, Nov 12 (2.6 h), which v1 left out, so v1 is withdrawn. The hold still ends Nov 7 at 17:00 EST (22:00 UTC).\n\nBest regards,\nMorgan Ellery · Example Air Charter", "Nov 6 · 07:50 UTC · Sent · not opened yet"], ["doc", "out", "Quote-ORB-24117-v2.pdf", "Quote v2 · 2 pages", "Nov 6 · 07:50 UTC"], ["in", "Skyline charters desk", "Hello, charters desk here. Can you confirm catering for 4 on the Nov 13 flight?", "Nov 6 · 07:52 UTC · 02:52 EST · from charters@skylinebrokers.example"]], "linkwarn": "This email is linked to ORB-24117 (OPF → TEB · Fri, Nov 13). It came from charters@skylinebrokers.example, not the booking contact, and the AI drafts its replies with that trip. Unlink it unless it is the right request.", "draft": {"conf": 90, "basis": "The charters desk asks about catering; Jordan hasn’t opened quote v2 yet", "needed": "", "text": "Hello,\n\nYes: catering for 4 is included on the Nov 13 OPF → TEB flight. Jordan has quote v2 ($53,753.14 all-in), and N10QR is held for you until Nov 7 at 17:00 EST (22:00 UTC). Happy to adjust anything.\n\nBest regards,\nMorgan Ellery · Example Air Charter"}, "team": [["Peter Lindgren", "Positioning crew for Nov 12 still conflicts with ORB-24118. I’m on it.", "Nov 6 · 07:40 UTC"]], "crew": null, "det": {"stages": [["Inquiry", "done"], ["Quoted", "done"], ["Accepted", "current"], ["Agreement sent", "todo"], ["Client signed", "todo"], ["Countersigned", "todo"], ["Payment", "todo"], ["Paid", "todo"]], "trip": "OPF → TEB · Fri, Nov 13 · 16:00 UTC", "ac": "Gulfstream G550 · N10QR", "price": "$53,753.14 all-in · quote v2", "next": "Reply to the charters desk. If Jordan hasn’t replied by Nov 7 · 18:00 UTC, follow up before the hold ends.", "summary": "The broker’s charters desk asks about catering for 4. Jordan opened v1 twice and hasn’t opened v2.", "agreement": ["Charter agreement · CA-24117-1", "Ready · not sent", "mute", ["Prepared Nov 6 · 07:50 UTC from quote v2", "Sends when Jordan accepts the quote"], true], "payment": null, "docs": [["Quote-ORB-24117-v2.pdf", "sent · Nov 6 · 07:50 UTC"], ["Quote-ORB-24117-v1.pdf", "withdrawn · Nov 6"]]}, "total": "$53,753.14"}, {"id": "c1", "name": "Priya Shah", "org": "Hartwell Capital", "contact": "priya@hartwell.example", "chans": ["Email"], "req": "dal-sjd", "ref": "ORB-24109", "route": "DAL → SJD → DAL", "date": "Thu, Nov 19", "unread": true, "time": "07:41", "chips": [["New request", "accent"]], "preview": "Do you need anything else from us before you send the quote?", "msgs": [["sys", "", "Request received from Hartwell Capital · Direct", "Nov 5 · 21:18 UTC"], ["in", "Priya Shah", "Hello,\n\nWe would like to hold the Challenger for a trip to Los Cabos, returning Nov 22. Five of us.\n\nPriya", "Nov 5 · 21:20 UTC · 15:20 CST"], ["in", "Priya Shah", "Do you need anything else from us before you send the quote? Two of our guests are still getting their passport details together.", "Nov 6 · 07:41 UTC · 01:41 CST"]], "draft": {"conf": 81, "basis": "Priya asks what you still need before the quote", "needed": "Passports for Leo Park and Nina Alvarez (eAPIS) · Mexico landing permit, 3 working days", "text": "Hi Priya,\n\nThank you. To complete the quote for Dallas Love → Los Cabos → Dallas Love (Nov 19 to Nov 22, Challenger 604), we only need passport details for Leo Park and Nina Alvarez. We’ll send each of them a secure link.\n\nWe’re also applying for the Mexico landing permit, which takes 3 working days.\n\nBest regards,\nMorgan Ellery · Example Air Charter"}, "team": [], "crew": null, "det": {"stages": [["Inquiry", "current"], ["Quoted", "todo"], ["Accepted", "todo"], ["Agreement sent", "todo"], ["Client signed", "todo"], ["Countersigned", "todo"], ["Payment", "todo"], ["Paid", "todo"]], "trip": "DAL → SJD → DAL · Thu, Nov 19 · 14:00 UTC", "ac": "Challenger 604 · N92VT", "price": "$48,530.80 all-in · not sent yet", "next": "Answer Priya, then send the quote from Requests. 3 readiness checks are still open.", "summary": "Priya asks what you still need before the quote. Two passengers have no passport data yet.", "agreement": null, "payment": null, "docs": []}, "total": "$48,530.80"}, {"id": "c8", "name": "Danish Qureshi", "org": "", "contact": "danish.qureshi@example.com", "chans": ["Email"], "req": "hpn-mia", "ref": "ORB-24105", "route": "HPN → MIA", "date": "Tue, Nov 10", "unread": true, "time": "07:20", "chips": [["Wire due Nov 9", "warn"]], "preview": "Hi, the wire was sent this morning. Receipt attached.", "msgs": [["sys", "", "Charter agreement signed and countersigned", "Nov 5 · 19:10 UTC"], ["out", "Morgan Ellery", "Hi Danish,\n\nThank you for signing. The total of $34,970.74 is due by wire by Mon, Nov 9. Wire instructions are on the attached invoice INV-31842.\n\nBest regards,\nMorgan Ellery · Example Air Charter", "Nov 5 · 19:15 UTC · Sent"], ["doc", "out", "Invoice-INV-31842.pdf", "Invoice · 1 page", "Nov 5 · 19:15 UTC"], ["in", "Danish Qureshi", "Hi, the wire was sent this morning. Receipt attached.", "Nov 6 · 07:20 UTC · 02:20 EST"], ["doc", "in", "Wire-receipt-ORB-24105.pdf", "Payment receipt · 1 page", "Nov 6 · 07:20 UTC"]], "receipt": true, "draft": {"conf": 97, "basis": "Danish sent a wire receipt for invoice INV-31842", "needed": "", "text": "Hi Danish,\n\nThank you, we’ve received your receipt. ORBY finance checks it with the bank, and we’ll confirm your HPN → MIA flight on Tue, Nov 10 as soon as the wire arrives.\n\nBest regards,\nMorgan Ellery · Example Air Charter"}, "team": [], "crew": {"line": "Tomas Reyes (PIC) · Noah Bennett (SIC)", "msgs": [["Tomas Reyes", "Fuel order placed at HPN for Nov 10. Wheels up 15:00 UTC as planned.", "Nov 6 · 06:30 UTC"]]}, "det": {"stages": [["Inquiry", "done"], ["Quoted", "done"], ["Accepted", "done"], ["Agreement sent", "done"], ["Client signed", "done"], ["Countersigned", "done"], ["Payment", "current"], ["Paid", "todo"]], "trip": "HPN → MIA · Tue, Nov 10 · 15:00 UTC", "ac": "Falcon 2000 · N88TL", "price": "$34,970.74 all-in · wire only", "next": "Send the receipt to ORBY finance, then record the wire in Requests when it arrives.", "summary": "Danish says the wire was sent this morning and attached the bank receipt.", "agreement": ["Charter agreement · CA-24105-1", "Signed · countersigned", "ok", ["Signed by Danish Qureshi Nov 5 · 19:02 UTC", "Countersigned Nov 5 · 19:10 UTC"], false], "payment": ["Wire · invoice INV-31842", "Receipt received · not paid yet", "warn", ["Due Mon, Nov 9", "Receipt from Danish Nov 6 · 07:20 UTC"]], "docs": [["Wire-receipt-ORB-24105.pdf", "from Danish · Nov 6 · 07:20 UTC"], ["Invoice-INV-31842.pdf", "sent · Nov 5 · 19:15 UTC"], ["Charter-Agreement-ORB-24105-signed.pdf", "signed · Nov 5 · 19:10 UTC"]]}, "total": "$34,970.74"}, {"id": "c3", "name": "Rafael Ortiz", "org": "", "contact": "ORBY member", "chans": ["ORBY app", "Email"], "req": "sfo-las", "ref": "ORB-24112", "route": "SFO → LAS", "date": "Tue, Nov 10", "unread": false, "time": "06:58", "chips": [["Confirmed · paid", "ok"]], "preview": "Thanks! Could we add a vegetarian meal for one passenger?", "msgs": [["sys", "", "Booking confirmed: payment captured", "Nov 5 · 16:02 UTC"], ["out", "Morgan Ellery", "Hi Rafael,\n\nYour flight SFO → LAS on Tue, Nov 10 is confirmed. Departure is 00:30 UTC (16:30 PST, Nov 9). Your itinerary is attached.\n\nSee you on board,\nExample Air Charter", "Nov 5 · 16:05 UTC · Sent"], ["doc", "out", "Itinerary-ORB-24112.pdf", "Itinerary · 1 page", "Nov 5 · 16:05 UTC"], ["in", "Rafael Ortiz", "Thanks! Could we add a vegetarian meal for one passenger?", "Nov 6 · 06:58 UTC · 22:58 PST (Nov 5)"]], "draft": {"conf": 88, "basis": "Rafael asks for a catering change", "needed": "", "text": "Hi Rafael,\n\nOf course. One vegetarian meal is noted for your flight on Tue, Nov 10, and we’ll confirm it with the caterer. If anyone has allergies, just let us know here.\n\nSee you on board,\nExample Air Charter"}, "team": [["Peter Lindgren", "Crew for N415LJ comes from Thursday’s roster. I’ll assign it today.", "Nov 6 · 07:30 UTC"]], "crew": null, "det": {"stages": [["Inquiry", "done"], ["Quoted", "done"], ["Accepted", "done"], ["Agreement sent", "done"], ["Client signed", "done"], ["Countersigned", "done"], ["Payment", "done"], ["Paid", "done"]], "trip": "SFO → LAS · Tue, Nov 10 · 00:30 UTC", "ac": "Learjet 75 Liberty · N415LJ", "price": "$13,790.09 all-in · paid", "next": "Confirm the catering change. Crew isn’t assigned yet.", "summary": "Rafael asks to add one vegetarian meal for the confirmed SFO → LAS flight.", "agreement": ["Charter agreement · CA-24112-1", "Signed · countersigned", "ok", ["Signed by Rafael Ortiz Nov 5 · 15:40 UTC", "Countersigned Nov 5 · 15:55 UTC"], false], "payment": ["Card", "Paid", "ok", ["Captured Nov 5 · 16:02 UTC · card ending 4242"]], "docs": [["Itinerary-ORB-24112.pdf", "sent · Nov 5 · 16:05 UTC"], ["Charter-Agreement-ORB-24112-signed.pdf", "signed · Nov 5 · 15:55 UTC"]]}, "total": "$13,790.09"}, {"id": "c9", "name": "Ava Chen", "org": "Caldwell Family Office", "contact": "ava.chen@caldwell.example", "chans": ["Email"], "req": null, "ref": "", "route": "", "date": "", "unread": false, "time": "06:10", "chips": [["Not linked", "mute"]], "preview": "Writing on behalf of Ethan Caldwell: catering for six on Nov 11?", "msgs": [["in", "Ava Chen", "Hello,\n\nI’m writing on behalf of Ethan Caldwell. For his Nov 11 flight to Van Nuys, could you include catering for six, please?\n\nAva Chen\nCaldwell Family Office", "Nov 6 · 06:10 UTC · 01:10 EST"]], "unlinked": {"req": "teb-vny", "ref": "ORB-24121", "label": "TEB → VNY · Wed, Nov 11", "who": "Ethan Caldwell", "draft": "Hi Ava,\n\nOf course: catering for six is noted for Ethan’s TEB → VNY flight on Wed, Nov 11. If anyone has dietary needs, just let us know.\n\nBest regards,\nMorgan Ellery · Example Air Charter"}, "draft": null, "team": [], "crew": null, "det": {"stages": null, "trip": "", "ac": "", "price": "", "next": "Link this email to Ethan’s request so the trip stays in one chat.", "summary": "Ava asks for catering for six on Ethan Caldwell’s Nov 11 flight to Van Nuys.", "agreement": null, "payment": null, "docs": []}}, {"id": "c4", "name": "Ethan Caldwell", "org": "", "contact": "ORBY member", "chans": ["ORBY app"], "req": "teb-vny", "ref": "ORB-24121", "route": "TEB → VNY", "date": "Wed, Nov 11", "unread": true, "time": "05:30", "chips": [["New request", "accent"]], "preview": "Can I bring my small dog on board? She travels in a carrier.", "msgs": [["sys", "", "Request received in the ORBY app", "Nov 6 · 05:10 UTC"], ["in", "Ethan Caldwell", "Six of us flying to Van Nuys on the 11th. We need to land before noon. Is the Global available?", "Nov 6 · 05:12 UTC · 00:12 EST"], ["in", "Ethan Caldwell", "Also, can I bring my small dog on board? She travels in a carrier.", "Nov 6 · 05:30 UTC · 00:30 EST"]], "draft": {"conf": 93, "basis": "Ethan asks for the Global 6000 and about a small dog", "needed": "Pet weight unconfirmed", "attach": "Quote PDF · $94,460.23 all-in", "text": "Good morning Ethan. Yes: a Global 6000 departs Teterboro at 09:00 EST on Wed, Nov 11 and lands in Van Nuys at about 11:36 PST, ahead of your noon deadline. Your quote is below: $94,460.23 all-in for 6 passengers, return positioning included.\n\nPets are welcome in the cabin. How much does your dog weigh, with her carrier?\n\nExample Air Charter"}, "team": [], "crew": null, "det": {"stages": [["Inquiry", "current"], ["Quoted", "todo"], ["Accepted", "todo"], ["Agreement sent", "todo"], ["Client signed", "todo"], ["Countersigned", "todo"], ["Payment", "todo"], ["Paid", "todo"]], "trip": "TEB → VNY · Wed, Nov 11 · 14:00 UTC", "ac": "Global 6000 · N50OR", "price": "$94,460.23 all-in · ready to send", "next": "Approve the draft to send the quote with it. All 6 readiness checks pass.", "summary": "Ethan wants the Global 6000 to land before noon and asks about bringing a small dog in a carrier.", "agreement": null, "payment": null, "docs": []}, "total": "$94,460.23"}, {"id": "c5", "name": "Maren Strand", "org": "", "contact": "ORBY member", "chans": ["ORBY app"], "req": "bed-dca", "ref": "ORB-24120", "route": "BED → DCA", "date": "Tue, Nov 10", "unread": true, "time": "04:16", "chips": [["New request", "accent"]], "preview": "Could we leave a little earlier, around 13:00 local?", "msgs": [["sys", "", "Request received in the ORBY app", "Nov 5 · 22:38 UTC"], ["in", "Maren Strand", "Three of us need to be in DC by mid-afternoon on the 10th.", "Nov 5 · 22:40 UTC · 17:40 EST"], ["in", "Maren Strand", "Could we leave a little earlier, around 13:00 local? Same three of us.", "Nov 6 · 04:16 UTC · 23:16 EST (Nov 5)"]], "draft": {"conf": 84, "basis": "Maren asks to leave an hour earlier", "needed": "DCA access (DASSP) approval from TSA", "text": "Hi Maren,\n\n13:00 EST from Bedford works for Tue, Nov 10. Reagan National needs a TSA security approval (DASSP) for private flights. We’ve requested it, and it usually takes 24 hours. We’ll send your quote as soon as it’s approved.\n\nExample Air Charter"}, "team": [], "crew": null, "det": {"stages": [["Inquiry", "current"], ["Quoted", "todo"], ["Accepted", "todo"], ["Agreement sent", "todo"], ["Client signed", "todo"], ["Countersigned", "todo"], ["Payment", "todo"], ["Paid", "todo"]], "trip": "BED → DCA · Tue, Nov 10 · 19:00 UTC", "ac": "Falcon 50 · N555EX", "price": "$12,863.87 all-in · not sent yet", "next": "Reply to Maren. Update the departure in Requests, then send the quote once DASSP is approved.", "summary": "Maren asks to leave Bedford around 13:00 local instead of 14:00, three passengers.", "agreement": null, "payment": null, "docs": []}, "total": "$12,863.87"}, {"id": "c6", "name": "Katharina Voss", "org": "Voss Family Office", "contact": "+1 (310) 555-0148", "chans": ["WhatsApp", "Email"], "req": "lax-ase", "ref": "ORB-24115", "route": "LAX → ASE → LAX", "date": "Sun, Dec 27", "unread": false, "time": "01:15", "chips": [["Quote sent", "accent"]], "preview": "Thank you. We’ll send the last two passenger names this week.", "msgs": [["out", "Morgan Ellery", "Hi Katharina,\n\nYour quote for Los Angeles → Aspen on Dec 27 and back on Dec 31: $62,530.26 all-in for 8 passengers. N110B is held until Nov 12 at 14:00 PST.\n\nBest regards,\nMorgan Ellery · Example Air Charter", "Nov 5 · 18:30 UTC · Sent · opened twice"], ["doc", "out", "Quote-ORB-24115.pdf", "Quote · 2 pages", "Nov 5 · 18:30 UTC"], ["in", "Katharina Voss", "Thank you. We’ll send the last two passenger names this week.", "Nov 6 · 01:15 UTC · 17:15 PST (Nov 5)"]], "draft": null, "team": [["Morgan Ellery", "Katharina usually confirms on Fridays. N110B is held until Nov 12.", "Nov 6 · 01:30 UTC"]], "crew": null, "det": {"stages": [["Inquiry", "done"], ["Quoted", "done"], ["Accepted", "current"], ["Agreement sent", "todo"], ["Client signed", "todo"], ["Countersigned", "todo"], ["Payment", "todo"], ["Paid", "todo"]], "trip": "LAX → ASE → LAX · Sun, Dec 27 · 17:00 UTC", "ac": "Challenger 350 · N110B", "price": "$62,530.26 all-in · quote v1", "next": "Wait for the last two passenger names. The hold ends Nov 12 · 22:00 UTC.", "summary": "Katharina will send the last two passenger names this week.", "agreement": ["Charter agreement · CA-24115-1", "Ready · not sent", "mute", ["Prepared Nov 5 · 18:30 UTC from the quote", "Sends when Katharina accepts the quote"], true], "payment": null, "docs": [["Quote-ORB-24115.pdf", "sent · Nov 5 · 18:30 UTC"]]}, "total": "$62,530.26"}, {"id": "c7", "name": "Ines Moreau", "org": "", "contact": "ines.moreau@example.com", "chans": ["Email"], "req": null, "ref": "ORB-24088", "route": "TEB → PBI", "date": "Fri, Oct 30", "unread": false, "time": "Nov 4", "closed": true, "chips": [["Cancelled", "alert"]], "preview": "You: The refund of $21,480.00 was sent today.", "msgs": [["sys", "", "Trip cancelled by Example Air: the aircraft was unavailable", "Oct 28 · 12:05 UTC"], ["in", "Ines Moreau", "Thanks for letting me know. When will I get the refund?\n\nInes", "Nov 4 · 09:12 UTC · 04:12 EST"], ["out", "Morgan Ellery", "Hi Ines,\n\nThe refund of $21,480.00 was sent today by bank transfer. It usually arrives in 3 to 5 business days. We’re sorry again for the change of plans.\n\nBest regards,\nMorgan Ellery · Example Air Charter", "Nov 4 · 15:02 UTC · Sent"], ["sys", "", "Thread closed by Morgan Ellery", "Nov 4 · 15:10 UTC"]], "draft": null, "team": [], "crew": null, "det": {"stages": [["Inquiry", "done"], ["Quoted", "done"], ["Accepted", "done"], ["Agreement sent", "done"], ["Client signed", "done"], ["Countersigned", "done"], ["Payment", "done"], ["Paid", "done"], ["Cancelled", "cancel"]], "trip": "TEB → PBI · Fri, Oct 30 · 15:00 UTC", "ac": "Falcon 2000 · N88TL", "price": "$21,480.00 all-in · refunded", "next": "Nothing to do: the trip was cancelled and the refund was sent.", "summary": "Ines asked when her refund arrives. The reply confirmed it was sent on Nov 4.", "agreement": ["Charter agreement · CA-24088-1", "Voided", "mute", ["Signed Oct 21 · 14:02 UTC", "Voided Oct 28 when the trip was cancelled"], false], "payment": ["Card", "Refunded", "alert", ["Paid Oct 21 · 16:05 UTC", "Refunded Nov 4 · 14:55 UTC"]], "docs": [["Refund-ORB-24088.pdf", "sent · Nov 4 · 15:02 UTC"]]}}], REQ={"teb-vny": {"ref": "ORB-24121", "route": "TEB → VNY", "client": "Ethan Caldwell", "date": "Nov 11 · 14:00 UTC", "status": "New", "total": "$94,460.23", "ac": "Global 6000 · N50OR"}, "bed-dca": {"ref": "ORB-24120", "route": "BED → DCA", "client": "Maren Strand", "date": "Nov 10 · 19:00 UTC", "status": "New", "total": "$12,863.87", "ac": "Falcon 50 · N555EX"}, "dal-sjd": {"ref": "ORB-24109", "route": "DAL → SJD → DAL", "client": "Hartwell Capital", "date": "Nov 19 · 14:00 UTC", "status": "New", "total": "$48,530.80", "ac": "Challenger 604 · N92VT"}, "opf-teb": {"ref": "ORB-24117", "route": "OPF → TEB", "client": "Skyline Brokers", "date": "Nov 13 · 16:00 UTC", "status": "Quote sent", "total": "$53,753.14", "ac": "Gulfstream G550 · N10QR"}, "lax-ase": {"ref": "ORB-24115", "route": "LAX → ASE → LAX", "client": "Voss Family Office", "date": "Dec 27 · 17:00 UTC", "status": "Quote sent", "total": "$62,530.26", "ac": "Challenger 350 · N110B"}, "hpn-mia": {"ref": "ORB-24105", "route": "HPN → MIA", "client": "Danish Qureshi", "date": "Nov 10 · 15:00 UTC", "status": "Awaiting payment", "total": "$34,970.74", "ac": "Falcon 2000 · N88TL"}, "sfo-las": {"ref": "ORB-24112", "route": "SFO → LAS", "client": "Rafael Ortiz", "date": "Nov 10 · 00:30 UTC", "status": "Confirmed", "total": "$13,790.09", "ac": "Learjet 75 Liberty · N415LJ"}}, ICON={"email": "M4 6h16v12H4zM4 7l8 6 8-6", "app": "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2", "wa": "M20 11.5a8 8 0 0 1-11.8 7.1L4 20l1.4-4A8 8 0 1 1 20 11.5zM9 9.5c.4 2.4 2.6 4.6 5 5l1.2-1.2-1.8-.9-.9.8a4 4 0 0 1-2.2-2.2l.8-.9-.9-1.8z", "spark": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z", "more": "M5 12h.01M12 12h.01M19 12h.01", "info": "M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "back": "M15 18l-6-6 6-6", "clip": "M20 12.5l-7.8 7.8a5 5 0 0 1-7-7L13 5.5a3.3 3.3 0 0 1 4.7 4.7L10 18a1.7 1.7 0 0 1-2.3-2.3L15 8.3", "send": "M4 12l16-8-6 16-2-7z", "doc": "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6", "pin": "M9 4h6l-1 5 3 3H7l3-3zM12 12v8", "mute": "M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6", "link": "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1", "search": "M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z", "plus": "M12 5v14M5 12h14", "close": "M6 6l12 12M18 6L6 18", "ok": "M5 12.5l4.5 4.5L19 7.5", "warn": "M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "arrow": "M5 12h14M13 6l6 6-6 6", "crew": "M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8", "lock": "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3", "bank": "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"};
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,soon=window.__orbySoon,go=window.__orbyGo;
var root=one('[data-mws]');if(!root)return;
var L=one('[data-mlist]',root),T=one('[data-mthread]',root),Dt=one('[data-mdet]',root);
var CH={'Email':'email','ORBY app':'app','WhatsApp':'wa'};
var st={sel:null,filter:'all',sort:'recent',q:'',tab:'client',edit:false,menu:false,via:{}};
DATA.forEach(function(c,i){c.order=i;c.pinned=!!c.pinned;c.muted=!!c.muted;c.closed=!!c.closed;c.deleted=false;});
var byId=function(id){return DATA.find(function(c){return c.id===id;});};
var ini=function(n){return n.split(/\s+/).slice(0,2).map(function(w){return w.charAt(0);}).join('').toUpperCase();};
var first=function(c){return c.name.split(' ')[0];};
var now=function(){return 'just now';};
function counts(){var v=DATA.filter(function(c){return !c.deleted;});return {all:v.filter(function(c){return !c.closed;}).length,unread:v.filter(function(c){return c.unread&&!c.closed;}).length,drafts:v.filter(function(c){return c.draft&&!c.closed;}).length,closed:v.filter(function(c){return c.closed;}).length};}
function syncBadges(){var n=counts();all('[data-mf]').forEach(function(b){var k=b.dataset.mf,bb=one('b',b);if(bb)bb.textContent=n[k];});
  var nav=one('a.nav[data-nav="Messages"]');if(nav){var bd=nav.querySelector('.bdg');if(bd)bd.textContent=n.unread;nav.setAttribute('aria-label','Messages'+(n.unread?', '+n.unread+' new':''));}
  var q=one('[data-mqueue]');if(q){var qb=one('b',q);if(qb)qb.textContent=n.drafts;q.disabled=!n.drafts;}}

/* list */
function visible(){var q=st.q.trim().toLowerCase();var v=DATA.filter(function(c){if(c.deleted)return false;
    if(st.filter==='closed'?!c.closed:c.closed)return false;if(st.filter==='unread'&&!c.unread)return false;if(st.filter==='drafts'&&!c.draft)return false;
    if(q){var hay=[c.name,c.org,c.contact,c.ref,c.route,c.preview].concat(c.msgs.map(function(m){return m[2]+' '+(m[3]||'');})).join(' ').toLowerCase();if(hay.indexOf(q)<0)return false;}return true;});
  v.sort(function(a,b){if(a.pinned!==b.pinned)return a.pinned?-1:1;if(st.sort==='unread'&&a.unread!==b.unread)return a.unread?-1:1;return a.order-b.order;});return v;}
function renderList(){var v=visible(),box=one('[data-mrows]',L);syncBadges();var cn=one('[data-mcount]',L);if(cn)cn.textContent=v.length+(v.length===1?' conversation':' conversations');
  if(!v.length){box.innerHTML='<div class="mempty"><span class="mei">'+ic('search',18)+'</span><b>No conversations here</b><span>'+(st.q?'Nothing matches “'+esc(st.q)+'”. Try a name, email, booking # or quote #.':(st.filter==='closed'?'Closed conversations show here.':'Client messages on bookings and crew conversations show here.'))+'</span></div>';return;}
  box.innerHTML=v.map(function(c){var chip=(c.chips||[])[0];
    var marks=(c.pinned?'<span class="mmark" title="Pinned" aria-label="Pinned">'+ic('pin',12)+'</span>':'')+(c.muted?'<span class="mmark" title="Alerts muted" aria-label="Muted">'+ic('mute',12)+'</span>':'');
    return '<button class="mrow'+(c.unread?' unread':'')+(c.id===st.sel?' sel':'')+'" data-cid="'+c.id+'" aria-current="'+(c.id===st.sel)+'"><span class="mav">'+ini(c.name)+'<i title="'+esc(c.chans[0])+'">'+ic(CH[c.chans[0]],10,2)+'</i></span><span class="mrb">'
      +'<span class="mr1"><b>'+esc(c.name)+'</b>'+marks+'<time>'+esc(c.time)+'</time></span>'
      +'<span class="mr3">'+esc(c.preview)+(c.unread?'<span class="mudot" aria-label="Unread"></span>':'')+'</span>'
      +'<span class="mr4">'+(c.route?'<span class="mroute">'+esc(c.route)+'</span>':'')+(chip?'<span class="mchip '+chip[1]+'">'+esc(chip[0])+'</span>':'')+(c.draft&&!c.closed?'<span class="mdraftmk">'+ic('spark',12)+'Draft</span>':'')+'</span></span></button>';}).join('');}

/* thread */
var TK={sent:['Sent','<path d="M3 8.5l3.2 3.2L13 4.5"/>'],delivered:['Delivered','<path d="M1.5 8.5l3.2 3.2L11.5 4.5"/><path d="M8.2 11l.7.7L15.7 4.5"/>'],read:['Read','<path d="M1.5 8.5l3.2 3.2L11.5 4.5"/><path d="M8.2 11l.7.7L15.7 4.5"/>']};
function tick(st,id){var t=TK[st]||TK.delivered;return '<span class="tk '+st+'" title="'+t[0]+'" aria-label="'+t[0]+'"'+(id!=null?' data-tick="'+id+'"':'')+'><svg width="17" height="13" viewBox="0 0 17 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+t[1]+'</svg></span>';}
function outStatus(list,i,kindIn){var m=list[i];if(m.st)return m.st;var t=String(m[3]||m[2]||'');if(/not opened/i.test(t))return 'delivered';if(/opened/i.test(t))return 'read';
  for(var j=i+1;j<list.length;j++){if(kindIn(list[j]))return 'read';}return 'delivered';}
function cleanWhen(t){return String(t).replace(/ · Sent\b/,'').replace(/ · not opened yet/i,'');}
function bubble(m,i,list){if(m[0]==='sys')return '<div class="bsys">'+esc(m[2])+' · '+esc(m[3])+'</div>';
  if(m[0]==='doc')return '<button class="bdoc '+m[1]+'" data-doc="'+esc(m[2])+'" data-docmeta="'+esc(m[3])+'"><span class="dic">'+ic('doc',16)+'</span><span><b>'+esc(m[2])+'</b><small>'+esc(m[3])+' · '+esc(m[4])+'</small></span></button>';
  var out=m[0]==='out';if(!out)return '<div class="bub bin"><span class="bwho">'+esc(m[1])+'</span>'+esc(m[2])+'<span class="bwhen">'+esc(m[3])+'</span></div>';
  var stt=outStatus(list,i,function(x){return x[0]==='in';});
  return '<div class="bub bout"><span class="bwho">'+esc(m[1])+'</span>'+esc(m[2])+'<span class="bwhen">'+esc(cleanWhen(m[3]))+tick(stt,m.tid)+'</span></div>';}
function viaFor(c){return st.via[c.id]||c.chans[0];}
function viaText(c){var v=viaFor(c);return v==='Email'?'Sends by email, in this email thread':(v==='ORBY app'?'Posts in the ORBY app, in this trip’s chat':'Sends on WhatsApp, in this chat');}
function viaShort(c){var v=viaFor(c);return v==='Email'?'by email':(v==='ORBY app'?'in the ORBY app':'on WhatsApp');}
function draftHtml(c){var d=c.draft;if(!d||c.closed)return '';
  return '<section class="mdraft" data-draft aria-label="AI draft reply"><div class="mdh"><span class="mdi">'+ic('spark',17)+'</span><span class="tt"><b>Suggested reply</b><span>Needs your approval · sends '+esc(viaShort(c))+'</span></span><span class="conf" title="How sure the AI is about this draft">'+d.conf+'% confident</span></div>'
   +'<div class="mdctx"><div><span class="k">Based on</span><span>'+esc(d.basis)+'</span></div>'+(d.needed?'<div class="need"><span class="k">Still needed</span><span>'+ic('warn',13,2)+esc(d.needed)+'</span></div>':'')+'</div>'
   +'<textarea class="mdtext" data-dtext rows="4" '+(st.edit?'':'readonly')+' aria-label="Draft reply">'+esc(d.text)+'</textarea>'
   +(d.attach?'<span class="mdatt">'+ic('doc',14)+esc(d.attach)+'</span>':'')
   +'<div class="mdft">'
   +(st.edit?'<span class="grow"><span class="hint">Editing. Nothing is sent until you approve.</span></span><button class="mlink" data-dcancel>Cancel</button><button class="cta sm" data-dsave>Save edits</button>'
     :'<span class="grow"><button class="mlink" data-dregen>'+ic('spark',14)+'Regenerate</button><button class="mlink dng" data-ddiscard>Discard</button></span><button class="cta-soft sm" data-dedit>Edit</button><button class="cta sm" data-dsend>'+ic('send',14)+'Approve and send</button>')+'</div></section>';}
function banners(c){var h='';
  if(c.linkwarn&&!c.unlinkedDone)h+='<div class="mbanner warn" data-lw><span class="bi">'+ic('link',16)+'</span><div class="bx"><span>'+esc(c.linkwarn)+'</span><div class="ba"><button class="cta-soft sm" data-keeplink>Keep it linked</button><button class="mlink dng" data-unlink>Unlink</button></div></div></div>';
  if(c.unlinked&&!c.req)h+='<div class="mbanner accent"><span class="bi">'+ic('link',16)+'</span><div class="bx"><span><b>Not linked to a trip.</b> This email asks for '+esc(c.unlinked.label)+'. '+esc(c.unlinked.who)+' has an open request, '+esc(c.unlinked.ref)+'.</span><div class="ba"><button class="cta sm" data-linkto>Link to '+esc(c.unlinked.ref)+'</button><button class="mlink" data-linkother>Another request</button><button class="mlink" data-newreq>Create a request</button></div></div></div>';
  if(c.receipt&&!c.receiptSent)h+='<div class="mbanner accent"><span class="bi">'+ic('bank',16)+'</span><div class="bx"><span><b>Payment receipt received.</b> ORBY finance checks it with the bank before the booking confirms.</span><div class="ba"><button class="cta sm" data-finance>Send to ORBY finance</button><button class="mlink" data-doc="Wire-receipt-ORB-24105.pdf" data-docmeta="Payment receipt · 1 page">View receipt</button></div></div></div>';
  if(c.receipt&&c.receiptSent)h+='<div class="mbanner ok"><span class="bi">'+ic('ok',16)+'</span><div class="bx"><span><b>With ORBY finance.</b> Record the wire in Requests when it arrives.</span></div></div>';
  return h;}
function composer(c,kind){var ph=kind==='client'?'Reply to '+first(c)+' '+viaShort(c)+'…':(kind==='team'?'Note for the team…':'Message the flight crew…');
  var via=kind==='client'&&c.chans.length>1?'<div class="mvia"><span>Reply</span>'+c.chans.map(function(x){return '<button type="button" data-via="'+esc(x)+'" aria-pressed="'+(viaFor(c)===x)+'">'+esc(x==='Email'?'by email':(x==='ORBY app'?'in the app':'on WhatsApp'))+'</button>';}).join('')+'</div>':'';
  var note=kind==='client'?'':'<div class="mvia"><span>'+ic('lock',12)+(kind==='team'?'Internal. The client never sees team notes.':'In the crew’s Crew app. The client never sees these.')+'</span></div>';
  return '<form class="mcomp" data-comp="'+kind+'"><div class="mbox">'+(kind==='client'?'<button type="button" class="mib sm" data-attach aria-label="Attach a document" title="Attach">'+ic('clip',17)+'</button>':'')
   +'<textarea rows="1" data-ctext placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+'"></textarea><button type="submit" class="msend" aria-label="Send">'+ic('send',16)+'</button></div>'+via+note+'<span class="derr" data-cerr></span></form>';}
function renderThread(){var c=byId(st.sel);root.classList.toggle('open',!!c&&root.dataset.mobileOpen==='1');
  if(!c){T.innerHTML='<div class="mempty" style="margin:auto"><span class="mei">'+ic('spark',18)+'</span><b>Select a conversation</b><span>Client messages, team notes and the flight crew, one trip per chat.</span></div>';return;}
  var tabs=[['client','Client'],['team','Team notes'+(c.team.length?' <b>'+c.team.length+'</b>':'')],['crew','Crew']];
  var trip=c.req?'<a class="mtrip" href="#" data-trip title="Open in Requests">'+esc(c.ref)+' <small>'+esc(c.route)+'</small>'+ic('arrow',13,2)+'</a>':(c.ref?'<span class="mtrip">'+esc(c.ref)+' <small>'+esc(c.route)+'</small></span>':'');
  var h='<div class="mth"><button class="mib mback" data-mback aria-label="All conversations">'+ic('back',18,2)+'</button><span class="mav lg">'+ini(c.name)+'</span><span class="who"><b>'+esc(c.name)+'</b><span>'+esc([c.org,c.chans.join(' & ')].filter(Boolean).join(' · '))+'</span></span>'+trip
   +'<button class="mib" data-dettgl aria-label="Booking details" title="Booking details">'+ic('info',18)+'</button><button class="mib" data-mmenu aria-haspopup="menu" aria-expanded="false" aria-label="More actions">'+ic('more',20,2.4)+'</button></div>'
   +'<div class="mmenu" data-mmenupop role="menu" hidden>'
   +'<button class="mi" role="menuitem" data-ma="pin">'+ic('pin')+(c.pinned?'Unpin':'Pin to top')+'</button>'
   +'<button class="mi" role="menuitem" data-ma="read">'+ic('ok')+(c.unread?'Mark as read':'Mark as unread')+'</button>'
   +'<button class="mi" role="menuitem" data-ma="mute">'+ic('mute')+(c.muted?'Turn alerts back on':'Mute alerts')+'</button>'
   +(c.req&&!c.closed&&REQ[c.req]&&REQ[c.req].status==='New'?'<button class="mi" role="menuitem" data-ma="decline">'+ic('close')+'Draft a decline</button>':'')
   +'<hr><button class="mi" role="menuitem" data-ma="close">'+ic('lock')+(c.closed?'Reopen thread':'Close thread')+'</button><button class="mi dng" role="menuitem" data-ma="delete">'+ic('close')+'Delete chat</button></div>'
   +'<div class="mtabs" role="tablist">'+tabs.map(function(t){return '<button role="tab" data-mtab="'+t[0]+'" aria-selected="'+(st.tab===t[0])+'">'+t[1]+'</button>';}).join('')+'</div>'+'<div class="mdiv" aria-hidden="true"></div>';
  if(st.tab==='client'){h+='<div class="mmsgs" data-mmsgs>'+banners(c)+c.msgs.map(bubble).join('')+draftHtml(c)+'</div>'
      +(c.closed?'<div class="mclosed"><span>'+ic('lock',14)+'This thread is closed. Reopen it to reply.</span><button class="cta-soft sm" data-reopen>Reopen thread</button></div>':composer(c,'client'));}
  else if(st.tab==='team'){h+='<div class="mmsgs" data-mmsgs>'+(c.team.length?c.team.map(function(n){return '<div class="bub bnote"><span class="bwho">'+esc(n[0])+'</span>'+esc(n[1])+'<span class="bwhen">'+esc(n[2])+'</span></div>';}).join(''):'<div class="mempty"><span class="mei">'+ic('lock',18)+'</span><b>No team notes yet</b><span>Hand off work here without the client seeing it.</span></div>')+'</div>'+composer(c,'team');}
  else{if(c.crew){h+='<div class="mmsgs" data-mmsgs><div class="mcrewh">'+ic('crew',16)+'<span><b>'+esc(c.crew.line)+'</b> · '+esc(c.route)+'</span></div>'+c.crew.msgs.map(function(m,i,l){var me=m[0]==='You';return '<div class="bub '+(me?'bout':'bcrew')+'"><span class="bwho">'+esc(m[0])+'</span>'+esc(m[1])+'<span class="bwhen">'+esc(m[2])+(me?tick(m.st||(l.slice(i+1).some(function(x){return x[0]!=='You';})?'read':'delivered'),m.tid):'')+'</span></div>';}).join('')+'</div>'+composer(c,'crew');}
    else h+='<div class="mcrewe"><span class="mei">'+ic('crew',20)+'</span><b>No flight crew on this trip yet</b><span>Assign crew to the trip to message them here. They read and reply in the Crew app.</span>'+(c.req?'<button class="cta-soft sm" data-opencrew>Open Crew</button>':'')+'</div>';}
  T.innerHTML=h;var dt=one('[data-dtext]',T);if(dt){dt.style.height='auto';dt.style.height=Math.min(dt.scrollHeight+2,st.edit?320:210)+'px';}
  var mm=one('[data-mmsgs]',T);if(mm){var dr=one('[data-draft]',mm),bs=mm.querySelectorAll('.bub,.bdoc');var last=bs[bs.length-1];if(dr){var top=dr.offsetTop-mm.offsetTop,bot=top+dr.offsetHeight+30-mm.clientHeight;mm.scrollTop=Math.max(0,Math.min(top-(last?Math.min(120,top-(last.offsetTop-mm.offsetTop)):0),bot));}else mm.scrollTop=mm.scrollHeight;}}
function renderDet(){var c=byId(st.sel);root.classList.toggle('nodet',!c&&innerWidth>=1360);
  if(!c){Dt.innerHTML='';return;}var d=c.det,h='<div class="mdtop"><h3>Booking details</h3><button class="mib sm" data-detclose aria-label="Close booking details" data-dettgl>'+ic('close',15,2)+'</button></div>';
  if(c.req||c.ref)h+='<div class="mdcard"><span class="ref">'+esc(c.ref)+'</span><b>'+esc(d.trip)+'</b><span>'+esc(d.ac)+'</span><span class="pr">'+esc(d.price)+'</span>'+(c.req?'<a href="#" data-trip>Open in Requests '+ic('arrow',13,2)+'</a>':'')+'</div>';
  else h+='<div class="mdcard"><b>Not linked to a trip</b><span>Link the email to a request, or create one, so the AI drafts with the right trip.</span></div>';
  if(d.stages){var cur=-1,cancel=false;d.stages.forEach(function(s,i){if(s[1]==='current'||s[1]==='cancel'){cur=i;cancel=s[1]==='cancel';}});var done=d.stages.filter(function(s){return s[1]==='done';}).length;var at=cur>-1?cur:done-1;
    h+='<div class="mdsec"><h3>Progress</h3><div class="mprog"><div class="pt"><b'+(cancel?' style="color:var(--alert)"':'')+'>'+esc(d.stages[Math.max(0,at)][0])+'</b><span>Step '+(Math.max(0,at)+1)+' of '+d.stages.length+'</span></div><div class="pbar">'+d.stages.map(function(s){return '<i class="'+s[1]+'"></i>';}).join('')+'</div>'
      +'<details class="pall"><summary>All steps</summary><ol class="mstep">'+d.stages.map(function(s){return '<li class="'+s[1]+'">'+esc(s[0])+'</li>';}).join('')+'</ol></details></div></div>';}
  h+='<div class="mdsec"><h3>Next step</h3><p class="mnext">'+esc(d.next)+'</p></div>';
  h+='<div class="mdsec"><h3>'+ic('spark',12)+' Summary</h3><p>'+esc(d.summary)+'</p></div>';
  if(d.agreement||d.payment){h+='<div class="mdsec"><h3>Agreement and payment</h3>';
    [d.agreement,d.payment].forEach(function(x,i){if(!x)return;h+='<div class="mstat"><div class="t"><span>'+esc(x[0])+'</span><span class="mchip '+x[2]+'">'+esc(x[1])+'</span></div><ul>'+x[3].map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>'
      +(i===0&&x[4]?'<div class="ma"><button class="mdact" data-agedit>Edit the agreement</button><button class="mdact" data-doc="Charter agreement preview.pdf" data-docmeta="Charter agreement · draft">Preview</button></div>':'')+'</div>';});h+='</div>';}
  h+='<div class="mdsec"><h3>Documents</h3>'+(d.docs.length?'<div class="mdocl">'+d.docs.map(function(x){return '<button data-doc="'+esc(x[0])+'" data-docmeta="'+esc(x[1])+'"><span class="dic">'+ic('doc',14)+'</span><span><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span></button>';}).join('')+'</div>':'<p class="mmute">No documents yet.</p>')+'</div>';
  h+='<div class="mdsec"><h3>Contact</h3><p>'+esc(c.name)+(c.org?' · '+esc(c.org):'')+'<br><span class="mmute">'+esc(c.contact)+'</span></p></div>';
  Dt.innerHTML=h;}
function render(){renderList();renderThread();renderDet();}
function select(id,open){var c=byId(id);if(!c)return;st.sel=id;st.tab='client';st.edit=false;if(c.unread){c.unread=false;}root.dataset.mobileOpen=open===false?'0':'1';history.replaceState(null,'','#'+id);render();}

/* sending */
function prices(t){return (t.match(/\$\s?[\d,]+(?:\.\d{2})?/g)||[]).map(function(x){return Math.round(parseFloat(x.replace(/[^\d.]/g,''))*100);});}
function cents(v){return Math.round(parseFloat(String(v).replace(/[^\d.]/g,''))*100)||0;}
function checkPrice(c,text,done){if(!c.total){done();return;}var ps=prices(text),q=cents(c.total);if(!ps.length||ps.indexOf(q)>-1){done();return;}
  dialog({title:'This reply gives a new price that won’t be used',sub:'The quote is '+c.total+' all-in.',body:'<p style="margin:0">The quote, the charter agreement and the payment link all use the quoted price. To change it, set the same price in Requests with Edit price, then send.</p>',
    actions:[{label:'Edit the reply',cls:'cta-soft sm'},{label:'Open in Requests',cls:'cta-soft sm',onClick:function(){go('requests#'+c.req);}},{label:'Send anyway',cls:'cta sm',onClick:function(){done();}}]});}
var TID=0;function deliver(m){m.st='sent';m.tid=++TID;setTimeout(function(){m.st='delivered';var e=document.querySelector('[data-tick="'+m.tid+'"]');if(e)e.outerHTML=tick('delivered',m.tid);},1400);return m;}
function addOut(c,text,note){c.msgs.push(deliver(['out','Morgan Ellery',text,'Just now'+(note?' · '+note:'')]));c.preview='You: '+text.split('\n').filter(Boolean).slice(-1)[0];c.time='Now';c.order=-1-Date.now()%100000;}
function sendDraft(c){var d=c.draft,t=one('[data-dtext]',T).value.trim();if(!t){toast('The reply is empty.');return;}
  checkPrice(c,t,function(){var keep=JSON.parse(JSON.stringify(c));addOut(c,t,'AI draft approved by Morgan Ellery');if(d.attach)c.msgs.push(['doc','out',d.attach.indexOf('Quote')===0?'Quote-'+c.ref+'.pdf':'Attachment.pdf',d.attach,'Just now']);
    c.draft=null;st.edit=false;render();toast('Sent '+viaShort(c)+' to '+c.name+'.',{action:'Undo',onAction:function(){Object.assign(c,keep);render();}});});}

/* dialogs */
function docPreview(name,meta){dialog({wide:true,title:name,sub:meta||'PDF document',body:'<div class="doc" style="min-height:260px;display:flex;flex-direction:column;gap:10px"><b style="font-size:15.5px">'+esc(name.replace(/\.pdf$/,'').replace(/-/g,' '))+'</b><span class="dm">'+esc(meta||'')+'</span><span class="dm" style="margin-top:auto">Sample workspace: a preview of the document shows here.</span></div>',actions:[{label:'Close',cls:'cta-soft sm'},{label:'Download',cls:'cta sm',onClick:function(){toast('Sample workspace: downloads work in ORBY Ops.');}}]});}
function editAgreement(c){var a=c.det.agreement;
  var body='<div class="dgrid"><label class="dlab full">Name on the agreement (who signs)<input class="dfield" data-an value="'+esc(c.name)+(c.org?', '+esc(c.org):'')+'"></label>'
   +'<label class="dlab">New price before taxes (USD)<input class="dfield" data-ap inputmode="decimal" placeholder="Only if the price changed"></label><label class="dlab">Why the price changed<input class="dfield" data-aw placeholder="e.g. agreed after negotiation"></label>'
   +'<label class="dlab full">Special terms for this trip<textarea class="dfield" data-at rows="3" placeholder="e.g. Catering for 6 included · Pet: one small dog in cabin"></textarea></label></div><span class="derr" data-aerr></span>'
   +'<div class="dnote">Taxes are worked out again on the same legs. A changed price also updates the quote and the payment link.</div>';
  dialog({title:'Edit the agreement',sub:a[0]+' · '+c.ref,body:body,actions:[{label:'Preview',cls:'cta-soft sm',onClick:function(){docPreview('Charter agreement preview.pdf','Charter agreement · draft');return false;}},{label:'Cancel',cls:'cta-soft sm'},{label:'Save the changes',cls:'cta sm',onClick:function(el){var p=one('[data-ap]',el).value.trim(),w=one('[data-aw]',el).value.trim();
    if(p&&!w){one('[data-aerr]',el).textContent='Say why the price changed.';return false;}if(p&&!(cents(p)>0)){one('[data-aerr]',el).textContent='Enter the agreed price before taxes.';return false;}
    a[3]=['Edited just now by Morgan Ellery'].concat(a[3]);renderDet();toast('Agreement updated. It sends when '+first(c)+' accepts.');}}]});}
function closeThread(c){if(c.closed){c.closed=false;c.msgs.push(['sys','','Thread reopened by Morgan Ellery','Just now']);render();toast((c.ref||'The conversation')+' is back'+(c.req?' on Requests.':' in your inbox.'));return;}
  dialog({title:'Close the conversation with '+c.name+'?',sub:c.ref?c.ref+' · '+c.route:'',body:'<p style="margin:0">It moves to Closed.'+(c.req?' '+esc(c.ref)+' comes off Requests too, and its aircraft hold is released.':'')+' Reopen brings it back.</p>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Close thread',cls:'cta sm',onClick:function(){c.closed=true;c.msgs.push(['sys','','Thread closed by Morgan Ellery','Just now']);var keep=st.sel;st.sel=null;render();
      toast((c.ref||'The conversation')+(c.req?' is off Requests until you reopen it.':' is closed.'),{action:'Undo',onAction:function(){c.closed=false;c.msgs.pop();st.sel=keep;render();}});}}]});}
function delChat(c){dialog({title:'Delete the chat with '+c.name+'?',body:'<p style="margin:0">It is removed from your Messages. The emails, ORBY app messages and the trip’s records are kept, and the chat comes back if '+esc(first(c))+' writes again.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Delete chat',cls:'danger',onClick:function(){c.deleted=true;st.sel=null;render();toast('Chat deleted.',{action:'Undo',onAction:function(){c.deleted=false;st.sel=c.id;render();}});}}]});}
function declineDraft(c){dialog({title:'Draft the decline',sub:c.ref+' · '+c.route,body:'<p style="margin:0;color:var(--ink2)">The AI drafts a polite decline. It doesn’t quote a price or offer other times. Nothing is sent until you approve it.</p><label class="dlab"><span>Add to the email <span style="font-weight:400;color:var(--mute)">(optional)</span></span><textarea class="dfield" data-declx rows="3" placeholder="e.g. we’d be glad to help with a trip from Teterboro"></textarea></label>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Draft the decline',cls:'cta sm',onClick:function(el){var x=one('[data-declx]',el).value.trim();
    c.draft={conf:96,basis:'You asked to decline this request',needed:'',text:'Hi '+first(c)+',\n\nThank you for thinking of us. Unfortunately we cannot operate this trip. We are sorry, and hope to fly you soon.'+(x?'\n\n'+x.charAt(0).toUpperCase()+x.slice(1)+(/[.!?]$/.test(x)?'':'.'):'')+'\n\nBest regards,\nMorgan Ellery · Example Air Charter'};st.tab='client';render();toast('Decline drafted. Check it and send, then close the conversation.');}}]});}
function linkOther(c){var opts=Object.keys(REQ).filter(function(k){return REQ[k].status!=='Confirmed';});
  dialog({title:'Link to a request',sub:'Keep the trip in one chat. The AI drafts its replies with that trip.',body:'<div class="dopts">'+opts.map(function(k,i){var r=REQ[k];return '<label class="dopt"><input type="radio" name="lr" value="'+k+'"'+(k===(c.unlinked&&c.unlinked.req)?' checked':'')+'><span>'+esc(r.ref)+' · '+esc(r.route)+'<small>'+esc(r.client)+' · '+esc(r.date)+' · '+esc(r.status)+'</small></span></label>';}).join('')+'</div>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Link email',cls:'cta sm',onClick:function(el){var k=(one('input[name=lr]:checked',el)||{}).value;if(!k)return false;doLink(c,k);}}]});}
function doLink(c,k){var r=REQ[k];var keep=JSON.parse(JSON.stringify(c));c.req=k;c.ref=r.ref;c.route=r.route;c.total=r.total;c.chips=[['Linked','accent']];c.msgs.push(['sys','','Linked to '+r.ref+' by Morgan Ellery','Just now']);
  c.det=Object.assign({},c.det,{stages:[['Inquiry','current']],trip:r.route+' · '+r.date,ac:r.ac,price:r.total+' all-in',next:'Reply to '+first(c)+'. The AI drafted it with '+r.ref+'.'});
  if(c.unlinked&&k===c.unlinked.req)c.draft={conf:94,basis:first(c)+' asks for catering on '+r.ref,needed:'',text:c.unlinked.draft};render();
  toast('Linked to '+r.ref+'. New draft ready.',{action:'Undo',onAction:function(){Object.assign(c,keep);render();}});}
function createFromEmail(c){dialog({title:'Create a quote request',sub:'From '+c.name+'’s email. Check the legs the AI read before creating it.',body:'<div class="dwarn" style="font-size:13.5px">'+esc(c.unlinked?c.unlinked.who:'This client')+' already has an open request ('+esc(c.unlinked?c.unlinked.ref:'')+'). If this email is about that trip, use Link to request instead, so the trip stays one chat. Create a new request only for a different trip.</div>'
   +'<div class="dgrid"><label class="dlab full">Client name<input class="dfield" value="'+esc(c.unlinked?c.unlinked.who:c.name)+'"></label><label class="dlab">From<input class="dfield" value="TEB" maxlength="4"></label><label class="dlab">To<input class="dfield" value="VNY" maxlength="4"></label><label class="dlab">Date<input class="dfield" type="date" value="2026-11-11"></label><label class="dlab">Passengers<input class="dfield" type="number" value="6"></label></div>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Create request',cls:'cta sm',onClick:function(){toast('Quote request ORB-24127 created from the email and linked to this chat. Price it in Requests.');c.chips=[['ORB-24127 · new','accent']];c.ref='ORB-24127';c.route='TEB → VNY';renderList();}}]});}
function sendFinance(c){dialog({title:'Send to ORBY finance',sub:c.ref+' · '+c.route,body:'<p style="margin:0">It goes to ORBY finance as '+esc(first(c))+'’s payment receipt for approval. They check it with the bank. The booking confirms when the wire is recorded.</p><div class="dsum"><div><span>Receipt</span><b>Wire-receipt-ORB-24105.pdf</b></div><div><span>Invoice</span><b>INV-31842</b></div><div><span>Amount due</span><b>'+esc(c.total||'')+'</b></div><div><span>Due</span><b>Mon, Nov 9</b></div></div>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send to ORBY finance',cls:'cta sm',onClick:function(){c.receiptSent=true;c.det.payment[1]='With ORBY finance';c.msgs.push(['sys','','Receipt sent to ORBY finance for approval','Just now']);render();toast('Receipt sent to ORBY finance.');}}]});}
function attachMenu(c){var docs=(c.det.docs||[]).map(function(d){return d[0];});var opts=docs.length?docs:[];
  dialog({title:'Attach a document',sub:'From this trip, or upload a file. PDF or photo, up to 10 MB.',body:(opts.length?'<div class="dopts">'+opts.map(function(d,i){return '<label class="dopt"><input type="radio" name="ad" value="'+esc(d)+'"'+(i?'':' checked')+'><span>'+esc(d)+'</span></label>';}).join('')+'</div>':'<div class="dnote">No documents on this trip yet.</div>')+'<label class="dlab">Or upload a file<input class="dfield" type="file" style="padding-top:10px" accept=".pdf,image/*"></label>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Attach',cls:'cta sm',onClick:function(el){var r=one('input[name=ad]:checked',el),f=one('input[type=file]',el);var n=f&&f.files[0]?f.files[0].name:(r?r.value:'');if(!n)return false;c.pendingAtt=n;var ta=one('[data-ctext]',T);var tag=one('[data-attpill]',T);
    var form=one('[data-comp="client"]',T);if(form&&!tag){tag=document.createElement('span');tag.className='mdatt';tag.dataset.attpill='1';form.insertBefore(tag,form.firstChild);}if(tag)tag.innerHTML=ic('doc',14)+esc(n)+' <button type="button" class="mlink" data-attx style="padding:0 4px" aria-label="Remove attachment">'+ic('close',12,2)+'</button>';ta&&ta.focus();}}]});}
function newMessage(){var opts=DATA.filter(function(c){return !c.deleted;});
  var body='<label class="dlab">To<select class="dfield" data-nto>'+opts.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+(c.org?' · '+esc(c.org):'')+(c.ref?' · '+esc(c.ref):'')+'</option>';}).join('')+'</select></label>'
   +'<label class="dlab">Send by<select class="dfield" data-nvia></select></label><label class="dlab">Message<textarea class="dfield" data-nmsg rows="5" placeholder="Write your message"></textarea></label><span class="derr" data-nerr></span>';
  var dl=dialog({title:'New message',sub:'To a client with a trip. It goes into that trip’s chat.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send',cls:'cta sm',onClick:function(el){var c=byId(one('[data-nto]',el).value),t=one('[data-nmsg]',el).value.trim();if(!t){one('[data-nerr]',el).textContent='Write a message first.';return false;}
    st.via[c.id]=one('[data-nvia]',el).value;if(c.closed){c.closed=false;}addOut(c,t,'');select(c.id);toast('Sent to '+c.name+'.');}}]});
  var to=one('[data-nto]',dl.el),via=one('[data-nvia]',dl.el);function fill(){var c=byId(to.value);via.innerHTML=c.chans.map(function(x){return '<option>'+esc(x)+'</option>';}).join('');}to.addEventListener('change',fill);fill();}
function queue(){var list=DATA.filter(function(c){return c.draft&&!c.closed&&!c.deleted;});if(!list.length){toast('No AI drafts waiting.');return;}var i=0;
  var dl=dialog({wide:true,title:'AI drafts to approve',sub:'Approve, skip or open each one. Nothing is sent without you.',body:'<div data-qbody></div>',actions:[{label:'Done',cls:'cta-soft sm'}]});
  function show(){var c=list[i],b=one('[data-qbody]',dl.el);if(!c){b.innerHTML='<div class="mempty"><b>All drafts reviewed</b><span>Skipped drafts stay in their conversations.</span></div>';return;}
    var last=c.msgs.filter(function(m){return m[0]==='in';}).slice(-1)[0];
    b.innerHTML='<div class="qw">'
     +'<div class="qprog"><span>'+(i+1)+' of '+list.length+'</span><span class="bar"><i style="width:'+((i+1)/list.length*100)+'%"></i></span><span class="via">'+esc(viaText(c))+'</span></div>'
     +'<div class="qwho"><span class="mav">'+ini(c.name)+'</span><span class="tt"><b>'+esc(c.name)+'</b><span>'+esc([c.org,c.ref&&(c.ref+' · '+c.route)].filter(Boolean).join(' · '))+'</span></span><span class="conf">'+c.draft.conf+'% confident</span></div>'
     +'<div class="qsec"><span class="qk">Client wrote</span><div class="qin">'+esc(last?last[2]:'')+'</div></div>'
     +'<div class="mdctx"><div><span class="k">Based on</span><span>'+esc(c.draft.basis)+'</span></div>'+(c.draft.needed?'<div class="need"><span class="k">Still needed</span><span>'+ic('warn',13,2)+esc(c.draft.needed)+'</span></div>':'')+'</div>'
     +'<div class="qsec"><span class="qk">Suggested reply</span><div class="mdtext qtext">'+esc(c.draft.text)+'</div>'+(c.draft.attach?'<span class="mdatt">'+ic('doc',14)+esc(c.draft.attach)+'</span>':'')+'</div>'
     +'<div class="qft"><button class="mlink" data-qopen>'+ic('arrow',14,2)+'Open conversation</button><span class="sp"></span><button class="cta-soft sm" data-qskip>Skip</button><button class="cta sm" data-qok>'+ic('send',14)+'Approve and send</button></div></div>';
    one('[data-qok]',b).onclick=function(){var t=c.draft.text;checkPrice(c,t,function(){addOut(c,t,'AI draft approved by Morgan Ellery');if(c.draft.attach)c.msgs.push(['doc','out','Quote-'+c.ref+'.pdf',c.draft.attach,'Just now']);c.draft=null;c.unread=false;render();toast('Sent to '+c.name+'.');i++;show();});};
    one('[data-qskip]',b).onclick=function(){i++;show();};one('[data-qopen]',b).onclick=function(){dl.close();select(c.id);};}
  show();}

/* events */
L.addEventListener('click',function(e){var r=e.target.closest('[data-cid]');if(r)select(r.dataset.cid);var f=e.target.closest('[data-mf]');if(f){st.filter=f.dataset.mf;all('[data-mf]',L).forEach(function(x){x.setAttribute('aria-selected',x===f);});renderList();}});
one('[data-msearch]',L).addEventListener('input',function(e){st.q=e.target.value;renderList();});
one('[data-msort]',L).addEventListener('change',function(e){st.sort=e.target.value;renderList();});
function closeMenu(){var m=one('[data-mmenupop]',T),b=one('[data-mmenu]',T);if(m)m.hidden=true;if(b)b.setAttribute('aria-expanded','false');}
document.addEventListener('click',function(e){if(!e.target.closest('[data-mmenu],[data-mmenupop]'))closeMenu();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=one('[data-mmenupop]',T);if(m&&!m.hidden){closeMenu();one('[data-mmenu]',T).focus();}else if(root.classList.contains('dopen'))root.classList.remove('dopen');}});
root.addEventListener('click',function(e){var c=byId(st.sel),t=e.target;
  if(t.closest('[data-mdscrim]')){root.classList.remove('dopen');return;}
  if(t.closest('[data-dettgl]')){root.classList.toggle('dopen');return;}
  if(!c)return;
  if(t.closest('[data-mback]')){root.dataset.mobileOpen='0';root.classList.remove('open');return;}
  var mt=t.closest('[data-mtab]');if(mt){st.tab=mt.dataset.mtab;st.edit=false;renderThread();return;}
  if(t.closest('[data-mmenu]')){var m=one('[data-mmenupop]',T),b=one('[data-mmenu]',T);m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);if(!m.hidden)one('.mi',m).focus();return;}
  var ma=t.closest('[data-ma]');if(ma){closeMenu();var a=ma.dataset.ma;
    if(a==='pin'){c.pinned=!c.pinned;renderList();renderThread();toast(c.pinned?'Pinned to the top.':'Unpinned.');}
    else if(a==='read'){c.unread=!c.unread;renderList();renderThread();toast(c.unread?'Marked as unread.':'Marked as read.');}
    else if(a==='mute'){c.muted=!c.muted;renderList();renderThread();toast(c.muted?'Alerts are off for this chat until '+first(c)+' writes again.':'Alerts are back on for this chat.');}
    else if(a==='close')closeThread(c);else if(a==='delete')delChat(c);else if(a==='decline')declineDraft(c);return;}
  if(t.closest('[data-reopen]')){closeThread(c);return;}
  if(t.closest('[data-trip]')){e.preventDefault();go('requests#'+c.req);return;}
  var dv=t.closest('[data-doc]');if(dv){docPreview(dv.dataset.doc,dv.dataset.docmeta);return;}
  if(t.closest('[data-agedit]')){editAgreement(c);return;}
  if(t.closest('[data-opencrew]')){soon('Crew');return;}
  if(t.closest('[data-dedit]')){st.edit=true;renderThread();var ta=one('[data-dtext]',T);ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);return;}
  if(t.closest('[data-dcancel]')){st.edit=false;renderThread();return;}
  if(t.closest('[data-dsave]')){c.draft.text=one('[data-dtext]',T).value;st.edit=false;renderThread();toast('Edits saved. Nothing has been sent.');return;}
  if(t.closest('[data-dsend]')){sendDraft(c);return;}
  if(t.closest('[data-ddiscard]')){var dd=c.draft;c.draft=null;renderList();renderThread();toast('Draft discarded. Nothing was sent.',{action:'Undo',onAction:function(){c.draft=dd;render();}});return;}
  if(t.closest('[data-dregen]')){var b2=t.closest('[data-dregen]');b2.disabled=true;b2.textContent='Writing…';setTimeout(function(){var d=c.draft;var paras=d.text.split('\n\n');d.text=paras.length>3?[paras[0],paras.slice(1,-1).join(' '),paras[paras.length-1]].join('\n\n'):d.text.replace('Thank you. ','').replace('Of course. ','');d.conf=Math.max(70,d.conf-2);renderThread();toast('New draft ready. Nothing was sent.');},700);return;}
  if(t.closest('[data-keeplink]')){c.linkwarn=null;renderThread();toast('Kept linked to '+c.ref+'.');return;}
  if(t.closest('[data-unlink]')){dialog({title:'Unlink this email?',sub:'From charters@skylinebrokers.example',body:'<p style="margin:0">It leaves '+esc(c.ref)+'’s chat and shows on its own. The AI stops drafting with that trip. You can link it again later.</p>',actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Unlink',cls:'danger',onClick:function(){c.linkwarn=null;var m=c.msgs.pop();var nc={id:'c2b',name:'Skyline charters desk',org:'Skyline Brokers',contact:'charters@skylinebrokers.example',chans:['Email'],req:null,ref:'',route:'',date:'',unread:false,time:'07:52',chips:[['Not linked','mute']],preview:m[2],msgs:[m],draft:null,team:[],crew:null,det:{stages:null,trip:'',ac:'',price:'',next:'Link the email to a request, or reply on its own.',summary:'The charters desk asks about catering for 4.',agreement:null,payment:null,docs:[]},order:c.order+0.5};
      DATA.push(nc);c.preview='You: Revised quote v2 sent.';c.draft=null;render();toast('Unlinked. The email shows on its own now.');}}]});return;}
  if(t.closest('[data-linkto]')){doLink(c,c.unlinked.req);return;}
  if(t.closest('[data-linkother]')){linkOther(c);return;}
  if(t.closest('[data-newreq]')){createFromEmail(c);return;}
  if(t.closest('[data-finance]')){sendFinance(c);return;}
  if(t.closest('[data-attach]')){attachMenu(c);return;}
  if(t.closest('[data-attx]')){c.pendingAtt=null;var p=one('[data-attpill]',T);if(p)p.remove();return;}
  var vb=t.closest('[data-via]');if(vb){st.via[c.id]=vb.dataset.via;renderThread();return;}
});
root.addEventListener('submit',function(e){var f=e.target.closest('[data-comp]');if(!f)return;e.preventDefault();var c=byId(st.sel),ta=one('[data-ctext]',f),t=ta.value.trim(),k=f.dataset.comp;
  if(!t&&!(k==='client'&&c.pendingAtt)){one('[data-cerr]',f).textContent='Write a message first.';ta.focus();return;}
  if(k==='team'){c.team.push(['Morgan Ellery',t,'Just now']);renderThread();toast('Note added for the team.');return;}
  if(k==='crew'){c.crew.msgs.push(deliver(['You',t,'Just now · in the Crew app']));renderThread();toast('Sent to the flight crew.');return;}
  checkPrice(c,t,function(){if(t)addOut(c,t,'');if(c.pendingAtt){c.msgs.push(['doc','out',c.pendingAtt,'Attachment','Just now']);c.pendingAtt=null;}c.unread=false;render();toast('Sent '+viaShort(c)+' to '+c.name+'.');});});
root.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.matches('[data-ctext]')){e.preventDefault();e.target.closest('form').requestSubmit();}});
root.addEventListener('input',function(e){if(e.target.matches('[data-dtext]')){e.target.style.height='auto';e.target.style.height=Math.min(320,e.target.scrollHeight+2)+'px';}if(e.target.matches('[data-ctext]')){e.target.style.height='auto';e.target.style.height=Math.min(160,e.target.scrollHeight)+'px';var er=one('[data-cerr]',e.target.closest('form'));if(er)er.textContent='';}});
var nm=one('[data-newmsg]');if(nm)nm.addEventListener('click',newMessage);
var qb=one('[data-mqueue]');if(qb)qb.addEventListener('click',queue);
function fromHash(){var h=decodeURIComponent(location.hash.slice(1));if(h==='unread'){st.filter='unread';all('[data-mf]',L).forEach(function(x){x.setAttribute('aria-selected',x.dataset.mf==='unread');});}
  if(byId(h))select(h);else if(!st.sel&&innerWidth>1100){var v=visible();if(v[0]){st.sel=v[0].id;root.dataset.mobileOpen='0';}}render();}
function fit(){var m=one('[data-mpage]');if(!m)return;var de=document.documentElement;de.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+scrollY))+'px');var mb=one('.mbar'),bh=0;if(mb&&getComputedStyle(mb).display!=='none'&&mb.getBoundingClientRect().height>0)bh=innerHeight-mb.getBoundingClientRect().top;de.style.setProperty('--mbot',(bh?bh+14:24)+'px');}
fit();addEventListener('resize',fit);addEventListener('load',fit);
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
