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

/* schedule page */
(function(){
var D={"now": "2026-11-06T08:00:00Z", "tz": {"OPF": [-5, "EST"], "TEB": [-5, "EST"], "HPN": [-5, "EST"], "MIA": [-5, "EST"], "BED": [-5, "EST"], "DCA": [-5, "EST"], "VNY": [-8, "PST"], "LAX": [-8, "PST"], "SFO": [-8, "PST"], "LAS": [-8, "PST"], "DAL": [-6, "CST"], "ASE": [-7, "MST"]}, "ac": [{"reg": "N555EX", "model": "Falcon 50", "base": "OPF"}, {"reg": "N50HV", "model": "Falcon 50", "base": "VNY"}, {"reg": "N10QR", "model": "Gulfstream G550", "base": "OPF"}, {"reg": "N88TL", "model": "Falcon 2000", "base": "SFO"}, {"reg": "N50OR", "model": "Global 6000", "base": "TEB"}, {"reg": "N110B", "model": "Challenger 350", "base": "VNY"}, {"reg": "N92VT", "model": "Challenger 604", "base": "DAL"}, {"reg": "N415LJ", "model": "Learjet 75 Liberty", "base": "SFO"}], "crew": [{"id": "pl", "name": "Peter Lindgren", "role": "Chief Pilot", "pic": true, "base": "TEB", "note": ""}, {"id": "do", "name": "Daniel Okafor", "role": "Captain", "pic": true, "base": "OPF", "note": ""}, {"id": "bc", "name": "Ben Carver", "role": "Captain", "pic": true, "base": "OPF", "note": ""}, {"id": "mh", "name": "Marcus Hale", "role": "Captain", "pic": true, "base": "TEB", "note": ""}, {"id": "tr", "name": "Tomas Reyes", "role": "Captain", "pic": true, "base": "TEB", "note": ""}, {"id": "jw", "name": "James Whitaker", "role": "Captain", "pic": true, "base": "LAX", "note": ""}, {"id": "ev", "name": "Elena Vasquez", "role": "First Officer", "pic": false, "base": "TEB", "note": ""}, {"id": "nb", "name": "Noah Bennett", "role": "First Officer", "pic": false, "base": "TEB", "note": ""}, {"id": "sl", "name": "Sofia Lindqvist", "role": "First Officer", "pic": false, "base": "LAX", "note": "TSA vetting renewal pending", "block": "Not vetted: TSA renewal pending"}, {"id": "hb", "name": "Hannah Brooks", "role": "First Officer", "pic": false, "base": "DAL", "note": "Day-current only (61.55)"}, {"id": "op", "name": "Owen Pryce", "role": "First Officer", "pic": false, "base": "TEB", "note": "Not eligible for duty yet (Part 120)", "block": "Not eligible for duty yet"}], "ev": [{"id": "p0", "kind": "pos", "reg": "N88TL", "from": "VNY", "to": "LAX", "start": "2026-11-05T01:55:00Z", "end": "2026-11-05T02:39:00Z", "ref": "ORB-24065-2", "client": "Return positioning after ORB-24065", "status": "Flown", "pic": "jw", "sic": "sl", "release": {}, "req": null, "conv": null, "flt": null, "note": "No passengers, Part 91"}, {"id": "e1", "kind": "trip", "reg": "N555EX", "from": "OPF", "to": "TEB", "start": "2026-11-06T08:15:00Z", "end": "2026-11-06T11:00:00Z", "ref": "ORB-24123", "client": "Tallis Holdings", "status": "Confirmed", "pic": null, "sic": null, "release": {"state": "Blocked", "why": "Crew not assigned: no Falcon 50 crew is free"}, "req": null, "conv": null, "flt": "0815", "note": ""}, {"id": "e2", "kind": "trip", "reg": "N555EX", "from": "TEB", "to": "OPF", "start": "2026-11-06T13:30:00Z", "end": "2026-11-06T16:15:00Z", "ref": "ORB-24123-2", "client": "Tallis Holdings", "status": "Confirmed", "pic": null, "sic": null, "release": {"state": "Blocked", "why": "Crew not assigned (ORB-24123-2, added leg)"}, "req": null, "conv": null, "flt": "1330", "note": "Added leg"}, {"id": "e3", "kind": "trip", "reg": "N50HV", "from": "TEB", "to": "VNY", "start": "2026-11-06T08:30:00Z", "end": "2026-11-06T14:20:00Z", "ref": "ORB-24118", "client": "Harbor Point Partners", "status": "Boarding", "pic": "mh", "sic": "ev", "release": {"state": "Released", "why": "Released by Peter Lindgren, Chief Pilot, 07:49 UTC"}, "req": null, "conv": null, "flt": "0830", "note": ""}, {"id": "e4", "kind": "trip", "reg": "N10QR", "from": "OPF", "to": "TEB", "start": "2026-11-06T11:15:00Z", "end": "2026-11-06T14:00:00Z", "ref": "ORB-24110", "client": "Calder Aviation Partners", "status": "Confirmed", "pic": "do", "sic": "bc", "release": {"state": "Held", "kind": "duty", "crew": "do", "why": "Company duty policy (GOM 14 h): Okafor reaches 14.4 h at release 14:25 UTC"}, "req": null, "conv": null, "flt": "1115", "note": ""}, {"id": "e4p", "kind": "pos", "reg": "N10QR", "from": "TEB", "to": "OPF", "start": "2026-11-06T16:00:00Z", "end": "2026-11-06T18:45:00Z", "ref": "ORB-24110", "client": "Return positioning after ORB-24110", "status": "Confirmed", "pic": "do", "sic": "bc", "release": {}, "req": null, "conv": null, "flt": null, "note": "No passengers, Part 91"}, {"id": "e5", "kind": "trip", "reg": "N88TL", "from": "LAX", "to": "SFO", "start": "2026-11-06T14:40:00Z", "end": "2026-11-06T15:55:00Z", "ref": "ORB-24116", "client": "Mercer Studios", "status": "Confirmed", "pic": "jw", "sic": "sl", "release": {"state": "Blocked", "kind": "qual", "crew": "sl", "why": "Crew qualifications: Sofia Lindqvist not vetted (TSA renewal pending)"}, "req": null, "conv": null, "flt": "1440", "note": ""}, {"id": "e6", "kind": "trip", "reg": "N50OR", "from": "TEB", "to": "MIA", "start": "2026-11-06T17:20:00Z", "end": "2026-11-06T20:15:00Z", "ref": "ORB-24104", "client": "Alder Finch Family Office", "status": "Confirmed", "pic": "tr", "sic": "nb", "release": {"state": "Held", "kind": "duty", "crew": "tr", "why": "Company duty policy (GOM 14 h): ORB-24104 crew exceeds 14 h at release"}, "req": null, "conv": null, "flt": "1720", "note": ""}, {"id": "e7", "kind": "trip", "reg": "N110B", "from": "VNY", "to": "LAS", "start": "2026-11-06T20:10:00Z", "end": "2026-11-06T21:00:00Z", "ref": "ORB-24122", "client": "Ridgeline Ventures", "status": "Confirmed", "pic": null, "sic": "hb", "release": {}, "req": null, "conv": null, "flt": "2010", "note": ""}, {"id": "e8", "kind": "trip", "reg": "N50OR", "from": "MIA", "to": "TEB", "start": "2026-11-07T15:00:00Z", "end": "2026-11-07T17:50:00Z", "ref": "ORB-24104-2", "client": "Alder Finch Family Office", "status": "Confirmed", "pic": "tr", "sic": "nb", "release": {}, "req": null, "conv": null, "flt": null, "note": "Return leg"}, {"id": "mx1", "kind": "mx", "reg": "N92VT", "start": "2026-11-08T06:00:00Z", "end": "2026-11-09T22:00:00Z", "title": "Scheduled inspection", "shop": "In-house maintenance", "note": "Phase inspection. Aircraft blocked on the schedule."}, {"id": "e9p", "kind": "pos", "reg": "N88TL", "from": "SFO", "to": "HPN", "start": "2026-11-09T17:00:00Z", "end": "2026-11-09T22:10:00Z", "ref": "ORB-24105", "client": "Positioning for ORB-24105", "status": "Confirmed", "pic": "jw", "sic": "sl", "release": {}, "req": "hpn-mia", "conv": null, "flt": null, "note": "No passengers, Part 91. On the schedule since the agreement went out."}, {"id": "e10", "kind": "trip", "reg": "N415LJ", "from": "SFO", "to": "LAS", "start": "2026-11-10T00:30:00Z", "end": "2026-11-10T01:40:00Z", "ref": "ORB-24112", "client": "Rafael Ortiz", "status": "Confirmed · paid", "pic": null, "sic": null, "release": {}, "req": "sfo-las", "conv": "c3", "flt": null, "note": ""}, {"id": "e9", "kind": "trip", "reg": "N88TL", "from": "HPN", "to": "MIA", "start": "2026-11-10T15:00:00Z", "end": "2026-11-10T17:50:00Z", "ref": "ORB-24105", "client": "Danish Qureshi", "status": "Awaiting payment", "pic": "tr", "sic": "nb", "release": {}, "req": "hpn-mia", "conv": "c8", "flt": null, "note": "Wire due Mon, Nov 9 (INV-31842)"}, {"id": "e9r", "kind": "pos", "reg": "N88TL", "from": "MIA", "to": "SFO", "start": "2026-11-11T14:00:00Z", "end": "2026-11-11T19:40:00Z", "ref": "ORB-24105", "client": "Return positioning after ORB-24105", "status": "Confirmed", "pic": null, "sic": null, "release": {}, "req": "hpn-mia", "conv": null, "flt": null, "note": "No passengers, Part 91"}, {"id": "h1", "kind": "hold", "reg": "N10QR", "from": "OPF", "to": "TEB", "start": "2026-11-13T16:00:00Z", "end": "2026-11-13T18:45:00Z", "ref": "ORB-24117", "client": "Skyline Brokers", "until": "2026-11-07T22:00:00Z", "req": "opf-teb", "conv": "c2", "note": "Quote v2 sent ($53,753.14 all-in)"}, {"id": "o1", "kind": "off", "crew": "nb", "start": "2026-11-10T00:00:00Z", "end": "2026-11-11T00:00:00Z", "note": "Day off · approved by Peter Lindgren"}, {"id": "s1", "kind": "sick", "crew": "sl", "start": "2026-11-07T00:00:00Z", "end": "2026-11-08T00:00:00Z", "note": "Reported sick Fri, Nov 6 · 07:10 UTC. Took effect without approval."}], "pending": [{"id": "r1", "crew": "bc", "type": "Time off", "start": "2026-11-11", "end": "2026-11-12", "note": "Family event", "sent": "Thu, Nov 5 · 18:20 UTC"}]}, ICON={"email": "M4 6h16v12H4zM4 7l8 6 8-6", "app": "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2", "wa": "M20 11.5a8 8 0 0 1-11.8 7.1L4 20l1.4-4A8 8 0 1 1 20 11.5zM9 9.5c.4 2.4 2.6 4.6 5 5l1.2-1.2-1.8-.9-.9.8a4 4 0 0 1-2.2-2.2l.8-.9-.9-1.8z", "spark": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z", "more": "M5 12h.01M12 12h.01M19 12h.01", "info": "M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "back": "M15 18l-6-6 6-6", "clip": "M20 12.5l-7.8 7.8a5 5 0 0 1-7-7L13 5.5a3.3 3.3 0 0 1 4.7 4.7L10 18a1.7 1.7 0 0 1-2.3-2.3L15 8.3", "send": "M4 12l16-8-6 16-2-7z", "doc": "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6", "pin": "M9 4h6l-1 5 3 3H7l3-3zM12 12v8", "mute": "M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6", "link": "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1", "search": "M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z", "plus": "M12 5v14M5 12h14", "close": "M6 6l12 12M18 6L6 18", "ok": "M5 12.5l4.5 4.5L19 7.5", "warn": "M12 9v4M12 17v.4M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "arrow": "M5 12h14M13 6l6 6-6 6", "crew": "M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 3.6a3.5 3.5 0 0 1 0 6.8", "lock": "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3", "bank": "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18", "cal": "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", "plane": "M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z", "wrench": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z", "left": "M15 18l-6-6 6-6", "right": "M9 6l6 6-6 6", "user": "M20 21v-1.5a4.5 4.5 0 0 0-4.5-4.5h-7A4.5 4.5 0 0 0 4 19.5V21M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "clock": "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "pin2": "M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "shield": "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z", "tag": "M3 12V4h8l10 10-8 8zM7.5 8.5h.01"};
var root=document.querySelector('[data-spage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,soon=window.__orbySoon||function(n){toast(n+' is coming in a later stage of this preview.');},go=window.__orbyGo;
var DAY=864e5,HOUR=36e5,NOW=Date.parse(D.now),TODAY=Math.floor(NOW/DAY)*DAY;
var EV=D.ev.map(function(e){var x=Object.assign({},e);x.s=Date.parse(e.start);x.e=Date.parse(e.end);if(x.until)x.u=Date.parse(x.until);return x;});
var PEND=D.pending.slice();
var AC=D.ac,CREW=D.crew,TZ=D.tz;
var crewBy=function(id){return CREW.find(function(c){return c.id===id;});};
var acBy=function(r){return AC.find(function(a){return a.reg===r;});};
var evBy=function(id){return EV.find(function(e){return e.id===id;});};
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var p2=function(n){return (n<10?'0':'')+n;};
var hm=function(t){var d=new Date(t);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var dlab=function(t){var d=new Date(t);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var dshort=function(t){var d=new Date(t);return MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var local=function(t,apt){var z=TZ[apt];if(!z)return '';var d=new Date(t+z[0]*HOUR);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes())+' '+z[1]+(Math.floor((t+z[0]*HOUR)/DAY)!==Math.floor(t/DAY)?' ('+dshort(t+z[0]*HOUR)+')':'');};
var dur=function(ms){var m=Math.round(ms/6e4);return Math.floor(m/60)+' h '+p2(m%60)+' min';};
var isFlight=function(e){return e.kind==='trip'||e.kind==='pos';};
var nameOf=function(id){var c=crewBy(id);return c?c.name:'';};
var short=function(id){var c=crewBy(id);return c?c.name.split(' ').slice(-1)[0]:'';};
var st={view:'d2',by:'ac',start:TODAY,q:'',focus:null,sel:null};

/* ---------- rules ---------- */
function offOn(crew,s,e){return EV.find(function(o){return (o.kind==='off'||o.kind==='sick')&&o.crew===crew&&o.s<e&&o.e>s;});}
function busyWith(crew,s,e,except){return EV.find(function(x){return isFlight(x)&&x.id!==except&&(x.pic===crew||x.sic===crew)&&x.s<e+HOUR&&x.e>s-HOUR;});}
function flags(e){var f=[];if(!isFlight(e)||e.e<NOW)return f;
  if(!e.pic||!e.sic)f.push({k:'nocrew',sev:'alert',t:!e.pic&&!e.sic?'Crew not assigned':(!e.pic?'PIC not assigned':'SIC not assigned (two-pilot crew under the OpSpecs)')});
  if(e.release&&e.release.kind==='duty'&&e.release.state==='Held'&&!e.override)f.push({k:'duty',sev:'warn',t:'Release held · company duty policy'});
  if(e.release&&e.release.kind==='qual'&&e.release.state==='Blocked'&&(e.pic===e.release.crew||e.sic===e.release.crew))f.push({k:'qual',sev:'alert',t:'Crew qualifications'});
  [e.pic,e.sic].forEach(function(c){if(c&&offOn(c,e.s,e.e))f.push({k:'dayoff',sev:'alert',crew:c,t:nameOf(c)+' is off that day'});});
  return f;}
function aways(){var out=[];AC.forEach(function(a){var fl=EV.filter(function(x){return isFlight(x)&&x.reg===a.reg;}).sort(function(x,y){return x.s-y.s;});
  fl.forEach(function(x,i){if(x.to===a.base||x.e<NOW-DAY)return;var nxt=fl.slice(i+1).find(function(y){return y.from===x.to;});if(!nxt||nxt.s-x.e>2*DAY)out.push({id:'away-'+x.id,kind:'away',reg:a.reg,at:x.to,base:a.base,after:x.id,s:x.e,e:nxt?nxt.s:x.e+7*DAY});});});return out;}
function attention(){var c={nocrew:0,duty:0,qual:0,dayoff:0,away:aways().length};EV.forEach(function(e){flags(e).forEach(function(f){c[f.k]++;});});return c;}
var FOCUS=[['nocrew','Crew not assigned',''],['duty','Held for duty limits','warn'],['qual','Crew qualifications',''],['dayoff','Day-off conflicts',''],['away','Away from base','mute']];
function matchesFocus(e){if(!st.focus)return true;if(st.focus==='away')return e.kind==='away';return flags(e).some(function(f){return f.k===st.focus;});}

/* ---------- board ---------- */
var B=one('[data-sboard]',root),SC=one('[data-sscroll]',root),AG=one('[data-sagenda]',root),DR=one('[data-sdrawer]',root);
function kindCls(e){var k=e.kind==='trip'?(/payment/i.test(e.status||'')?'k-trip k-pay':'k-trip'):'k-'+e.kind;return k+(e.e<NOW&&e.kind!=='away'?' past':'');}
function evLabel(e,crewRow){
  if(e.kind==='mx')return {b:ic('wrench',12,2)+esc(e.title),s:esc(e.shop)+' · '+esc(e.reg)};
  if(e.kind==='off')return {b:'Day off',s:'Approved'};
  if(e.kind==='sick')return {b:'Sick',s:'Took effect now'};
  if(e.kind==='away')return {b:ic('pin2',12,2)+'At '+esc(e.at)+' · away from '+esc(e.base),s:'No flight scheduled from '+esc(e.at)};
  if(e.kind==='hold')return {b:hm(e.s)+' '+esc(e.from)+' → '+esc(e.to),s:'Hold · '+esc(e.ref)};
  var who=crewRow?(e.pic===crewRow?'PIC':'SIC')+' · '+esc(e.reg):(e.kind==='pos'?'Positioning':esc(e.ref));
  return {b:hm(e.s)+' '+esc(e.from)+' → '+esc(e.to),s:who+(crewRow||e.kind==='pos'?'':' · '+esc(e.client))};}
var SHORT={duty:'Held · duty limit',qual:'Crew qualification',dayoff:'Crew day off'};
function chip(e,style,crewRow,ag){var f=flags(e),l=evLabel(e,crewRow);if(ag&&e.reg&&e.kind!=='mx'&&e.kind!=='away')l.s=esc(e.reg)+' · '+l.s;var warn=f.length&&f.every(function(x){return x.sev==='warn';});
  var sm=f.length?'<small class="fi'+(warn?' warn':'')+'">'+ic('warn',11,2.2)+esc(SHORT[f[0].k]||f[0].t.replace(/ \(.*\)$/,''))+(f.length>1?' · +'+(f.length-1):'')+'</small>':'<small>'+l.s+'</small>';
  var title=(l.b+' · '+l.s).replace(/<[^>]+>/g,'')+(f.length?' · '+f.map(function(x){return x.t;}).join(' · '):'');
  return '<button class="sev '+kindCls(e)+(f.length?' flag'+(warn?' fwarn':''):'')+(st.focus&&!matchesFocus(e)?' dim':'')+(st.sel===e.id?' sel':'')+'" data-ev="'+e.id+'" style="'+style+'" title="'+esc(title)+'" aria-label="'+esc(title)+'"><b>'+l.b+'</b>'+sm+'</button>';}
function rows(){var q=st.q.trim().toLowerCase();
  if(st.by==='ac')return AC.filter(function(a){return !q||(a.reg+' '+a.model+' '+a.base).toLowerCase().indexOf(q)>-1||EV.some(function(e){return e.reg===a.reg&&((e.ref||'')+' '+(e.client||'')).toLowerCase().indexOf(q)>-1;});})
    .map(function(a){return {id:a.reg,lab:'<span class="av">'+ic('plane',16)+'</span><span class="lt"><b>'+esc(a.reg)+'</b><span>'+esc(a.model)+' · '+esc(a.base)+'</span></span>',
      evs:EV.filter(function(e){return e.reg===a.reg&&e.kind!=='off'&&e.kind!=='sick';}).concat(aways().filter(function(x){return x.reg===a.reg;}))};});
  return CREW.filter(function(c){return !q||(c.name+' '+c.role+' '+c.base).toLowerCase().indexOf(q)>-1;}).map(function(c){var ini=c.name.split(' ').map(function(w){return w[0];}).join('');
    return {id:c.id,crew:c.id,lab:'<span class="av">'+esc(ini)+'</span><span class="lt"><b>'+esc(c.name)+'</b><span>'+esc(c.role)+' · '+esc(c.base)+'</span>'+(c.note?'<span class="sn'+(c.block?' alert':'')+'">'+esc(c.note)+'</span>':'')+'</span>',
      evs:EV.filter(function(e){return (isFlight(e)&&(e.pic===c.id||e.sic===c.id))||((e.kind==='off'||e.kind==='sick')&&e.crew===c.id);})};});}
function span(){return matchMedia('(max-width:760px)').matches?7*DAY:(st.view==='h12'?12*HOUR:(st.view==='d7'?7*DAY:2*DAY));}
function rangeEnd(){return st.start+span();}
function tickH(){return st.view==='h12'?1:(st.view==='d7'?12:3);}
function evText(e,crewRow){var iss=flags(e),lab,sub;
  if(e.kind==='mx'){return {lab:e.title,sub:e.shop+' · '+e.reg,block:true};}
  if(e.kind==='off')return {lab:'Day off',sub:'Approved',block:true};
  if(e.kind==='sick')return {lab:'Sick',sub:'Took effect now',block:true};
  if(e.kind==='away')return {lab:'At '+e.at+' · away from '+e.base,sub:'No flight scheduled from '+e.at,block:true};
  lab=hm(e.s)+' '+e.from+'→'+e.to;
  sub=iss.length?(SHORT[iss[0].k]||iss[0].t.replace(/ \(.*\)$/,'')):(e.kind==='hold'?'Hold · '+e.ref:(crewRow?(e.pic===crewRow?'PIC':'SIC')+' · '+e.reg:(e.kind==='pos'?'Positioning':e.ref)));
  return {lab:lab,sub:sub,iss:iss};}
function renderTimeline(){var s=st.start,e0=rangeEnd(),sp=e0-s,th=tickH(),nt=Math.round(sp/HOUR/th),R=rows();
  var trackPx=Math.max(860,(SC.clientWidth||1100)-200-96);
  var px=function(t){return (t-s)/sp*100;};
  var h='<div class="tgrid" role="grid" aria-label="Schedule timeline" style="--nt:'+nt+'"><div class="thd"><div class="tlab tc">'+(st.by==='ac'?'Aircraft':'Crew')+'</div><div class="tax">';
  for(var d=Math.floor(s/DAY)*DAY;d<e0;d+=DAY){var a=Math.max(d,s),b=Math.min(d+DAY,e0),dd=new Date(d);
    h+='<div class="tday'+(d===TODAY?' today':'')+'" style="left:'+px(a)+'%;width:'+(px(b)-px(a))+'%"><b>'+WD[dd.getUTCDay()]+' '+MO[dd.getUTCMonth()]+' '+dd.getUTCDate()+(d===TODAY?'<i>Today</i>':'')+'</b></div>';}
  for(var i=0;i<nt;i++){var t=s+i*th*HOUR;h+='<span class="ttk" style="left:'+px(t)+'%">'+p2(new Date(t).getUTCHours())+(th===12?':00':'')+'</span>';}
  h+='</div><div class="tlab tc r">Flight time</div></div>';
  if(!R.length)return h+'</div><div class="sempty"><b>No matches</b><span>Try a tail number, crew name, booking # or client.</span></div>';
  var nowIn=NOW>=s&&NOW<=e0;
  R.forEach(function(r){var evs=r.evs.filter(function(e){return e.e>s&&e.s<e0;}).sort(function(a,b){return a.s-b.s;}),lanes=[],html='',ft=0;
    evs.forEach(function(e){var x0=Math.max(0,px(e.s)),x1=Math.min(100,px(e.kind==='away'?Math.min(e.e,e0):e.e)),T=evText(e,r.crew);
      if(e.kind==='trip')ft+=Math.min(e.e,e0)-Math.max(e.s,s);
      var wTxt=Math.max(T.lab.length*6.9,(T.sub||'').length*6.2)+14,need=T.block?Math.max(x1-x0,wTxt/trackPx*100):Math.max(x1-x0,wTxt/trackPx*100);
      var L=0;while(lanes[L]!=null&&lanes[L]>x0+0.05)L++;lanes[L]=x0+need+0.4;
      var top=10+L*48,shift=Math.max(0,x0/100*trackPx+wTxt-trackPx+6),f=T.iss&&T.iss.length,warn=f&&T.iss.every(function(x){return x.sev==='warn';});
      var title=(T.lab+' · '+(T.sub||'')+(f?' · '+T.iss.map(function(x){return x.t;}).join(' · '):''));
      if(T.block)html+='<button class="tev blk k-'+e.kind+(st.focus&&!matchesFocus(e)?' dim':'')+(st.sel===e.id?' sel':'')+'" data-ev="'+e.id+'" style="left:'+x0+'%;width:'+Math.max(x1-x0,0.5)+'%;top:'+top+'px" title="'+esc(title)+'" aria-label="'+esc(title)+'"><b>'+(e.kind==='mx'?ic('wrench',12,2):(e.kind==='away'?ic('pin2',12,2):''))+esc(T.lab)+'</b><small>'+esc(T.sub)+'</small></button>';
      else html+='<button class="tev '+kindCls(e)+(f?' flag'+(warn?' fwarn':''):'')+(st.focus&&!matchesFocus(e)?' dim':'')+(st.sel===e.id?' sel':'')+'" data-ev="'+e.id+'" style="left:'+x0+'%;top:'+top+'px;--w:'+Math.max(x1-x0,0.35)/100*trackPx+'px" title="'+esc(title)+'" aria-label="'+esc(title)+'"><span class="tl"'+(shift?' style="transform:translateX(-'+shift.toFixed(0)+'px)"':'')+'><b>'+esc(T.lab)+'</b><small'+(f?' class="fi'+(warn?' warn':'')+'"':'')+'>'+(f?ic('warn',10,2.4):'')+esc(T.sub)+'</small></span><i class="tbar"></i></button>';});
    var hgt=Math.max(76,16+Math.max(1,lanes.length)*48),ftm=Math.round(ft/6e4);
    h+='<div class="trow"><div class="slab tlab" style="min-height:'+hgt+'px">'+r.lab+'</div><div class="ttr" style="min-height:'+hgt+'px">'+(nowIn?'<div class="snow" style="left:'+px(NOW)+'%"></div>':'')+html+'</div><div class="tlab tft">'+(ftm?'<b>'+Math.floor(ftm/60)+' h '+p2(ftm%60)+'</b>':'<span>—</span>')+'</div></div>';});
  return h+'</div>';}
function renderAgenda(){var h='',R={};var evs=EV.filter(function(e){return e.kind!=='off'&&e.kind!=='sick';}).concat(aways());
  var q=st.q.trim().toLowerCase();if(q)evs=evs.filter(function(e){return ((e.reg||'')+' '+(e.ref||'')+' '+(e.client||'')+' '+nameOf(e.pic)+' '+nameOf(e.sic)).toLowerCase().indexOf(q)>-1;});
  for(var i=0;i<7;i++){var t=st.start+i*DAY,list=evs.filter(function(e){return e.s<t+DAY&&e.e>t&&(e.kind!=='away'||Math.floor(e.s/DAY)*DAY===t);}).sort(function(a,b){return a.s-b.s;});
    h+='<h4'+(t===TODAY?' class="today"':'')+'>'+dlab(t)+(t===TODAY?' · Today':'')+'</h4>';
    h+=list.length?list.map(function(e){return chip(e,'',null,true);}).join(''):'<div class="none">Nothing scheduled.</div>';}
  AG.innerHTML=h;}
function renderTop(){var a=attention(),h='<span class="slbl">Needs attention</span>',any=false;
  FOCUS.forEach(function(f){var n=a[f[0]];if(!n)return;any=true;h+='<button type="button" data-focus="'+f[0]+'" aria-pressed="'+(st.focus===f[0])+'"><i class="'+f[2]+'"></i>'+f[1]+' <b>'+n+'</b></button>';});
  if(!any)h='<span class="sok">'+ic('ok',14,2.2)+'Nothing needs attention this week</span>';
  else if(st.focus)h+='<button type="button" class="clr" data-focus="">Show everything</button>';
  one('[data-satt]',root).innerHTML=h;
  var mob=matchMedia('(max-width:760px)').matches,e=rangeEnd(),lab;
  if(mob||st.view==='d7')lab=dshort(st.start)+' – '+dshort(e-1)+', '+new Date(e-1).getUTCFullYear();else if(st.view==='d2')lab=dlab(st.start)+' – '+dlab(e-1);else lab=dlab(st.start)+' · '+hm(st.start)+'–'+hm(e);
  one('[data-srange]',root).innerHTML=lab+'<small>UTC</small>';
  all('[data-sview]',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sview===st.view);});
  all('[data-sby]',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sby===st.by);});
  var pb=one('[data-spend]',root);if(pb){one('.qn',pb).textContent=PEND.length;pb.hidden=!PEND.length;}}
function render(){renderTop();var x=SC.scrollLeft,y=SC.scrollTop;SC.innerHTML=renderTimeline();SC.scrollLeft=x;SC.scrollTop=y;renderAgenda();if(st.sel)drawer(st.sel,true);}

/* ---------- trip panel ---------- */
function issueHtml(e){var h='';flags(e).forEach(function(f){
  if(f.k==='nocrew')h+='<div class="sissue"><span><b>'+esc(f.t)+'.</b> '+(e.kind==='pos'?'The positioning flight is to be assigned on the schedule.':'The release can’t go out until a PIC and an SIC are assigned.')+'</span><div class="ba"><button class="cta sm" data-assign="'+e.id+'">Assign crew</button></div></div>';
  if(f.k==='duty')h+='<div class="sissue warn"><span><b>Release held.</b> '+esc(e.release.why)+'. Their releases stay held until the crew changes or a company-policy override is recorded.</span><div class="ba"><button class="cta sm" data-assign="'+e.id+'">Change crew</button><button class="cta-soft sm" data-override="'+e.id+'">Record an override</button></div></div>';
  if(f.k==='qual')h+='<div class="sissue"><span><b>Release blocked.</b> '+esc(e.release.why)+'.</span><div class="ba"><button class="cta sm" data-assign="'+e.id+'">Change crew</button></div></div>';
  if(f.k==='dayoff')h+='<div class="sissue"><span><b>'+esc(nameOf(f.crew))+' has a trip on a day they are off assignment.</b> Reassign the trip on the schedule board or remove the day off.</span><div class="ba"><button class="cta sm" data-assign="'+e.id+'">Reassign the trip</button><button class="cta-soft sm" data-rmoff="'+offOn(f.crew,e.s,e.e).id+'">Remove the day off</button></div></div>';});
  if(e.override)h+='<div class="sissue ok"><span><b>Override recorded.</b> '+esc(e.override)+'</span></div>';
  if(e.release&&e.release.state==='Released')h+='<div class="sissue ok"><span><b>Released.</b> '+esc(e.release.why)+'.</span></div>';
  return h;}
function crewHtml(e){var row=function(r,id){var c=crewBy(id),st2=e.acc&&e.acc[id];return '<div class="row"><span class="rl">'+r+'</span><span class="nm'+(c?'':' none')+'">'+(c?esc(c.name)+'<small>'+esc(c.role)+' · '+esc(c.base)+(st2?' · '+esc(st2):'')+'</small>':'Not assigned')+'</span></div>';};
  return '<div><h3>Crew</h3><div class="screw">'+row('PIC',e.pic)+row('SIC',e.sic)+'</div>'+(e.e>NOW?'<button class="mlink" data-assign="'+e.id+'" style="margin:6px 0 0 -10px">'+ic('user',14)+(e.pic||e.sic?'Change crew':'Assign crew')+'</button>':'')+'</div>';}
function timeHtml(e){return '<div class="stime"><div><span>'+esc(e.from)+'</span><b>'+hm(e.s)+'</b><small>'+local(e.s,e.from)+'</small></div><div class="mid">'+ic('plane',18)+'<span>'+dur(e.e-e.s)+'</span></div><div><span>'+esc(e.to)+'</span><b>'+hm(e.e)+'</b><small>'+local(e.e,e.to)+'</small></div></div>';}
function drawer(id,keep){var e=evBy(id)||aways().find(function(x){return x.id===id;});if(!e){closeDrawer();return;}st.sel=id;var h='',ft='';
  if(isFlight(e)){var a=acBy(e.reg);
    h='<div class="sdh"><span class="tt"><span class="k">'+(e.kind==='pos'?'Positioning':'Trip')+' · '+esc(e.ref)+'</span><h2>'+esc(e.from)+' → '+esc(e.to)+'</h2><p>'+dlab(e.s)+' · '+esc(e.reg)+' '+esc(a?a.model:'')+'</p></span><button class="mib" data-sclose aria-label="Close">'+ic('close',16,2)+'</button></div>';
    h+='<div class="sdb">'+timeHtml(e)+'<div class="schips">'+(e.status?'<span class="mchip '+(/payment/i.test(e.status)?'warn':(/paid|Boarding|Flown/.test(e.status)?'ok':'accent'))+'">'+esc(e.status)+'</span>':'')+(e.note?'<span class="mchip">'+esc(e.note)+'</span>':'')+'</div>'+issueHtml(e)+crewHtml(e)
      +'<div><h3>Trip</h3><div class="skv"><span>Client</span><b>'+esc(e.client)+'</b><span>Booking</span><b>'+esc(e.ref)+'</b><span>Aircraft</span><b>'+esc(e.reg)+' · '+esc(a?a.model:'')+'</b><span>Times</span><b>UTC · local in brackets</b></div></div></div>';
    if(e.req)ft+='<button class="cta-soft sm" data-go="requests#'+e.req+'">Open in Requests</button>';
    if(e.conv)ft+='<button class="cta-soft sm" data-go="messages#'+e.conv+'">Open conversation</button>';
    if(e.flt&&Math.floor(e.s/DAY)*DAY===TODAY)ft+='<button class="cta-soft sm" data-go="overview#flight-'+e.flt+'">Review release</button>';}
  else if(e.kind==='hold'){var a2=acBy(e.reg);
    h='<div class="sdh"><span class="tt"><span class="k">Tentative hold · '+esc(e.ref)+'</span><h2>'+esc(e.from)+' → '+esc(e.to)+'</h2><p>'+dlab(e.s)+' · '+esc(e.reg)+' '+esc(a2?a2.model:'')+'</p></span><button class="mib" data-sclose aria-label="Close">'+ic('close',16,2)+'</button></div>';
    h+='<div class="sdb">'+timeHtml(e)+'<div class="sissue info"><span><b>'+esc(e.reg)+' is held for '+esc(e.client)+' until '+dlab(e.u)+' · '+hm(e.u)+' UTC.</b> The hold shows as tentative on the schedule. It becomes a trip when the client accepts and the agreement goes out.</span></div>'
      +'<div><h3>Quote</h3><div class="skv"><span>Client</span><b>'+esc(e.client)+'</b><span>Booking</span><b>'+esc(e.ref)+'</b><span>Status</span><b>'+esc(e.note)+'</b></div></div></div>';
    ft='<button class="cta-soft sm" data-go="requests#'+e.req+'">Open in Requests</button>'+(e.conv?'<button class="cta-soft sm" data-go="messages#'+e.conv+'">Open conversation</button>':'')+'<button class="mlink dng" data-release="'+e.id+'">Release the hold</button>';}
  else if(e.kind==='mx'){var a3=acBy(e.reg);
    h='<div class="sdh"><span class="tt"><span class="k">Maintenance · '+esc(e.reg)+'</span><h2>'+esc(e.title)+'</h2><p>'+esc(a3?a3.model:'')+' · '+esc(e.shop)+'</p></span><button class="mib" data-sclose aria-label="Close">'+ic('close',16,2)+'</button></div>';
    var hit=EV.filter(function(x){return isFlight(x)&&x.reg===e.reg&&x.s<e.e&&x.e>e.s;});
    h+='<div class="sdb"><div class="skv"><span>From</span><b>'+dlab(e.s)+' · '+hm(e.s)+' UTC</b><span>To</span><b>'+dlab(e.e)+' · '+hm(e.e)+' UTC</b><span>Length</span><b>'+dur(e.e-e.s)+'</b></div>'
      +'<div class="sissue warn"><span><b>'+esc(e.reg)+' is blocked on the schedule.</b> '+esc(e.note||'')+'</span></div>'+(hit.length?'<div class="sissue"><span><b>Trips in this window:</b> '+hit.map(function(x){return esc(x.ref)+' '+esc(x.from)+' → '+esc(x.to);}).join(', ')+'. Their releases fail the aircraft check while it is blocked.</span></div>':'')+'</div>';
    ft='<button class="cta-soft sm" data-editmx="'+e.id+'">Edit block</button><button class="cta-soft sm" data-soon="Maintenance">Open Maintenance</button><button class="mlink dng" data-rmmx="'+e.id+'">Remove block</button>';}
  else if(e.kind==='off'||e.kind==='sick'){var c=crewBy(e.crew),hit2=EV.filter(function(x){return isFlight(x)&&(x.pic===e.crew||x.sic===e.crew)&&x.s<e.e&&x.e>e.s;});
    h='<div class="sdh"><span class="tt"><span class="k">'+(e.kind==='sick'?'Sick report':'Time off')+'</span><h2>'+esc(c.name)+'</h2><p>'+dlab(e.s)+(e.e-e.s>DAY?' – '+dlab(e.e-1):'')+'</p></span><button class="mib" data-sclose aria-label="Close">'+ic('close',16,2)+'</button></div>';
    h+='<div class="sdb"><div class="sissue '+(e.kind==='sick'?'':'info')+'"><span>'+esc(e.note)+'</span></div>'+(hit2.length?'<div class="sissue"><span><b>Off assignment now. Reassign their trips:</b> '+hit2.map(function(x){return esc(x.ref)+' '+esc(x.from)+' → '+esc(x.to);}).join(', ')+'.</span><div class="ba">'+hit2.map(function(x){return '<button class="cta sm" data-assign="'+x.id+'">Reassign '+esc(x.ref)+'</button>';}).join('')+'</div></div>':'')+'</div>';
    ft='<button class="mlink dng" data-rmoff="'+e.id+'">Remove '+(e.kind==='sick'?'sick report':'the day off')+'</button>';}
  else if(e.kind==='away'){var a4=acBy(e.reg),last=evBy(e.after);
    h='<div class="sdh"><span class="tt"><span class="k">Away from base · '+esc(e.reg)+'</span><h2>At '+esc(e.at)+'</h2><p>'+esc(a4.model)+' · Home '+esc(e.base)+'</p></span><button class="mib" data-sclose aria-label="Close">'+ic('close',16,2)+'</button></div>';
    h+='<div class="sdb"><div class="sissue info"><span><b>'+esc(e.reg)+' lands at '+esc(e.at)+' on '+dlab(e.s)+' · '+hm(e.s)+' UTC ('+esc(last.ref)+'). No flight is scheduled after it.</b> Bring it home with a return positioning flight, or sell the positioning as an empty leg.</span></div></div>';
    ft='<button class="cta sm" data-addpos="'+e.id+'">Add return positioning</button><button class="cta-soft sm" data-soon="Empty legs">Sell as an empty leg</button>';}
  DR.innerHTML=h+(ft?'<div class="sdft">'+ft+'</div>':'');B.classList.add('dopen');all('[data-ev].sel',root).forEach(function(x){x.classList.remove('sel');});all('[data-ev="'+id+'"]',root).forEach(function(x){x.classList.add('sel');});
  if(!keep){history.replaceState(null,'','#'+id);var c1=one('[data-sclose]',DR);c1&&c1.focus();}}
function closeDrawer(){B.classList.remove('dopen');var was=st.sel;st.sel=null;all('[data-ev].sel',root).forEach(function(x){x.classList.remove('sel');});history.replaceState(null,'',location.pathname+location.search);var b=was&&one('[data-ev="'+was+'"]',root);b&&b.focus();}

/* ---------- actions ---------- */
function snap(){return {ev:JSON.parse(JSON.stringify(EV)),pend:JSON.parse(JSON.stringify(PEND))};}
function restore(s){EV.length=0;s.ev.forEach(function(x){EV.push(x);});PEND.length=0;s.pend.forEach(function(x){PEND.push(x);});render();}
function availability(c,e,role){if(c.block)return c.block;if(role==='pic'&&!c.pic)return 'Not PIC-qualified';
  var o=offOn(c.id,e.s,e.e);if(o)return o.kind==='sick'?'Sick that day':'Day off';var b=busyWith(c.id,e.s,e.e,e.id);if(b)return 'On '+b.ref+' '+b.from+' → '+b.to;return '';}
function assignDialog(id){var e=evBy(id);if(!e)return;
  var list=function(role){return CREW.filter(function(c){return role==='pic'?c.pic:true;}).sort(function(x,y){var ax=e[role]===x.id?0:(availability(x,e,role)?2:1),ay=e[role]===y.id?0:(availability(y,e,role)?2:1);return ax-ay;}).map(function(c){var why=availability(c,e,role),cur=e[role]===c.id;
    return '<label class="'+(why&&!cur?'no':'')+(cur?' cur':'')+'"><input type="radio" name="'+role+'" value="'+c.id+'"'+(cur?' checked':'')+(why&&!cur?' disabled':'')+'><span class="nm"><b>'+esc(c.name)+'</b><small>'+esc(c.role)+' · '+esc(c.base)+(c.note&&!c.block?' · '+esc(c.note):'')+'</small><span class="st">'+(cur?'Assigned':(why?esc(why):'Available'))+'</span></span></label>';}).join('');};
  var dl=dialog({wide:true,title:(e.pic||e.sic?'Change crew':'Assign crew')+' · '+e.ref,sub:e.from+' → '+e.to+' · '+dlab(e.s)+' · '+hm(e.s)+'–'+hm(e.e)+' UTC · '+e.reg,
    body:'<div class="sdlgcols"><div><h4>PIC</h4><div class="spick">'+list('pic')+'</div></div><div><h4>SIC</h4><div class="spick">'+list('sic')+'</div></div></div><span class="derr" data-aerr></span><div class="dnote">Two-pilot crew under the OpSpecs. Crew who are off, already flying within an hour, or not eligible can’t be picked. The crew are asked to accept in the Crew app.</div>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Assign crew',cls:'cta sm',onClick:function(el){var p=(one('input[name=pic]:checked',el)||{}).value,s=(one('input[name=sic]:checked',el)||{}).value;
      if(!p||!s){one('[data-aerr]',el).textContent='Choose a PIC and an SIC.';return false;}if(p===s){one('[data-aerr]',el).textContent='The PIC and SIC must be different people.';return false;}
      var keep=snap();var changed=[p,s].filter(function(x){return x!==e.pic&&x!==e.sic;});e.pic=p;e.sic=s;e.acc=e.acc||{};changed.forEach(function(x){e.acc[x]='Waiting to accept';});
      if(e.release&&e.release.crew&&e.release.crew!==p&&e.release.crew!==s&&e.release.state!=='Released'){e.release={state:'Ready',why:'New crew assigned'};}
      render();drawer(e.id,true);toast(changed.length?'Crew assigned. '+changed.map(nameOf).join(' and ')+(changed.length>1?' are':' is')+' asked to accept in the Crew app.':'Crew unchanged.',{action:'Undo',onAction:function(){restore(keep);}});}}]});
  var sync=function(){['pic','sic'].forEach(function(r){var o=r==='pic'?'sic':'pic',v=(one('input[name='+o+']:checked',dl.el)||{}).value;all('input[name='+r+']',dl.el).forEach(function(inp){var lab=inp.closest('label');if(lab.dataset.base==null)lab.dataset.base=inp.disabled?'1':'0';var same=inp.value===v;inp.disabled=lab.dataset.base==='1'||same;lab.classList.toggle('no',inp.disabled&&!inp.checked);var stx=lab.querySelector('.st');if(same){stx.dataset.t=stx.dataset.t||stx.textContent;stx.textContent='Picked as '+o.toUpperCase();}else if(stx.dataset.t){stx.textContent=stx.dataset.t;delete stx.dataset.t;}});});};
  dl.el.addEventListener('change',sync);sync();}
