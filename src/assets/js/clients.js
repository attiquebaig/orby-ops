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
var PAGE=/\/requests\//.test(location.pathname)?'requests':(/\/messages\//.test(location.pathname)?'messages':(/\/schedule\//.test(location.pathname)?'schedule':(/\/fleet\//.test(location.pathname)?'fleet':(/\/crew\//.test(location.pathname)?'crew':(/\/compliance\//.test(location.pathname)?'compliance':(/\/logbooks\//.test(location.pathname)?'logbooks':(/\/maintenance\//.test(location.pathname)?'maintenance':(/\/damage\//.test(location.pathname)?'damage':(/\/finance\//.test(location.pathname)?'finance':(/\/wallet\//.test(location.pathname)?'wallet':(/\/incidentals\//.test(location.pathname)?'incidentals':(/\/clients\//.test(location.pathname)?'clients':(/\/pricing\//.test(location.pathname)?'pricing':(/\/empty-legs\//.test(location.pathname)?'empty-legs':(/\/billing\//.test(location.pathname)?'billing':(/\/settings\//.test(location.pathname)?'settings':(/\/profile\//.test(location.pathname)?'profile':(/\/team\//.test(location.pathname)?'team':'overview'))))))))))))))))));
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

var FL=[{"reg": "N555EX", "model": "Falcon 50", "sn": "252", "year": 1994, "seats": 9, "mtow": 40780, "payload": 2730, "wb": "Weighed Feb 2024", "base": "OPF", "loc": "OPF", "hours": 18412.6, "cycles": 11903, "eng": [{"pos": "Engine 1", "model": "TFE731-40", "hours": 7204.1, "cycles": 5120}, {"pos": "Engine 2", "model": "TFE731-40", "hours": 7188.5, "cycles": 5108}, {"pos": "Engine 3", "model": "TFE731-40", "hours": 7190.0, "cycles": 5111}], "apu": null, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Jun 2019", "regExp": "Jun 2026", "reweigh": "Wed, Feb 28, 2027", "rate": 5200, "pos": 4100, "instant": true, "listed": true, "owner": {"name": "Example Aircraft Holdings LLC", "contact": "Lena Ortiz", "email": "lena@exampleholdings.example", "hours": 6.2, "trips": 2}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 12, "squawks": [], "mel": [], "due": [{"t": "Phase 2 inspection", "d": "Due in 41 h (airframe hours)", "sev": "info"}]}, {"reg": "N50HV", "model": "Falcon 50", "sn": "276", "year": 1996, "seats": 9, "mtow": 40780, "payload": 2690, "wb": "Weighed Jan 2025", "base": "VNY", "loc": "TEB", "hours": 16288.3, "cycles": 10422, "eng": [{"pos": "Engine 1", "model": "TFE731-40", "hours": 6102.4, "cycles": 4421}, {"pos": "Engine 2", "model": "TFE731-40", "hours": 6110.2, "cycles": 4425}, {"pos": "Engine 3", "model": "TFE731-40", "hours": 6098.7, "cycles": 4418}], "apu": null, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Mar 2020", "regExp": "Mar 2027", "reweigh": "Mon, Jan 31, 2028", "rate": 5100, "pos": 4000, "instant": false, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 9, "squawks": [], "mel": [], "due": []}, {"reg": "N10QR", "model": "Gulfstream G550", "sn": "5214", "year": 2009, "seats": 14, "mtow": 91000, "payload": 6200, "wb": "Weighed Aug 2023", "base": "OPF", "loc": "OPF", "hours": 9204.8, "cycles": 4380, "eng": [{"pos": "Engine 1", "model": "BR710 C4-11", "hours": 9204.8, "cycles": 4380}, {"pos": "Engine 2", "model": "BR710 C4-11", "hours": 9204.8, "cycles": 4380}], "apu": {"model": "RE220", "hours": 6420}, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Aug 2021", "regExp": "Aug 2028", "reweigh": "Tue, Aug 31, 2027", "rate": 11800, "pos": 9200, "instant": false, "listed": true, "owner": {"name": "Calder Aviation Partners", "contact": "Martin Calder", "email": "martin@calderaviation.example", "hours": 0, "trips": 0}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 18, "squawks": [], "mel": [{"item": "Cabin PA system inoperative (ATA 23-31)", "cat": "C", "exp": "Sun, Nov 15", "note": "Category C, 10 calendar days from Nov 5. Placard confirmed. Corrective action not yet scheduled."}], "due": []}, {"reg": "N88TL", "model": "Falcon 2000", "sn": "187", "year": 2002, "seats": 10, "mtow": 35800, "payload": 2400, "wb": "Weighed Dec 2023", "base": "SFO", "loc": "LAX", "hours": 12110.2, "cycles": 8040, "eng": [{"pos": "Engine 1", "model": "CFE738-1-1B", "hours": 6020.5, "cycles": 4310}, {"pos": "Engine 2", "model": "CFE738-1-1B", "hours": 6033.1, "cycles": 4318}], "apu": {"model": "GTCP36-150", "hours": 5110}, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Jan 2022", "regExp": "Jan 2029", "reweigh": "Thu, Dec 31, 2026", "rate": 6900, "pos": 5200, "instant": true, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 11, "squawks": [], "mel": [], "due": [{"t": "Reweigh (135.185)", "d": "Due Thu, Dec 31, 2026", "sev": "warn"}]}, {"reg": "N50OR", "model": "Global 6000", "sn": "9718", "year": 2016, "seats": 13, "mtow": 99500, "payload": 5900, "wb": "Weighed Jun 2024", "base": "TEB", "loc": "TEB", "hours": 4320.5, "cycles": 1612, "eng": [{"pos": "Engine 1", "model": "BR710A2-20", "hours": 4320.5, "cycles": 1612}, {"pos": "Engine 2", "model": "BR710A2-20", "hours": 4320.5, "cycles": 1612}], "apu": {"model": "RE220", "hours": 2210}, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Apr 2023", "regExp": "Apr 2030", "reweigh": "Fri, Jun 30, 2028", "rate": 13500, "pos": 10200, "instant": false, "listed": true, "owner": {"name": "Alder Finch Family Office", "contact": "Nora Alder", "email": "nora@alderfinch.example", "hours": 11.4, "trips": 3}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 22, "squawks": [], "mel": [], "due": [{"t": "Phase 1 inspection", "d": "Due in 38 h (airframe hours)", "sev": "info"}]}, {"reg": "N110B", "model": "Challenger 350", "sn": "20412", "year": 2019, "seats": 9, "mtow": 40600, "payload": 3400, "wb": "Weighed Oct 2024", "base": "VNY", "loc": "VNY", "hours": 2840.1, "cycles": 1904, "eng": [{"pos": "Engine 1", "model": "HTF7350", "hours": 2840.1, "cycles": 1904}, {"pos": "Engine 2", "model": "HTF7350", "hours": 2840.1, "cycles": 1904}], "apu": {"model": "RE100", "hours": 1880}, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Feb 2024", "regExp": "Feb 2031", "reweigh": "Wed, Mar 31, 2027", "rate": 7600, "pos": 5800, "instant": true, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 14, "squawks": [], "mel": [], "due": [{"t": "Engine figures to review", "d": "From ORB-24121 flight log: maintenance accepts or corrects them", "sev": "info"}]}, {"reg": "N92VT", "model": "Challenger 604", "sn": "5521", "year": 2002, "seats": 10, "mtow": 47600, "payload": 3100, "wb": "Weighed May 2024", "base": "DAL", "loc": "DAL", "hours": 10988.4, "cycles": 6210, "eng": [{"pos": "Engine 1", "model": "CF34-3B", "hours": 9912.0, "cycles": 5880}, {"pos": "Engine 2", "model": "CF34-3B", "hours": 9870.4, "cycles": 5861}], "apu": {"model": "GTCP36-150", "hours": 6640}, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Sep 2020", "regExp": "Sep 2027", "reweigh": "Mon, May 31, 2027", "rate": 6600, "pos": 5000, "instant": false, "listed": true, "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 8, "squawks": [{"id": "SQ-3318", "ata": "ATA 79", "text": "Engine oil pressure fluctuation (ATA 79)", "aw": true, "opened": "Thu, Nov 5 \u00b7 21:40 UTC", "by": "James Whitaker (PIC)", "state": "Grounded by maintenance"}], "mel": [], "due": [{"t": "Scheduled inspection", "d": "Booked Sun, Nov 8 \u2013 Mon, Nov 9 (in-house)", "sev": "info"}]}, {"reg": "N415LJ", "model": "Learjet 75 Liberty", "sn": "75-0318", "year": 2021, "seats": 6, "mtow": 21500, "payload": 1600, "wb": "Weighed Jul 2025", "base": "SFO", "loc": "SFO", "hours": 1512.7, "cycles": 1188, "eng": [{"pos": "Engine 1", "model": "TFE731-40BR", "hours": 1512.7, "cycles": 1188}, {"pos": "Engine 2", "model": "TFE731-40BR", "hours": 1512.7, "cycles": 1188}], "apu": null, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "Nov 2021", "regExp": "Nov 2028", "reweigh": "Wed, Jul 31, 2030", "rate": 4300, "pos": 3300, "instant": true, "listed": true, "owner": {"name": "Ridgeline Ventures", "contact": "Sam Okoye", "email": "sam@ridgeline.example", "hours": 3.1, "trips": 1}, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 10, "squawks": [], "mel": [], "due": [], "hold": {"reason": "Owner request", "until": "2026-11-08T18:00:00Z", "note": "Owner Part 91 flight this weekend", "by": "Morgan Ellery"}}, {"reg": "N27CJ", "model": "Citation CJ3+", "sn": "525B-0712", "year": 2018, "seats": 7, "mtow": 13870, "payload": 1450, "wb": "Weighed Sep 2025", "base": "TEB", "loc": "TEB", "hours": 2214.0, "cycles": 1960, "eng": [{"pos": "Engine 1", "model": "FJ44-3A", "hours": 2214.0, "cycles": 1960}, {"pos": "Engine 2", "model": "FJ44-3A", "hours": 2214.0, "cycles": 1960}], "apu": null, "prog": "Not set", "regIssued": "Oct 2025", "regExp": "Oct 2032", "reweigh": "Tue, Sep 30, 2028", "rate": 3900, "pos": 3000, "instant": false, "listed": false, "imported": "Imported from Avinode Thu, Nov 5", "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": false}, {"t": "Conformity inspection", "on": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": false}], "photos": 6, "squawks": [], "mel": [], "due": [{"t": "Inspection program not set", "d": "Set it in Maintenance before the first release", "sev": "warn"}]}, {"reg": "N06SW", "model": "Phenom 300", "sn": "50500411", "year": 2017, "seats": 7, "mtow": 18387, "payload": 1400, "wb": "Weighed Apr 2024", "base": "VNY", "loc": "VNY", "hours": 3120.9, "cycles": 2690, "eng": [{"pos": "Engine 1", "model": "PW535E", "hours": 3120.9, "cycles": 2690}, {"pos": "Engine 2", "model": "PW535E", "hours": 3120.9, "cycles": 2690}], "apu": null, "prog": "Manufacturer\u2019s program (CAMP)", "regIssued": "May 2022", "regExp": "May 2029", "reweigh": "Sun, Apr 30, 2028", "rate": 3600, "pos": 2800, "instant": false, "listed": false, "off": "Off the fleet since Sat, Oct 31", "owner": null, "docs": [{"t": "Insurance certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "D085 listing", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Conformity inspection", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Registration certificate", "on": true, "date": "Mar 2026", "exp": false}, {"t": "Weighing report", "on": true, "date": "Mar 2026", "exp": false}, {"t": "OpSpecs (PDF)", "on": true, "date": "Mar 2026", "exp": false}], "photos": 7, "squawks": [], "mel": [], "due": []}];
/* finance sample data · Example Air Charter · now Fri Nov 6 2026 08:00 UTC
   Booking ids, clients, aircraft, owners and the HPN → MIA / SFO → LAS prices come from Requests, Schedule, Crew and Fleet.
   Earlier October bookings, amounts, payouts and expenses are samples (flagged to the client). */
