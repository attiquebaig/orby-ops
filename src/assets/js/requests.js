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
/* state */
const STAGE={all:['All',null],new:['New','New'],quoted:['Quoted','Quote sent'],await:['Awaiting payment','Awaiting payment'],conf:['Confirmed','Confirmed']};
let tab='all',q='',sel='dal-sjd',dtab='trip';
const grid=one('.rqgrid');
const pill=(el,on)=>{el.style.background=on?'var(--accent-grad)':'transparent';el.style.color=on?'#FFFFFF':'var(--ink2)';el.style.boxShadow=on?'0 12px 24px -12px var(--accent-glow)':'none';el.setAttribute('aria-selected',on);};
const badge=(el,on,warn)=>{if(el.children.length<2)return;const c=el.lastElementChild;if(!c||c.tagName!=='SPAN')return;c.style.background=on?'rgba(255,255,255,.22)':(warn?'var(--warn)':'var(--accent-soft)');c.style.color=on?'#FFFFFF':(warn?'#FFFFFF':'var(--accent-text)');};
$('[data-dtab]').forEach(b=>{const c=b.lastElementChild;b.dataset.warn=(c&&c.tagName==='SPAN'&&getComputedStyle(c).color==='rgb(255, 255, 255)'&&b.getAttribute('aria-selected')!=='true')?'1':'';});
// the first tab of each request is rendered selected; its badge is warn when issues exist
$('[data-req]').forEach(blk=>{const t=one('[data-dtab="trip"]',blk);if(t)t.dataset.warn='1';});
const statusOf=b=>b.firstElementChild.lastElementChild.textContent.trim();
function drawList(){const st=STAGE[tab][1];let n=0;
 $('.rqi').forEach(b=>{const showIt=b.dataset.gone!=='1'&&(!st||statusOf(b)===st)&&(!q||b.textContent.toLowerCase().includes(q));show(b,showIt);if(showIt)n++;const on=b.dataset.id===sel;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on);});
 $('[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;pill(b,on);badge(b,on,false);const st2=STAGE[b.dataset.tab][1];const c=b.lastElementChild;if(c&&c.tagName==='SPAN')c.textContent=$('.rqi').filter(x=>x.dataset.gone!=='1'&&(!st2||statusOf(x)===st2)).length;});
 one('[data-l="title"]').textContent=tab==='all'?'All requests':STAGE[tab][0];
 one('[data-l="count"]').textContent=n+(n===1?' request':' requests');
 show(one('[data-empty]'),!n);
 one('[data-l="etitle"]').textContent=q?'No matching requests':'Nothing here right now';
 one('[data-l="etext"]').textContent=q?'Try another route, client or channel.':'Requests in this stage will appear here.';}
function drawDetail(){$('[data-req]').forEach(blk=>{const on=blk.dataset.req===sel;show(blk,on);if(!on)return;
 $('[data-pane]',blk).forEach(p=>show(p,p.dataset.pane===dtab));
 $('[data-dtab]',blk).forEach(b=>{const on2=b.dataset.dtab===dtab;pill(b,on2);badge(b,on2,b.dataset.warn==='1');});});}
/* events */
$('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;drawList();}));
one('input[aria-label="Search requests"]').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawList();});
function pickReq(id,opt){if(!one('[data-req="'+id+'"]'))return;sel=id;dtab=(opt&&opt.dtab)||'trip';const it=one('.rqi[data-id="'+id+'"]');if(it&&it.style.display==='none'){tab='all';}drawList();drawDetail();grid.classList.add('sd');
 if(matchMedia('(max-width:1100px)').matches)window.scrollTo({top:grid.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});else if(opt&&opt.scroll){const d=one('.rqdetail');if(d.getBoundingClientRect().top<0)window.scrollTo({top:d.getBoundingClientRect().top+scrollY-24,behavior:'smooth'});}}
one('.rqlist').addEventListener('click',e=>{const b=e.target.closest('.rqi');if(b)pickReq(b.dataset.id);});
window.__rq={pick:pickReq,draw:()=>{drawList();drawDetail();},get sel(){return sel;},setTab:t=>{tab=t;drawList();},setDtab:t=>{dtab=t;drawDetail();}};
function fromHash(){const h=decodeURIComponent(location.hash.slice(1));if(h&&one('[data-req="'+h+'"]'))pickReq(h,{scroll:true});}
window.addEventListener('hashchange',fromHash);
one('.rqdetail').addEventListener('click',e=>{const t=e.target.closest('[data-dtab]');if(t){dtab=t.dataset.dtab;drawDetail();return;}
 if(e.target.closest('[data-gotrip]')){dtab='trip';drawDetail();const x=one('[data-req="'+sel+'"] .dtabs');if(x)x.scrollIntoView({behavior:'smooth',block:'start'});}});
one('[data-back]').addEventListener('click',()=>{grid.classList.remove('sd');window.scrollTo({top:grid.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});});
$('a[href="#"]').forEach(a=>{if(!a.classList.contains('nav'))a.addEventListener('click',e=>e.preventDefault());});
grid.classList.remove('sd');drawList();drawDetail();fromHash();
})();