function overrideDialog(id){var e=evBy(id);
  dialog({title:'Record a company-policy override',sub:e.ref+' · '+e.from+' → '+e.to+' · '+dlab(e.s),body:'<div class="dwarn">'+esc(e.release.why)+'.</div><p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--ink2)">This is your company duty policy (GOM 14 h). The Part 135 duty and rest tests are checked separately and must still pass. The override is recorded with your name and reason in the audit log, and the release can go out.</p><label class="dlab">Reason<textarea class="dfield" data-or rows="3" placeholder="Why the company limit can be exceeded on this trip"></textarea></label><span class="derr" data-oerr></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record override',cls:'cta sm',onClick:function(el){var r=one('[data-or]',el).value.trim();if(r.length<10){one('[data-oerr]',el).textContent='Give a reason of at least 10 characters.';return false;}
      var keep=snap();e.override='By Morgan Ellery, Operations, just now: '+r;e.release.state='Ready';render();drawer(e.id,true);toast('Override recorded. The release for '+e.ref+' can go out.',{action:'Undo',onAction:function(){restore(keep);}});}}]});}
function releaseHold(id){var e=evBy(id);
  dialog({title:'Release the hold on '+e.reg+'?',sub:e.ref+' · '+e.client+' · '+dlab(e.s),body:'<p style="margin:0">'+esc(e.reg)+' becomes free for other trips on '+dshort(e.s)+'. The quote stays open in Requests and needs a schedule check for these dates before it can be accepted.</p>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Release the hold',cls:'danger',onClick:function(){var keep=snap();EV.splice(EV.indexOf(e),1);closeDrawer();render();toast('Hold released. '+e.reg+' is free on '+dshort(e.s)+'.',{action:'Undo',onAction:function(){restore(keep);}});}}]});}
