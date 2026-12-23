/* ---------- team and roles page ---------- */
if(PG==='team')(function(){
var ws=one('[data-tws]',root),F={grp:'all',q:''},DP=null,DR=null;
var clone=function(o){return JSON.parse(JSON.stringify(o));};
var GRP=[['all','All'],['office','Office'],['crew','Crew'],['mx','Maintenance']];
var inGrp=function(p,g){if(g==='all')return true;if(g==='crew')return p.role==='crew';if(g==='mx')return CERTD(p.role);return p.role!=='crew'&&!CERTD(p.role);};
function tiles(){var L=people().filter(function(p){return p.status!=='off';}),n=L.length,tf=L.filter(function(p){return p.tfa;}).length,uv=0;L.forEach(function(p){(p.certs||[]).forEach(function(c){if(!c.v)uv++;});});
  var office=L.filter(function(p){return p.role!=='crew';}).length;
  var t=function(k,l,v,s,i,cls){return '<button class="ztile'+(cls?' '+cls:'')+'" data-jump="'+k+'"><span class="ztl">'+ic(i,15)+l+'</span><b class="ztv">'+v+'</b><span class="zts">'+s+'</span></button>';};
  return '<div class="ztiles bz">'+t('team','Teammates',n,office+' office · '+(n-office)+' crew','users')
   +t('team','Two-step verification',tf+' of '+n,tf<n?(n-tf)+' still sign in with a password only':'Everyone has it on','shield',tf<n?'warn':'ok')
   +t('team','Certificates to verify',uv,uv?'Checked against the FAA registry':'All certificates verified','badge',uv?'accent':'')
   +t('roles','Office roles',MATRIX.length,'What each can do is set per role','grid')+'</div>';}
function teamHtml(){var L=people().filter(function(p){return inGrp(p,F.grp)&&(!F.q||(p.name+' '+p.email+' '+roleName(p)).toLowerCase().indexOf(F.q)>-1);});
  L.sort(function(a,b){return (b.me||0)-(a.me||0)||(a.role==='crew')-(b.role==='crew')||(b.owner||0)-(a.owner||0)||a.name.localeCompare(b.name);});
  var rows=L.map(function(p){var off=p.status==='off';return '<button type="button" class="ltr axrow'+(off?' axoff':'')+'" role="row" data-person="'+p.id+'"><span role="cell" class="axwho">'+av(p)+'<span><b>'+esc(p.name)+(p.me?' <em class="axyou">You</em>':'')+(p.owner?' <em class="axyou">Account owner</em>':'')+'</b><small>'+esc(p.email)+'</small></span></span>'
    +'<span role="cell" data-l="Role">'+esc(roleName(p))+'</span><span role="cell" data-l="Certificate" class="axcerts">'+certTxt(p)+'</span><span role="cell" data-l="Last active">'+esc(when(p.last))+'</span>'
    +'<span role="cell" data-l="Status">'+(off?pill('Sign-in off','mute'):pill('Active','ok'))+(p.tfa?'':' <span class="axtfa" title="Two-step verification is off">'+ic('lock',12,2)+'2-step off</span>')+'</span><span role="cell" class="axgo">'+ic('chev',16,2)+'</span></button>';}).join('');
  return '<div class="bhd"><div><h2>Your team</h2><p>Everyone signs in with their own work email and password, plus two-step verification once they turn it on in Profile › Security. What they can do comes from their role.</p></div></div>'
   +'<div class="axtools"><div class="kseg axchips" role="tablist" aria-label="Filter teammates">'+GRP.map(function(g){var c=people().filter(function(p){return inGrp(p,g[0]);}).length;return '<button type="button" role="tab" data-grp="'+g[0]+'" aria-selected="'+(F.grp===g[0])+'">'+g[1]+' <i>'+c+'</i></button>';}).join('')+'</div>'
   +'<label class="ssearch">'+'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/></svg><input type="search" data-tq placeholder="Name, email or role" aria-label="Search teammates" value="'+esc(F.q)+'"></label></div>'
   +'<div class="ltbl fzt axtbl axT" role="table"><div class="lth" role="row"><span>Teammate</span><span>Role</span><span>Certificate</span><span>Last active</span><span>Status</span><span></span></div>'+(rows||'<div class="axempty">No teammates match.</div>')+'</div>';}
function rolesHtml(){var P=DP||perms();
  var head='<div class="axmh" role="row"><span>Role</span>'+CAPS.map(function(c){return '<span>'+esc(c[1])+'</span>';}).join('')+'</div>';
  var rows=MATRIX.map(function(r){return '<div class="axmr" role="row"><span class="axmrole"><b>'+esc(r[1])+'</b>'+(r[2]?'<small>Certificated role</small>':'')+'</span>'
    +CAPS.map(function(c){var lock=c[2]&&!r[2];return '<span class="axmc">'+tog(P[r[0]].indexOf(c[0])>-1,'data-cap="'+c[0]+'" data-role="'+r[0]+'"',r[1]+': '+c[1],lock)+'</span>';}).join('')+'</div>';}).join('');
  var cards=MATRIX.map(function(r){var on=P[r[0]].length;return '<details class="axrc"><summary><span><b>'+esc(r[1])+'</b><small>'+(r[2]?'Certificated role · ':'')+on+' of '+CAPS.length+' allowed</small></span>'+ic('chev',16,2)+'</summary><div>'
    +CAPS.map(function(c){var lock=c[2]&&!r[2];return '<label class="axrcl'+(lock?' lock':'')+'"><span>'+esc(c[1])+(lock?'<small>Certificated roles only</small>':'')+'</span>'+tog(P[r[0]].indexOf(c[0])>-1,'data-cap="'+c[0]+'" data-role="'+r[0]+'"',r[1]+': '+c[1],lock)+'</label>';}).join('')+'</div></details>';}).join('');
  return '<div class="bhd"><div><h2>What each role can do</h2><p>Sign return to service and Defer squawks (MEL) can only be held by a certificated role (A&amp;P mechanic, Director of Maintenance or repair station), signing in their own session. A FRAT parameter version is activated only by someone acting as Director of Safety, never by its proposer; when the Director of Safety proposes one, the Accountable Executive approves it. Flight following is checked whenever someone changes an ETA.</p></div></div>'
   +'<div class="axmatrix" role="table" aria-label="What each role can do">'+head+rows+'</div><div class="axcards">'+cards+'</div>'
   +'<div class="axnotes"><p class="dnote">Ops can place a hold on an aircraft; only the maintenance return-to-service workflow can clear a grounding.</p><p class="dnote">Approve high-risk FRAT: any one of the Director of Safety, Chief Pilot or Director of Operations can approve or decline. All three are alerted at once and the first to decide closes the request. This must match the risk-acceptance authority in the SMS manual and the GOM.</p></div>';}
function protHtml(){var P=DR||prot();
  var head='<div class="axph" role="row"><span>Role</span>'+PROT.map(function(c){return '<span>'+esc(c[1])+'</span>';}).join('')+'</div>';
  var rows=PROT_ROLES.map(function(r){return '<div class="axpr" role="row"><span class="axmrole"><b>'+esc(RN[r])+'</b></span>'+PROT.map(function(c){return '<span class="axpc"><select class="dfield axps" data-prole="'+r+'" data-prec="'+c[0]+'" aria-label="'+esc(RN[r]+': '+c[1])+'">'+PROT_OPT.map(function(o){return '<option value="'+o[0]+'"'+(P[r][c[0]]===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></span>';}).join('')+'</div>';}).join('');
  var cards=PROT_ROLES.map(function(r){var n=PROT.filter(function(c){return P[r][c[0]]!=='none';}).length;return '<details class="axrc"><summary><span><b>'+esc(RN[r])+'</b><small>'+(n?n+' of '+PROT.length+' records open':'No access to protected records')+'</small></span>'+ic('chev',16,2)+'</summary><div>'
    +PROT.map(function(c){return '<label class="axrcl"><span>'+esc(c[1])+'</span><select class="dfield axps" data-prole="'+r+'" data-prec="'+c[0]+'">'+PROT_OPT.map(function(o){return '<option value="'+o[0]+'"'+(P[r][c[0]]===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></label>';}).join('')+'</div></details>';}).join('');
  return '<div class="bhd"><div><h2>Protected records</h2><p>Who can open each kind of protected record. Every view and export is logged.</p></div></div><div class="axmatrix axprot" role="table" aria-label="Protected records">'+head+rows+'</div><div class="axcards">'+cards+'</div>';}

function shell(){ws.innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="team"></section><section class="bcard rv" data-sec="roles"></section><section class="bcard rv" data-sec="prot"></section>';}
var W=function(k){return one('[data-sec="'+k+'"]',ws);};
function render(k){if(!k||k==='tiles')W('tiles').innerHTML=tiles();if(!k||k==='team')W('team').innerHTML=teamHtml();if(!k||k==='roles')keepOpen('roles',rolesHtml);if(!k||k==='prot')keepOpen('prot',protHtml);}
function keepOpen(k,fn){var el=W(k),open=all('details[open] b',el).map(function(b){return b.textContent;});el.innerHTML=fn();all('details',el).forEach(function(d){if(open.indexOf(one('b',d).textContent)>-1)d.open=true;});}
var same=function(a,b){return JSON.stringify(a)===JSON.stringify(b);};
function dirty(){var t=[];if(DP&&!same(DP,perms()))t.push('role permissions');if(DR&&!same(DR,prot()))t.push('protected records');
  if(!t.length){DP=DR=null;saveBar(null);return;}
  saveBar('Changes to '+t.join(' and '),function(){var msg=[];if(DP&&!same(DP,perms())){MATRIX.forEach(function(r){var a=perms()[r[0]],b=DP[r[0]];CAPS.forEach(function(c){var x=a.indexOf(c[0])>-1,y=b.indexOf(c[0])>-1;if(x!==y)log((y?'allowed':'removed')+' · '+c[1],RN[r[0]]);});});A.perms=DP;msg.push('Role permissions');}
    if(DR&&!same(DR,prot())){PROT_ROLES.forEach(function(r){PROT.forEach(function(c){if(prot()[r][c[0]]!==DR[r][c[0]])log('protected record · '+c[1]+' · '+PROT_OPT.find(function(o){return o[0]===DR[r][c[0]];})[1],RN[r]);});});A.prot=DR;msg.push('Protected records');}
    DP=DR=null;save();saveBar(null);render();toast(msg.join(' and ')+' saved. Everyone on those roles gets the change at their next action.');},
   function(){DP=DR=null;saveBar(null);render();toast('Changes discarded.');});}

/* teammate dialog: role, certificates, temporary password, sign-in */
function personDialog(id){var p=person(id);if(!p)return;var certs=clone(p.certs||[]);
  var certRows=function(){return certs.length?certs.map(function(c,i){return '<div class="axcrow"><span><b>'+esc(c.t)+' •••• '+esc(c.n)+'</b><small class="'+(c.v?'ok':'warn')+'">'+(c.v?'Verified with the FAA registry':'Not verified yet')+'</small></span><button type="button" class="gghost" data-crm="'+i+'">Remove</button></div>';}).join(''):'<p class="axmute">None on file.</p>';};
  var locked=p.me||p.owner;
  var d=dialog({title:'Role · '+p.name,sub:'What they can do comes from their role (What each role can do, on this page).',
   body:'<div class="axdhead">'+av(p,'lg')+'<span><b>'+esc(p.name)+'</b><small>'+esc(p.email)+' · last active '+esc(when(p.last))+'</small></span></div>'
    +fld('Role',sel('role',p.role,ROLES.map(function(r){return [r[0],r[1]+(r[2]?' · certificated':'')];}),locked?' disabled':''),p.me?'You can’t change your own role. Another Director of Operations or the account owner can.':(p.owner?'The account owner’s role is changed by ORBY support.':''))
    +'<h4 class="axh4">Certificates</h4><div data-certs>'+certRows()+'</div>'
    +'<div class="dgrid">'+fld('Add certificate',sel('ct','',[['','Choose…']].concat(CERTS.map(function(c){return [c,c];}))))+fld('Certificate number','<input class="dfield" data-f="cn" inputmode="text" autocomplete="off" placeholder="e.g. 3456789">','Stored encrypted; only the last four show.')+'</div>'
    +'<h4 class="axh4">Sign-in</h4>'+fld('Set a temporary password','<input class="dfield" type="password" data-f="pw" autocomplete="new-password" placeholder="At least 8 characters">','Only the account owner or the Director of Operations can. Share it with them directly; they can change it with Forgot password.')
    +(locked?'':'<div class="axoffrow"><span><b>'+(p.status==='off'?'Sign-in is off':'Turn off sign-in')+'</b><small>'+(p.status==='off'?'They can’t sign in to ORBY Ops or the crew app. Their records stay.':'For someone who has left. Their records, signatures and logbook entries stay.')+'</small></span><button type="button" class="cta-soft sm'+(p.status==='off'?'':' axbad')+'" data-soff>'+(p.status==='off'?'Turn sign-in back on':'Turn off sign-in')+'</button></div>')
    +'<p class="derr" role="alert"></p>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){
     var role=one('[data-f="role"]',el).value,ct=one('[data-f="ct"]',el).value,cn=one('[data-f="cn"]',el).value.replace(/\s/g,''),pw=one('[data-f="pw"]',el).value;
     if(ct||cn){if(!ct)return err(el,'Choose the certificate type, or clear the number.');if(cn.length<4)return err(el,'Enter the full certificate number.');certs.push({t:ct,n:cn.slice(-4),v:0});}
     if(CERT_FOR[role]&&!certs.some(function(c){return CERT_FOR[role].indexOf(c.t)>-1;}))return err(el,RN[role]+' is a certificated role. Add their '+CERT_FOR[role].join(' or ')+' certificate first.');
     if(pw&&pw.length<8)return err(el,'The temporary password needs at least 8 characters.');
     var ch=[];if(role!==p.role){log('role · '+RN[p.role]+' → '+RN[role],p.name);ch.push('role is now '+RN[role]);}
     if(!same(certs,p.certs||[])){log('certificates updated',p.name);ch.push('certificates updated');}
     if(pw){log('temporary password set',p.name);ch.push('temporary password set');}
     setP(p.id,{role:role,certs:certs});render();toast(ch.length?p.name+': '+ch.join(', ')+'.':'No changes for '+p.name+'.');return true;}}]});
  d.el.classList.add('axdlg');
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-crm]');if(b){certs.splice(+b.dataset.crm,1);one('[data-certs]',d.el).innerHTML=certRows();}
    if(e.target.closest('[data-soff]')){var off=p.status==='off';d.close();if(off){setP(p.id,{status:'active'});log('sign-in turned back on',p.name);render();toast(p.name+' can sign in again.');return;}
      confirmOff(p);}});}
function confirmOff(p){dialog({title:'Turn off sign-in for '+p.name+'?',sub:roleName(p)+' · '+p.email,body:'<p class="dnote">They are signed out of ORBY Ops and the crew app at once and can’t sign in again. Their trips, signatures, logbook and duty records stay, and so does everything they did in the audit log.'+(p.role==='crew'?' Assign their upcoming legs to someone else in Schedule.':'')+'</p>',
  actions:[{label:'Keep access',cls:'cta-soft sm'},{label:'Turn off sign-in',cls:'cta sm gbadfill',onClick:function(){setP(p.id,{status:'off'});log('sign-in turned off',p.name);render();
    toast('Sign-in turned off for '+p.name+'.',{action:'Undo',onAction:function(){setP(p.id,{status:'active'});A.audit.shift();save();render();toast(p.name+' can sign in again.');}});return true;}}]});}
function inviteDialog(){var d=dialog({title:'Add teammate',sub:'They sign in with their work email and the temporary password you give them.',
  body:'<div class="dgrid">'+fld('Full name','<input class="dfield" data-f="n" autocomplete="off" placeholder="e.g. Jordan Lee">','',1)+fld('Work email','<input class="dfield" type="email" data-f="e" autocomplete="off" placeholder="name@exampleair.com">','',1)
   +fld('Temporary password','<span class="axpw"><input class="dfield" type="password" data-f="pw" autocomplete="new-password"><button type="button" class="axshow" data-pwshow aria-label="Show password">'+ic('eye',16)+'</button></span>','At least 8 characters. Share it with them directly.',1)
   +fld('Role',sel('r','disp',ROLES.filter(function(r){return !r[2];}).map(function(r){return [r[0],r[1]];})),'Certificated roles are given from the teammate’s row once their certificate is on file.')+'</div><p class="derr" role="alert"></p>',
  actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Add teammate',cls:'cta sm',onClick:function(el){var n=one('[data-f="n"]',el).value.trim(),e=one('[data-f="e"]',el).value.trim().toLowerCase(),pw=one('[data-f="pw"]',el).value,r=one('[data-f="r"]',el).value;
    if(n.split(/\s+/).length<2)return err(el,'Enter their first and last name.');if(!EMAIL.test(e))return err(el,'Enter a valid work email.');
    if(people().some(function(p){return p.email.toLowerCase()===e;}))return err(el,'Someone on the team already signs in with '+e+'.');
    if(pw.length<8)return err(el,'The temporary password needs at least 8 characters.');
    var id='n'+Date.now().toString(36);A.added.push({id:id,name:n,role:r,email:e,certs:[],last:null,tfa:0});log('teammate added · '+RN[r],n);save();F.grp='all';render();
    toast(n+' added as '+RN[r]+'. Share the temporary password with them directly.');return true;}}]});d.el.classList.add('axdlg');
  d.el.addEventListener('click',function(e){var b=e.target.closest('[data-pwshow]');if(!b)return;var i=one('[data-f="pw"]',d.el);i.type=i.type==='password'?'text':'password';b.setAttribute('aria-label',i.type==='password'?'Show password':'Hide password');});}

root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-tinvite]')){inviteDialog();return;}
  if(t.closest('[data-tset]')){go('settings#');return;}
  if((b=t.closest('[data-person]'))){personDialog(b.dataset.person);return;}
  if((b=t.closest('[data-grp]'))){F.grp=b.dataset.grp;render('team');return;}
  if((b=t.closest('[data-cap]'))&&!b.disabled){DP=DP||clone(perms());var L=DP[b.dataset.role],i=L.indexOf(b.dataset.cap);if(i>-1)L.splice(i,1);else L.push(b.dataset.cap);
    all('[data-cap="'+b.dataset.cap+'"][data-role="'+b.dataset.role+'"]',root).forEach(function(x){x.setAttribute('aria-checked',i<0);});
    var rc=b.closest('.axrc');if(rc)one('summary small',rc).textContent=(CERTD(b.dataset.role)?'Certificated role · ':'')+L.length+' of '+CAPS.length+' allowed';dirty();return;}});
root.addEventListener('input',function(e){if(e.target.matches('[data-tq]')){F.q=e.target.value.trim().toLowerCase();var pos=e.target.selectionStart;render('team');var q=one('[data-tq]',root);q.focus();try{q.setSelectionRange(pos,pos);}catch(x){}}});
root.addEventListener('change',function(e){var s=e.target.closest('[data-prole]');if(!s)return;DR=DR||clone(prot());DR[s.dataset.prole][s.dataset.prec]=s.value;
  all('[data-prole="'+s.dataset.prole+'"][data-prec="'+s.dataset.prec+'"]',root).forEach(function(x){if(x!==s)x.value=s.value;});dirty();});
shell();render();
})();