var NOW_ISO='2026-11-06T08:00:00Z';
var FEE={start:'Sep 1, 2026',now:1,steps:'1% of trip value today, then 0.5% from Jan 1, 2027, then 1% from Jan 1, 2028'};
var SEG=5.30;
/* st: flown | up (booked, not flown) | cx (cancelled)
   pay.st: captured | auth | wire_rcv | wire_due | refunded_part */
var TR=[
 {ref:'ORB-24031',cl:'Voss Family Office',ch:'Direct',rt:'VNY → ASE',tail:'N110B',dep:'2026-10-09T16:00:00Z',h:1.9,pax:5,legs:1,sub:24860,st:'flown',pay:{m:'Card',card:'Amex •••• 1009',at:'2026-10-06',st:'captured'},inv:'INV-31788',po:'PO-5501'},
 {ref:'ORB-24036',cl:'Hartwell Capital',ch:'Direct',rt:'DAL → TEB',tail:'N92VT',dep:'2026-10-11T13:30:00Z',h:3.4,pax:4,legs:1,sub:38420,st:'flown',pay:{m:'Wire',at:'2026-10-07',st:'wire_rcv',ref:'Fed ref 20261007-118'},inv:'INV-31791',po:'PO-5502'},
 {ref:'ORB-24040',cl:'Mercer Studios',ch:'ORBY app',rt:'LAX → TEB',tail:'N50OR',dep:'2026-10-13T17:00:00Z',h:4.9,pax:8,legs:1,sub:71940,st:'flown',pay:{m:'Wire',at:'2026-10-08',st:'wire_rcv',ref:'Fed ref 20261008-441'},inv:'INV-31795',po:'PO-5502'},
 {ref:'ORB-24043',cl:'Skyline Brokers',ch:'Broker',rt:'OPF → HPN',tail:'N555EX',dep:'2026-10-15T15:00:00Z',h:2.7,pax:6,legs:1,sub:29750,st:'flown',pay:{m:'Card',card:'Visa •••• 5521',at:'2026-10-12',st:'captured'},inv:'INV-31798',po:'PO-5503'},
 {ref:'ORB-24047',cl:'Tallis Holdings',ch:'Direct',rt:'TEB → PBI',tail:'N10QR',dep:'2026-10-17T14:00:00Z',h:2.6,pax:9,legs:1,sub:52380,st:'flown',pay:{m:'Wire',at:'2026-10-13',st:'wire_rcv',ref:'Fed ref 20261013-207'},inv:'INV-31802',po:'PO-5504'},
 {ref:'ORB-24051',cl:'Ethan Caldwell',ch:'ORBY app',rt:'TEB → VNY',tail:'N50OR',dep:'2026-10-19T15:00:00Z',h:5.6,pax:6,legs:1,sub:80710,st:'flown',pay:{m:'Wire',at:'2026-10-14',st:'wire_rcv',ref:'Fed ref 20261014-962'},inv:'INV-31806',po:'PO-5504'},
 {ref:'ORB-24054',cl:'Harbor Point Partners',ch:'Direct',rt:'VNY → SFO',tail:'N415LJ',dep:'2026-10-22T18:00:00Z',h:1.2,pax:3,legs:1,sub:11640,st:'flown',pay:{m:'Card',card:'Visa •••• 7710',at:'2026-10-19',st:'captured'},inv:'INV-31811',po:'PO-5505'},
 {ref:'ORB-24057',cl:'Calder Aviation Partners',ch:'Direct',rt:'OPF → TEB',tail:'N10QR',dep:'2026-10-24T13:00:00Z',h:2.8,pax:7,legs:1,sub:55920,st:'flown',pay:{m:'Wire',at:'2026-10-20',st:'wire_rcv',ref:'Fed ref 20261020-033'},inv:'INV-31814',po:'PO-5505'},
 {ref:'ORB-24060',cl:'Maren Strand',ch:'ORBY app',rt:'BED → ACK',tail:'N555EX',dep:'2026-10-26T14:30:00Z',h:0.9,pax:4,legs:1,sub:14380,st:'flown',pay:{m:'Card',card:'Mastercard •••• 0418',at:'2026-10-23',st:'captured'},inv:'INV-31818',po:'PO-5506'},
 {ref:'ORB-24062',cl:'Ridgeline Ventures',ch:'Direct',rt:'VNY → SJC',tail:'N110B',dep:'2026-10-28T16:00:00Z',h:1.3,pax:4,legs:1,sub:15260,st:'flown',pay:{m:'Card',card:'Amex •••• 3004',at:'2026-10-25',st:'captured'},inv:'INV-31822',po:'PO-5506'},
 {ref:'ORB-24064',cl:'Alder Finch Family Office',ch:'Direct',rt:'TEB → PBI',tail:'N50OR',dep:'2026-10-30T14:00:00Z',h:2.7,pax:6,legs:1,sub:49870,st:'flown',pay:{m:'Wire',at:'2026-10-26',st:'wire_rcv',ref:'Fed ref 20261026-580'},inv:'INV-31825',po:'PO-5508'},
 {ref:'ORB-24078',cl:'Harbor Point Partners',ch:'Direct',rt:'TEB → BOS',tail:'N50HV',dep:'2026-11-01T13:00:00Z',h:1.1,pax:4,legs:1,sub:13220,st:'flown',pay:{m:'Card',card:'Visa •••• 7710',at:'2026-10-29',st:'captured'},inv:'INV-31829',po:null},
 {ref:'ORB-24087',cl:'Skyline Brokers',ch:'Broker',rt:'OPF → HPN',tail:'N10QR',dep:'2026-11-03T14:00:00Z',h:2.6,pax:8,legs:1,sub:46980,st:'flown',pay:{m:'Wire',at:'2026-10-30',st:'wire_rcv',ref:'Fed ref 20261030-716'},inv:'INV-31833',po:null},
 {ref:'ORB-24091',cl:'Voss Family Office',ch:'Direct',rt:'TEB → PBI',tail:'N50OR',dep:'2026-11-03T15:30:00Z',h:2.7,pax:5,legs:1,sub:48640,st:'flown',pay:{m:'Card',card:'Amex •••• 1009',at:'2026-10-31',st:'captured'},inv:'INV-31834',po:null,ver:2},
 {ref:'ORB-24065',cl:'Mercer Studios',ch:'ORBY app',rt:'SFO → VNY',tail:'N88TL',dep:'2026-11-04T22:30:00Z',h:1.4,pax:5,legs:1,sub:18940,st:'flown',pay:{m:'Card',card:'Visa •••• 6610',at:'2026-11-01',st:'captured'},inv:'INV-31836',po:null},
 /* cancelled: Standard v3, 10 days out, ≥ 7 days tier · 10% */
 {ref:'ORB-24071',cl:'Hartwell Capital',ch:'Direct',rt:'DAL → ASE',tail:'N92VT',dep:'2026-11-12T15:00:00Z',h:2.1,pax:4,legs:1,sub:31400,st:'cx',pay:{m:'Wire',at:'2026-10-30',st:'refunded_part',ref:'Fed ref 20261030-204'},inv:'INV-31831',po:null,cx:{at:'2026-11-02T16:20:00Z',by:'client',tier:'≥ 7 days',pct:10,why:'Client’s board meeting moved; trip no longer needed',cn:'CN-4102'}},
 /* booked, flying today or later (Schedule / Requests) */
 {ref:'ORB-24123',cl:'Tallis Holdings',ch:'Direct',rt:'OPF → TEB → OPF',tail:'N555EX',dep:'2026-11-06T08:15:00Z',h:5.5,pax:6,legs:2,sub:41860,st:'up',pay:{m:'Card',card:'Visa •••• 2290',at:'2026-11-03',st:'captured'},inv:'INV-31844',po:null},
 {ref:'ORB-24118',cl:'Harbor Point Partners',ch:'Direct',rt:'TEB → VNY',tail:'N50HV',dep:'2026-11-06T08:30:00Z',h:5.8,pax:5,legs:1,sub:47310,st:'up',pay:{m:'Wire',at:'2026-11-02',st:'wire_rcv',ref:'Fed ref 20261102-318'},inv:'INV-31839',po:null},
 {ref:'ORB-24110',cl:'Calder Aviation Partners',ch:'Direct',rt:'OPF → TEB',tail:'N10QR',dep:'2026-11-06T11:15:00Z',h:2.75,pax:6,legs:1,sub:44590,st:'up',pay:{m:'Card',card:'Amex •••• 8830',at:'2026-11-03',st:'captured'},inv:'INV-31838',po:null},
 {ref:'ORB-24116',cl:'Mercer Studios',ch:'ORBY app',rt:'LAX → SFO',tail:'N88TL',dep:'2026-11-06T14:40:00Z',h:1.25,pax:4,legs:1,sub:12480,st:'up',pay:{m:'Card',card:'Visa •••• 6610',at:'2026-11-03',st:'captured'},inv:'INV-31840',po:null},
 {ref:'ORB-24104',cl:'Alder Finch Family Office',ch:'Direct',rt:'TEB → MIA → TEB',tail:'N50OR',dep:'2026-11-06T17:20:00Z',h:5.9,pax:6,legs:2,sub:86420,st:'up',pay:{m:'Wire',at:'2026-11-03',st:'wire_rcv',ref:'Fed ref 20261103-552'},inv:'INV-31837',po:null},
 {ref:'ORB-24122',cl:'Ridgeline Ventures',ch:'Direct',rt:'VNY → LAS',tail:'N110B',dep:'2026-11-06T20:10:00Z',h:0.8,pax:3,legs:1,sub:9870,st:'up',pay:{m:'Card',card:'Amex •••• 3004',at:'2026-11-03',st:'captured'},inv:'INV-31845',po:null},
 {ref:'ORB-24105',cl:'Danish Qureshi',ch:'Direct',rt:'HPN → MIA',tail:'N88TL',dep:'2026-11-10T15:00:00Z',h:2.8,pax:4,legs:1,sub:32511.20,seg:21.20,st:'up',pay:{m:'Wire',due:'2026-11-09',st:'wire_due'},inv:'INV-31842',po:null},
 {ref:'ORB-24112',cl:'Rafael Ortiz',ch:'ORBY app',rt:'SFO → LAS',tail:'N415LJ',dep:'2026-11-10T00:30:00Z',h:1.4,pax:3,legs:1,sub:12813.20,seg:15.90,st:'up',pay:{m:'Card',card:'Card •••• 4242',at:'2026-11-05',st:'captured'},inv:'INV-31846',po:null}
];
/* payouts already claimed and paid (runs Mon and Thu) */
var PO=[
 {id:'PO-5501',at:'2026-10-12',paid:'2026-10-12'},{id:'PO-5502',at:'2026-10-15',paid:'2026-10-15'},
 {id:'PO-5503',at:'2026-10-19',paid:'2026-10-19'},{id:'PO-5504',at:'2026-10-22',paid:'2026-10-22'},
 {id:'PO-5505',at:'2026-10-26',paid:'2026-10-26'},{id:'PO-5506',at:'2026-10-29',paid:'2026-10-29'},
 {id:'PO-5508',at:'2026-11-05',paid:'2026-11-05'}];
