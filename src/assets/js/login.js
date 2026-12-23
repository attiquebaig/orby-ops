(function(){
const one=s=>document.querySelector(s);
const R=one('.orby'), form=one('[data-form]'), email=one('input[name=email]'), pw=one('input[name=password]');
const eye=one('[data-eye]'), sw=one('[data-remember]'), btn=one('[data-submit]'), tb=one('[data-theme]');
const IDLE=btn.innerHTML;
tb.addEventListener('click',()=>{const dk=R.classList.toggle('dark');tb.setAttribute('aria-label',dk?'Switch to light theme':'Switch to dark theme');R.style.setProperty('--accent-text',dk?'#B9A4D6':'#4f1e96');R.style.setProperty('--accent-soft',dk?'rgba(79,30,150,.22)':'rgba(79,30,150,.09)');});
eye.addEventListener('click',()=>{const show=pw.type==='password';pw.type=show?'text':'password';eye.setAttribute('aria-label',show?'Hide password':'Show password');eye.querySelector('path').setAttribute('d',show?'M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.3 2 12 2 12s3.6 7 10 7a9.9 9.9 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2':'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z');});
sw.addEventListener('click',()=>{const on=sw.getAttribute('aria-checked')!=='true';sw.setAttribute('aria-checked',on);sw.querySelector('.sw').classList.toggle('on',on);});

let err=null;
function showErr(msg,field,info){clearErr();err=document.createElement('p');err.id='err';err.setAttribute('role','alert');
 err.style.cssText='margin:0;padding:12px 16px;border-radius:14px;font-size:13.5px;font-weight:500;'+(info?'background:var(--accent-soft);color:var(--accent-text)':'background:var(--alertbg);color:var(--alert)');
 err.textContent=msg;btn.parentNode.insertBefore(err,btn);if(field){one('[data-fld="'+field+'"]').classList.add('bad');(field==='email'?email:pw).focus();}}
function clearErr(){if(err){err.remove();err=null;}document.querySelectorAll('.fld.bad').forEach(f=>f.classList.remove('bad'));}
email.addEventListener('input',clearErr);pw.addEventListener('input',clearErr);
let busy=false;
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){showErr('Enter a valid work email, for example you@company.com.','email');return;}
 if(!pw.value){showErr('Enter your password.','pw');return;}
 clearErr();busy=true;btn.innerHTML='<span class="spin" aria-hidden="true"></span>Signing in…';btn.setAttribute('aria-busy','true');
 setTimeout(()=>{btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Signed in · opening Overview';
  setTimeout(()=>{window.location.href='overview/index.html';},700);},1300);});
})();