(function(){
const one=s=>document.querySelector(s);
const box=one('[data-sstat]'); if(!box) return;
const ST=[
 {title:'Fleet ready',val:'13/15',lbl:'aircraft ready',w:'87%',color:'var(--ok)',sub:'1 attention · 1 grounded'},
 {title:'Flights today',val:'7',lbl:'scheduled',w:'14%',color:'var(--accent-grad)',sub:'1 boarding · 6 held or blocked'},
 {title:'Crew alerts',val:'4',lbl:'need action',w:'67%',color:'var(--warn)',sub:'2 more to watch'}];
let i=0;
function draw(){const x=ST[i];one('[data-stitle]').textContent=x.title;one('[data-sval]').textContent=x.val;one('[data-slbl]').textContent=x.lbl;one('[data-ssub]').textContent=x.sub;
 const b=one('[data-sbar]');b.style.width=x.w;b.style.background=x.color;[...box.querySelectorAll('.sdot')].forEach((d,k)=>d.classList.toggle('on',k===i));}
one('[data-sprev]').addEventListener('click',e=>{e.stopPropagation();i=(i+ST.length-1)%ST.length;draw();});
one('[data-snext]').addEventListener('click',e=>{e.stopPropagation();i=(i+1)%ST.length;draw();});
box.addEventListener('click',e=>e.stopPropagation());
draw();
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

/* requests: actions */
(function(){
var D={"teb-vny": {"client": "Ethan Caldwell", "channel": "ORBY app", "route": "TEB → VNY", "title": "Teterboro → Van Nuys", "ref": "ORB-24121 · ORBY app", "status": "New", "total": "$94,460.23", "build": [["Flight time", "TEB → VNY · 5.6 h × $9,800", "$54,880.00", 0], ["Positioning", "VNY → TEB · Thu, Nov 12 · 5.1 h × $5,100", "$26,010.00", 0], ["Landing fees", "VNY", "$847.00", 0], ["Handling", "TEB / VNY", "$1,250.00", 0], ["Fuel surcharge", "6% of $80,890.00 (flight time and positioning)", "$4,853.40", 0], ["Charter price (subtotal)", "", "$87,840.40", 1], ["Federal excise tax", "7.5% of $87,840.40", "$6,588.03", 0], ["Domestic segment fees", "6 passenger segments × $5.30 (2026 rate)", "$31.80", 0]], "legs": [{"r": "TEB → VNY", "m": "6 pax · 5.6 h", "dep": "Wed, Nov 11, 2026 · 14:00 UTC", "depL": "09:00 EST", "arr": "Nov 11 · 19:36 UTC", "arrL": "11:36 PST"}], "tail": "N50OR", "type": "Global 6000", "pax": 6, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Shown with the quote"], ["Charter agreement", "Not signed yet", "Sent when the quote is accepted"], ["Part 295 disclosure", "Disclosure v3", "Shown on this quote"]], "notes": ["Came through the ORBY app. There the client sees one total that already includes ORBY’s service fee, from the first price shown; you see your price only. The fee isn’t on your quote, invoice or payout.", "Full rotation priced. N50OR ends the trip at VNY and positions back to TEB on Thu, Nov 12 (5.1 h).", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Aircraft available", "N50OR is free Nov 11 to Nov 12.", true], ["Aircraft location connects", "N50OR is at TEB after the Nov 10 MIA → TEB. It ends at VNY and positions VNY → TEB on Thu, Nov 12, priced below.", true], ["No permits needed", "Domestic.", true], ["Crew legal", "Ben Carver (PIC) and Elena Vasquez (SIC) are Global 6000 qualified and legal for Nov 11 and the Nov 12 positioning.", true], ["Block time checked", "Each leg fits its great-circle distance and the Global 6000 average block speed (85% of cruise, plus taxi).", true], ["VNY noise rules · passes", "Arrival 11:36 PST is outside VNY’s voluntary curfew (22:00 to 07:00 local).", true]], "hold": null, "first": "Ethan", "conv": "c4", "qv": "", "wire": null}, "bed-dca": {"client": "Maren Strand", "channel": "ORBY app", "route": "BED → DCA", "title": "Bedford → Washington Reagan", "ref": "ORB-24120 · ORBY app", "status": "New", "total": "$12,863.87", "build": [["Flight time", "BED → DCA · 1.1 h × $4,800", "$5,280.00", 0], ["Positioning", "TEB → BED · 0.6 h × $3,200", "$1,920.00", 0], ["Positioning", "DCA → TEB · 0.8 h × $3,200", "$2,560.00", 0], ["Landing fees", "DCA", "$380.00", 0], ["Handling", "BED / DCA", "$650.00", 0], ["DCA security officer", "DASSP · armed officer on board", "$576.00", 0], ["Fuel surcharge", "6% of $9,760.00 (flight time and positioning)", "$585.60", 0], ["Charter price (subtotal)", "", "$11,951.60", 1], ["Federal excise tax", "7.5% of $11,951.60", "$896.37", 0], ["Domestic segment fees", "3 passenger segments × $5.30 (2026 rate)", "$15.90", 0]], "legs": [{"r": "BED → DCA", "m": "3 pax · 1.1 h", "dep": "Tue, Nov 10, 2026 · 19:00 UTC", "depL": "14:00 EST", "arr": "Nov 10 · 20:06 UTC", "arrL": "15:06 EST"}], "tail": "N555EX", "type": "Falcon 50", "pax": 3, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Shown with the quote"], ["Charter agreement", "Not signed yet", "Sent when the quote is accepted"], ["Part 295 disclosure", "Disclosure v3", "Shown on this quote"]], "notes": ["Came through the ORBY app. There the client sees one total that already includes ORBY’s service fee, from the first price shown; you see your price only. The fee isn’t on your quote, invoice or payout.", "Full rotation priced. N555EX positions from TEB to BED and returns DCA → TEB the same day.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Aircraft available", "N555EX is free on Nov 10.", true], ["Aircraft location connects", "N555EX positions TEB → BED (0.6 h) and DCA → TEB (0.8 h) the same day, both priced below.", true], ["DCA access (DASSP) not approved yet", "Reagan National needs a TSA-approved DASSP flight with an armed security officer on board. The request is with TSA; it usually takes 24 hours.", false], ["Crew legal", "Daniel Okafor (PIC) and Ben Carver (SIC) are Falcon 50 qualified and legal on Nov 10.", true], ["Block time checked", "Each leg fits its great-circle distance and the Falcon 50 average block speed (85% of cruise, plus taxi).", true], ["Passengers named", "All 3 named, with dates of birth for the DASSP manifest.", true]], "hold": null, "first": "Maren", "conv": "c5", "qv": "", "wire": null}, "dal-sjd": {"client": "Hartwell Capital", "channel": "Direct", "route": "DAL → SJD → DAL", "title": "Dallas Love → Los Cabos", "ref": "ORB-24109 · Direct", "status": "New", "total": "$48,530.80", "build": [["Flight time", "DAL → SJD · 2.4 h × $7,200", "$17,280.00", 0], ["Flight time", "SJD → DAL · 2.5 h × $7,200", "$18,000.00", 0], ["Overnight and crew", "3 nights at SJD · $1,400 + $800", "$6,600.00", 0], ["Landing fees", "MMSD", "$1,400.00", 0], ["International fee", "", "$1,800.00", 0], ["Handling", "DAL / SJD", "$1,100.00", 0], ["Fuel surcharge", "6% of $35,280.00 (flight time and positioning)", "$2,116.80", 0], ["Charter price (subtotal)", "", "$48,296.80", 1], ["Federal excise tax", "not charged on international legs to Mexico (international arrival/departure tax applies instead)", "$0.00", 0], ["International head tax", "DAL → SJD · 5 pax × $23.40", "$117.00", 0], ["International head tax", "SJD → DAL · 5 pax × $23.40", "$117.00", 0]], "legs": [{"r": "DAL → SJD", "m": "5 pax · 2.4 h", "dep": "Thu, Nov 19, 2026 · 14:00 UTC", "depL": "08:00 CST", "arr": "Nov 19 · 16:24 UTC", "arrL": "09:24 MST"}, {"r": "SJD → DAL", "m": "5 pax · 2.5 h", "dep": "Sun, Nov 22, 2026 · 17:00 UTC", "depL": "10:00 MST", "arr": "Nov 22 · 19:30 UTC", "arrL": "13:30 CST"}], "tail": "N92VT", "type": "Challenger 604", "pax": 5, "eapis": true, "contract": [["Cancellation policy", "Standard v3", "Shown with the quote"], ["Charter agreement", "Not signed yet", "Sent when the quote is accepted"], ["Part 295 disclosure", "Disclosure v3", "Shown on this quote"]], "notes": ["Full rotation priced. Round trip: N92VT starts and ends at DAL, with 3 overnights at SJD.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Aircraft available", "N92VT is free Nov 19 to Nov 22.", true], ["Aircraft location connects", "Back at DAL after the Nov 11 ASE trip. This trip departs and ends at DAL.", true], ["Mexico landing permit", "Not applied. Needs 3 working days.", false], ["eAPIS not filed", "Passenger passport data missing for 2 of 5.", false], ["Crew not legal yet", "PIC not assigned. Hannah Brooks: medical not on file (re-upload requested). Hannah Brooks (SIC) has no offer or assignment for the DAL → SJD charter leg on Thu, Nov 19. Hannah Brooks (SIC) has no offer or assignment for the SJD → DAL charter leg on Sun, Nov 22. A PIC and an SIC qualified in the Challenger 604 are needed (two-pilot crew under the OpSpecs) before \"Crew legal\" can pass; a flight attendant never counts.", false], ["Block time checked", "Each leg fits its great-circle distance and the Challenger 604 average block speed (85% of cruise, plus taxi).", true]], "hold": null, "first": "Priya", "conv": "c1", "qv": "", "wire": null}, "opf-teb": {"client": "Skyline Brokers", "channel": "Broker", "route": "OPF → TEB", "title": "Opa-locka → Teterboro", "ref": "ORB-24117 · Broker", "status": "Quote sent", "total": "$53,753.14", "build": [["Flight time", "OPF → TEB · 2.7 h × $10,200", "$27,540.00", 0], ["Positioning", "TEB → OPF · Thu, Nov 12 · 2.6 h × $6,800", "$17,680.00", 0], ["Landing fees", "TEB", "$1,250.00", 0], ["Handling", "OPF / TEB", "$800.00", 0], ["Fuel surcharge", "6% of $45,220.00 (flight time and positioning)", "$2,713.20", 0], ["Charter price (subtotal)", "", "$49,983.20", 1], ["Federal excise tax", "7.5% of $49,983.20", "$3,748.74", 0], ["Domestic segment fees", "4 passenger segments × $5.30 (2026 rate)", "$21.20", 0]], "legs": [{"r": "OPF → TEB", "m": "4 pax · 2.7 h", "dep": "Fri, Nov 13, 2026 · 16:00 UTC", "depL": "11:00 EST", "arr": "Nov 13 · 18:42 UTC", "arrL": "13:42 EST"}], "tail": "N10QR", "type": "Gulfstream G550", "pax": 4, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Shown with the quote"], ["Charter agreement", "Not signed yet", "Sent when the quote is accepted"], ["Part 295 disclosure", "Disclosure v3", "Shown on this quote"]], "notes": ["Full rotation priced in quote v2. N10QR is at TEB after today’s OPF → TEB, positions TEB → OPF on Thu, Nov 12 (2.6 h) and flies the trip OPF → TEB on Fri, Nov 13. Quote v1 (sent Nov 5) left the positioning out and was replaced.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Aircraft on hold", "N10QR held until Sat, Nov 7, 2026 · 22:00 UTC · 17:00 EST.", true], ["Aircraft location connects", "N10QR will be at TEB after today’s 11:15 UTC OPF → TEB. The TEB → OPF positioning on Thu, Nov 12 is priced in quote v2.", true], ["No permits needed", "Domestic.", true], ["Crew not legal yet", "Conflict: Marcus Hale (PIC) is offered VNY → TEB on Thu, Nov 12 for ORB-24118, so can’t also fly the TEB → OPF positioning leg that day. Offer another Gulfstream G550 crew for it. Conflict: Elena Vasquez (SIC) is offered VNY → TEB on Thu, Nov 12 for ORB-24118, so can’t also fly the TEB → OPF positioning leg that day. Offer another Gulfstream G550 crew for it. A PIC and an SIC qualified in the Gulfstream G550 are needed (two-pilot crew under the OpSpecs) before \"Crew legal\" can pass; a flight attendant never counts.", false], ["Block time checked", "Each leg fits its great-circle distance and the Gulfstream G550 average block speed (85% of cruise, plus taxi).", true], ["TEB weight limit · passes", "TEB limit 100,000 lb. N10QR (Gulfstream G550) MTOW 91,000 lb, 9,000 lb under. Checked again at release.", true]], "hold": "2026-11-07T22:00:00Z", "first": "Jordan", "conv": "c2", "qv": "v2", "wire": null}, "lax-ase": {"client": "Voss Family Office", "channel": "Direct", "route": "LAX → ASE → LAX", "title": "Los Angeles → Aspen → Los Angeles", "ref": "ORB-24115 · Direct", "status": "Quote sent", "total": "$62,530.26", "build": [["Flight time", "LAX → ASE · 1.9 h × $7,800", "$14,820.00", 0], ["Flight time", "ASE → LAX · 2.0 h × $7,800", "$15,600.00", 0], ["Positioning", "VNY → LAX · Dec 27 · 0.3 h × $4,200", "$1,260.00", 0], ["Positioning", "ASE → VNY · Dec 27 · 1.9 h × $4,200", "$7,980.00", 0], ["Positioning", "VNY → ASE · Dec 31 · 1.9 h × $4,200", "$7,980.00", 0], ["Positioning", "LAX → VNY · Dec 31 · 0.3 h × $4,200", "$1,260.00", 0], ["Landing fees", "ASE · 2 landings", "$2,360.00", 0], ["Handling", "LAX / ASE", "$1,400.00", 0], ["De-icing allowance", "ASE · December", "$1,800.00", 0], ["Catering", "Per client order", "$694.80", 0], ["Fuel surcharge", "6% of $48,900.00 (flight time and positioning)", "$2,934.00", 0], ["Charter price (subtotal)", "", "$58,088.80", 1], ["Federal excise tax", "7.5% of $58,088.80", "$4,356.66", 0], ["Domestic segment fees", "16 passenger segments × $5.30 (2026 rate)", "$84.80", 0]], "legs": [{"r": "LAX → ASE", "m": "8 pax · 1.9 h", "dep": "Sun, Dec 27, 2026 · 17:00 UTC", "depL": "09:00 PST", "arr": "Dec 27 · 18:54 UTC", "arrL": "11:54 MST"}, {"r": "ASE → LAX", "m": "8 pax · 2.0 h", "dep": "Thu, Dec 31, 2026 · 21:00 UTC", "depL": "14:00 MST", "arr": "Dec 31 · 23:00 UTC", "arrL": "15:00 PST"}], "tail": "N110B", "type": "Challenger 350", "pax": 8, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Shown with the quote"], ["Charter agreement", "Not signed yet", "Sent when the quote is accepted"], ["Part 295 disclosure", "Disclosure v3", "Shown on this quote"]], "notes": ["Full rotation priced. N110B positions home to VNY between the legs instead of staying four nights at ASE.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Aircraft on hold", "N110B held until Thu, Nov 12, 2026 · 22:00 UTC · 14:00 PST.", true], ["Aircraft location connects", "N110B is based at VNY. It positions home between the legs (Dec 27 and Dec 31), which costs less than four nights at ASE with crew.", true], ["No permits needed", "Domestic.", true], ["Aspen limits · passes", "The Challenger 350 meets Aspen’s aircraft limits. A December de-icing allowance is priced.", true], ["Crew legal", "Peter Lindgren (PIC) and Daniel Okafor (SIC) are Challenger 350 qualified and legal for Dec 27 and Dec 31.", true], ["Block time checked", "Each leg fits its great-circle distance and the Challenger 350 average block speed (85% of cruise, plus taxi).", true], ["Passenger names · 6 of 8", "Two names to follow. TSA vetting needs every name before release.", false]], "hold": "2026-11-12T22:00:00Z", "first": "Katharina", "conv": "c6", "qv": "v1", "wire": null}, "hpn-mia": {"client": "Danish Qureshi", "channel": "Direct", "route": "HPN → MIA", "title": "Westchester → Miami", "ref": "ORB-24105 · Direct", "status": "Awaiting payment", "total": "$34,970.74", "build": [["Flight time", "HPN → MIA · 2.8 h × $6,400", "$17,920.00", 0], ["Positioning", "TEB → HPN · 0.3 h × $4,000", "$1,200.00", 0], ["Positioning", "MIA → TEB · 2.6 h × $4,000", "$10,400.00", 0], ["Landing fees", "MIA", "$520.00", 0], ["Handling", "HPN / MIA", "$700.00", 0], ["Fuel surcharge", "6% of $29,520.00 (flight time and positioning)", "$1,771.20", 0], ["Charter price (subtotal)", "", "$32,511.20", 1], ["Federal excise tax", "7.5% of $32,511.20", "$2,438.34", 0], ["Domestic segment fees", "4 passenger segments × $5.30 (2026 rate)", "$21.20", 0]], "legs": [{"r": "HPN → MIA", "m": "4 pax · 2.8 h", "dep": "Tue, Nov 10, 2026 · 15:00 UTC", "depL": "10:00 EST", "arr": "Nov 10 · 17:48 UTC", "arrL": "12:48 EST"}], "tail": "N88TL", "type": "Falcon 2000", "pax": 4, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Accepted Nov 5 by Danish Qureshi"], ["Charter agreement", "Signed Nov 5", "CA-24105-1 · countersigned"], ["Part 295 disclosure", "Disclosure v3", "Shown on the quote and accepted"]], "notes": ["Wire only. The aircraft hold releases if the wire hasn’t arrived by the due date.", "Full rotation priced. N88TL positions from TEB and returns there the same day.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Charter agreement signed", "Signed Nov 5 by Danish Qureshi and countersigned the same day.", true], ["Payment not received yet", "Wire of $34,970.74 due Mon, Nov 9. Wire instructions are on invoice INV-31842.", false], ["Aircraft on hold", "N88TL held for this trip until the wire is due.", true], ["Aircraft location connects", "N88TL positions TEB → HPN (0.3 h) and MIA → TEB (2.6 h), both priced below.", true], ["Crew legal", "Tomas Reyes (PIC) and Noah Bennett (SIC) are Falcon 2000 qualified and legal on Nov 10.", true], ["Block time checked", "Each leg fits its great-circle distance and the Falcon 2000 average block speed (85% of cruise, plus taxi).", true]], "hold": null, "first": "Danish", "conv": "c8", "qv": "", "wire": ["Nov 9", "INV-31842"]}, "sfo-las": {"client": "Rafael Ortiz", "channel": "ORBY app", "route": "SFO → LAS", "title": "San Francisco → Las Vegas", "ref": "ORB-24112 · ORBY app", "status": "Confirmed", "total": "$13,790.09", "build": [["Positioning", "LAS → SFO · 1.2 h × $3,400", "$4,080.00", 0], ["Flight time", "SFO → LAS · 1.4 h × $5,100", "$7,140.00", 0], ["Landing fees", "LAS", "$520.00", 0], ["Handling", "", "$400.00", 0], ["Fuel surcharge", "6% of $11,220.00 (flight time and positioning)", "$673.20", 0], ["Charter price (subtotal)", "", "$12,813.20", 1], ["Federal excise tax", "7.5% of $12,813.20", "$960.99", 0], ["Domestic segment fees", "3 passenger segments × $5.30 (2026 rate)", "$15.90", 0]], "legs": [{"r": "SFO → LAS", "m": "3 pax · 1.4 h", "dep": "Tue, Nov 10, 2026 · 00:30 UTC", "depL": "16:30 PST (Nov 9)", "arr": "Nov 10 · 01:54 UTC", "arrL": "17:54 PST (Nov 9)"}], "tail": "N415LJ", "type": "Learjet 75 Liberty", "pax": 3, "eapis": false, "contract": [["Cancellation policy", "Standard v3", "Accepted Nov 5 by Rafael Ortiz"], ["Charter agreement", "Signed Nov 5", "ORB-24112-CA"], ["Part 295 disclosure", "Disclosure v3", "Shown on the quote and accepted"]], "notes": ["Came through the ORBY app. There the client sees one total that already includes ORBY’s service fee, from the first price shown; you see your price only. The fee isn’t on your quote, invoice or payout.", "Full rotation priced. N415LJ is at LAS, so it positions LAS → SFO Nov 9 and ends the trip back at LAS.", "Operator in control: Example Air Charter, Inc., Part 135 air carrier certificate EXAA000D, holds operational control of this flight. Booked through ORBY, an air charter broker that does not operate aircraft. Disclosure v3."], "checks": [["Payment captured", "Card ending 4242 · captured Nov 5.", true], ["Flight release", "Planned for Mon, Nov 9, 2026 · 22:30 UTC · 14:30 PST, 2 h before departure.", true], ["Crew not legal yet", "PIC not assigned. A PIC and an SIC qualified in the Learjet 75 Liberty are needed (two-pilot crew under the OpSpecs) before \"Crew legal\" can pass; a flight attendant never counts.", false], ["Block time checked", "Each leg fits its great-circle distance and the Learjet 75 Liberty average block speed (85% of cruise, plus taxi).", true]], "hold": null, "first": "Rafael", "conv": "c3", "qv": "", "wire": null}}, one=function(s,r){return (r||document).querySelector(s);}, all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var toast=window.__orbyToast, dialog=window.__orbyDialog, soon=window.__orbySoon, RQ=window.__rq; if(!RQ||!dialog) return;
var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var cents=function(v){return Math.round(parseFloat(String(v).replace(/[^0-9.\-]/g,''))*100)||0;};
var money=function(c){var n=Math.abs(c)/100;return (c<0?'−':'')+'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});};
var CH={'New':'background:var(--accent-soft);color:var(--accent-text)','Quote sent':'background:transparent;color:var(--accent-text);box-shadow:inset 0 0 0 1.5px var(--accent-soft)','Awaiting payment':'background:var(--warnbg);color:var(--warn)','Confirmed':'background:var(--okbg);color:var(--ok)','Declined':'background:var(--bg2);color:var(--mute)','Cancelled':'background:var(--bg2);color:var(--mute)'};
var CHIP='flex:none;padding:4px 11px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap;';
var ACTS={'Awaiting payment':[['Record wire','cta'],['Cancel legs','danger']],'New':[['Approve and send quote','cta'],['Edit price','cta-soft'],['Decline','danger']],'Quote sent':[['Draft follow-up','cta'],['Extend hold','cta-soft'],['Revise price','cta-soft']],'Confirmed':[['Open in schedule','cta'],['Flight release','cta-soft'],['Cancel legs','danger']],'Declined':[['Reopen request','cta-soft']],'Cancelled':[]};
var TONE={warn:['var(--warnbg)','var(--warn)','!'],accent:['var(--accent-soft)','var(--accent)','⏱'],ok:['var(--okbg)','var(--ok)','✓'],mute:['var(--bg2)','var(--mute)','–']};
var slug=function(t){return t.toLowerCase().replace(/[^a-z]+/g,'-');};
var blk=function(id){return one('[data-req="'+id+'"]');}, item=function(id){return one('.rqi[data-id="'+id+'"]');};
var NOW='just now', T0=Date.parse('2026-11-06T08:00:00Z');
function fmtT(ms){var d=new Date(ms);return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})+' · '+d.toISOString().slice(11,16)+' UTC';}
function fmtLong(ms){var d=new Date(ms);var et=new Date(ms-5*3600e3);return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})+' · '+d.toISOString().slice(11,16)+' UTC · '+et.toISOString().slice(11,16)+' EST';}