var dtl=function(t){var d=new Date(t);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate())+'T'+p2(d.getUTCHours())+':'+p2(d.getUTCMinutes());};
var pdt=function(v){return v?Date.parse(v+':00Z'):NaN;};
function blockDialog(id){var e=id?evBy(id):null;
  var body='<div class="dgrid"><label class="dlab">Aircraft<select class="dfield" data-mreg>'+AC.map(function(a){return '<option value="'+a.reg+'"'+(e&&e.reg===a.reg?' selected':'')+'>'+a.reg+' · '+esc(a.model)+'</option>';}).join('')+'</select></label>'
   +'<label class="dlab">Reason<select class="dfield" data-mwhy>'+['Scheduled inspection','In-house maintenance','Grounded by maintenance'].map(function(x){return '<option'+(e&&e.title===x?' selected':'')+'>'+x+'</option>';}).join('')+'</select></label>'
   +'<label class="dlab">From (UTC)<input class="dfield" type="datetime-local" data-mfrom value="'+(e?dtl(e.s):dtl(TODAY+2*DAY+6*HOUR))+'"></label><label class="dlab">To (UTC)<input class="dfield" type="datetime-local" data-mto value="'+(e?dtl(e.e):dtl(TODAY+2*DAY+18*HOUR))+'"></label>'
   +'<label class="dlab full"><span>Note <span style="font-weight:400;color:var(--mute)">(optional)</span></span><input class="dfield" data-mnote value="'+esc(e?e.note:'')+'" placeholder="Work package or shop"></label></div><div data-mwarn></div><span class="derr" data-merr></span>';
  var confirmOverlap=false;
  var dl=dialog({title:e?'Edit block · '+e.reg:'Block an aircraft',sub:'The aircraft shows as blocked on the schedule. Maintenance decides airworthiness.',body:body,
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:e?'Save block':'Block aircraft',cls:'cta sm',onClick:function(el){var reg=one('[data-mreg]',el).value,s=pdt(one('[data-mfrom]',el).value),t=pdt(one('[data-mto]',el).value),er=one('[data-merr]',el);
      if(isNaN(s)||isNaN(t)){er.textContent='Enter a start and an end.';return false;}if(t<=s){er.textContent='The end must be after the start.';return false;}
      var hit=EV.filter(function(x){return isFlight(x)&&x.reg===reg&&x.s<t&&x.e>s;});
      if(hit.length&&!confirmOverlap){confirmOverlap=true;one('[data-mwarn]',el).innerHTML='<div class="dwarn">'+esc(reg)+' has '+hit.map(function(x){return esc(x.ref)+' '+esc(x.from)+' → '+esc(x.to)+' on '+dshort(x.s);}).join(', ')+' in this window. Its release fails the aircraft check while the aircraft is blocked. Select the button again to block anyway.</div>';return false;}
      var keep=snap(),why=one('[data-mwhy]',el).value,note=one('[data-mnote]',el).value.trim();
      if(e){e.reg=reg;e.s=s;e.e=t;e.title=why;e.note=note;}else{var nid='mx'+Date.now();EV.push({id:nid,kind:'mx',reg:reg,s:s,e:t,title:why,shop:why==='Grounded by maintenance'?'Grounded':'In-house maintenance',note:note||'Aircraft blocked on the schedule.'});}
      render();if(e)drawer(e.id,true);toast((e?'Block updated. ':'Blocked. ')+reg+' is blocked on the schedule '+dshort(s)+(Math.floor(s/DAY)!==Math.floor((t-1)/DAY)?' – '+dshort(t-1):'')+'.',{action:'Undo',onAction:function(){restore(keep);}});}}]});
  one('[data-mreg]',dl.el).addEventListener('change',function(){confirmOverlap=false;one('[data-mwarn]',dl.el).innerHTML='';});}