(function(){
var g=document.querySelector('[data-globe]'); if(g) (function(svg){
  if(!svg||svg.__orby) return function(){}; svg.__orby=1;
  var arcs=[].slice.call(svg.querySelectorAll('[data-route]')),jets=[].slice.call(svg.querySelectorAll('[data-mjet]'));
  var apt=function(c){return svg.querySelector('[data-apt="'+c+'"]');};
  var L=arcs.map(function(a){a.style.strokeDasharray='3 5';a.style.opacity=0;return a.getTotalLength();});
  var SHOW=.7,FLY=3.8,HOLD=.5,FADE=1.2,CYCLE=SHOW+FLY+HOLD+FADE,GAP=2.1,N=arcs.length,PERIOD=N*GAP,MAX=.85;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){arcs.forEach(function(a){a.style.opacity=.45;});return function(){svg.__orby=0;};}
  var t0=null,raf=0,pinged={};
  function ping(c,key){if(pinged[key])return;pinged[key]=1;var g=apt(c);if(!g)return;g.classList.remove('ping');void g.getBBox();g.classList.add('ping');}
  function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}
  function frame(now){raf=requestAnimationFrame(frame);if(!svg.getClientRects().length)return;if(t0===null)t0=now;var t=(now-t0)/1000;
    arcs.forEach(function(a,i){var l=L[i],j=jets[i],loc=((t-i*GAP)%PERIOD+PERIOD)%PERIOD,cyc=Math.floor((t-i*GAP)/PERIOD);
      if(t<i*GAP||loc>CYCLE){a.style.opacity=0;j.setAttribute('opacity',0);return;}
      a.style.strokeDashoffset=(-t*7).toFixed(1);
      if(loc<SHOW){a.style.opacity=(MAX*loc/SHOW).toFixed(2);j.setAttribute('opacity',0);return;}
      if(loc<SHOW+FLY){a.style.opacity=MAX;var f=ease((loc-SHOW)/FLY),p=a.getPointAtLength(l*f),p0=a.getPointAtLength(Math.max(0,l*f-1.5)),q=a.getPointAtLength(Math.min(l,l*f+1.5));
        var ang=Math.atan2(q.y-p0.y,q.x-p0.x)*180/Math.PI;j.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+ang.toFixed(1)+')');
        j.setAttribute('opacity',Math.min(1,(loc-SHOW)/.3,(SHOW+FLY-loc)/.25).toFixed(2));if(f>.96)ping(a.dataset.to,i+'t'+cyc);return;}
      j.setAttribute('opacity',0);
      if(loc<SHOW+FLY+HOLD){a.style.opacity=MAX;return;}
      a.style.opacity=(MAX*(1-(loc-SHOW-FLY-HOLD)/FADE)).toFixed(2);});}
  raf=requestAnimationFrame(frame);
  return function(){cancelAnimationFrame(raf);svg.__orby=0;};
})(g);
var views={}; [].forEach.call(document.querySelectorAll('[data-view]'),function(v){views[v.getAttribute('data-view')]=v;});
function show(n,focus){for(var k in views){views[k].hidden=(k!==n);views[k].classList.toggle('show',k===n);} if(focus!==false){var h=views[n]&&views[n].querySelector('h2'); if(h) setTimeout(function(){h.focus();},30);} window.scrollTo({top:0,behavior:'smooth'});}
window.__orbyShow=show;
for(var k in views){views[k].hidden=(k!=='signin');views[k].classList.toggle('show',k==='signin');}
[].forEach.call(document.querySelectorAll('[data-back]'),function(b){b.addEventListener('click',function(){show('signin');});});
var af=document.querySelector('[data-aform]'); if(!af) return;
var sub=af.querySelector('[data-asubmit]'),ae=af.querySelector('[data-aerr]');
if(ae) ae.remove(); ae=null;
function clear(){if(ae){ae.remove();ae=null;} [].forEach.call(af.querySelectorAll('.fld.bad'),function(f){f.classList.remove('bad');});}
function err(msg,name){clear();ae=document.createElement('p');ae.className='full';ae.setAttribute('role','alert');
  ae.style.cssText='margin:0;padding:12px 16px;border-radius:14px;background:var(--alertbg);color:var(--alert);font-size:13.5px;font-weight:500';
  ae.textContent=msg;af.insertBefore(ae,sub);var f=af.querySelector('[data-afld="'+name+'"]');if(f){f.classList.add('bad');var i=f.querySelector('input,select');if(i)i.focus();}}
[].forEach.call(af.querySelectorAll('input,select'),function(i){i.addEventListener('input',clear);i.addEventListener('change',clear);});
af.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return (af.elements[n].value||'').trim();};
  var need=[['company','Add your company name.'],['cert','Add your Part 135 certificate number.'],['fleet','Choose your fleet size.'],['name','Add your name.'],['role','Choose your role.']];
  for(var i=0;i<need.length;i++){if(!v(need[i][0])){err(need[i][1],need[i][0]);return;}}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('aemail'))){err('Enter a valid work email, for example you@company.com.','aemail');return;}
  clear();show('done');});
})();