function setStatus(id,st){var d=D[id];d.status=st;var b=blk(id),it=item(id);
  [it&&one('[data-rchip]',it),one('[data-dchip]',b)].forEach(function(c){if(c){c.textContent=st;c.setAttribute('style',CHIP+CH[st]);}});
  var acts=one('.acts',b);all('[data-act]',acts).forEach(function(x){x.remove();});var anchor=one('[data-gotrip]',acts);
  (ACTS[st]||[]).forEach(function(a){var x=document.createElement('button');x.className=a[1];x.dataset.act=slug(a[0]);x.textContent=a[0];acts.insertBefore(x,anchor);});
  RQ.draw();}
function setNext(id,tone,title,text){var b=blk(id),n=one('[data-next]',b),t=TONE[tone];if(!n)return;n.style.background=t[0];var ic=one('[data-nicon]',n);if(ic){ic.style.background=t[1];ic.textContent=t[2];}
  var ti=one('[data-ntitle]',n);if(ti){ti.textContent=title;ti.style.color=t[1]==='var(--accent)'?'var(--accent-text)':t[1];}var tx=one('[data-ntext]',n);if(tx)tx.textContent=text;}
function snap(id){var b=blk(id),it=item(id);return {b:b.innerHTML,i:it?it.innerHTML:'',d:JSON.parse(JSON.stringify(D[id]))};}
function restore(id,s){blk(id).innerHTML=s.b;var it=item(id);if(it)it.innerHTML=s.i;D[id]=s.d;RQ.draw();}
function openChecks(id){return D[id].checks?D[id].checks.filter(function(c){return !c[2];}):[];}
function msgStyle(mine){return 'display:flex;flex-direction:column;gap:6px;padding:16px 20px;max-width:620px;'+(mine?'margin-left:auto;border-radius:20px 20px 6px 20px;background:var(--accent-soft)':'border-radius:20px 20px 20px 6px;box-shadow:var(--raiseS)');}
function addMsg(id,who,text,mine){var th=one('[data-thread]',blk(id));if(!th)return;var m=document.createElement('div');m.setAttribute('style',msgStyle(mine));
  m.innerHTML='<span style="font-size:13px;color:var(--mute)"><b style="font-weight:600;color:var(--ink2)">'+esc(who)+'</b> · '+NOW+'</span><span style="font-size:14.5px;line-height:1.55">'+esc(text)+'</span>';th.appendChild(m);
  var tb=one('[data-dtab="msg"]',blk(id));if(tb){var c=tb.lastElementChild;if(c&&c.tagName==='SPAN')c.textContent=(+c.textContent||0)+1;}}
function hasAircraft(id){return !!D[id].tail;}

/* price model */
function model(id){var d=D[id],b=d.build,si=b.findIndex(function(x){return x[3];});var pre=0;b.slice(0,si).forEach(function(x){pre+=cents(x[2]);});
  var fetRow=b.find(function(x){return /^Federal excise tax/.test(x[0]);});var rate=fetRow&&cents(fetRow[2])>0?0.075:0;
  var fixed=0;b.slice(si+1).forEach(function(x){if(!/^Federal excise tax/.test(x[0]))fixed+=cents(x[2]);});return {si:si,pre:pre,sub:cents(b[si][2]),rate:rate,fixed:fixed};}
function totals(m,sub){var fet=Math.round(sub*m.rate),tot=sub+fet+m.fixed,fee=Math.round(sub*0.01);return {sub:sub,fet:fet,tot:tot,fee:fee,pay:sub-fee};}
function applyPrice(id,sub){var d=D[id],m=model(id),t=totals(m,sub),b=blk(id),tb=one('[data-ptbody]',b);
  if(tb){var rows=all('tr',tb),subRow=rows.find(function(r){return /^Charter price/.test(r.textContent.trim());}),adj=one('tr[data-adj]',tb),diff=sub-m.pre;
    if(diff!==0){if(!adj){adj=document.createElement('tr');adj.dataset.adj='1';tb.insertBefore(adj,subRow);}
      adj.innerHTML='<td style="color:var(--ink2)">Price adjustment<span style="color: var(--mute); font-weight: 400"> · set by you</span></td><td style="text-align:right;font-weight:500;white-space:nowrap;padding-left:16px">'+(diff>0?'+':'')+money(diff)+'</td>';}
    else if(adj)adj.remove();
    if(subRow)subRow.lastElementChild.textContent=money(sub);
    var fetRow=rows.find(function(r){return /^Federal excise tax/.test(r.textContent.trim());});
    if(fetRow&&m.rate){fetRow.lastElementChild.textContent=money(t.fet);var sp=fetRow.firstElementChild.querySelector('span');if(sp)sp.textContent=' · 7.5% of '+money(sub);}}
  var set=function(sel,v){var e=one(sel,b);if(e)e.textContent=v;};
  set('[data-ptotal]',money(t.tot));set('[data-pfee]',money(-t.fee));set('[data-pfeel]','ORBY operator fee · 1% of '+money(sub));set('[data-ppay]',money(t.pay));
  var it=item(id);if(it){var p=one('[data-rprice]',it);if(p)p.textContent=money(t.tot);}
  var bm=one('[data-fk="Booking mode"]',b);if(bm&&bm.children[2])bm.children[2].textContent='All-in '+money(t.tot);
  d.build[m.si][2]=money(sub);d.total=money(t.tot);d.priced=true;return t;}