function removeBlock(id){var e=evBy(id);dialog({title:'Remove the block on '+e.reg+'?',sub:e.title+' · '+dshort(e.s)+' – '+dshort(e.e),body:'<p style="margin:0">The aircraft shows as available on the schedule again. Open maintenance items stay in Maintenance.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Remove block',cls:'danger',onClick:function(){var keep=snap();EV.splice(EV.indexOf(e),1);closeDrawer();render();toast('Block removed.',{action:'Undo',onAction:function(){restore(keep);}});}}]});}
function removeOff(id){var e=evBy(id),c=crewBy(e.crew);dialog({title:'Remove '+(e.kind==='sick'?'the sick report':'the day off')+' for '+c.name+'?',sub:dlab(e.s),body:'<p style="margin:0">'+esc(c.name)+' shows as available on '+dshort(e.s)+' again. They are told in the Crew app.</p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Remove',cls:'danger',onClick:function(){var keep=snap();EV.splice(EV.indexOf(e),1);if(st.sel===id)closeDrawer();render();toast((e.kind==='sick'?'Sick report':'Day off')+' removed.',{action:'Undo',onAction:function(){restore(keep);}});}}]});}
var dd=function(t){var d=new Date(t);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate());};
function timeOffDialog(){var body='<div class="dgrid"><label class="dlab full">Crew member<select class="dfield" data-tcrew>'+CREW.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+' · '+esc(c.role)+'</option>';}).join('')+'</select></label></div>'
   +'<div class="dopts" style="margin-top:4px">'+[['Time off','Waits for approval and isn’t on the schedule until approved.'],['Sick','Skips approval and takes effect now.'],['Fatigued','Skips approval and takes effect now.']].map(function(x,i){return '<label class="dopt"><input type="radio" name="ttype" value="'+x[0]+'"'+(i?'':' checked')+'><span>'+x[0]+'<small>'+x[1]+'</small></span></label>';}).join('')+'</div>'
   +'<div class="dgrid"><label class="dlab">From<input class="dfield" type="date" data-tfrom value="'+dd(TODAY+DAY)+'"></label><label class="dlab">To<input class="dfield" type="date" data-tto value="'+dd(TODAY+DAY)+'"></label><label class="dlab full"><span>Note <span style="font-weight:400;color:var(--mute)">(optional)</span></span><input class="dfield" data-tnote placeholder="Visible to schedulers"></label></div><span class="derr" data-terr></span>';
  dialog({title:'Add time off',sub:'For a crew member. They see it in the Crew app.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add',cls:'cta sm',onClick:function(el){var c=one('[data-tcrew]',el).value,ty=one('input[name=ttype]:checked',el).value,a=Date.parse(one('[data-tfrom]',el).value+'T00:00:00Z'),b=Date.parse(one('[data-tto]',el).value+'T00:00:00Z'),er=one('[data-terr]',el),note=one('[data-tnote]',el).value.trim();
    if(isNaN(a)||isNaN(b)){er.textContent='Enter the dates.';return false;}if(b<a){er.textContent='The last day can’t be before the first.';return false;}
    var keep=snap();
    if(ty==='Time off'){PEND.push({id:'r'+Date.now(),crew:c,type:'Time off',start:dd(a),end:dd(b),note:note,sent:'Just now'});render();toast('Time off requested for '+nameOf(c)+'. It waits for approval and isn’t on the schedule until approved.',{action:'Undo',onAction:function(){restore(keep);}});return;}
    var ev={id:'s'+Date.now(),kind:'sick',crew:c,s:a,e:b+DAY,note:(ty==='Fatigued'?'Reported fatigued':'Reported sick')+' just now. Took effect without approval.'+(note?' '+note:'')};EV.push(ev);
    var hit=EV.filter(function(x){return isFlight(x)&&(x.pic===c||x.sic===c)&&x.s<ev.e&&x.e>ev.s&&x.e>NOW;});render();
    toast(hit.length?nameOf(c)+' is off assignment now. Reassign their trips: '+hit.map(function(x){return x.ref;}).join(', ')+'.':ty+' report recorded for '+nameOf(c)+'.',{action:'Undo',onAction:function(){restore(keep);}});
    if(hit.length){st.by='crew';render();}}}]});}
