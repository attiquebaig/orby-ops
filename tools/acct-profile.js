/* ---------- profile page ---------- */
if(PG==='profile')(function(){
var ws=one('[data-mws]',root);
var BASES=[['OPF','OPF · Miami-Opa Locka'],['TEB','TEB · Teterboro'],['LAX','LAX · Los Angeles'],['DAL','DAL · Dallas Love']];
var TZ=[['America/New_York','America/New_York (ET)'],['America/Chicago','America/Chicago (CT)'],['America/Denver','America/Denver (MT)'],['America/Los_Angeles','America/Los_Angeles (PT)'],['UTC','UTC']];
var NOTE=[['req','New requests and quotes',0,{e:1,s:0,p:1}],['rel','Release blocked or duty conflict',1],['aog','Aircraft grounded (AOG)',1],['exp','Expiring checks and TSA holds',1],['pay','Payments, wires and chargebacks',0,{e:1,s:0,p:1}],['doc','Document and medical expiries',0,{e:1,s:0,p:0}],['wk','Weekly fleet summary',0,{e:1,s:0,p:0}]];
var CH=[['e','Email'],['s','SMS'],['p','Push']];
var DATEF=[['d1','Fri, Nov 6, 2026'],['d2','6 Nov 2026'],['d3','11/06/2026'],['d4','2026-11-06']];
var LAND=[['overview','Overview'],['requests','Requests'],['messages','Messages'],['schedule','Schedule'],['fleet','Fleet'],['crew','Crew'],['compliance','Compliance'],['finance','Finance']];
var TABBAR=[['ops','Operations','Operations pins Schedule and Release one tap away.'],['sales','Sales','Sales pins Requests and Messages one tap away.'],['money','Finance','Finance pins Finance and Wallet one tap away.']];
var clone=function(o){return JSON.parse(JSON.stringify(o));},same=function(a,b){return JSON.stringify(a)===JSON.stringify(b);};
function themeNow(){var v=null;try{v=sessionStorage.getItem('orby-theme-tab')||localStorage.getItem('orby-theme-pref');}catch(e){}return v==='dark'||v==='system'?v:'light';}
var T0=themeNow();
function cur(){var me=ME();var n={};NOTE.forEach(function(r){n[r[0]]=r[2]?{e:1,s:1,p:1}:clone(r[3]);});
  return {p:{name:me.name,email:me.email,mobile:me.mobile||'',base:me.base||'OPF',tz:A.prof.tz||'America/New_York'},n:A.notif||n,q:A.quiet||{on:true,from:'22:00',to:'06:00'},
   x:A.prefs||{theme:T0,times:'utc',date:'d1',wt:'lb',land:'overview',tab:'ops',compact:false}};}
var D=cur();
function hero(){var me=ME();
  return '<div class="axhero"><span class="axav xl" aria-hidden="true">'+esc(initials(D.p.name||me.name))+'</span><div class="axhid"><h2>'+esc(D.p.name||me.name)+'</h2><p>'+esc(RN[me.role])+' · Example Air Charter</p><div class="axhp">'
   +(me.tfa?pill('2-step on','ok'):'<button type="button" class="fpill warn axpbtn" data-jump="security">2-step off · turn it on</button>')+pill('Base '+(D.p.base||'OPF'),'mute')+pill('Last sign-in '+when(me.last),'mute')+'</div></div>'
   +'<div class="axhact"><button class="cta-soft sm" data-goteam>'+ic('users',15)+'<span>Team and roles</span></button><button class="cta-soft sm axbad" data-signout2>'+ic('out',15)+'<span>Sign out</span></button></div></div>';}
function profHtml(){var me=ME(),P=perms()[me.role]||[];
  return '<div class="bhd"><div><h2>Your details</h2><p>How the team, crew and clients see you. Your role is set in Team and roles.</p></div></div>'
   +'<div class="axform">'+fld('Full name',inp('p.name',D.p.name,'',' autocomplete="name"'),'',1)
   +fld('Role','<span class="dfield axro">'+esc(RN[me.role])+'</span>','Set in Settings › <a href="#" data-goteam>Team and roles</a>')
   +fld('Work email',inp('p.email',D.p.email,'',' type="email" autocomplete="email"'),'You sign in with it, and ORBY sends your alerts there.',1)
   +fld('Mobile',inp('p.mobile',D.p.mobile,'+1 305 555 0100',' type="tel" autocomplete="tel"'),'For SMS and voice alerts. Include the country code.')
   +fld('Home base',sel('p.base',D.p.base,BASES))+fld('Time zone',sel('p.tz',D.p.tz,TZ),'Used for quiet hours and your daily summary.')+'</div>'
   +'<h3 class="axh3">Your permissions</h3><div class="axperm">'+'<div><span>Role</span><b>'+esc(RN[me.role])+'</b></div>'
   +CAPS.map(function(c){var y=P.indexOf(c[0])>-1;return '<div><span>'+esc(c[1])+'</span><b class="'+(y?'ok':'no')+'">'+(y?ic('check',13,2.6)+'Yes':'No')+'</b></div>';}).join('')+'</div>'
   +'<p class="axfoot">Roles are set by the account owner in Settings → <a href="#" data-goteam="roles">Team and roles</a>.</p>';}
function notifHtml(){var rows=NOTE.map(function(r){var crit=r[2],v=D.n[r[0]];return '<div class="axnr" role="row"><span class="axnl"><b>'+esc(r[1])+'</b>'+(crit?'<em class="axcrit">Critical</em>':'')+'</span>'
   +CH.map(function(c){return '<span class="axnc" data-l="'+c[1]+'"><input type="checkbox" class="axchk" data-n="'+r[0]+'" data-c="'+c[0]+'"'+(crit||v[c[0]]?' checked':'')+(crit?' disabled':'')+' aria-label="'+esc(r[1]+' by '+c[1])+'"></span>';}).join('')+'</div>';}).join('');
  return '<div class="bhd"><div><h2>Send me</h2><p>Choose how each kind of update reaches you.</p></div></div>'
   +'<div class="axnt" role="table"><div class="axnh" role="row"><span></span>'+CH.map(function(c){return '<span>'+c[1]+'</span>';}).join('')+'</div>'+rows+'</div>'
   +'<p class="axfoot">Critical alerts always reach you on every channel and stay on screen until the problem is resolved.</p>'
   +'<div class="axrowcard"><span><b>Quiet hours</b><small>'+(D.q.on?esc(D.q.from)+' to '+esc(D.q.to)+' '+tzShort()+'. Critical alerts still come through.':'Off. Every alert comes through at any hour.')+'</small></span>'+tog(D.q.on,'data-quiet','Quiet hours')+'</div>'
   +(D.q.on?'<div class="dgrid axqh">'+fld('From','<input class="dfield" type="time" data-f="q.from" value="'+esc(D.q.from)+'">')+fld('To','<input class="dfield" type="time" data-f="q.to" value="'+esc(D.q.to)+'">')+'</div>':'');}
var tzShort=function(){return {'America/New_York':'ET','America/Chicago':'CT','America/Denver':'MT','America/Los_Angeles':'PT','UTC':'UTC'}[D.p.tz]||'';};
function secHtml(){var me=ME(),t=A.tfaSince;
  return '<div class="bhd"><div><h2>Security</h2><p>Keep your ORBY Ops account safe.</p></div></div>'
   +'<div class="axsec'+(me.tfa?' on':'')+'"><span class="axsi">'+ic(me.tfa?'shield':'lock',20)+'</span><span class="axst"><b>Two-step verification</b><small>'+(me.tfa?'On · a code from your authenticator app'+(t?' since '+esc(dlong(t)):'')+'.':'Off · sign-in asks only for your password')+'</small></span>'
   +(me.tfa?'<span class="axsb"><button class="cta-soft sm" data-tfacodes>New recovery codes</button><button class="cta-soft sm axbad" data-tfaoff>Turn off</button></span>':'<button class="cta sm" data-tfaon>Turn on</button>')+'</div>'
   +'<h3 class="axh3">Password</h3><p class="axp">To change it, sign out and use “Forgot password?” on the sign-in page; a code is emailed to you.</p>';}
function prefHtml(){var tb=TABBAR.find(function(x){return x[0]===D.x.tab;})||TABBAR[0];
  return '<div class="bhd"><div><h2>Preferences</h2><p>How ORBY Ops looks and reads for you on this account.</p></div></div>'
   +'<div class="axform">'+fld('Theme','<div class="kseg axseg" role="radiogroup" aria-label="Theme">'+[['system','System'],['light','Light'],['dark','Dark']].map(function(o){return '<button type="button" role="radio" data-theme2="'+o[0]+'" aria-checked="'+(D.x.theme===o[0])+'" aria-selected="'+(D.x.theme===o[0])+'">'+o[1]+'</button>';}).join('')+'</div>','','','full')
   +fld('Times shown in',sel('x.times',D.x.times,[['utc','UTC'],['local','Local time at each airport'],['mine','My time zone ('+tzShort()+')']]),'Duty, release and the 135.267 look-back are always counted in UTC.')
   +fld('Date format',sel('x.date',D.x.date,DATEF))+fld('Weight',sel('x.wt',D.x.wt,[['lb','lb'],['kg','kg']]),'For manifests, fuel and weight and balance.')
   +fld('Landing page',sel('x.land',D.x.land,LAND),'Where you start after signing in.')
   +fld('Phone tab bar',sel('x.tab',D.x.tab,TABBAR.map(function(t){return [t[0],t[1]];})),'<span data-tabhint>'+esc(tb[2])+'</span>')+'</div>'
   +'<div class="axrowcard"><span><b>Compact tables</b><small>Tighter rows on the fleet, crew and finance tables.</small></span>'+tog(D.x.compact,'data-compact','Compact tables')+'</div>';}

function shell(){ws.innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="prof"></section><section class="bcard rv" data-sec="notif"></section><section class="bcard rv" data-sec="sec"></section><section class="bcard rv" data-sec="pref"></section>';}
var W=function(k){return one('[data-sec="'+k+'"]',ws);};
function render(k){if(!k||k==='tiles')W('tiles').innerHTML=hero();if(!k||k==='prof')W('prof').innerHTML=profHtml();if(!k||k==='notif')W('notif').innerHTML=notifHtml();if(!k||k==='sec')W('sec').innerHTML=secHtml();if(!k||k==='pref')W('pref').innerHTML=prefHtml();}
addEventListener('orby-theme',function(){var t=T0=themeNow();if(A.prefs)A.prefs.theme=t;D.x.theme=t;if(typeof render==='function')render();});
function applyTheme(t){if(window.__orbyThemeMode){window.__orbyThemeMode.set(t);return;}var R=document.querySelector('.orby'),b=document.querySelector('[data-theme]');if(!R||!b)return;var want=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);if(R.classList.contains('dark')!==want)b.click();}
function dirty(){var base=cur(),t=[];if(!same(D.p,base.p))t.push('your details');if(!same(D.n,base.n)||!same(D.q,base.q))t.push('notifications');if(!same(D.x,base.x))t.push('preferences');
  if(!t.length){saveBar(null);return;}
  saveBar('Changes to '+t.join(', '),commit,function(){var th=D.x.theme;D=cur();if(th!==D.x.theme)applyTheme(D.x.theme);saveBar(null);render();toast('Changes discarded.');});}
function commit(){var p=D.p;
  if(!p.name.trim()||p.name.trim().split(/\s+/).length<2){tabTo('prof');bad('p.name','Enter your first and last name.');return;}
  if(!EMAIL.test(p.email.trim())){tabTo('prof');bad('p.email','Enter a valid work email.');return;}
  if(p.mobile&&!/^\+\d[\d\s-]{6,}$/.test(p.mobile.trim())){tabTo('prof');bad('p.mobile','Start with + and the country code, for example +1 305 555 0100.');return;}
  if(D.q.on&&D.q.from===D.q.to){tabTo('notif');bad('q.from','Quiet hours need a different start and end time.');return;}
  var base=cur();if(!same(p,base.p)){setP('ellery',{name:p.name.trim(),email:p.email.trim(),mobile:p.mobile.trim(),base:p.base});A.prof.tz=p.tz;log('profile · details updated','Your profile');}
  if(!same(D.n,base.n)||!same(D.q,base.q)){A.notif=clone(D.n);A.quiet=clone(D.q);log('profile · notifications updated','Your profile');}
  if(!same(D.x,base.x)){A.prefs=clone(D.x);document.documentElement.classList.toggle('axcompact',!!D.x.compact);log('profile · preferences updated','Your profile');}
  save();D=cur();saveBar(null);render();syncMenu();toast('Saved. Your changes apply across ORBY Ops.');}
function bad(k,msg){var f=one('[data-f="'+k+'"]',root);if(!f)return;f.classList.add('bad');var l=f.closest('.dlab'),e=one('.axerr',l);if(!e){e=document.createElement('small');e.className='axerr';e.setAttribute('role','alert');l.appendChild(e);}e.textContent=msg;f.focus();}
function tabTo(sec){var b=one('[data-mtab="'+sec+'"]',root)||one('[data-mtab]',root);if(b&&b.getAttribute('aria-selected')!=='true')b.click();}
function syncMenu(){var me=ME();all('.pmenu .phead span[style*="font-weight: 600"]').forEach(function(s){s.textContent=me.name;});all('.pmenu .phead .av').forEach(function(s){s.textContent=initials(me.name);});}

/* two-step verification: authenticator app → code → recovery codes (new in this design) */
function qr(seed){var n=21,s='',h=seed;var rnd=function(){h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff;};
  var fin=function(x,y){return (x<7&&y<7)||(x>n-8&&y<7)||(x<7&&y>n-8);};
  for(var y=0;y<n;y++)for(var x=0;x<n;x++){var on;if(fin(x,y)){var a=x>n-8?x-(n-7):x,b=y>n-8?y-(n-7):y;on=a===0||a===6||b===0||b===6||(a>1&&a<5&&b>1&&b<5);}else on=rnd()>.52;if(on)s+='M'+x+' '+y+'h1v1h-1z';}
  return '<svg viewBox="-2 -2 25 25" width="150" height="150" aria-label="QR code for your authenticator app" role="img"><rect x="-2" y="-2" width="25" height="25" fill="#fff"/><path d="'+s+'" fill="#1D1E22"/></svg>';}
var codes=function(){var a=[];for(var i=0;i<8;i++){var c='';for(var j=0;j<8;j++)c+='abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*31)];a.push(c.slice(0,4)+'-'+c.slice(4));}return a;};
function tfaDialog(){var step=1,key='JBSW Y3DP EHPK 3PXP',rc=codes();
  var steps=function(){return '<ol class="gsteps">'+['Scan','Enter the code','Recovery codes'].map(function(x,i){return '<li class="'+(i+1<step?'done':(i+1===step?'on':''))+'"><i>'+(i+1<step?ic('check',12,2.6):(i+1))+'</i>'+x+'</li>';}).join('')+'</ol>';};
  var body=function(){if(step===1)return steps()+'<div class="axqr">'+qr(7919)+'<div><p>Scan this with an authenticator app such as Google Authenticator, 1Password or Microsoft Authenticator.</p><small>Can’t scan? Enter this setup key:</small><code class="axkey">'+key+'</code></div></div>';
    if(step===2)return steps()+fld('6-digit code from the app','<input class="dfield axcode" data-f="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123 456">','The code changes every 30 seconds.',1)+'<p class="derr" role="alert"></p>';
    return steps()+'<p class="axp">Keep these somewhere safe. Each one signs you in once if you lose your phone.</p><div class="axcodes">'+rc.map(function(c){return '<code>'+c+'</code>';}).join('')+'</div><button type="button" class="cta-soft sm" data-copycodes>'+ic('copy',15)+'Copy the codes</button>';};
  var d=dialog({title:'Turn on two-step verification',sub:'Sign-in will ask for your password and a code from your phone.',body:'<div data-tfab>'+body()+'</div>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Next',cls:'cta sm',onClick:function(el){
     if(step===1){step=2;one('[data-tfab]',el).innerHTML=body();setTimeout(function(){var c=one('[data-f="code"]',el);if(c)c.focus();},30);return false;}
     if(step===2){var v=one('[data-f="code"]',el).value.replace(/\s/g,'');if(!/^\d{6}$/.test(v))return err(el,'Enter the 6 digits from your authenticator app.');step=3;one('[data-tfab]',el).innerHTML=body();
       var bt=el.querySelectorAll('.dft button, footer button');var nb=bt[bt.length-1];if(nb)nb.textContent='Done';var cb=bt[0];if(cb&&bt.length>1)cb.style.display='none';return false;}
     setP('ellery',{tfa:1});A.tfaSince=NOW_ISO;log('two-step verification turned on',ME().name);save();render('tiles');render('sec');toast('Two-step verification is on. Next sign-in asks for a code.');return true;}}]});
  d.el.classList.add('axdlg');
  d.el.addEventListener('input',function(e){if(e.target.matches('.axcode')){var v=e.target.value.replace(/\D/g,'').slice(0,6);e.target.value=v.length>3?v.slice(0,3)+' '+v.slice(3):v;}});
  d.el.addEventListener('click',function(e){if(e.target.closest('[data-copycodes]')){try{navigator.clipboard.writeText(rc.join('\n'));}catch(x){}toast('Recovery codes copied.');}});}
function tfaOff(){dialog({title:'Turn off two-step verification?',sub:'Sign-in will ask only for your password.',body:'<p class="dnote">Anyone with your password could sign in as you and release flights. Your recovery codes stop working.</p>',
  actions:[{label:'Keep it on',cls:'cta-soft sm'},{label:'Turn off',cls:'cta sm gbadfill',onClick:function(){setP('ellery',{tfa:0});A.tfaSince=null;log('two-step verification turned off',ME().name);save();render('tiles');render('sec');toast('Two-step verification is off.');return true;}}]});}
function newCodes(){var rc=codes();var d=dialog({title:'New recovery codes',sub:'Your old codes stop working now.',body:'<div class="axcodes">'+rc.map(function(c){return '<code>'+c+'</code>';}).join('')+'</div>',
  actions:[{label:'Copy the codes',cls:'cta-soft sm',onClick:function(){try{navigator.clipboard.writeText(rc.join('\n'));}catch(x){}toast('Recovery codes copied.');return false;}},{label:'Done',cls:'cta sm'}]});d.el.classList.add('axdlg');log('recovery codes replaced',ME().name);}

root.addEventListener('input',function(e){var f=e.target.closest('[data-f]');if(!f)return;f.classList.remove('bad');var l=f.closest('.dlab'),x=l&&one('.axerr',l);if(x)x.remove();
  var k=f.dataset.f.split('.');D[k[0]][k[1]]=f.value;if(f.dataset.f==='p.name')W('tiles').innerHTML=hero();if(f.dataset.f==='p.base')W('tiles').innerHTML=hero();
  if(f.dataset.f==='x.tab'){var h=one('[data-tabhint]',root);if(h)h.textContent=TABBAR.find(function(t){return t[0]===f.value;})[2];}
  if(f.dataset.f==='p.tz'){render('pref');render('notif');}dirty();});
root.addEventListener('change',function(e){var c=e.target.closest('[data-n]');if(c){D.n[c.dataset.n][c.dataset.c]=c.checked?1:0;dirty();}});
root.addEventListener('click',function(e){var t=e.target,b;
  if((b=t.closest('[data-goteam]'))){e.preventDefault();go('team#'+(b.dataset.goteam||''));return;}
  if(t.closest('[data-signout2]')){var s=document.querySelector('[data-signout]');if(s)s.click();return;}
  if(t.closest('[data-quiet]')){D.q.on=!D.q.on;render('notif');dirty();return;}
  if(t.closest('[data-compact]')){D.x.compact=!D.x.compact;t.closest('[data-compact]').setAttribute('aria-checked',D.x.compact);dirty();return;}
  if((b=t.closest('[data-theme2]'))){D.x.theme=b.dataset.theme2;all('[data-theme2]',root).forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on);x.setAttribute('aria-selected',on);});applyTheme(D.x.theme);dirty();return;}
  if(t.closest('[data-tfaon]')){tfaDialog();return;}if(t.closest('[data-tfaoff]')){tfaOff();return;}if(t.closest('[data-tfacodes]')){newCodes();return;}});
document.documentElement.classList.toggle('axcompact',!!(A.prefs&&A.prefs.compact));
shell();render();syncMenu();
})();