var PRIOR30=356000;
/* incidental already sent on ORB-24091 (shows on its invoice as version 2) */
var INC=[
 {id:'IN-1038',ref:'ORB-24060',type:'Hangar',what:'Hangar at ACK · overnight',airport:'ACK',vendor:'ACK Jet Center',amt:480,fet:36,msg:'The aircraft was hangared overnight at ACK because of forecast freezing rain.',sent:'2026-10-26T20:10:00Z',st:'charged',done:'2026-10-28',po:'PO-5506'},
 {id:'IN-1041',ref:'ORB-24065',type:'Crew waiting time',what:'Crew waiting time at SFO · 2 h',airport:'SFO',vendor:'Example Air Charter',amt:650,fet:48.75,msg:'The passengers arrived 2 hours after the booked departure, so the crew waited at SFO.',sent:'2026-11-05T10:20:00Z',st:'questioned',q:{at:'2026-11-05T18:05:00Z',text:'Our assistant told your team about the new time the day before.'}},
 {id:'IN-1042',ref:'ORB-24091',type:'De-icing',what:'De-icing at TEB',airport:'TEB',vendor:'Signature TEB',amt:1850,fet:138.75,msg:'De-icing was needed before departure at TEB: Type I and Type IV fluid.',sent:'2026-11-05T16:40:00Z',st:'review'}];