function pendingDialog(){var body=function(){return PEND.length?'<div class="sreq">'+PEND.map(function(r){var c=crewBy(r.crew),a=Date.parse(r.start+'T00:00:00Z'),b=Date.parse(r.end+'T00:00:00Z');var hit=EV.filter(function(x){return isFlight(x)&&(x.pic===r.crew||x.sic===r.crew)&&x.s<b+DAY&&x.e>a;});
      return '<div class="it"><span class="nm"><b>'+esc(c.name)+'</b>'+esc(r.type)+' · '+dlab(a)+(b>a?' – '+dlab(b):'')+'<small>Requested '+esc(r.sent)+(r.note?' · “'+esc(r.note)+'”':'')+'</small>'+(hit.length?'<small style="color:var(--alert)">Has '+hit.map(function(x){return esc(x.ref);}).join(', ')+' on these days</small>':'')+'</span><button class="mlink dng" data-pdec="'+r.id+'">Decline</button><button class="cta sm" data-papp="'+r.id+'">Approve</button></div>';}).join('')+'</div>':'<div class="sempty" style="padding:24px"><b>No requests waiting</b><span>Time off requests from the Crew app show here.</span></div>';};
  var dl=dialog({title:'Time off requests',sub:'Time off waits for approval and isn’t on the schedule until approved.',body:'<div data-pbody>'+body()+'</div>',actions:[{label:'Done',cls:'cta-soft sm'}]});
  one('[data-pbody]',dl.el).addEventListener('click',function(ev){var ap=ev.target.closest('[data-papp]'),de=ev.target.closest('[data-pdec]');if(!ap&&!de)return;var id=(ap||de).dataset.papp||(ap||de).dataset.pdec,r=PEND.find(function(x){return x.id===id;}),keep=snap();
    PEND.splice(PEND.indexOf(r),1);if(ap){var a=Date.parse(r.start+'T00:00:00Z'),b=Date.parse(r.end+'T00:00:00Z')+DAY;EV.push({id:'o'+Date.now(),kind:'off',crew:r.crew,s:a,e:b,note:'Time off · approved by Morgan Ellery just now'+(r.note?' · '+r.note:'')});}
    render();one('[data-pbody]',dl.el).innerHTML=body();toast(ap?'Time off approved. It now shows on the schedule.':'Time off declined. '+nameOf(r.crew)+' is told in the Crew app.',{action:'Undo',onAction:function(){restore(keep);var b=one('[data-pbody]',dl.el);if(b)b.innerHTML=body();}});});}