(function(){
var root=document.querySelector('[data-view="setup"]'); if(!root) return;
var steps=[].slice.call(root.querySelectorAll('[data-step]')),segs=[].slice.call(root.querySelectorAll('[data-seg]')),stepOf=root.querySelector('[data-stepof]');
var lps=[].slice.call(document.querySelectorAll('[data-lp]'));
var st={i:0,owner:'',fleet:[],plan:'monthly',invited:0,upl:{}};
function lp(n){lps.forEach(function(x){var on=x.getAttribute('data-lp')===n;x.hidden=!on;x.classList.toggle('show',on);});}
function go(i,focus){st.i=i;steps.forEach(function(f,k){f.hidden=k!==i;});segs.forEach(function(s,k){s.className=k<i?'done':(k===i?'on':'');});if(stepOf)stepOf.textContent='Step '+(i+1)+' of 6';
  clearErr();if(focus!==false){var h=steps[i].querySelector('h2');if(h)setTimeout(function(){h.focus();},30);}}
function err(f,msg,name){var p=f.querySelector('[data-serr]');if(p){p.textContent=msg;p.hidden=false;}var fl=name&&f.querySelector('[data-sfld="'+name+'"]');if(fl){fl.classList.add('bad');var i=fl.querySelector('input,select');if(i)i.focus();}}
function clearErr(){steps.forEach(function(f){var p=f.querySelector('[data-serr]');if(p)p.hidden=true;[].forEach.call(f.querySelectorAll('.fld.bad'),function(x){x.classList.remove('bad');});});}
root.addEventListener('input',clearErr);
var RULES={0:[['fullname','Add your full name.'],['semail','Enter your work email.'],['mobile','Add a mobile number for critical alerts.'],['title','Add your job title.'],['spw','Choose a password.']],
           1:[['company','Add your legal company name.'],['cert','Add your Part 135 certificate number.'],['base','Add your main base.'],['billing','Add a billing email.']]};
var EM=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function done(){lp('setup');window.__orbyShow('done');}
function summary(){var d=document.querySelector('[data-view="done"]');if(!d)return;
  var w=d.querySelector('[data-wname]');if(w)w.textContent=st.owner?', '+st.owner:'';
  var n=Object.keys(st.upl).length;
  var set=function(k,v){var b=d.querySelector('[data-sum="'+k+'"]');if(b)b.textContent=v;};
  set('fleet',st.fleet.length?st.fleet.length+' aircraft · '+st.fleet.join(', '):'No aircraft yet');
  set('plan',(st.plan==='annual'?'Annual prepay':'Monthly')+' · starts with your agreement');
  set('team',st.invited?st.invited+' invited':'Just you for now');
  set('cert',n===3?'In review · usually 2 business days':(n?'In review · '+(3-n)+' document'+(3-n>1?'s':'')+' still to add':'Not submitted yet'));}
steps.forEach(function(f,i){
  f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return f.elements[n]?(f.elements[n].value||'').trim():'';};
    var r=RULES[i]||[];for(var k=0;k<r.length;k++){if(!v(r[k][0])){err(f,r[k][1],r[k][0]);return;}}
    if(i===0){if(!EM.test(v('semail'))){err(f,'Enter a valid work email, for example you@company.com.','semail');return;}if(v('spw').length<12){err(f,'Use at least 12 characters for your password.','spw');return;}st.owner=v('fullname').split(' ')[0];}
    if(i===1&&!EM.test(v('billing'))){err(f,'Enter a valid billing email.','billing');return;}
    if(i===2&&!st.fleet.length){err(f,'Add at least one aircraft.','tail');return;}
    if(i===4){var rows=[].slice.call(f.querySelectorAll('[data-irow]')),n=0;for(var j=0;j<rows.length;j++){var em=rows[j].querySelector('input').value.trim(),ro=rows[j].querySelector('select').value;if(!em&&!ro)continue;if(!EM.test(em)){err(f,'Check the email for each person you invite.');return;}if(!ro){err(f,'Choose a role for each person you invite.');return;}n++;}st.invited=n;}
    if(i>=5){summary();done();return;}go(i+1);});
  var pv=f.querySelector('[data-prev]');if(pv)pv.addEventListener('click',function(){go(Math.max(0,i-1));});
  var sk=f.querySelector('[data-skip]');if(sk)sk.addEventListener('click',function(){if(i===4)st.invited=0;if(i>=5){summary();done();}else go(i+1);});
});
// fleet
var tail=root.querySelector('[data-tail]'),list=root.querySelector('[data-tails]'),empty=root.querySelector('[data-tempty]');
function drawTails(){[].forEach.call(list.querySelectorAll('.tchip'),function(c){c.remove();});
  st.fleet.forEach(function(r){var c=document.createElement('span');c.className='tchip';c.textContent=r;var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Remove '+r);
    b.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    b.addEventListener('click',function(){st.fleet=st.fleet.filter(function(x){return x!==r;});drawTails();tail.focus();});c.appendChild(b);list.insertBefore(c,empty);});}