var INCSET={win:48,dmg:7,cap:2500,open:30,auto:true,signed:'2026-10-02',fet:{'De-icing':true,'Additional catering':true,'Landing, handling or FBO fees':true,'Hangar':true,'Ground transport change':false,'Crew hotel (separately stated)':false,'Crew waiting time':true,'Other':false}};
/* owners (Fleet) and October statements */
var OWN=[
 {id:'ow-eah',name:'Example Aircraft Holdings LLC',contact:'Lena Ortiz',email:'lena@exampleholdings.example',tails:['N555EX'],fee:10},
 {id:'ow-cal',name:'Calder Aviation Partners',contact:'Martin Calder',email:'martin@calderaviation.example',tails:['N10QR'],fee:10},
 {id:'ow-afo',name:'Alder Finch Family Office',contact:'Nora Alder',email:'nora@alderfinch.example',tails:['N50OR'],fee:10},
 {id:'ow-rv',name:'Ridgeline Ventures',contact:'Sam Okoye',email:'sam@ridgeline.example',tails:['N415LJ'],fee:8}];
var OWN_H91={'2026-10':{N555EX:4.1,N10QR:0,N50OR:9.6,N415LJ:2.2},'2026-11':{N555EX:6.2,N10QR:0,N50OR:11.4,N415LJ:3.1}};
var OS=[
 {id:'OS-1031',owner:'ow-eah',per:'2026-10',st:'issued',at:'2026-11-02',exp:9840},
 {id:'OS-1032',owner:'ow-cal',per:'2026-10',st:'issued',at:'2026-11-02',exp:21300},
 {id:'OS-1033',owner:'ow-afo',per:'2026-10',st:'issued',at:'2026-11-02',exp:34650},
 {id:'OS-1034',owner:'ow-rv',per:'2026-10',st:'issued',at:'2026-11-02',exp:3120}];