/* dialogs */
function priceDialog(id,revise){var d=D[id],m=model(id),start=m.sub;
  var body='<label class="dlab">Charter price before tax<input class="dfield" data-pin type="text" inputmode="decimal" value="'+(start/100).toFixed(2)+'"></label><span class="derr" data-perr></span>'
   +'<div class="dsum" data-psum></div><div class="dnote">'+(m.rate?'The client sees the all-in total. Federal excise tax and segment fees are added automatically.':'The client sees the all-in total. No federal excise tax on international legs to Mexico; the international head tax is added automatically.')+' ORBY’s operator fee comes off your payout, not the client’s price.</div>';
  var dl=dialog({title:(revise?'Revise price · ':'Edit price · ')+d.route,sub:d.client,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:revise?'Save revised quote':'Save price',cls:'cta sm',onClick:function(el){var v=cents(one('[data-pin]',el).value);
    if(!(v>0)){one('[data-perr]',el).textContent='Enter a price above $0.';one('[data-pin]',el).classList.add('bad');return false;}
    var s=snap(id),t=applyPrice(id,v);
    if(revise){setNext(id,'accent','Revised price ready to send','The new all-in total is '+money(t.tot)+'. Use Draft follow-up to send it to '+d.client+'. Nothing is sent until you do.');}
    toast(revise?'Revised price saved. Nothing has been sent.':'Price saved: '+money(t.tot)+' all-in. Nothing is sent until you approve.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});
  var inp=one('[data-pin]',dl.el),sum=one('[data-psum]',dl.el);
  function draw(){var v=cents(inp.value)||0,t=totals(m,v);inp.classList.remove('bad');one('[data-perr]',dl.el).textContent='';
    sum.innerHTML='<div><span>Charter price</span><b>'+money(v)+'</b></div>'+(m.rate?'<div><span>Federal excise tax · 7.5%</span><b>'+money(t.fet)+'</b></div>':'')+'<div><span>Fees and taxes per passenger</span><b>'+money(m.fixed)+'</b></div><div class="tot"><span>All-in total on the quote</span><b>'+money(t.tot)+'</b></div><div><span>Your payout after ORBY’s 1% fee</span><b>'+money(t.pay)+'</b></div>';}
  inp.addEventListener('input',draw);draw();}

function approve(id){var d=D[id],open=openChecks(id); if(d.manual&&!d.tail){dialog({title:'Choose the aircraft first',sub:d.route+' · '+d.client,body:'<p style="margin:0">A quote names the aircraft. Choose one so ORBY can run its readiness checks.</p>',actions:[{label:'Close',cls:'cta-soft sm'},{label:'Choose aircraft',cls:'cta sm',onClick:function(){setTimeout(function(){pickAircraft(id);},10);}}]});return;}
  if(!d.priced&&!d.build.length){dialog({title:'Add a price first',sub:d.route+' · '+d.client,body:'<p style="margin:0">Set the charter price, then send the quote.</p>',actions:[{label:'Close',cls:'cta-soft sm'},{label:'Set the price',cls:'cta sm',onClick:function(){setTimeout(function(){manualPrice(id);},10);}}]});return;}
  if(open.length){dialog({title:'Send the quote with open items?',sub:open.length+(open.length>1?' checks aren’t passing yet':' check isn’t passing yet'),
    body:'<div class="dwarn"><b>Still open:</b><ul>'+open.map(function(c){return '<li>'+esc(c[0])+'</li>';}).join('')+'</ul></div><p style="margin:0;font-size:13.5px;color:var(--ink2)">The client sees the quote as an offer to fly on these dates. Change the aircraft or the times before sending the quote if these can’t be fixed in time.</p>',
    actions:[{label:'Review readiness',cls:'cta-soft sm',onClick:function(){RQ.setDtab('trip');var t=one('[data-req="'+id+'"] .dtabs');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});}},{label:'Send anyway',cls:'cta sm',onClick:function(){setTimeout(function(){sendDialog(id,true);},10);}}]});return;}
  sendDialog(id,false);}
function sendDialog(id,withOpen){var d=D[id];var app=d.channel==='ORBY app';
  var body='<div class="dsum"><div><span>Trip</span><b>'+esc(d.route)+'</b></div><div><span>Departure</span><b>'+esc(d.legs&&d.legs[0]?d.legs[0].dep:'')+'</b></div>'+(d.tail?'<div><span>Aircraft</span><b>'+esc(d.tail+' · '+d.type)+'</b></div>':'')+'<div class="tot"><span>All-in total</span><b>'+esc(d.total)+'</b></div></div>'
   +'<div class="dlab">Payment<div class="dopts" style="flex-direction:row;flex-wrap:wrap"><label class="dopt" style="flex:1;min-width:180px"><input type="radio" name="pay" value="Card or wire" checked><span>Card or wire<small>The client chooses at checkout.</small></span></label><label class="dopt" style="flex:1;min-width:180px"><input type="radio" name="pay" value="Wire only"><span>Wire only<small>Instructions go on the invoice.</small></span></label></div></div>'
   +'<label class="dlab">Message'+(app?' in the ORBY app':' with the quote')+'<textarea class="dfield" data-qmsg rows="3">'+esc(d.first+', your quote is attached. Reply here with any questions.')+'</textarea></label>'
   +'<button type="button" class="link tlink" data-qprev style="align-self:flex-start;border:0;background:none;padding:0;cursor:pointer;font:inherit;font-size:13.5px;font-weight:600;color:var(--accent-text)">Preview of the document the client receives →</button>'
   +(withOpen?'<div class="dwarn" style="font-size:13.5px">Sending with '+openChecks(id).length+' open '+(openChecks(id).length>1?'items':'item')+'. They stay on the readiness list.</div>':'');
  var dl=dialog({title:'Send quote to '+d.client,sub:app?'Posts in the ORBY app, in this trip’s chat.':'Sends by email, with the quote PDF attached.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send quote',cls:'cta sm',onClick:function(el){var pay=one('input[name=pay]:checked',el).value,msg=one('[data-qmsg]',el).value.trim();var s=snap(id);setStatus(id,'Quote sent');
      var hold=T0+48*3600e3;d.hold=new Date(hold).toISOString();
      setNext(id,'accent','Quote sent · waiting on '+d.client,'Sent just now. '+(d.tail?d.tail+' is held for you until '+fmtT(hold)+'. ':'')+'Nothing is booked until the client accepts.');
      var bm=one('[data-fk="Booking mode"]',blk(id));if(bm&&bm.children[1])bm.children[1].textContent=pay;
      addMsg(id,'You',(msg||'Quote sent.')+' · Quote PDF · '+d.total+' all-in',true);
      toast('Quote sent to '+d.client+'.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});
  one('[data-qprev]',dl.el).addEventListener('click',function(){preview(id,'quote');});}

var REASONS=['No aircraft available','Crew not available','Outside our operating area','Price or terms not workable','Client withdrew','Other'];
function decline(id){var d=D[id];
  var body='<div class="dopts">'+REASONS.map(function(r,i){return '<label class="dopt"><input type="radio" name="drs" value="'+esc(r)+'"'+(i?'':' checked')+'><span>'+esc(r)+'</span></label>';}).join('')+'</div>'
   +'<label class="dlab"><span>Message to '+esc(d.client)+' <span style="font-weight:400;color:var(--mute)">(optional)</span></span><textarea class="dfield" data-dmsg rows="3">'+esc(d.first+', unfortunately we cannot operate this trip. We are sorry, and hope to fly you soon.')+'</textarea></label>';
  dialog({title:'Decline this request?',sub:d.route+' · '+d.client,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Decline request',cls:'danger',onClick:function(el){var r=one('input[name=drs]:checked',el).value,msg=one('[data-dmsg]',el).value.trim();var s=snap(id);
    setStatus(id,'Declined');setNext(id,'mute','Declined · '+r,'Declined just now. '+(msg?'Your message was sent to '+d.client+'. ':'')+'The request stays here for your records.');if(msg)addMsg(id,'You',msg,true);
    toast('Request declined.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});}

function reopen(id){var s=snap(id);setStatus(id,'New');setNext(id,'accent','Reopened · ready for your quote','You choose the aircraft, price and terms. Nothing is sent until you approve it.');toast('Request reopened.',{action:'Undo',onAction:function(){restore(id,s);}});}

function followUp(id){var d=D[id];RQ.setDtab('msg');
  dialog({title:'Follow up with '+d.client,sub:'Quote '+(d.qv||'')+' sent · edit before sending',body:'<label class="dlab">Message<textarea class="dfield" data-fmsg rows="5">'+esc(d.first+', just checking in on the '+(d.qv?d.qv+' ':'')+'quote for '+d.route+'. '+(d.tail&&d.hold?d.tail+' is held for you until '+fmtT(Date.parse(d.hold))+'. ':'')+'Happy to adjust anything.')+'</textarea></label><span class="derr" data-ferr></span><div class="dnote">Sent '+(d.channel==='ORBY app'?'in the ORBY app':'by email')+' and added to this request’s messages.</div>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send follow-up',cls:'cta sm',onClick:function(el){var t=one('[data-fmsg]',el).value.trim();if(!t){one('[data-ferr]',el).textContent='Write a message first.';return false;}
      addMsg(id,'You',t,true);toast('Follow-up sent to '+d.client+'.');}}]});}

function extendHold(id){var d=D[id];if(!d.hold){dialog({title:'Extend hold',sub:d.route,body:'<p style="margin:0">There’s no quote hold on this request yet. The aircraft is held from the moment you send the quote.</p>'});return;}
  var cur=Date.parse(d.hold),opts=[48,72,96,120,168,192,216,240].filter(function(h){return T0+h*3600e3>cur;}).slice(0,3);
  var body='<p style="margin:0;color:var(--ink2)">Currently held until <b style="color:var(--ink)">'+esc(fmtLong(cur))+'</b>. While '+esc(d.tail)+' is held, other requests can’t book it.</p><div class="dopts">'+opts.map(function(h,i){return '<label class="dopt"><input type="radio" name="hx" value="'+h+'"'+(i?'':' checked')+'><span>'+(h%24?h+' hours':h/24+' days')+' from now<small>Until '+esc(fmtT(T0+h*3600e3))+'</small></span></label>';}).join('')+'</div>';
  dialog({title:'Extend hold · '+d.route,sub:'Extends the quote hold from now.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Extend hold',cls:'cta sm',onClick:function(el){var h=+one('input[name=hx]:checked',el).value,to=T0+h*3600e3,s=snap(id),b=blk(id);
    d.hold=new Date(to).toISOString();var t=one('[data-ntitle]',b);if(t)t.textContent=t.textContent.replace(/hold ends .*$/,'hold ends '+fmtT(to));
    all('.chk',b).forEach(function(c){if(/on hold/i.test(c.textContent)){var sp=c.querySelectorAll('span');var last=sp[sp.length-1];if(last)last.textContent=d.tail+' held until '+fmtLong(to)+'.';}});
    toast('Hold on '+d.tail+' extended to '+fmtT(to)+'. '+d.client+' has been told.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});}
function cancelLegs(id){var d=D[id];var body='<p style="margin:0;color:var(--ink2)">Choose the legs to cancel. The client is told and refunds follow the cancellation policy they accepted.</p><div class="dopts">'+(d.legs||[]).map(function(l,i){return '<label class="dopt"><input type="checkbox" name="lg" value="'+i+'" checked><span>'+esc(l.r)+'<small>'+esc(l.dep)+'</small></span></label>';}).join('')+'</div>'
   +'<label class="dlab">Reason<select class="dfield" data-crs><option>Client request</option><option>Aircraft unserviceable</option><option>Crew unavailable</option><option>Weather</option><option>Other</option></select></label><span class="derr" data-cerr></span>';
  dialog({title:'Cancel legs',sub:d.route+' · '+d.client,body:body,actions:[{label:'Keep the booking',cls:'cta-soft sm'},{label:'Cancel legs',cls:'danger',onClick:function(el){var picked=all('input[name=lg]:checked',el);if(!picked.length){one('[data-cerr]',el).textContent='Choose at least one leg.';return false;}
    var s=snap(id),r=one('[data-crs]',el).value,legs=picked.map(function(x){return d.legs[+x.value].r;}).join(', ');
    setStatus(id,'Cancelled');setNext(id,'mute','Cancelled · '+r,legs+' cancelled just now. The client is told; any refund follows the Standard v3 policy.');
    toast('Cancelled '+legs+'.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});}

function docHtml(id,kind){var d=D[id],rows='';var m=model(id),si=m.si;
  d.build.forEach(function(x,i){rows+='<tr'+(x[3]?' style="font-weight:600"':'')+'><td>'+esc(x[0])+(x[1]?' <span class="dm">· '+esc(x[1])+'</span>':'')+'</td><td>'+esc(x[2])+'</td></tr>';});
  var legs=(d.legs||[]).map(function(l){return '<tr><td><b>'+esc(l.r)+'</b> <span class="dm">· '+esc(l.m)+'</span><br><span class="dm">Departs '+esc(l.dep)+' ('+esc(l.depL)+') · Arrives '+esc(l.arr)+' ('+esc(l.arrL)+')</span></td><td></td></tr>';}).join('');
  var head='<div class="drow" style="margin-top:0"><div><h3>'+(kind==='quote'?'Charter quote':'Charter agreement')+'</h3><div class="dm">'+esc(d.ref)+' · issued Fri, Nov 6, 2026</div></div><div style="text-align:right"><b>Example Air Charter, Inc.</b><div class="dm">Part 135 certificate EXAA000D</div></div></div>'
   +'<div class="drow"><div><div class="dsec" style="margin-top:0">Prepared for</div><b>'+esc(d.client)+'</b><div class="dm">'+esc(d.channel)+'</div></div><div style="text-align:right"><div class="dsec" style="margin-top:0">Aircraft</div><b>'+esc(d.tail)+'</b><div class="dm">'+esc(d.type)+'</div></div></div>';
  if(kind==='quote')return head+'<div class="dsec">Itinerary · times in UTC with local</div><table>'+legs+'</table><div class="dsec">Price</div><table>'+rows+'<tr class="dtot"><td>All-in total</td><td>'+esc(d.total)+'</td></tr></table><div class="dsec">Terms</div><p style="margin:6px 0 0" class="dm">Cancellation policy Standard v3. '+esc(d.notes[d.notes.length-1])+'</p>';
  var signed=(d.contract||[]).find(function(c){return /agreement/i.test(c[0]);});
  return head+'<div class="dsec">Trip</div><table>'+legs+'<tr class="dtot"><td>Charter price, all-in</td><td>'+esc(d.total)+'</td></tr></table><div class="dsec">Status</div><p style="margin:6px 0 0"><b>'+esc(signed?signed[1]:'Not signed yet')+'</b> <span class="dm">· '+esc(signed?signed[2]:'')+'</span></p><div class="dsec">Policies</div><p style="margin:6px 0 0" class="dm">'+(d.contract||[]).filter(function(c){return !/agreement/i.test(c[0]);}).map(function(c){return esc(c[0]+': '+c[1]+' ('+c[2]+')');}).join('. ')+'.</p><p class="dm" style="margin:10px 0 0">'+esc(d.notes[d.notes.length-1])+'</p>';}
function preview(id,kind){var d=D[id];var signed=(d.contract||[]).find(function(c){return /agreement/i.test(c[0]);});
  dialog({wide:true,title:kind==='quote'?'Quote preview':'Charter agreement',sub:kind==='quote'?'What '+d.client+' receives.':(signed&&/^Signed/.test(signed[1])?signed[1]+' · '+signed[2]:'Sent to the client when they accept the quote.'),body:'<div class="doc">'+docHtml(id,kind)+'</div>',
    actions:[{label:'Close',cls:'cta-soft sm'},{label:'Print or save as PDF',cls:'cta sm',onClick:function(){document.body.classList.add('printing');setTimeout(function(){window.print();document.body.classList.remove('printing');},50);return false;}}]});}

function paxRow(name,line,badge){var r=document.createElement('div');r.className='prow';r.dataset.prow='1';var ini=name.split(/\s+/).slice(0,2).map(function(w){return w.charAt(0).toUpperCase();}).join('');
  r.innerHTML='<span style="width: 42px; height: 42px; border-radius: 999px; box-shadow: var(--press); display: grid; place-items: center; font-size: 13.5px; font-weight: 700; color: var(--accent-text); flex: none">'+esc(ini)+'</span><div style="display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 200px"><span style="font-size: 15px; font-weight: 600">'+esc(name)+' <span style="font-weight: 500; color: var(--mute)">· Passenger</span></span><span style="font-size: 13.5px; color: var(--mute)">'+esc(line)+'</span></div>'+badge;return r;}
function addPax(id){var d=D[id];
  var body='<div class="dgrid"><label class="dlab full">Full name, as on ID<input class="dfield" data-pn type="text" autocomplete="off"></label><label class="dlab">Date of birth<input class="dfield" data-pd type="date"></label><label class="dlab">Gender on ID<select class="dfield" data-pg><option value="">Select</option><option>Female</option><option>Male</option><option>Unspecified (X)</option></select></label></div><span class="derr" data-perr2></span>'
   +(d.eapis?'<label class="dopt"><input type="checkbox" data-plink checked><span>Send a secure link for passport details<small>eAPIS needs passport data for every passenger on each leg.</small></span></label>':'<div class="dnote">TSA watchlist vetting runs under TFSSP before release. Name, date of birth and gender must match the ID.</div>');
  dialog({title:'Add a passenger',sub:d.route+' · '+d.client,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add passenger',cls:'cta sm',onClick:function(el){var n=one('[data-pn]',el).value.trim(),dob=one('[data-pd]',el).value,g=one('[data-pg]',el).value,er=one('[data-perr2]',el);
    if(n.split(/\s+/).length<2){er.textContent='Enter the full name, as on the ID.';return false;}if(!dob){er.textContent='Add the date of birth.';return false;}if(Date.parse(dob)>T0){er.textContent='The date of birth is in the future.';return false;}if(!g){er.textContent='Choose the gender shown on the ID.';return false;}
    var b=blk(id),list=one('[data-paxlist]',b),link=d.eapis&&one('[data-plink]',el)&&one('[data-plink]',el).checked;
    var badge=d.eapis?(link?'<span style="padding: 5px 12px; border-radius: 999px; background: var(--warnbg); color: var(--warn); font-size: 13px; font-weight: 600" data-pstate="1" data-sent="1">Link sent</span>':'<span style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap"><span data-pstate="1" style="padding: 5px 12px; border-radius: 999px; background: var(--alertbg); color: var(--alert); font-size: 13px; font-weight: 600">Passport missing</span><button class="cta-soft sm" data-reqpass="1">Request passport</button></span>')
      :'<span style="padding: 5px 12px; border-radius: 999px; background: var(--warnbg); color: var(--warn); font-size: 13px; font-weight: 600">Vetting pending</span>';
    list.appendChild(paxRow(n,d.eapis?(link?'Secure passport link sent just now':'No passport on file'):'Added just now · TSA vetting runs before release',badge));
    d.pax++;paxCount(b);
    toast(d.eapis?n+' added. '+(link?'Secure passport link sent.':'Request the passport when you’re ready.'):'Passenger added. TSA watchlist vetting submitted under TFSSP.');}}]});}
function paxCount(b){var list=one('[data-paxlist]',b),t=one('[data-paxtitle]',b),n=all('[data-prow]',list).length,w=all('[data-pstate]',list).length;if(!t)return;t.children[0].textContent='Passengers · '+n;
  var ws=t.children[1];if(w){if(!ws){ws=document.createElement('span');ws.style.color='var(--warn)';t.appendChild(ws);}ws.textContent=' · '+w+(w>1?' need':' needs')+' attention';}else if(ws)ws.remove();
  var tb=one('[data-dtab="pax"]',b);if(tb){var c=tb.lastElementChild;if(c&&c.tagName==='SPAN')c.textContent=w||n;}}
function reqPass(btn){var row=btn.closest('[data-prow]'),st=one('[data-pstate]',row);btn.textContent='Requested';btn.disabled=true;if(st){st.textContent='Link sent';st.style.background='var(--warnbg)';st.style.color='var(--warn)';st.dataset.sent='1';}
  var info=row.querySelector('div');var line=info&&info.children[1];if(line)line.textContent='Secure passport link sent just now · expires in 72 hours';var nm=info?info.children[0].firstChild.textContent.trim():'the passenger';toast('Secure passport link sent to '+nm+'.');}
function eapis(id){var b=blk(id),miss=all('[data-pstate]',b).map(function(s){return s.closest('[data-prow]').querySelector(':scope > div').children[0].firstChild.textContent.trim();});
  if(miss.length){var waiting=all('[data-pstate][data-sent]',b).length;
    dialog({title:'Can’t file eAPIS yet',sub:'Passport data is needed for every passenger on each leg.',body:'<div class="dwarn"><b>Missing passport data:</b><ul>'+miss.map(function(n){return '<li>'+esc(n)+'</li>';}).join('')+'</ul></div>'+(waiting?'<p style="margin:0;font-size:13.5px;color:var(--ink2)">Secure links are out. eAPIS can be filed once they’re completed.</p>':''),
      actions:[{label:'Close',cls:'cta-soft sm'}].concat(waiting<miss.length?[{label:'Send secure passport links',cls:'cta sm',onClick:function(){all('[data-reqpass]:not([disabled])',b).forEach(reqPass);}}]:[])});return;}
  dialog({title:'File eAPIS',sub:D[id].route,body:'<p style="margin:0">File the manifest with CBP, then record the filing in Compliance › eAPIS. The release check passes with it.</p><div class="dnote">Passport data is complete for every passenger on each leg.</div>',actions:[{label:'Close',cls:'cta-soft sm'},{label:'Open Compliance',cls:'cta sm',onClick:function(){soon('Compliance');}}]});}
function access(id){var foot=one('[data-paxlist]',blk(id));
  dialog({title:'Who can see passport data',sub:D[id].route,body:'<p style="margin:0">Passport data access follows each role (Settings › Team and roles). Per-trip grants are coming.</p><div class="dsum"><div><span>On this trip</span><b>Dispatch · Peter Lindgren</b></div><div><span>Visible until</span><b>7 days after the trip</b></div><div><span>Audit or inspection</span><b>Every view is written to the audit log</b></div></div>',
    actions:[{label:'Close',cls:'cta-soft sm'},{label:'Open Team and roles',cls:'cta sm',onClick:function(){soon('Settings');}}]});}
function sendUpdate(id){var d=D[id];
  dialog({title:'Send a flight update',sub:'To '+d.client+(d.channel==='ORBY app'?' · App and email':' · Email'),body:'<label class="dlab">Update<select class="dfield" data-ut><option>Departure confirmed</option><option>Time change</option><option>Aircraft change</option><option>Delay</option><option>General update</option></select></label><label class="dlab">Message<textarea class="dfield" data-um rows="4">'+esc(d.first+', a quick update on your '+d.route+' flight: ')+'</textarea></label><span class="derr" data-uerr></span>',
    actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Send update',cls:'cta sm',onClick:function(el){var t=one('[data-um]',el).value.trim(),k=one('[data-ut]',el).value;if(!t||/: ?$/.test(t)){one('[data-uerr]',el).textContent='Write the update first.';return false;}
      var b=blk(id),wrap=one('[data-updates]',b),no=one('[data-noupd]',b);if(no)no.style.display='none';var u=document.createElement('div');
      u.setAttribute('style','display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 16px 20px; border-radius: 20px; box-shadow: var(--raiseS); flex-wrap: wrap');
      u.innerHTML='<span style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap"><span style="padding: 4px 10px; border-radius: 999px; background: var(--okbg); color: var(--ok); font-size: 12.5px; font-weight: 600">'+esc(k)+'</span><span style="font-size: 14px">'+esc(t)+'</span></span><span style="font-size: 13px; color: var(--mute)">Sent just now</span>';
      if(wrap)wrap.appendChild(u);toast('Update sent to '+d.client+'.');}}]});
  }
function manualPrice(id){priceDialog(id,false);}
function recordWire(id){var d=D[id],w=d.wire||['the due date','the invoice'];
  var body='<p style="margin:0">'+esc(d.total)+' all-in is due '+esc(w[0])+'. The aircraft hold releases if it has not arrived. Wire instructions are on invoice '+esc(w[1])+'.</p>'
   +'<div class="dgrid"><label class="dlab">Amount received<input class="dfield" data-wa type="text" inputmode="decimal" value="'+(cents(d.total)/100).toFixed(2)+'"></label><label class="dlab">Date received<input class="dfield" data-wd type="date" value="2026-11-06"></label><label class="dlab full">Bank reference<input class="dfield" data-wr type="text" placeholder="From your bank statement"></label></div><span class="derr" data-werr></span>'
   +'<div class="dnote">Record it once it shows in your bank account. A client’s receipt isn’t enough on its own: ORBY finance checks receipts with the bank.</div>';
  dialog({title:'Record wire · '+d.route,sub:d.client+' · invoice '+w[1],body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Record wire',cls:'cta sm',onClick:function(el){var a=cents(one('[data-wa]',el).value),r=one('[data-wr]',el).value.trim(),er=one('[data-werr]',el);
    if(a!==cents(d.total)){er.textContent='The amount doesn’t match the invoice ('+d.total+'). Record the full wire once it arrives.';return false;}if(!r){er.textContent='Add the bank reference.';return false;}
    var s=snap(id);setStatus(id,'Confirmed');setNext(id,'ok','Paid · booking confirmed','Wire of '+d.total+' recorded just now (ref. '+r+'). Trip details go to the client.');
    toast('Wire recorded. '+d.route+' is confirmed.',{action:'Undo',onAction:function(){restore(id,s);}});}}]});}

/* new request */
var nseq=0;
function newRequest(){var body='<div class="dgrid"><label class="dlab full">Client<input class="dfield" data-nc type="text" placeholder="Person or company"></label>'
  +'<label class="dlab">From<input class="dfield" data-nfrom type="text" placeholder="TEB" maxlength="4" style="text-transform:uppercase"></label><label class="dlab">To<input class="dfield" data-nto type="text" placeholder="PBI" maxlength="4" style="text-transform:uppercase"></label>'
  +'<label class="dlab">Departure date<input class="dfield" data-nd type="date" min="2026-11-06"></label><label class="dlab">Time (UTC)<input class="dfield" data-nh type="time" value="14:00"></label>'
  +'<label class="dlab">Passengers<input class="dfield" data-np type="number" min="1" max="19" value="2"></label><label class="dlab">Came in by<select class="dfield" data-nch><option>Direct</option><option>Broker</option></select></label>'
  +'<label class="dopt full"><input type="checkbox" data-nr><span>Round trip<small>Add the return leg when you build the quote.</small></span></label></div><span class="derr" data-nerr></span>'
  +'<div class="dnote">For requests that reach you by phone or email. Requests from the ORBY app arrive here on their own.</div>';
  dialog({title:'New request',sub:'Log a trip request to quote it here.',body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add request',cls:'cta sm',onClick:function(el){
    var v=function(s){return one(s,el).value.trim();},er=one('[data-nerr]',el),c=v('[data-nc]'),f=v('[data-nfrom]').toUpperCase(),t=v('[data-nto]').toUpperCase(),dt=v('[data-nd]'),hh=v('[data-nh]'),px=+v('[data-np]'),ch=v('[data-nch]'),rt=one('[data-nr]',el).checked;
    if(!c){er.textContent='Add the client.';return false;}if(!/^[A-Z0-9]{3,4}$/.test(f)||!/^[A-Z0-9]{3,4}$/.test(t)){er.textContent='Use airport codes for From and To, for example TEB and PBI.';return false;}if(f===t){er.textContent='From and To must be different airports.';return false;}
    if(!dt){er.textContent='Choose the departure date.';return false;}if(!(px>=1&&px<=19)){er.textContent='Passengers must be between 1 and 19.';return false;}
    var dd=new Date(dt+'T'+(hh||'14:00')+':00Z'),ds=dd.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}),dl=dd.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
    var id='man-'+(++nseq),route=f+' → '+t+(rt?' → '+f:''),ref='Manual · '+ch;
    D[id]={first:c.split(' ')[0],client:c,channel:ch,route:route,title:route,ref:ref,status:'New',total:'',build:[],legs:[{r:f+' → '+t,m:px+' pax',dep:dl+' · '+(hh||'14:00')+' UTC',depL:'',arr:'',arrL:''}],tail:'',type:'',pax:px,eapis:false,contract:[],notes:[''],checks:[],manual:true,from:f,to:t,depISO:dd.toISOString(),round:rt};
    var tpl=one('.rqi');var it=tpl.cloneNode(true);it.dataset.id=id;it.classList.remove('sel');it.style.display='';delete it.dataset.gone;
    var rowsI=it.children;rowsI[0].firstElementChild.textContent=route;var chip=one('[data-rchip]',it);chip.textContent='New';chip.setAttribute('style',CHIP+CH['New']);
    rowsI[1].firstElementChild.textContent=c+' · '+ch;one('[data-rprice]',it).textContent='Needs a price';rowsI[2].firstElementChild.textContent=ds+' · '+(hh||'14:00')+' UTC';rowsI[2].lastElementChild.textContent=px+' pax'+(rt?' · 2 legs':'');
    (function(f){f.parentNode.insertBefore(it,f);})(one('.rqi'));
    var det=document.createElement('div');det.dataset.req=id;det.setAttribute('style','display: flex; flex-direction: column; gap: 24px');
    var fact=function(k,v,s){return '<div data-fk="'+esc(k)+'"><span style="font-size: 12.5px; font-weight: 600; color: var(--mute)">'+esc(k)+'</span><span style="font-size: 15.5px; font-weight: 600; line-height: 1.35">'+esc(v)+'</span><span style="font-size: 13px; color: var(--mute); line-height: 1.4">'+esc(s)+'</span></div>';};
    det.innerHTML='<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 13.5px; color: var(--mute)">'+esc(ref)+'</span><div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap"><h2 class="dh" style="margin: 0; font-size: 30px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.15">'+esc(route)+'</h2><span data-dchip="1" style="'+CHIP+CH['New']+'">New</span></div></div>'
      +'<div class="strip">'+fact('Departure',dl,(hh||'14:00')+' UTC at '+f)+fact('Passengers',String(px),'Names to follow')+fact('Client',c,ch)+fact('Route',route,rt?'Round trip':'One way')+fact('Booking mode','Quote','Needs a price')+'</div>'
      +'<div data-next="1" style="display:flex;flex-direction:column;gap:16px;padding:22px 24px;border-radius:24px;background:var(--accent-soft)"><div style="display: flex; align-items: flex-start; gap: 14px"><span data-nicon="1" style="flex:none;width:30px;height:30px;border-radius:999px;display:grid;place-items:center;font-size:14.5px;font-weight:700;background:var(--accent);color:#FFFFFF">⏱</span><div style="display: flex; flex-direction: column; gap: 5px; flex: 1; min-width: 0"><span style="font-size: 12.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mute)">Next step</span><span data-ntitle="1" style="font-size:16px;font-weight:600;line-height:1.4;color:var(--accent-text)">Logged just now · ready for your quote</span><span data-ntext="1" style="font-size: 13.5px; color: var(--ink2); line-height: 1.55">Choose the aircraft to run its readiness checks, then set the price and approve. Nothing is sent until you do.</span></div></div>'
      +'<div class="acts" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center"><span data-gotrip="1" style="display:none"></span></div></div>'+'<div data-mready="1" class="mready">'+readyHtml(id)+'</div>'
      +'<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 22px 24px; border-radius: 22px; box-shadow: var(--raiseS)"><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 12.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mute)">All-in total</span><span data-ptotal="1" style="font-size: 30px; font-weight: 600; letter-spacing: -0.03em">Not priced yet</span></div><span style="font-size: 13.5px; color: var(--mute); max-width: 380px; line-height: 1.55">Federal excise tax (7.5%) and segment fees are added to your charter price automatically.</span></div>';
    one('.rqdetail').appendChild(det);setStatus(id,'New');RQ.setTab('all');RQ.pick(id,{scroll:true});
    toast('Request added for '+c+'.');}}]});}

/* new requests: choose the aircraft and run its readiness checks */
var FLEETQ=[{"reg": "N555EX", "model": "Falcon 50", "seats": 9, "loc": "OPF", "base": "OPF", "rate": 5200, "st": "ready", "sx": "Ready", "miss": [], "until": null}, {"reg": "N50HV", "model": "Falcon 50", "seats": 9, "loc": "TEB", "base": "VNY", "rate": 5100, "st": "ready", "sx": "Ready", "miss": [], "until": null}, {"reg": "N10QR", "model": "Gulfstream G550", "seats": 14, "loc": "OPF", "base": "OPF", "rate": 11800, "st": "mel", "sx": "MEL deferral \u00b7 cabin PA inoperative, expires Sun, Nov 15", "miss": [], "until": null}, {"reg": "N88TL", "model": "Falcon 2000", "seats": 10, "loc": "LAX", "base": "SFO", "rate": 6900, "st": "ready", "sx": "Ready", "miss": [], "until": null}, {"reg": "N50OR", "model": "Global 6000", "seats": 13, "loc": "TEB", "base": "TEB", "rate": 13500, "st": "ready", "sx": "Ready", "miss": [], "until": null}, {"reg": "N110B", "model": "Challenger 350", "seats": 9, "loc": "VNY", "base": "VNY", "rate": 7600, "st": "ready", "sx": "Ready", "miss": [], "until": null}, {"reg": "N92VT", "model": "Challenger 604", "seats": 10, "loc": "DAL", "base": "DAL", "rate": 6600, "st": "grounded", "sx": "Grounded \u00b7 engine oil pressure fluctuation (ATA 79)", "miss": [], "until": null}, {"reg": "N415LJ", "model": "Learjet 75 Liberty", "seats": 6, "loc": "SFO", "base": "SFO", "rate": 4300, "st": "hold", "sx": "On hold \u00b7 owner request until Sun, Nov 8", "miss": [], "until": "2026-11-08T18:00:00Z"}, {"reg": "N27CJ", "model": "Citation CJ3+", "seats": 7, "loc": "TEB", "base": "TEB", "rate": 3900, "st": "ready", "sx": "Ready", "miss": ["D085 listing", "Conformity inspection"], "until": null}],TRIPQ=[{"reg": "N88TL", "s": "2026-11-05T01:55:00Z", "e": "2026-11-05T02:39:00Z", "r": "VNY \u2192 LAX", "ref": "ORB-24065-2"}, {"reg": "N555EX", "s": "2026-11-06T08:15:00Z", "e": "2026-11-06T11:00:00Z", "r": "OPF \u2192 TEB", "ref": "ORB-24123"}, {"reg": "N555EX", "s": "2026-11-06T13:30:00Z", "e": "2026-11-06T16:15:00Z", "r": "TEB \u2192 OPF", "ref": "ORB-24123-2"}, {"reg": "N50HV", "s": "2026-11-06T08:30:00Z", "e": "2026-11-06T14:20:00Z", "r": "TEB \u2192 VNY", "ref": "ORB-24118"}, {"reg": "N10QR", "s": "2026-11-06T11:15:00Z", "e": "2026-11-06T14:00:00Z", "r": "OPF \u2192 TEB", "ref": "ORB-24110"}, {"reg": "N10QR", "s": "2026-11-06T16:00:00Z", "e": "2026-11-06T18:45:00Z", "r": "TEB \u2192 OPF", "ref": "ORB-24110"}, {"reg": "N88TL", "s": "2026-11-06T14:40:00Z", "e": "2026-11-06T15:55:00Z", "r": "LAX \u2192 SFO", "ref": "ORB-24116"}, {"reg": "N50OR", "s": "2026-11-06T17:20:00Z", "e": "2026-11-06T20:15:00Z", "r": "TEB \u2192 MIA", "ref": "ORB-24104"}, {"reg": "N110B", "s": "2026-11-06T20:10:00Z", "e": "2026-11-06T21:00:00Z", "r": "VNY \u2192 LAS", "ref": "ORB-24122"}, {"reg": "N50OR", "s": "2026-11-07T15:00:00Z", "e": "2026-11-07T17:50:00Z", "r": "MIA \u2192 TEB", "ref": "ORB-24104-2"}, {"reg": "N88TL", "s": "2026-11-09T17:00:00Z", "e": "2026-11-09T22:10:00Z", "r": "SFO \u2192 HPN", "ref": "ORB-24105"}, {"reg": "N415LJ", "s": "2026-11-10T00:30:00Z", "e": "2026-11-10T01:40:00Z", "r": "SFO \u2192 LAS", "ref": "ORB-24112"}, {"reg": "N88TL", "s": "2026-11-10T15:00:00Z", "e": "2026-11-10T17:50:00Z", "r": "HPN \u2192 MIA", "ref": "ORB-24105"}, {"reg": "N88TL", "s": "2026-11-11T14:00:00Z", "e": "2026-11-11T19:40:00Z", "r": "MIA \u2192 SFO", "ref": "ORB-24105"}];
function fitOf(a,d){var dep=Date.parse(d.depISO),win=[dep-3*36e5,dep+(d.round?30:8)*36e5],C=[];
  var stOk=a.st==='ready'||a.st==='mel'||(a.st==='hold'&&a.until&&Date.parse(a.until)<win[0]);
  C.push(['Aircraft status',a.st==='ready'?'Ready. No open squawks or deferrals.':(a.st==='mel'?a.sx+'. Flyable under the MEL.':(stOk?'Hold ends before departure.':a.sx+'.')),stOk,1]);
  C.push(['Seats',a.seats+' seats for '+d.pax+' passenger'+(d.pax>1?'s':'')+'.',a.seats>=d.pax,1]);
  C.push(['Documents to sell',a.miss.length?'Missing: '+a.miss.join(', ')+'. Upload them in Fleet.':'D085, conformity and insurance on file.',!a.miss.length,1]);
  var clash=TRIPQ.filter(function(x){return x.reg===a.reg&&Date.parse(x.e)>win[0]&&Date.parse(x.s)<win[1];})[0];
  C.push(['Free on the date',clash?'Flying '+clash.r+(clash.ref?' ('+clash.ref+')':'')+' around then.':a.reg+' has nothing booked around '+d.legs[0].dep.split(' · ')[0]+'.',!clash,1]);
  C.push(['Position',a.loc===d.from?'At '+d.from+' now.':'At '+a.loc+' now. Positions '+a.loc+' → '+d.from+'; add the positioning leg to the price.',true,0]);
  C.push(['Crew','Assigned in Schedule after the client accepts. Duty limits are checked then.',true,0]);
  return {ok:C.every(function(c){return c[2]||!c[3];}),C:C};}
function chk(c){var ok=c[2],info=!c[3]&&ok;return '<div class="chk"><span style="flex: 0 0 auto; width: 26px; height: 26px; border-radius: 999px; display: grid; place-items: center; font-size: 13.5px; font-weight: 700; background: '+(ok?(info?'var(--accent-soft)':'var(--okbg)'):'var(--alertbg)')+'; color: '+(ok?(info?'var(--accent-text)':'var(--ok)'):'var(--alert)')+';">'+(ok?(info?'i':'✓'):'✕')+'</span><div style="display: flex; flex-direction: column; gap: 4px;"><span style="font-size: 14.5px; font-weight: 600;">'+esc(c[0])+'</span><span style="font-size: 13.5px; color: var(--mute); line-height: 1.55;">'+esc(c[1])+'</span></div></div>';}
function readyHtml(id){var d=D[id];
  if(!d||!d.tail)return '<div class="mrhd"><h3>Aircraft and readiness</h3></div><div class="mrempty"><span>No aircraft chosen yet. ORBY checks status, seats, documents, the schedule and position for each one.</span><button type="button" class="cta sm" data-pickac>Choose aircraft</button></div>';
  var a=FLEETQ.find(function(x){return x.reg===d.tail;}),f=fitOf(a,d),req=f.C.filter(function(c){return c[3];}),pass=req.filter(function(c){return c[2];}).length;
  return '<div class="mrhd"><h3>Aircraft and readiness</h3><span><b>'+pass+' of '+req.length+'</b> checks passed</span></div>'
   +'<div class="mrac"><span class="mrtail">'+esc(a.reg)+'</span><span class="mrm"><b>'+esc(a.model)+'</b><small>'+a.seats+' seats · at '+esc(a.loc)+' · '+money(a.rate*100).replace(/\.00$/,'')+' per hour</small></span><button type="button" class="cta-soft sm" data-pickac>Change</button></div>'
   +'<div style="display: flex; height: 8px; gap: 3px; border-radius: 999px; overflow: hidden;"><span class="bar" style="flex: '+pass+' 1 0%; background: var(--ok);"></span><span class="bar" style="flex: '+(req.length-pass)+' 1 0%; background: var(--alert);"></span></div>'
   +'<div style="padding: 0px 4px;">'+f.C.map(chk).join('')+'</div>';}
function pickAircraft(id){var d=D[id],sel=d.tail||'';
  var rows=FLEETQ.map(function(a){var f=fitOf(a,d),bad=f.C.filter(function(c){return !c[2];});
    return '<label class="mrpick'+(f.ok?'':' no')+'"><input type="radio" name="mrac" value="'+a.reg+'"'+(a.reg===sel?' checked':'')+(f.ok?'':' disabled')+'><span class="mrtail">'+a.reg+'</span><span class="mrm"><b>'+esc(a.model)+'</b><small>'+a.seats+' seats · at '+esc(a.loc)+(a.loc===d.from?'':' · positions to '+esc(d.from))+'</small>'
      +(bad.length?'<em>'+esc(bad.map(function(c){return c[0]==='Free on the date'?c[1].replace(/\.$/,''):c[0]+': '+c[1].split('.')[0];}).join(' · '))+'</em>':(a.st==='mel'?'<em class="w">'+esc(a.sx)+'</em>':''))+'</span>'+(f.ok?'<span class="fpill ok">Fits</span>':'<span class="fpill mute">Not available</span>')+'</label>';}).join('');
  var dl=dialog({wide:true,title:'Choose the aircraft',sub:d.route+' · '+d.legs[0].dep+' · '+d.pax+' pax',body:'<div class="mrlist" role="radiogroup" aria-label="Aircraft">'+rows+'</div><span class="derr" data-mrerr></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Use this aircraft',cls:'cta sm',onClick:function(el){var r=one('input[name="mrac"]:checked',el);if(!r){one('[data-mrerr]',el).textContent='Choose an aircraft that fits.';return false;}
     var a=FLEETQ.find(function(x){return x.reg===r.value;}),f=fitOf(a,d);d.tail=a.reg;d.type=a.model;d.checks=f.C.map(function(c){return [c[0],c[1],c[2]];});
     one('[data-mready]',blk(id)).innerHTML=readyHtml(id);var it=item(id);if(it){var c2=it.children[2];if(c2)c2.lastElementChild.textContent=d.pax+' pax · '+a.reg;}
     if(d.priced)setNext(id,'ok','Priced · ready to send','All-in '+d.total+' on '+a.reg+'. Review it, then approve. Nothing is sent until you do.');
     else setNext(id,'ok',a.reg+' chosen · set the price',a.model+' at '+money(a.rate*100).replace(/\.00$/,'')+' per hour'+(a.loc===d.from?'':', plus positioning '+a.loc+' → '+d.from)+'. Set the price, then approve.');
     toast(a.reg+' chosen. '+f.C.filter(function(c){return c[3];}).length+' readiness checks passed.');}}]});
  dl.el.classList.add('mrdlg');}
function manualPriceSet(id){var d=D[id];var ac=d.tail&&FLEETQ.find(function(x){return x.reg===d.tail;});var body=(ac?'<div class="dnote">'+esc(ac.reg+' · '+ac.model)+': '+money(ac.rate*100).replace(/\.00$/,'')+' per flight hour'+(ac.loc===d.from?'':'. Add positioning '+ac.loc+' → '+d.from+' to the price')+'.</div>':'')+'<label class="dlab">Charter price before tax<input class="dfield" data-pin type="text" inputmode="decimal" placeholder="e.g. 18,500"></label><span class="derr" data-perr></span><div class="dsum" data-psum></div><div class="dnote">Federal excise tax is 7.5% of the charter price, plus $5.30 per passenger segment (2026 rate).</div>';
  var seg=d.pax*(d.route.split('→').length-1)*530;
  var dl=dialog({title:'Set the price',sub:d.route+' · '+d.client,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save price',cls:'cta sm',onClick:function(el){var v=cents(one('[data-pin]',el).value);if(!(v>0)){one('[data-perr]',el).textContent='Enter a price above $0.';return false;}
    var fet=Math.round(v*0.075),tot=v+fet+seg;d.build=[['Charter price (subtotal)','',money(v),1],['Federal excise tax','7.5% of '+money(v),money(fet),0],['Domestic segment fees',(seg/530)+' passenger segments × $5.30 (2026 rate)',money(seg),0]];d.total=money(tot);d.priced=true;
    var b=blk(id);one('[data-ptotal]',b).textContent=money(tot);one('[data-rprice]',item(id)).textContent=money(tot);var bm=one('[data-fk="Booking mode"]',b);if(bm)bm.children[2].textContent='All-in '+money(tot);
    setNext(id,'ok','Priced · ready to send','All-in '+money(tot)+'. Review it, then approve. Nothing is sent until you do.');toast('Price saved: '+money(tot)+' all-in.');}}]});
  var inp=one('[data-pin]',dl.el),sum=one('[data-psum]',dl.el);function draw(){var v=cents(inp.value)||0,fet=Math.round(v*0.075);sum.innerHTML='<div><span>Charter price</span><b>'+money(v)+'</b></div><div><span>Federal excise tax · 7.5%</span><b>'+money(fet)+'</b></div><div><span>Segment fees</span><b>'+money(seg)+'</b></div><div class="tot"><span>All-in total</span><b>'+money(v+fet+seg)+'</b></div>';}inp.addEventListener('input',draw);draw();}
manualPrice=function(id){if(D[id].manual)manualPriceSet(id);else priceDialog(id,false);};

/* wiring */
var nb=one('[data-newreq]');if(nb)nb.addEventListener('click',newRequest);
one('.rqdetail').addEventListener('click',function(e){var host=e.target.closest('[data-req]');if(!host)return;var id=host.dataset.req,t;
  if((t=e.target.closest('[data-act]'))){var a=t.dataset.act;
    if(a==='approve-and-send-quote')approve(id);else if(a==='edit-price')manualPrice(id);else if(a==='decline')decline(id);else if(a==='reopen-request')reopen(id);
    else if(a==='draft-follow-up')followUp(id);else if(a==='extend-hold')extendHold(id);else if(a==='revise-price')priceDialog(id,true);
    else if(a==='record-wire')recordWire(id);else if(a==='open-in-schedule')soon('Schedule');else if(a==='flight-release')soon('Compliance');else if(a==='cancel-legs')cancelLegs(id);return;}
  if(e.target.closest('[data-pickac]')){pickAircraft(id);return;}if(e.target.closest('[data-pdf]')){preview(id,'quote');return;}
  if(e.target.closest('[data-agree]')){preview(id,'agreement');return;}
  if(e.target.closest('[data-addpax]')){addPax(id);return;}
  if((t=e.target.closest('[data-reqpass]'))){reqPass(t);return;}
  if(e.target.closest('[data-eapis]')){eapis(id);return;}
  if(e.target.closest('[data-access]')){e.preventDefault();access(id);return;}
  if(e.target.closest('[data-openconv]')){window.__orbyGo('messages#'+(D[id].conv||''));return;}
  if(e.target.closest('[data-sendupd]')){sendUpdate(id);return;}});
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

/* requests: the page title lives in the top bar */
(function(){
  var main=document.querySelector('main.main');if(!main||!/\/requests\//.test(location.pathname)||document.body.classList.contains('tbpage'))return;
  document.body.classList.add('tbpage');
  var top=document.querySelector('header.top');
  if(top&&!top.querySelector('.tbtitle')){var t=document.createElement('span');t.className='tbtitle';t.textContent='Requests';
    var ws=top.querySelector(':scope>[data-dc-tpl="10"]')||top.querySelector(':scope>a');if(ws&&ws.nextSibling)top.insertBefore(t,ws.nextSibling);else top.appendChild(t);}
  var mt=top&&top.querySelector('.mtitle');if(mt&&!mt.textContent.trim())mt.textContent='Requests';
  var nb=main.querySelector('[data-newreq]');if(nb)nb.setAttribute('aria-label','New request');
})();
/* rqm: native phone layout for the request detail (phones only; desktop markup untouched) */
(function(){
  if(!/\/requests\//.test(location.pathname)||window.__rqm)return;window.__rqm=1;
  var PH=matchMedia('(max-width:760px)'),AI={},OPEN={},busy=false;
  function vis(e){return !!(e&&e.getClientRects().length);}
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
  function cur(){var l=document.querySelectorAll('[data-req]');for(var i=0;i<l.length;i++)if(vis(l[i]))return l[i];return null;}
  var PLANE='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHEV='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var DOTS='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>';

  function hero(R){
    var head=R.firstElementChild;if(!head||head.classList.contains('rqm-hero'))return;
    head.classList.add('rqm-ohead');
    var h=R.querySelector(':scope>.rqm-hero');
    if(!h){h=document.createElement('div');h.className='rqm-hero';h.innerHTML='<div class="rqm-meta"></div><div class="rqm-route" aria-hidden="true"></div><div class="rqm-cities"></div>';R.insertBefore(h,head.nextSibling);}
    var chip=head.querySelector('[data-dchip]'),ref=head.querySelector(':scope>span'),h2=head.querySelector('h2');
    var key=txt(chip)+'|'+(chip&&chip.getAttribute('style'))+'|'+txt(ref);
    if(h.dataset.k!==key){h.dataset.k=key;var m=h.querySelector('.rqm-meta');m.innerHTML='';if(chip){var c=chip.cloneNode(true);c.removeAttribute('data-dchip');c.className='rqm-chip';m.appendChild(c);}var r=document.createElement('span');r.className='rqm-ref';r.textContent=txt(ref);m.appendChild(r);}
    var codes=[];[].forEach.call(R.querySelectorAll('[data-pane="trip"] .leg'),function(l){var t=txt(l.querySelector('span')).split(/\s*→\s*/);t.forEach(function(x,i){x=x.trim();if(!/^[A-Z0-9]{3,4}$/.test(x))return;if(i===0&&codes[codes.length-1]===x)return;codes.push(x);});});
    var ck=codes.join('-');
    if(h.dataset.c!==ck){h.dataset.c=ck;var ro=h.querySelector('.rqm-route');ro.innerHTML=codes.map(function(c){return '<b>'+c+'</b>';}).join('<i>'+PLANE+'</i>');ro.classList.toggle('many',codes.length>2);ro.hidden=!codes.length;}
    var cs=h.querySelector('.rqm-cities');if(cs.textContent!==txt(h2))cs.textContent=txt(h2);
  }

  function aiBox(R){
    var nx=R.querySelector('[data-next]');if(!nx)return;
    var id=R.getAttribute('data-req');
    [].forEach.call(nx.children,function(b){
      var f=b.firstElementChild;if(!f||!/AI draft/.test(txt(f)))return;
      b.classList.add('rqm-ai');
      if(!f.classList.contains('rqm-aih')){f.classList.add('rqm-aih');f.setAttribute('role','button');f.tabIndex=0;var ch=document.createElement('i');ch.className='rqm-chev';ch.innerHTML=CHEV;f.appendChild(ch);
        function tg(){AI[id]=!AI[id];b.classList.toggle('open',AI[id]);f.setAttribute('aria-expanded',AI[id]?'true':'false');}
        f.addEventListener('click',tg);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg();}});}
      b.classList.toggle('open',!!AI[id]);f.setAttribute('aria-expanded',AI[id]?'true':'false');
    });
  }

  /* long explanations: three lines, tap "More" to read the rest */
  function clamps(R){
    var c=[].slice.call(R.querySelectorAll('[data-ntext],[data-pane] span,[data-pane] p'));
    c.forEach(function(s){
      if(s.closest('.rqm-more,button,.rqm-ai')||(s.parentElement&&s.parentElement.closest('.rqm-clamp')))return;
      if(s.classList.contains('sc-interp')&&!s.hasAttribute('data-ntext')&&s.parentElement&&s.parentElement.children.length===1&&s.parentElement.tagName!=='DIV')return;
      if(!s.hasAttribute('data-ntext')){if(s.querySelector('span:not(.sc-interp),b,strong,div,button,a'))return;if(txt(s).length<170)return;}
      var id=R.getAttribute('data-req')+'|'+txt(s).slice(0,40);
      if(!s.classList.contains('rqm-clamp')){s.classList.add('rqm-clamp');}
      s.classList.toggle('open',!!OPEN[id]);
      var nb=s.nextElementSibling;
      if(!(nb&&nb.classList.contains('rqm-more'))){nb=document.createElement('button');nb.type='button';nb.className='rqm-more';s.parentNode.insertBefore(nb,s.nextSibling);
        nb.addEventListener('click',function(e){e.stopPropagation();OPEN[id]=!OPEN[id];s.classList.toggle('open',OPEN[id]);nb.textContent=OPEN[id]?'Show less':'More';});}
      var nt=OPEN[id]?'Show less':'More';if(nb.textContent!==nt)nb.textContent=nt;
      var hd=!OPEN[id]&&s.scrollHeight<=s.clientHeight+2;if(nb.hidden!==hd)nb.hidden=hd;
    });
  }

  /* sticky action bar */
  var bar=document.createElement('div');bar.className='rqm-bar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Request actions');bar.hidden=true;(document.querySelector('.orby')||document.body).appendChild(bar);
  function label(b){return txt(b);}
  function sheet(list,R){
    var wrap=document.createElement('div');wrap.className='rqm-sheet';var dlg;
    list.forEach(function(b){var r=document.createElement('button');r.type='button';r.className='rqm-srow'+(/danger/.test(b.className)?' danger':'');r.textContent=label(b);
      r.addEventListener('click',function(){if(dlg&&dlg.close)dlg.close();setTimeout(function(){b.click();},60);});wrap.appendChild(r);});
    var h=R.querySelector('h2');
    dlg=window.__orbyDialog&&window.__orbyDialog({title:'More actions',sub:txt(h),body:wrap,actions:[{label:'Cancel',cls:'cta-soft'}]});
    if(dlg&&dlg.el)dlg.el.classList.add('rqm-dlg');else{var d=document.querySelector('.dscrim:last-of-type .dlg');if(d)d.classList.add('rqm-dlg');}
  }
  function buildBar(R){
    var on=PH.matches&&document.body.classList.contains('mpush')&&R;
    var acts=on&&[].slice.call(R.querySelectorAll('[data-next] .acts [data-act]'));
    if(!acts||!acts.length){if(!bar.hidden)bar.hidden=true;if(document.body.classList.contains('rqm-baron'))document.body.classList.remove('rqm-baron');return;}
    var prim=acts.filter(function(b){return /(^|\s)cta(\s|$)/.test(b.className);})[0]||acts[0];
    var rest=acts.filter(function(b){return b!==prim;});
    var wide=innerWidth>=372,sec=wide?rest.filter(function(b){return !/danger/.test(b.className);})[0]:null;
    var more=rest.filter(function(b){return b!==sec;});
    var key=[R.getAttribute('data-req'),label(prim),sec?label(sec):'',more.map(label).join(','),acts.map(function(b){return b.disabled?1:0;}).join('')].join('|');
    if(bar.dataset.k!==key){bar.dataset.k=key;bar.innerHTML='';
      function mk(b,cls){var n=document.createElement('button');n.type='button';n.className=cls;n.textContent=label(b);n.disabled=!!b.disabled;n.addEventListener('click',function(){b.click();});return n;}
      bar.appendChild(mk(prim,'cta rqm-p'));
      if(sec)bar.appendChild(mk(sec,'cta-soft rqm-s'));
      if(more.length){var m=document.createElement('button');m.type='button';m.className='cta-soft rqm-m';m.setAttribute('aria-label','More actions');m.innerHTML=DOTS;m.addEventListener('click',function(){sheet(more,cur());});bar.appendChild(m);}
    }
    if(bar.hidden)bar.hidden=false;if(!document.body.classList.contains('rqm-baron'))document.body.classList.add('rqm-baron');
  }

  /* tabs: keep the chosen tab in view and start its content just under the tab strip */
  function tabs(R){
    var t=R.querySelector('.dtabs');if(!t||t.dataset.rqm)return;t.dataset.rqm=1;
    t.addEventListener('click',function(e){var b=e.target.closest('[data-dtab]');if(!b||!PH.matches)return;
      setTimeout(function(){var s=R.querySelector('.dtabs [aria-selected="true"]');if(s&&s.scrollIntoView)t.scrollTo({left:s.offsetLeft-t.clientWidth/2+s.clientWidth/2,behavior:'smooth'});
        var top=document.querySelector('header.top'),hb=top?top.getBoundingClientRect().bottom:0,r=t.getBoundingClientRect();
        if(r.top<=hb+2){var y=scrollY+t.parentNode.getBoundingClientRect().top-hb-4;scrollTo({top:y,behavior:'smooth'});}},30);});
  }

  function run(){
    if(busy)return;busy=true;
    try{
      if(document.body.classList.contains('rqm-ph')!==PH.matches)document.body.classList.toggle('rqm-ph',PH.matches);
      var R=cur();
      if(PH.matches&&R){hero(R);aiBox(R);clamps(R);tabs(R);}
      buildBar(R);
    }finally{setTimeout(function(){busy=false;},0);}
  }
  var q=0;function later(){if(q)return;q=requestAnimationFrame(function(){q=0;run();});}
  var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t===bar||bar.contains(t))continue;if(t.closest&&t.closest('.rqm-hero'))continue;later();return;}});
  function start(){run();mo.observe(document.querySelector('main.main')||document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style','class','hidden','disabled','aria-selected'],characterData:true});
    mo.observe(document.body,{attributes:true,attributeFilter:['class']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  PH.addEventListener&&PH.addEventListener('change',later);addEventListener('resize',later);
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
/* rqtabs: the stage tabs and search belong to the All requests list, since they only change that list */
(function(){
  if(!/\/requests\//.test(location.pathname)||window.__rqtabs)return;window.__rqtabs=1;
  var list=document.querySelector('section.rqlist'),tabs=document.querySelector('.rtabs'),srch=document.querySelector('input[aria-label="Search requests"]');
  if(!list||!tabs)return;var row=tabs.parentElement,lab=srch&&srch.closest('label');
  var head=list.firstElementChild,top=document.createElement('div');top.className='rqtop';
  list.insertBefore(top,head);top.appendChild(head);
  var tools=document.createElement('div');tools.className='rqtools';if(lab)tools.appendChild(lab);tools.appendChild(tabs);top.appendChild(tools);
  /* the request rows get their own scroll area below the search and tabs */
  var items=document.createElement('div');items.className='rqitems';while(top.nextSibling)items.appendChild(top.nextSibling);list.appendChild(items);
  if(row&&!row.children.length)row.classList.add('rqrow-empty');
  /* keep the chosen tab in view when the row scrolls sideways */
  tabs.addEventListener('click',function(e){var b=e.target.closest('[role="tab"]');if(!b)return;setTimeout(function(){var l=b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2;tabs.scrollTo({left:Math.max(0,l),behavior:'smooth'});},20);});
  /* arrow keys move between tabs */
  tabs.addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var l=[].slice.call(tabs.querySelectorAll('[role="tab"]')),i=l.indexOf(document.activeElement);if(i<0)return;var n=l[(i+(e.key==='ArrowRight'?1:-1)+l.length)%l.length];n.focus();n.click();e.preventDefault();});
})();
/* requests: a newly chosen request opens at the top of the detail panel */
(function(){var d=document;d.addEventListener('click',function(e){if(!e.target.closest('.rqi'))return;setTimeout(function(){var p=d.querySelector('.rqdetail');if(p&&p.scrollTop)p.scrollTo({top:0,behavior:'auto'});},0);},true);})();
/* tab bars that scroll sideways: fade the edge with more tabs, keep the chosen tab in view */
(function(){if(window.__tabfade)return;window.__tabfade=1;
  function upd(t){var o=t.scrollWidth>t.clientWidth+2;t.toggleAttribute('data-ovl',o&&t.scrollLeft>2);t.toggleAttribute('data-ovr',o&&t.scrollLeft<t.scrollWidth-t.clientWidth-2);}
  function all(){[].forEach.call(document.querySelectorAll('[role="tablist"],.bchips,.fchips,.satt'),function(t){if(!t.__tf){t.__tf=1;t.addEventListener('scroll',function(){upd(t);},{passive:true});}upd(t);var s=t.querySelector('[aria-selected="true"]');if(s&&t.scrollWidth>t.clientWidth+2&&!t.__tfs){t.__tfs=1;t.scrollLeft=Math.max(0,s.offsetLeft-(t.clientWidth-s.offsetWidth)/2);upd(t);}});}
  document.addEventListener('click',function(e){var b=e.target.closest('[role="tab"]'),t=b&&b.closest('[role="tablist"]');if(!t)return;setTimeout(function(){if(t.scrollWidth>t.clientWidth+2)t.scrollTo({left:Math.max(0,b.offsetLeft-(t.clientWidth-b.offsetWidth)/2),behavior:'smooth'});setTimeout(all,350);},30);});
  addEventListener('resize',all);new MutationObserver(function(){clearTimeout(all.t);all.t=setTimeout(all,120);}).observe(document.documentElement,{childList:true,subtree:true});setTimeout(all,300);})();
/* sidebar toggle lives in the top bar, before the logo, so the menu starts at the top of the sidebar */
(function(){if(window.__sbtgl)return;window.__sbtgl=1;function mv(){var b=document.querySelector('aside.panel>.tgl,aside.panel>[data-tgl]'),h=document.querySelector('header.top');if(!b||!h)return;b.classList.add('tgl-top');b.removeAttribute('style');b.title='Show or hide menu labels';h.insertBefore(b,h.firstElementChild);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mv);else mv();})();
/* requests tabs: a vertical mouse wheel slides the tab row sideways on desktop */
(function(){var t=document.querySelector('section.rqlist .rtabs');if(!t)return;t.addEventListener('wheel',function(e){if(t.scrollWidth<=t.clientWidth+2||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;var max=t.scrollWidth-t.clientWidth,n=Math.max(0,Math.min(max,t.scrollLeft+e.deltaY));if(n===t.scrollLeft)return;e.preventDefault();t.scrollLeft=n;},{passive:false});})();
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