function addTail(){var r=tail.value.trim().toUpperCase();if(!r)return;var f=steps[2];if(!/^[A-Z0-9-]{2,8}$/.test(r)){err(f,'Enter a tail number, for example N555EX.','tail');return;}
  if(st.fleet.indexOf(r)>-1){err(f,r+' is already on your list.','tail');return;}st.fleet.push(r);tail.value='';clearErr();drawTails();tail.focus();}
if(tail){root.querySelector('[data-addtail]').addEventListener('click',addTail);tail.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addTail();}});drawTails();}
// plan
[].forEach.call(root.querySelectorAll('input[name=plan]'),function(r){r.addEventListener('change',function(){st.plan=r.value;});});
// invites
var addInv=root.querySelector('[data-addinv]'),inv=root.querySelector('[data-invites]');
if(addInv)addInv.addEventListener('click',function(){var rows=inv.querySelectorAll('[data-irow]');if(rows.length>=6)return;var c=rows[0].cloneNode(true);c.querySelector('input').value='';c.querySelector('select').value='';inv.appendChild(c);c.querySelector('input').focus();if(rows.length+1>=6)addInv.hidden=true;});
// verification uploads (simulated)
[].forEach.call(root.querySelectorAll('[data-ubtn]'),function(b){b.addEventListener('click',function(){st.upl[b.getAttribute('data-ubtn')]=1;b.classList.add('ok');b.querySelector('span').textContent=b.getAttribute('data-ubtn')==='ops'?'Imported':'Added';b.querySelector('svg').innerHTML='<path d="M5 12.5l4.5 4.5L19 7.5"/>';});});
// entry points
[].forEach.call(document.querySelectorAll('[data-setup]'),function(b){b.addEventListener('click',function(){lp('setup');window.__orbyShow('setup',false);go(0);});});
[].forEach.call(document.querySelectorAll('[data-view="setup"] [data-back]'),function(b){b.addEventListener('click',function(){lp('signin');});});
lp('signin');go(0,false);
})();

/* shared: remember theme across pages, Escape closes the expanded menu */
(function(){var H=document.documentElement;try{var R=document.querySelector('.orby'),tb=document.querySelector('[data-theme]')||document.querySelector('button[aria-label^="Switch to"]'),saved=null;
saved=null;
if(R&&tb){if(saved==='dark'&&!R.classList.contains('dark'))tb.click();
tb.addEventListener('click',function(){try{localStorage.setItem('orby-theme',R.classList.contains('dark')?'dark':'light')}catch(e){}});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&R&&R.classList.contains('open')){var t=document.querySelector('.tgl');if(t){t.click();t.focus();}}});
}finally{H.classList.remove('pre-dark');}})();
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