function posDialog(id){var w=aways().find(function(x){return x.id===id;});if(!w)return;var dep=Math.ceil((w.s+2*HOUR)/(15*6e4))*(15*6e4);
  var body='<div class="dgrid"><label class="dlab">From<input class="dfield" value="'+esc(w.at)+'" disabled></label><label class="dlab">To<input class="dfield" data-pto value="'+esc(w.base)+'" maxlength="4"></label><label class="dlab">Departure (UTC)<input class="dfield" type="datetime-local" data-pdep value="'+dtl(dep)+'"></label><label class="dlab">Flight time<select class="dfield" data-pdur>'+[45,60,75,90,120].map(function(m){return '<option value="'+m+'"'+(m===60?' selected':'')+'>'+Math.floor(m/60)+' h '+p2(m%60)+' min</option>';}).join('')+'</select></label></div><div class="dnote">No passengers, Part 91. The crew is to be assigned on the schedule.</div><span class="derr" data-perr></span>';
  dialog({title:'Add return positioning · '+w.reg,sub:'Brings the aircraft home after '+(evBy(w.after)||{}).ref+'.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add positioning',cls:'cta sm',onClick:function(el){var s=pdt(one('[data-pdep]',el).value),to=one('[data-pto]',el).value.trim().toUpperCase(),er=one('[data-perr]',el);
    if(isNaN(s)){er.textContent='Enter a departure time.';return false;}if(s<w.s+30*6e4){er.textContent='Depart at least 30 minutes after it lands at '+w.at+' ('+hm(w.s)+' UTC).';return false;}if(!/^[A-Z0-9]{3,4}$/.test(to)){er.textContent='Enter an airport code, like '+w.base+'.';return false;}
    var keep=snap(),after=evBy(w.after),nid='pp'+Date.now();EV.push({id:nid,kind:'pos',reg:w.reg,from:w.at,to:to,s:s,e:s+(+one('[data-pdur]',el).value)*6e4,ref:after.ref,client:'Return positioning after '+after.ref,status:'',pic:null,sic:null,release:{},note:'No passengers, Part 91'});
    render();drawer(nid,true);toast('Return positioning added. Assign the crew.',{action:'Undo',onAction:function(){restore(keep);}});}}]});}