/* crew expenses (Crew App) */
var EXP=[
 {id:'EX-881',by:'Tomas Reyes',tail:'N50OR',trip:'ORB-24091',cat:'Crew Meals',note:'Crew lunch at PBI, 2 pilots',amt:64.80,owner:false,st:'wait',at:'2026-11-04'},
 {id:'EX-882',by:'Daniel Okafor',tail:'N10QR',trip:'ORB-24087',cat:'Ground Transportation',note:'Hotel to HPN FBO',amt:48.25,owner:false,st:'wait',at:'2026-11-04',pol:true},
 {id:'EX-879',by:'Noah Bennett',tail:'N50OR',trip:'ORB-24091',cat:'Catering',note:'Passenger catering top-up, owner request',amt:412.00,owner:true,st:'ok',at:'2026-11-03'},
 {id:'EX-876',by:'James Whitaker',tail:'N88TL',trip:'ORB-24065',cat:'Hotel',note:'VNY overnight, 1 night',amt:219.00,owner:false,st:'ok',at:'2026-11-05'},
 {id:'EX-874',by:'Sofia Lindqvist',tail:'N88TL',trip:'ORB-24065',cat:'Ground Transportation',note:'Home to SFO FBO',amt:36.40,owner:false,st:'ok',at:'2026-11-04',pol:true},
 {id:'EX-870',by:'Marcus Hale',tail:'N555EX',trip:'',cat:'Aircraft Parking',note:'Ramp fee ACK, overnight',amt:150.00,owner:true,st:'ok',at:'2026-10-27'},
 {id:'EX-866',by:'Owen Pryce',tail:'',trip:'',cat:'Other',note:'Personal headset repair',amt:180.00,owner:false,st:'rej',at:'2026-10-25',why:'Personal equipment isn’t reimbursable under the expense policy'}];
var DISP=[];