/* sign-in: forgot password · email, 6-digit code, new password */
(function(){
var V=document.querySelector('[data-view="reset"]');if(!V||!window.__orbyShow)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var F=all('[data-rs]',V),segs=all('[data-rseg]',V),stepOf=one('[data-rstep]',V),st={i:0,email:'',cool:0,timer:null};
var EM=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function go(i){st.i=i;F.forEach(function(f,k){f.hidden=k!==i;});segs.forEach(function(s,k){s.className=k<i?'done':(k===i?'on':'');});stepOf.textContent='Step '+(i+1)+' of 3';clear();var h=one('h2',F[i]);if(h)setTimeout(function(){h.focus();},30);}
function err(msg,fld){var f=F[st.i],p=one('[data-rerr]',f);p.textContent=msg;p.hidden=false;if(fld){var x=one('[data-rfld="'+fld+'"]',f);x.classList.add('bad');var i=one('input',x);if(i)i.focus();}}
function clear(){all('[data-rerr]',V).forEach(function(p){p.hidden=true;p.textContent='';});all('.fld.bad',V).forEach(function(f){f.classList.remove('bad');});}
function cooldown(){var b=one('[data-rresend]',V);st.cool=30;clearInterval(st.timer);b.disabled=true;b.textContent='send a new code in 30 s';
  st.timer=setInterval(function(){st.cool--;if(st.cool<=0){clearInterval(st.timer);b.disabled=false;b.textContent='send a new code';}else b.textContent='send a new code in '+st.cool+' s';},1000);}
function rules(){var v=one('[data-rpw1]',V).value,R={len:v.length>=10,mix:/[a-z]/i.test(v)&&/\d/.test(v),mail:!!v&&v.toLowerCase().indexOf(st.email.split('@')[0].toLowerCase())<0};
  all('[data-rr]',V).forEach(function(li){li.classList.toggle('ok',!!R[li.dataset.rr]);});return R.len&&R.mix&&R.mail;}
one('[data-forgot]')&&one('[data-forgot]').addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();var em=one('input[name="email"]');st.email='';one('[data-remail]',V).value=em&&EM.test(em.value.trim())?em.value.trim():'';
  F.forEach(function(f){if(f.dataset.rs!=='0')all('input',f).forEach(function(i){i.value='';});});rules();window.__orbyShow('reset');go(0);},true);
F[0].addEventListener('submit',function(e){e.preventDefault();var v=one('[data-remail]',V).value.trim();if(!EM.test(v))return err('Enter the work email you sign in with.','email');
  st.email=v;one('[data-rto]',V).textContent=v;go(1);cooldown();});
one('[data-rcode]',V).addEventListener('input',function(e){var d=e.target.value.replace(/\D/g,'').slice(0,6);e.target.value=d.length>3?d.slice(0,3)+' '+d.slice(3):d;clear();});
F[1].addEventListener('submit',function(e){e.preventDefault();var d=one('[data-rcode]',V).value.replace(/\D/g,'');if(d.length!==6)return err('Enter the 6 digits from the email.','code');
  if(d==='000000')return err('That code doesn’t match. Check the latest email, or send a new code.','code');go(2);});
one('[data-rresend]',V).addEventListener('click',function(){cooldown();var p=one('[data-rerr]',F[1]);p.hidden=false;p.classList.add('info');p.textContent='A new code is on its way to '+st.email+'. The earlier one stops working.';setTimeout(function(){p.classList.remove('info');},4000);});
one('[data-rpw1]',V).addEventListener('input',function(){rules();clear();});
one('[data-reye]',V).addEventListener('click',function(){var a=one('[data-rpw1]',V),b=one('[data-rpw2]',V),show=a.type==='password';a.type=b.type=show?'text':'password';this.setAttribute('aria-label',show?'Hide password':'Show password');});
F[2].addEventListener('submit',function(e){e.preventDefault();var a=one('[data-rpw1]',V).value,b=one('[data-rpw2]',V).value;
  if(!rules())return err('Choose a password that meets all three rules.','pw1');if(a!==b)return err('The two passwords don’t match.','pw2');
  clearInterval(st.timer);window.__orbyShow('signin');var em=one('input[name="email"]'),pw=one('input[name="password"]');if(em)em.value=st.email;if(pw){pw.value='';setTimeout(function(){pw.focus();},60);}
  var sb=one('[data-submit]'),old=one('[data-rdone]');if(old)old.remove();var n=document.createElement('p');n.setAttribute('data-rdone','');n.setAttribute('role','status');n.className='rdone';n.textContent='Password changed. Sign in with your new password. Your other sessions were signed out.';sb.parentNode.insertBefore(n,sb);
  setTimeout(function(){n.remove();},9000);});
})();