/* ---------- events ---------- */
root.addEventListener('click',function(ev){var t=ev.target;
  var c=t.closest('[data-ev]');if(c){drawer(c.dataset.ev);return;}
  if(t.closest('[data-sclose]')){closeDrawer();return;}
  if(B.classList.contains('dopen')&&t.closest('[data-sscroll],[data-sagenda],.slegend')&&!t.closest('[data-sdrawer]')){closeDrawer();return;}
  var f=t.closest('[data-focus]');if(f){st.focus=f.dataset.focus&&st.focus!==f.dataset.focus?f.dataset.focus:null;render();return;}
  var v=t.closest('[data-sview]');if(v){var nv2=v.dataset.sview;if(nv2==='h12'&&st.view!=='h12')st.start=(NOW>=st.start&&NOW<rangeEnd())?Math.floor(NOW/HOUR)*HOUR-2*HOUR:st.start+6*HOUR;else if(nv2!=='h12')st.start=Math.floor(st.start/DAY)*DAY;st.view=nv2;render();return;}
  var by=t.closest('[data-sby]');if(by){st.by=by.dataset.sby;render();return;}
  var nv=t.closest('[data-snav]');if(nv){var k=nv.dataset.snav;st.start=k==='today'?(st.view==='h12'&&!matchMedia('(max-width:760px)').matches?Math.floor(NOW/HOUR)*HOUR-2*HOUR:TODAY):st.start+(k==='next'?1:-1)*span();render();return;}
  var x;
  if((x=t.closest('[data-assign]'))){assignDialog(x.dataset.assign);return;}
  if((x=t.closest('[data-override]'))){overrideDialog(x.dataset.override);return;}
  if((x=t.closest('[data-release]'))){releaseHold(x.dataset.release);return;}
  if((x=t.closest('[data-editmx]'))){blockDialog(x.dataset.editmx);return;}
  if((x=t.closest('[data-rmmx]'))){removeBlock(x.dataset.rmmx);return;}
  if((x=t.closest('[data-rmoff]'))){removeOff(x.dataset.rmoff);return;}
  if((x=t.closest('[data-addpos]'))){posDialog(x.dataset.addpos);return;}
  if((x=t.closest('[data-go]'))){go(x.dataset.go);return;}
  if((x=t.closest('[data-soon]'))){soon(x.dataset.soon);return;}
  if(t.closest('[data-spend]')){pendingDialog();return;}
  if(t.closest('[data-sadd]')){var m=one('[data-saddm]',root),b=one('[data-sadd]',root);m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);if(!m.hidden)one('.mi',m).focus();return;}
  if((x=t.closest('[data-sadda]'))){one('[data-saddm]',root).hidden=true;one('[data-sadd]',root).setAttribute('aria-expanded','false');if(x.dataset.sadda==='block')blockDialog();else timeOffDialog();return;}});