/* finance core: shared by Finance, Wallet and Incidentals */
var FX=(function(){
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MOL=['January','February','March','April','May','June','July','August','September','October','November','December'];
var r2=function(n){return Math.round(n*100)/100;};
var money=function(n){var neg=n<0;n=Math.abs(n);return (neg?'−':'')+'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});};
var kfmt=function(n){return '$'+Math.round(n/1000).toLocaleString('en-US')+'K';};
var D=function(s){return new Date(s.length<=10?s+'T12:00:00Z':s);};
var dshort=function(s){var d=D(s);return MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var dlong=function(s){var d=D(s);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var dyear=function(s){var d=D(s);return dlong(s)+', '+d.getUTCFullYear();};
var tUTC=function(s){var d=D(s);return ('0'+d.getUTCHours()).slice(-2)+':'+('0'+d.getUTCMinutes()).slice(-2)+' UTC';};
var mlabel=function(p){var a=p.split('-');return MOL[+a[1]-1]+' '+a[0];};
var NOWD=D(NOW_ISO);
/* session overlay so Finance, Wallet and Incidentals agree within a visit */
var KEY='orby-fin',S={wire:{},claims:[],inc:[],exp:{},expNew:[],dep:{},os:[],inv:{},closed:{}};
try{var raw=sessionStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
var stamp=function(){return 'Fri, Nov 6 · 08:'+('0'+Math.min(59,10+Object.keys(S).length+S.claims.length+S.inc.length)).slice(-2)+' UTC';};
/* apply overlay */
Object.keys(S.wire).forEach(function(ref){var t=TR.find(function(x){return x.ref===ref;});if(t){t.pay.st='wire_rcv';t.pay.at=S.wire[ref].at;t.pay.ref=S.wire[ref].ref;}});
S.claims.forEach(function(c){PO.push(c);c.refs.forEach(function(ref){var t=TR.find(function(x){return x.ref===ref;});if(t)t.po=c.id;});});
S.inc.forEach(function(i){if(!INC.some(function(x){return x.id===i.id;}))INC.push(i);});
INC.forEach(function(i){var o=S.closed['inc:'+i.id];if(o)Object.assign(i,o);});
if(S.incset)Object.assign(INCSET,S.incset);
S.expNew.forEach(function(e){if(!EXP.some(function(x){return x.id===e.id;}))EXP.unshift(e);});
EXP.forEach(function(e){if(S.exp[e.id])Object.assign(e,S.exp[e.id]);});
var byRef=function(ref){return TR.find(function(x){return x.ref===ref;});};
var fet=function(t){return r2(t.sub*0.075);};
var seg=function(t){return t.seg!=null?t.seg:r2(t.pax*t.legs*SEG);};
var incOf=function(t){return INC.filter(function(i){return i.ref===t.ref&&i.st!=='waived';});};
var OPENST={review:1,questioned:1,kept:1};
/* invoice versions: one per change, earlier versions stay on file */
function versions(t){var v=[],add=function(at,what){v.push({v:v.length+1,at:at,what:what});};
  var iss=(t.pay.st==='wire_due'||t.ref==='ORB-24112')?'2026-11-05':(function(){var d=D(t.pay.at);d.setUTCDate(d.getUTCDate()-2);return d.toISOString().slice(0,10);})();
  add(iss,'Issued at booking'+(paid(t)&&t.pay.m==='Card'?' · paid by card':''));
  INC.filter(function(i){return i.ref===t.ref;}).forEach(function(i){add(i.sent.slice(0,10),i.what+' added ('+i.id+')');if(i.ans&&i.ans.dec==='kept')add(i.ans.at.slice(0,10),'Kept '+i.id+' with an explanation');if(i.st==='waived')add((i.ans?i.ans.at:'2026-11-06').slice(0,10),'Waived '+i.id+' · credit note '+i.cn);});
  if(t.cx)add(t.cx.at.slice(0,10),'Credit note '+t.cx.cn+' · cancellation');
  (S.inv[t.inv]||[]).forEach(function(x){add('2026-11-06','Reissued: '+x);});return v;}
var total=function(t){return r2(t.sub+fet(t)+seg(t));};
var fee=function(t){return r2(t.sub*FEE.now/100);};
var paid=function(t){return t.pay.st==='captured'||t.pay.st==='wire_rcv'||t.pay.st==='refunded_part';};
var pen=function(t){return t.cx?r2(t.sub*t.cx.pct/100):0;};
/* payout lines: flown and paid flights, and retained penalties */
function lines(){var L=[];TR.forEach(function(t){
  if(t.st==='flown'){var f=fee(t),st=t.po?'claimed':(paid(t)?'ready':'waiting');L.push({t:t,kind:'flight',gross:t.sub,fee:f,net:r2(t.sub-f),st:st,po:t.po});}
  else if(t.st==='cx'){var p=pen(t),due=D(t.dep)<=NOWD;L.push({t:t,kind:'penalty',gross:p,fee:0,net:p,st:t.po?'claimed':(due?'ready':'notyet'),po:t.po});}});
  INC.forEach(function(i){if(i.st==='paid'||i.st==='charged'){var t=byRef(i.ref);L.push({t:t,kind:'inc',inc:i,gross:i.amt,fee:0,net:i.amt,st:i.po?'claimed':'ready',po:i.po});}});
  return L.sort(function(a,b){return a.t.dep<b.t.dep?1:-1;});}
function sums(){var L=lines(),ready=L.filter(function(l){return l.st==='ready';}),waitInc=INC.filter(function(i){return OPENST[i.st];}),
  wires=TR.filter(function(t){return t.pay.st==='wire_due';}),
  w0=D('2026-10-08T00:00:00Z'),flown=TR.filter(function(t){return t.st==='flown'&&D(t.dep)>=w0&&D(t.dep)<=NOWD;});
  return {ready:ready,readyAmt:r2(ready.reduce(function(a,l){return a+l.net;},0)),
   waitAmt:r2(waitInc.reduce(function(a,i){return a+i.amt+i.fet;},0)),waitN:waitInc.length,qN:INC.filter(function(i){return i.st==='questioned';}).length,
   wires:wires,wireAmt:r2(wires.reduce(function(a,t){return a+total(t);},0)),
   rev:flown.reduce(function(a,t){return a+t.sub;},0),flown:flown};}
function weeks(){var B=[['2026-10-08','2026-10-14','Oct 8–14'],['2026-10-15','2026-10-21','Oct 15–21'],['2026-10-22','2026-10-28','Oct 22–28'],['2026-10-29','2026-11-04','Oct 29–Nov 4'],['2026-11-05','2026-11-06','Nov 5–6']];
  return B.map(function(b){var a=D(b[0]+'T00:00:00Z'),z=D(b[1]+'T23:59:59Z');return {l:b[2],v:TR.filter(function(t){return t.st==='flown'&&D(t.dep)>=a&&D(t.dep)<=z;}).reduce(function(s,t){return s+t.sub;},0)};});}
var csv=function(L){return L.map(function(r){return r.map(function(c){c=String(c==null?'':c);return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}).join(',');}).join('\n');};
var download=function(name,L){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv(L)],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);};
return {S:S,save:save,stamp:stamp,r2:r2,money:money,k:kfmt,D:D,dshort:dshort,dlong:dlong,dyear:dyear,tUTC:tUTC,mlabel:mlabel,NOW:NOWD,MO:MO,WD:WD,
 byRef:byRef,fet:fet,seg:seg,total:total,fee:fee,paid:paid,pen:pen,lines:lines,sums:sums,weeks:weeks,incOf:incOf,versions:versions,OPENST:OPENST,download:download,csv:csv};})();

/* business sample data · Clients and Pricing · Example Air Charter · now Fri Nov 6 2026 08:00 UTC
   Clients, bookings and aircraft come from Requests, Finance (TR) and Fleet (FL). Contact details, travelers,
   organizations, credits, pricing profiles, seasons, event fees and policy versions are samples (flagged to the client). */
var BZ=(function(){
var CL=[
 {id:'c1',name:'Voss Family Office',type:'Client organization',src:'Direct',email:'travel@vossfamily.example',phone:'+1 310 555 0142',home:'VNY',pref:'Global 6000 or larger · light catering, still water · dog travels in cabin',org:'o4',travelers:[{n:'Adrian Voss',dob:'1968-03-14',nat:'US',pp:'•••• 4417',exp:'2031-05-02'},{n:'Elena Voss',dob:'1971-09-02',nat:'US',pp:'•••• 9203',exp:'2029-11-18'},{n:'Theo Voss',dob:'2004-06-21',nat:'US',pp:'•••• 1176',exp:'2027-02-09'}],pets:[{t:'Dog · Labrador',w:62,unconf:false}],note:'Adrian prefers a 09:00 local departure. Wire for trips over $50K.',quote:{rt:'LAX → ASE → LAX',d:'2026-12-27',amt:62530.26,sent:'2026-11-05'}},
 {id:'c2',name:'Hartwell Capital',type:'Client organization',src:'Direct',email:'aviation@hartwellcap.example',phone:'+1 214 555 0188',home:'DAL',pref:'Challenger 604 · Wi-Fi required · hot breakfast on morning legs',org:'o2',travelers:[{n:'Priya Hartwell',dob:'1975-01-30',nat:'US',pp:'•••• 3381',exp:'2030-08-14'},{n:'Marcus Lee',dob:'1982-12-05',nat:'US',pp:'•••• 7702',exp:'2028-04-27'}],pets:[],note:'Approver is Priya Hartwell (CFO) for anything above the limit.',req:{rt:'DAL → SJD → DAL',d:'2026-11-19',amt:48530.80,at:'2026-11-05'}},
 {id:'c3',name:'Mercer Studios',type:'Client organization',src:'ORBY app',email:'production@mercerstudios.example',phone:'+1 323 555 0119',home:'VNY',pref:'Falcon 2000 for short hops · equipment cases need the full baggage hold',org:'o5',travelers:[{n:'Dana Mercer',dob:'1979-07-11',nat:'US',pp:'•••• 5530',exp:'2032-01-15'}],pets:[],note:''},
 {id:'c4',name:'Skyline Brokers',type:'Broker',src:'Broker',email:'charters@skylinebrokers.example',phone:'+1 305 555 0167',home:'OPF',pref:'Wholesale rates · quotes to Jordan Pike',org:'o1',travelers:[],pets:[],note:'Jordan Pike is the desk contact. Net 7 on wire.',quote:{rt:'OPF → TEB',d:'2026-11-13',amt:53753.14,sent:'2026-11-04'}},
 {id:'c5',name:'Tallis Holdings',type:'Client organization',src:'Direct',email:'ops@tallisholdings.example',phone:'+1 212 555 0131',home:'TEB',pref:'Gulfstream G550 · return same day when possible',org:'o3',travelers:[{n:'Graham Tallis',dob:'1964-10-19',nat:'GB',pp:'•••• 8890',exp:'2030-03-03'},{n:'Ines Duarte',dob:'1988-02-08',nat:'PT',pp:'•••• 2214',exp:'2027-01-12'}],pets:[],note:''},
 {id:'c6',name:'Ethan Caldwell',type:'ORBY member · Gold',src:'ORBY app',email:'ethan.caldwell@mail.example',phone:'+1 917 555 0175',home:'TEB',pref:'Global 6000 · 09:00 EST departures · sparkling water',org:null,travelers:[{n:'Ethan Caldwell',dob:'1986-04-25',nat:'US',pp:'•••• 6631',exp:'2033-09-30'}],pets:[],note:'',req:{rt:'TEB → VNY',d:'2026-11-11',amt:94460.23,at:'2026-11-06'}},
 {id:'c7',name:'Harbor Point Partners',type:'Client organization',src:'Direct',email:'travel@harborpoint.example',phone:'+1 617 555 0150',home:'TEB',pref:'Falcon 50 · ground transport booked by us',org:null,travelers:[{n:'Owen Brooks',dob:'1977-08-16',nat:'US',pp:'•••• 4052',exp:'2029-06-21'}],pets:[],note:''},
 {id:'c8',name:'Calder Aviation Partners',type:'Owner and client',src:'Direct',email:'martin@calderaviation.example',phone:'+1 305 555 0109',home:'OPF',pref:'Flies their own G550 (N10QR) as charter when it is free',org:'o6',travelers:[{n:'Martin Calder',dob:'1970-11-03',nat:'US',pp:'•••• 1189',exp:'2030-12-01'}],pets:[],note:'Owner of N10QR. Owner trips are Part 91 and never go through Clients.'},
 {id:'c9',name:'Maren Strand',type:'ORBY member · Silver',src:'ORBY app',email:'maren.strand@mail.example',phone:'+1 617 555 0193',home:'BED',pref:'Phenom 300 or Learjet 75 · travels with a cat',org:null,travelers:[{n:'Maren Strand',dob:'1990-05-17',nat:'NO',pp:'•••• 7745',exp:'2028-10-10'}],pets:[{t:'Cat',w:null,unconf:true}],note:'',req:{rt:'BED → DCA',d:'2026-11-10',amt:12863.87,at:'2026-11-05'}},
 {id:'c10',name:'Ridgeline Ventures',type:'Owner and client',src:'Direct',email:'sam@ridgeline.example',phone:'+1 415 555 0126',home:'SFO',pref:'Owner of N415LJ · Learjet 75 or Challenger 350',org:null,travelers:[{n:'Sam Okoye',dob:'1983-03-29',nat:'US',pp:'•••• 3006',exp:'2031-07-07'}],pets:[],note:''},
 {id:'c11',name:'Alder Finch Family Office',type:'Owner and client',src:'Direct',email:'nora@alderfinch.example',phone:'+1 201 555 0177',home:'TEB',pref:'Owner of N50OR · Global 6000 · nut-free catering',org:null,travelers:[{n:'Nora Alder',dob:'1966-02-12',nat:'US',pp:'•••• 5521',exp:'2029-09-09'},{n:'James Finch',dob:'1963-08-30',nat:'US',pp:'•••• 8834',exp:'2030-02-28'}],pets:[],note:''},
 {id:'c12',name:'Danish Qureshi',type:'Direct client',src:'Direct',email:'danish.qureshi@mail.example',phone:'+1 914 555 0161',home:'HPN',pref:'Falcon 50 · vegetarian catering',org:null,travelers:[{n:'Danish Qureshi',dob:'1981-12-14',nat:'US',pp:'•••• 2290',exp:'2032-06-30'}],pets:[],note:'Pays by wire. Invoice INV-31842 is due before the hold releases.'},
 {id:'c13',name:'Rafael Ortiz',type:'ORBY member · Gold',src:'ORBY app',email:'rafael.ortiz@mail.example',phone:'+1 415 555 0104',home:'SFO',pref:'Falcon 2000',org:null,travelers:[{n:'Rafael Ortiz',dob:'1992-01-09',nat:'US',pp:'•••• 4470',exp:'2034-03-15'}],pets:[],note:''},
 {id:'c14',name:'Kerr Aviation',type:'Broker',src:'Broker',email:'desk@kerraviation.example',phone:'+44 20 5550 0123',home:'',pref:'',org:'o7',travelers:[],pets:[],note:'New broker. Wants wholesale rates for the Falcon 50s.'},
 {id:'c15',name:'Lucia Fernández',type:'Direct client',src:'Direct',email:'lucia.fernandez@mail.example',phone:'+1 786 555 0128',home:'MIA',pref:'',org:null,travelers:[],pets:[],note:'Asked about Art Basel week from a referral.'}
];
/* bookings not in Finance yet (requests that became bookings) */
var XB=[{ref:'ORB-24105',cl:'Danish Qureshi',rt:'HPN → MIA',tail:'N555EX',dep:'2026-11-10T15:00:00Z',sub:32480,st:'up',ch:'Direct'},
 {ref:'ORB-24112',cl:'Rafael Ortiz',rt:'SFO → LAS',tail:'N88TL',dep:'2026-11-10T00:30:00Z',sub:12790,st:'up',ch:'ORBY app'}];
var ORG=[
 {id:'o1',name:'Skyline Brokers',contact:'Jordan Pike',bill:'ap@skylinebrokers.example',status:'Broker account',kyc:'Verified',limit:null,who:'',confirm:false,self:false,credits:[]},
 {id:'o2',name:'Hartwell Capital',contact:'Priya Hartwell',bill:'ap@hartwellcap.example',status:'Approved',kyc:'Verified',limit:40000,who:'Priya Hartwell',confirm:true,self:true,credits:[{amt:1500,why:'Goodwill',note:'45-minute late departure on ORB-24036',at:'2026-10-12'}]},
 {id:'o3',name:'Tallis Holdings',contact:'Ines Duarte',bill:'accounts@tallisholdings.example',status:'Approved',kyc:'Verified',limit:60000,who:'Graham Tallis',confirm:false,self:true,credits:[]},
 {id:'o4',name:'Voss Family Office',contact:'Elena Voss',bill:'office@vossfamily.example',status:'Pending review',kyc:'Pending · documents requested',limit:null,who:'',confirm:false,self:false,credits:[]},
 {id:'o5',name:'Mercer Studios',contact:'Dana Mercer',bill:'ap@mercerstudios.example',status:'Approved',kyc:'Verified',limit:100000,who:'Dana Mercer',confirm:true,self:true,credits:[]},
 {id:'o6',name:'Calder Aviation Partners',contact:'Martin Calder',bill:'martin@calderaviation.example',status:'Approved',kyc:'Verified',limit:null,who:'',confirm:false,self:true,credits:[]},
 {id:'o7',name:'Kerr Aviation',contact:'Fiona Kerr',bill:'accounts@kerraviation.example',status:'Pending review',kyc:'Not started',limit:null,who:'',confirm:false,self:false,credits:[]}
];
/* requests in the last 90 days, by channel (from Requests, plus earlier requests that became bookings) */
var REQ90={'ORBY app':{n:9,booked:6},Direct:{n:12,booked:9},Broker:{n:4,booked:2}};

/* pricing */
var CAT={'Falcon 50':'Super-midsize jet','Falcon 2000':'Super-midsize jet','Challenger 350':'Super-midsize jet','Gulfstream G550':'Heavy jet','Global 6000':'Heavy jet','Challenger 604':'Heavy jet','Learjet 75 Liberty':'Midsize jet','Citation CJ3+':'Light jet','Phenom 300':'Light jet'};
var RULE_DEF=function(a){var heavy=CAT[a.model]==='Heavy jet',light=CAT[a.model]==='Light jet';
  return {rate:a.rate,pos:a.pos,minh:heavy?2:1,taxi:0.2,daymin:heavy?3:2,night:heavy?2000:1500,crew:heavy?750:500,land:heavy?450:350,hand:heavy?550:400,intl:heavy?2500:0,wait:light?350:0,fuel:0,deice:0,instant:!!a.instant,limit:heavy?null:(light?12000:25000)};};
var PROF=[
 {id:'p1',name:'Falcon 50 holiday peak',ac:'N555EX',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:5900,pos:4600,when:'between',from:'2026-12-18',until:'2027-01-04',yearly:true,mkt:true,avi:false,active:true},
 {id:'p2',name:'Skyline wholesale · Falcon 50',ac:'N555EX',type:'Wholesale',trips:'All trips',to:'selected',cos:['Skyline Brokers'],pax:4700,pos:3700,when:'always',mkt:false,avi:true,active:true},
 {id:'p3',name:'G550 last-minute',ac:'N10QR',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:13200,pos:9900,when:'within',hrs:24,mkt:true,avi:false,active:true},
 {id:'p4',name:'Global 6000 broker rate',ac:'N50OR',type:'Wholesale',trips:'All trips',to:'all',cos:[],pax:12600,pos:9500,when:'always',mkt:false,avi:true,active:true},
 {id:'p5',name:'Challenger 350 empty legs',ac:'N110B',type:'Retail',trips:'Empty legs only',to:'all',cos:[],pax:4200,pos:5800,when:'always',mkt:true,avi:true,active:true},
 {id:'p6',name:'Hartwell corporate rate',ac:'N92VT',type:'Retail',trips:'Charter only',to:'selected',cos:['Hartwell Capital'],pax:6200,pos:5000,when:'always',mkt:false,avi:false,active:true},
 {id:'p7',name:'Falcon 2000 Art Basel week',ac:'N88TL',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:7900,pos:5200,when:'between',from:'2026-12-02',until:'2026-12-08',yearly:false,mkt:true,avi:true,active:false}
];
var COS=['Skyline Brokers','Hartwell Capital','Voss Family Office','Tallis Holdings','Kerr Aviation','Mercer Studios'];
var SEASONS=[
 {id:'s1',name:'Thanksgiving week',from:'2026-11-24',until:'2026-11-30',mult:1.08,ac:'all'},
 {id:'s2',name:'Holiday peak',from:'2026-12-18',until:'2027-01-04',mult:1.15,ac:'all'},
 {id:'s3',name:'Aspen ski weeks',from:'2027-02-13',until:'2027-02-21',mult:1.10,ac:'N110B'}
];
var EVENTS=[
 {id:'e1',name:'Art Basel Miami Beach',from:'2026-12-02',until:'2026-12-08',apt:['OPF','MIA','FLL'],fee:2500,el:false},
 {id:'e2',name:'Super Bowl LXI',from:'2027-02-11',until:'2027-02-15',apt:['LAX','VNY','SMO'],fee:3000,el:false},
 {id:'e3',name:'Kentucky Derby',from:'2027-04-29',until:'2027-05-03',apt:['SDF','LOU'],fee:2000,el:true}
];
var POLICY=[
 {v:1,at:'2025-06-02',by:'Morgan Ellery',credit:false,tiers:[{lb:14,u:'d',pct:0},{lb:72,u:'h',pct:50},{lb:0,u:'h',pct:100}],acc:212},
 {v:2,at:'2026-01-15',by:'Morgan Ellery',credit:true,tiers:[{lb:7,u:'d',pct:10},{lb:72,u:'h',pct:50},{lb:24,u:'h',pct:75},{lb:0,u:'h',pct:100}],acc:318},
 {v:3,at:'2026-06-01',by:'Morgan Ellery',credit:true,tiers:[{lb:7,u:'d',pct:10},{lb:72,u:'h',pct:50},{lb:0,u:'h',pct:100}],acc:41}
];
var SUB=[['Turboprop','King Air 350, Pilatus PC-12',150],['Light jet','Citation CJ3, Phenom 300',200],['Midsize jet','Learjet 60, Hawker 800XP, Citation XLS',250],['Super-midsize jet','Challenger 350, Citation X, Falcon 2000',400],['Heavy jet','Falcon 900, Gulfstream G450, Global 6000',550]];
var EXAMPLES=[
 {n:'Boutique',f:[1,1,0,0,0],fl:80,avg:12000},{n:'Regional',f:[0,2,2,0,0],fl:160,avg:18000},{n:'Growing',f:[0,1,2,2,1],fl:220,avg:25000},
 {n:'Established',f:[0,0,2,4,4],fl:300,avg:30000},{n:'Large',f:[0,3,4,4,4],fl:450,avg:35000}];
/* session overlay */
var KEY='orby-biz',S={cl:{},clNew:[],clDel:{},org:{},credits:{},notes:{},prof:{},profNew:[],profDel:{},rules:{},seasons:null,events:null,policy:null};
try{var raw=sessionStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
return {CL:CL,XB:XB,ORG:ORG,REQ90:REQ90,CAT:CAT,RULE_DEF:RULE_DEF,PROF:PROF,COS:COS,SEASONS:SEASONS,EVENTS:EVENTS,POLICY:POLICY,SUB:SUB,EXAMPLES:EXAMPLES,S:S,save:save};
})();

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

/* mobile app layer */
(function(){
  var PHONE = matchMedia('(max-width:760px)');
  var R = document.querySelector('.orby'); if(!R) return;
  var TOP = document.querySelector('header.top'), BAR = document.querySelector('nav.mbar');
  var path = location.pathname.replace(/index\.html$/,'');
  var PAGE = /\/requests\/$/.test(path)?'Requests':/\/messages\/$/.test(path)?'Messages':/\/schedule\/$/.test(path)?'Schedule':/\/fleet\/$/.test(path)?'Fleet':/\/crew\/$/.test(path)?'Crew':/\/compliance\/$/.test(path)?'Compliance':/\/logbooks\/$/.test(path)?'Logbooks':/\/maintenance\/$/.test(path)?'Maintenance':/\/damage\/$/.test(path)?'Damage & repairs':/\/finance\/$/.test(path)?'Finance':/\/wallet\/$/.test(path)?'Wallet':/\/incidentals\/$/.test(path)?'Incidentals':/\/clients\/$/.test(path)?'Clients':/\/pricing\/$/.test(path)?'Pricing':/\/empty-legs\/$/.test(path)?'Empty legs':/\/billing\/$/.test(path)?'ORBY billing':/\/settings\/$/.test(path)?'Settings':/\/profile\/$/.test(path)?'Profile':/\/team\/$/.test(path)?'Team and roles':'Overview';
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