document.addEventListener('click',function(e){if(!e.target.closest('[data-sadd],[data-saddm]')){var m=one('[data-saddm]',root);if(m&&!m.hidden){m.hidden=true;one('[data-sadd]',root).setAttribute('aria-expanded','false');}}},true);
document.addEventListener('keydown',function(e){if(e.key!=='Escape'||document.querySelector('.dscrim'))return;var m=one('[data-saddm]',root);if(m&&!m.hidden){m.hidden=true;one('[data-sadd]',root).focus();return;}if(B.classList.contains('dopen'))closeDrawer();});
one('[data-ssearch]',root).addEventListener('input',function(e){st.q=e.target.value;render();});
function fit(){var m=root,de=document.documentElement;de.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+scrollY))+'px');
  var mb=one('.mbar'),bh=0;if(mb&&getComputedStyle(mb).display!=='none'&&mb.getBoundingClientRect().height>0)bh=innerHeight-mb.getBoundingClientRect().top;de.style.setProperty('--mbot',(bh?bh+14:24)+'px');}
fit();addEventListener('resize',fit);addEventListener('load',fit);
matchMedia('(max-width:760px)').addEventListener('change',render);
function fromHash(){var h=decodeURIComponent(location.hash.slice(1));if(h==='crew'){st.by='crew';}var e=evBy(h);if(e){var d0=Math.floor(e.s/DAY)*DAY;st.start=(e.s>=TODAY&&e.s<TODAY+span())?TODAY:d0;if(e.crew)st.by='crew';}
  render();if(e||aways().some(function(x){return x.id===h;}))drawer(h,true);}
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
