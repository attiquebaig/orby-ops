
/* ORBY Crew prototype · sample data, nothing is sent or stored outside this browser tab */
(function(){
'use strict';
var R=document.querySelector('.orby'), STAGE=R.querySelector('.stage'), TABS=R.querySelector('.tabs'), CLOCK=R.querySelector('[data-clock]');
var P={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',trips:'M4 6h16M4 12h16M4 18h10',chat:'M4 5h16v11H8l-4 4z',me:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-4 4.5-6 8-6s6.5 2 8 6',
 plane:'M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-6z',chev:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',check:'M5 12.5l4.5 4.5L19 7.5',x:'M6 6l12 12M18 6L6 18',
 clock:'M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',alert:'M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
 shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',ucheck:'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20c1.2-3.6 3.8-5.5 7-5.5 1.3 0 2.5.3 3.5.9M15.5 18.5l2 2 4-4',clip:'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12l2 2 4-4',
 doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',cam:'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',fuel:'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M8 8h4',
 wrench:'M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.8-.6-.6-2.8z',flag:'M5 21V4h11l-1.5 4L16 12H5',book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M19 19v2H6',
 cal:'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',send:'M4 12l16-8-6 16-2.5-6.5z',plus:'M12 5v14M5 12h14',
 bell:'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0',hazard:'M12 3l9 16H3zM12 10v4M12 17h.01',sync:'M20 11a8 8 0 0 0-14.5-4.5M4 13a8 8 0 0 0 14.5 4.5M20 4v5h-5M4 20v-5h5',out:'M15 4h4v16h-4M10 17l5-5-5-5M15 12H3',
 pin:'M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 20c1-3.5 3.6-5.5 7-5.5s6 2 7 5.5M16 3.5a4 4 0 0 1 0 7.5M18 14.5c2 .6 3.4 2.4 4 5.5',info:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 11v5M12 8h.01'};
function ic(n,s,w){return '<svg width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+P[n]+'"/></svg>';}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function one(q,r){return (r||R).querySelector(q);} function all(q,r){return [].slice.call((r||R).querySelectorAll(q));}

/* ---------- sample data (consistent with ORBY Ops: ORB-24118, N50HV, released by Peter Lindgren) ---------- */
var DAY='2026-11-06';
var TZ={TEB:{o:-5,n:'EST'},VNY:{o:-8,n:'PST'}};
var ME={name:'Marcus Hale',first:'Marcus',role:'Captain',seat:'PIC',base:'TEB',ini:'MH'};
var SIC={name:'Elena Vasquez',role:'First Officer',seat:'SIC',ini:'EV'};
var LEG={ref:'ORB-24118',from:'TEB',to:'VNY',reg:'N50HV',model:'Falcon 50',out:'08:30',inn:'14:20',pax:4,hours:16288.3,engines:3,apu:false};
var MS=['Crew in position','Aircraft ready','Boarding','Passengers boarded','Departed','Landed'];
var MST={'Crew in position':'07:05','Aircraft ready':'07:58','Boarding':'08:00','Passengers boarded':'08:18','Departed':'08:31','Landed':'14:16'};
var NUMBERS=[['OCC (24 h)','+1 201 555 0142'],['Director of Operations','+1 201 555 0117'],['Chief Pilot · Peter Lindgren','+1 201 555 0123']];
var FRAT=[
 ['Night','Departure or arrival in the night period',[['None',0],['Departure or arrival',4],['Both',7]],1],
 ['Weather','Forecast at departure and destination',[['VFR both',0],['IFR one end',3],['Near minimums',9,true]],0],
 ['Crew rest','Rest before this duty',[['Full rest',0],['Minimum rest',4],['Below minimum',9,true]],0],
 ['Airports','Crew familiarity with both airports',[['Familiar',0],['One new to the crew',3],['Special airport',6]],0],
 ['Aircraft','Open MEL items or recent squawks',[['None',0],['Deferred item',3],['Open squawk',9,true]],0],
 ['Schedule','Time pressure on the trip',[['Normal',0],['Tight',3],['Very tight',6]],0]];
var BANDS=[[0,14,'Low','ok'],[15,24,'Medium','warn'],[25,99,'High','alert']];
function fresh(){return {now:'06:48',accepted:false,duty:null,dutyEnd:null,ffd:null,evFfd:'06:41',outside:0,checkin:null,evCheck:null,frat:null,fratPend:false,release:'none',relAt:null,relAcc:null,
  ms:{},mv:{},delay:null,fuel:null,log:null,squawks:[],unfit:null,
  threads:[{id:'ops',name:'Flight Ops',sub:'Dispatch and OCC',unread:1,msgs:[{w:'in',who:'Flight Ops',t:'06:12',x:'Morning Marcus. ORB-24118 is on for 08:30 UTC. Four passengers, catering on board. Message here if anything changes.'}]},
           {id:'trip',name:'ORB-24118 crew',sub:'TEB → VNY · you and Elena Vasquez',unread:0,msgs:[{w:'in',who:'Elena Vasquez',t:'06:44',x:'At the FBO in 20 minutes.'}]}],
  notices:[{id:'n1',pri:true,title:'Priority notice · ORB-24118',x:'Passenger count confirmed at 4. Catering for 4 is on board.',t:'06:20',ack:null}],
  timeoff:[],expenses:[],hazards:0,manual:null,logbook:null,dark:false};}
var S; try{S=JSON.parse(sessionStorage.getItem('orby-crew')||'null');}catch(e){} if(!S||!S.threads) S=fresh();
function save(){try{sessionStorage.setItem('orby-crew',JSON.stringify(S));}catch(e){}}

/* ---------- time ---------- */
function mins(h){var p=h.split(':');return +p[0]*60+ +p[1];}
function hm(m){m=((m%1440)+1440)%1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2);}
function at(h){if(mins(h)>mins(S.now))S.now=h;tick();}
function loc(h,apt){var z=TZ[apt];return hm(mins(h)+z.o*60)+' '+z.n;}
function dur(a,b){var d=mins(b)-mins(a);if(d<0)d+=1440;return Math.floor(d/60)+' h '+('0'+d%60).slice(-2)+' m';}
function dec(a,b){var d=mins(b)-mins(a);if(d<0)d+=1440;return (d/60).toFixed(1);}
function tick(){if(CLOCK)CLOCK.textContent=S.now+' UTC';}

/* ---------- the trip day ---------- */
function steps(){var off=!!S.unfit;return [
 {k:'accept',t:'Accept the trip',d:S.accepted?'Accepted '+S.accepted+' UTC':'Assigned as PIC by Flight Ops',done:!!S.accepted},
 {k:'duty',t:'Report for duty',d:S.duty?'On duty since '+S.duty+' UTC':'Starts your duty record',done:!!S.duty},
 {k:'ffd',t:'Fit for Duty',d:S.ffd?'Declared '+S.ffd+' UTC':(S.release==='held'?'Withdrawn · the release is blocked until you declare again':'Declare for this release'),done:!!S.ffd,held:!S.ffd&&S.release==='held'},
 {k:'checkin',t:'Check in at the aircraft',d:S.checkin?'Checked in '+S.checkin.at+' UTC · '+S.checkin.photos+' condition photo'+(S.checkin.photos>1?'s':''):'Condition photos and the previous crew’s report',done:!!S.checkin},
 {k:'frat',t:'Flight risk (FRAT)',d:S.frat?(S.fratPend?'Score '+S.frat.score+' · waiting for approval':'Score '+S.frat.score+' · '+S.frat.band):'Only the PIC can submit',done:!!S.frat&&!S.fratPend,held:S.fratPend},
 {k:'release',t:'Accept the release',d:S.release==='accepted'?'Accepted '+S.relAcc+' UTC':S.release==='released'?'Released by Peter Lindgren, Chief Pilot · '+S.relAt+' UTC':S.release==='pending'?'Dispatch is reviewing':S.release==='held'?'Held · Fit for Duty withdrawn':'Comes after Fit for Duty and the FRAT',done:S.release==='accepted',held:S.release==='held'},
 {k:'ms',t:'Milestones',d:S.ms.Landed?'Landed '+S.ms.Landed+' UTC':S.ms.Departed?'Departed '+S.ms.Departed+' UTC · next: Landed':nextMs()?'Next: '+nextMs():'',done:!!S.ms.Landed},
 {k:'log',t:'Flight log',d:S.log?'Submitted '+S.log.at+' UTC · ops review it':S.ms.Landed?'Due within 24 h of block-in':'Opens when you post Landed',done:!!S.log},
 {k:'end',t:'End duty',d:S.dutyEnd?'Released from duty '+S.dutyEnd+' UTC':'Records your release time',done:!!S.dutyEnd}];}
function nextMs(){for(var i=0;i<MS.length;i++)if(!S.ms[MS[i]])return MS[i];return null;}
function current(){var s=steps();for(var i=0;i<s.length;i++)if(!s[i].done)return s[i];return null;}
function can(k){
  if(S.unfit) return 'You reported '+S.unfit.kind.toLowerCase()+'. You are off assignment today.';
  if(k!=='accept'&&!S.accepted) return 'Accept the trip first.';
  if(k==='release'&&S.release!=='released') return S.release==='pending'?'Dispatch is reviewing the release. You are told here when it is released.':S.release==='held'?'Declare Fit for Duty again. Dispatch then releases the trip again.':'The release comes after Fit for Duty and the FRAT.';
  if(k==='log'&&!S.ms.Landed) return 'Post Landed first. The flight log opens then.';
  if(k==='end'&&!S.duty) return 'Report for duty first.';
  return '';}
function maybeRelease(){
  if(S.ffd&&S.frat&&!S.fratPend&&(S.release==='none'||S.release==='held')){
    var again=S.release==='held'; S.release='pending'; save(); refresh();
    setTimeout(function(){if(S.release!=='pending')return;S.release='released';S.relAt=again?hm(mins(S.now)+4):'07:49';at(S.relAt);save();refresh();
      banner('Released by Peter Lindgren, Chief Pilot','ORB-24118 · '+S.relAt+' UTC · tap to accept',function(){act('release');});},2600);}
}
function act(k){
  var why=can(k); if(why){toast(why);return;}
  ({accept:acceptSheet,duty:dutySheet,ffd:openFfd,checkin:openCheckin,frat:openFrat,release:releaseSheet,ms:function(){var n=nextMs();if(n)msSheet(n);else toast('Every milestone is set.');},log:openLog,end:endSheet})[k]();
}

/* ---------- shell: screens, tabs, sheets, toasts ---------- */
var stack=[], TAB='today';
function screen(html,opts){opts=opts||{};var s=document.createElement('section');s.className='scr'+(opts.notabs?' notabs':'');s.innerHTML=html;s.__render=opts.render;s.__name=opts.name;return s;}
function mount(s,anim){STAGE.appendChild(s);if(anim)s.classList.add(anim);s.addEventListener('animationend',function(){s.classList.remove('push-in','back-in','fade-in');},{once:true});wireScroll(s);}
function wireScroll(s){var bd=one('.bd',s),ah=one('.ah.sub',s);if(bd&&ah)bd.addEventListener('scroll',function(){ah.classList.toggle('scrolled',bd.scrollTop>4);},{passive:true});}
function top(){return stack[stack.length-1];}
function root(t){TAB=t;stack.forEach(function(s){s.remove();});stack=[];var s=ROOTS[t]();stack.push(s);mount(s,'fade-in');tabs();}
function push(make){var prev=top(),s=make();stack.push(s);if(prev)prev.classList.add('under');mount(s,'push-in');tabs();try{history.pushState({d:stack.length},'');}catch(e){}
  setTimeout(function(){if(prev){prev.classList.remove('under');prev.style.visibility='hidden';}},430);}
function pop(fromHistory){if(stack.length<2)return;var s=stack.pop(),prev=top();prev.style.visibility='';prev.classList.add('back-in');prev.addEventListener('animationend',function(){prev.classList.remove('back-in');},{once:true});
  s.classList.add('pop-out');setTimeout(function(){s.remove();},320);rerender(prev);tabs();if(!fromHistory){ignorePop++;try{history.back();}catch(e){ignorePop--;}}}
var ignorePop=0;
addEventListener('popstate',function(){if(ignorePop){ignorePop--;return;}if(sheetOpen){sheetOpen(true);return;}if(stack.length>1)pop(true);});
function rerender(s){if(s&&s.__render){var bd=one('.bd',s),y=bd?bd.scrollTop:0;var n=s.__render();s.innerHTML=n;var b2=one('.bd',s);if(b2)b2.scrollTop=y;wireScroll(s);}}
function refresh(){stack.forEach(rerender);tabs();save();}
function tabs(){var t=top(),hide=t&&t.classList.contains('notabs');TABS.style.display=hide?'none':'';
  var unread=S.threads.reduce(function(a,x){return a+x.unread;},0)+S.notices.filter(function(n){return !n.ack;}).length;
  var meDue=(S.manual?0:1)+(S.logbook?0:1);
  var T=[['today','Today','home',0],['trips','Trips','trips',0],['messages','Messages','chat',unread],['me','Me','me',meDue]];
  TABS.innerHTML=T.map(function(x){return '<button class="tab" data-tab="'+x[0]+'"'+(TAB===x[0]?' aria-current="page"':'')+' aria-label="'+x[1]+(x[3]?', '+x[3]+' new':'')+'"><span class="mi">'+ic(x[2],22)+'</span><span class="ml">'+x[1]+'</span>'+(x[3]?'<span class="bdg">'+x[3]+'</span>':'')+'</button>';}).join('');}
TABS.addEventListener('click',function(e){var b=e.target.closest('[data-tab]');if(!b)return;if(b.dataset.tab===TAB&&stack.length>1){while(stack.length>1){var s=stack.pop();s.remove();}var r=top();r.style.visibility='';rerender(r);tabs();return;}if(b.dataset.tab===TAB){var bd=one('.bd',top());if(bd)bd.scrollTo({top:0,behavior:'smooth'});return;}root(b.dataset.tab);});

var sheetOpen=null;
function sheet(o){
  if(sheetOpen)sheetOpen(true);
  var scrim=document.createElement('div');scrim.className='scrim';
  var el=document.createElement('div');el.className='sheet';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',o.title);
  el.innerHTML='<div class="grab" aria-hidden="true"></div><div class="shd"><div class="lc"><h3>'+esc(o.title)+'</h3>'+(o.sub?'<p>'+o.sub+'</p>':'')+'</div><button class="ib" data-x aria-label="Close">'+ic('x',20)+'</button></div><div class="sbd">'+o.body+'</div>'+
    (o.actions&&o.actions.length?'<div class="sft">'+o.actions.map(function(a,i){return '<button class="btn '+(a.cls||'sec')+'" data-a="'+i+'">'+a.label+'</button>';}).join('')+'</div>':'');
  R.appendChild(scrim);R.appendChild(el);requestAnimationFrame(function(){requestAnimationFrame(function(){scrim.classList.add('on');el.classList.add('on');});});
  var prev=document.activeElement;setTimeout(function(){var f=one('input:not([type=hidden]):not([type=file]),textarea,select',el);if(f&&o.focus!==false)f.focus({preventScroll:true});},360);
  function close(silent){if(!el.isConnected)return;scrim.classList.remove('on');el.style.transform='';el.classList.remove('on');sheetOpen=null;document.removeEventListener('keydown',key,true);setTimeout(function(){scrim.remove();el.remove();},320);if(prev&&prev.focus&&!silent)try{prev.focus({preventScroll:true});}catch(e){}}
  function key(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  document.addEventListener('keydown',key,true);sheetOpen=close;
  scrim.addEventListener('click',function(){close();});one('[data-x]',el).addEventListener('click',function(){close();});
  all('[data-a]',el).forEach(function(b){b.addEventListener('click',function(){var a=o.actions[+b.dataset.a];if(!a.onClick||a.onClick(el,close)!==false)close();});});
  var y0=null,dy=0;function st(e){y0=(e.touches?e.touches[0]:e).clientY;dy=0;el.style.transition='none';}
  function mv(e){if(y0===null)return;dy=Math.max(0,(e.touches?e.touches[0]:e).clientY-y0);el.style.transform='translateY('+dy+'px)';if(e.cancelable)e.preventDefault();}
  function en(){if(y0===null)return;y0=null;el.style.transition='';if(dy>90)close();else el.style.transform='';}
  [one('.grab',el),one('.shd',el)].forEach(function(h){h.addEventListener('touchstart',st,{passive:true});h.addEventListener('touchmove',mv,{passive:false});h.addEventListener('touchend',en);});
  if(o.mount)o.mount(el,close);
  return {el:el,close:close};}
var toastT;
function toast(msg,undo){var old=one('.toast');if(old)old.remove();clearTimeout(toastT);var t=document.createElement('div');t.className='toast'+(sheetOpen?' ins':(top()&&top().classList.contains('notabs')?' nt':''));t.setAttribute('role','status');
  t.innerHTML='<span>'+esc(msg)+'</span>'+(undo?'<button>Undo</button>':'');R.appendChild(t);
  if(undo)one('button',t).addEventListener('click',function(){undo();t.remove();});
  toastT=setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove();},260);},undo?6000:3400);}
function banner(title,sub,onTap){var b=document.createElement('div');b.className='banner';b.setAttribute('role','alert');b.innerHTML='<span class="ico ok">'+ic('check',20,2.2)+'</span><div><b>'+esc(title)+'</b><span>'+esc(sub)+'</span></div>';R.appendChild(b);
  var done=function(){b.classList.add('out');setTimeout(function(){b.remove();},300);};b.addEventListener('click',function(){done();if(onTap)onTap();});setTimeout(done,5200);}
function field(o){return '<div class="fld"><label for="'+o.id+'">'+o.label+(o.opt?' <span class="muted">(optional)</span>':'')+'</label>'+
  (o.area?'<textarea class="inp" id="'+o.id+'" placeholder="'+esc(o.ph||'')+'">'+esc(o.v||'')+'</textarea>':'<input class="inp" id="'+o.id+'" '+(o.type?'type="'+o.type+'" ':'')+(o.mode?'inputmode="'+o.mode+'" ':'')+'value="'+esc(o.v==null?'':o.v)+'" placeholder="'+esc(o.ph||'')+'">')+
  (o.hint?'<span class="hint">'+o.hint+'</span>':'')+'<span class="err" data-err="'+o.id+'"></span></div>';}
function err(el,id,msg){var e=one('[data-err="'+id+'"]',el),i=one('#'+id,el);if(e)e.textContent=msg||'';if(i){i.classList.toggle('bad',!!msg);if(msg)i.focus();}return !msg;}
function val(el,id){var i=one('#'+id,el);return i?i.value.trim():'';}
function timeOk(v){return /^([01]\d|2[0-3]):[0-5]\d$/.test(v);}
function opts(name,list,sel){return list.map(function(o,i){return '<label class="opt"><input type="radio" name="'+name+'" value="'+i+'"'+(i===sel?' checked':'')+'><span><b>'+o[0]+'</b>'+(o[1]?'<span>'+o[1]+'</span>':'')+'</span></label>';}).join('');}
function seg(name,list,sel){return '<div class="seg" role="group" data-seg="'+name+'">'+list.map(function(o,i){return '<button type="button" aria-pressed="'+(i===sel)+'" data-v="'+i+'">'+o+'</button>';}).join('')+'</div>';}
function wireSeg(el){all('[data-seg]',el).forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;all('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b);});g.dataset.val=b.dataset.v;});var on=one('[aria-pressed=true]',g);g.dataset.val=on?on.dataset.v:'0';});}
function stepper(id,label,v){return '<div class="stepper" data-step="'+id+'"><b>'+label+'</b><div class="ctl"><button type="button" data-d="-1" aria-label="Fewer '+label+'">−</button><span data-v>'+v+'</span><button type="button" data-d="1" aria-label="More '+label+'">+</button></div></div>';}
function wireSteppers(el){all('[data-step]',el).forEach(function(s){s.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;var v=one('[data-v]',s);v.textContent=Math.max(0,+v.textContent+ +b.dataset.d);});});}
function stepVal(el,id){return +one('[data-step="'+id+'"] [data-v]',el).textContent;}

/* ---------- Today ---------- */
function rToday(){
  var cur=current(),s=steps(),doneN=s.filter(function(x){return x.done;}).length,unack=S.notices.filter(function(n){return !n.ack;});
  var hero='';
  if(S.unfit){hero='<div class="hero"><span class="pill alert"><i></i>Off assignment</span><div class="route" style="font-size:24px">Reported '+esc(S.unfit.kind.toLowerCase())+'</div><div class="meta">'+S.unfit.at+' UTC · it took effect now, without approval. You were removed from ORB-24118 and Flight Ops were told.</div></div>';}
  else{
  var nb=cur?(function(){var why=can(cur.k),wait=cur.k==='release'&&S.release==='pending',fp=cur.k==='frat'&&S.fratPend;
    return '<div class="next'+(wait||fp?' wait':'')+'"><div class="nl"><span class="ico'+(wait||fp?'':'')+'">'+ic(stepIcon(cur.k),20)+'</span><div><span class="eyebrow">'+(wait||fp?'Waiting':'Your next step')+'</span><b>'+cur.t+'</b><span>'+esc(cur.d)+'</span></div></div>'+
    (wait||fp?'':'<button class="btn pri full" data-act="'+cur.k+'">'+btnLabel(cur.k)+ic('chev',18,2.2)+'</button>')+'</div>';})():'<div class="next done"><div class="nl"><span class="ico ok">'+ic('check',20,2.2)+'</span><div><b>Trip day complete</b><span>Flight log submitted and duty ended. Rest starts now.</span></div></div></div>';
  hero='<div class="hero"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="eyebrow">Today · '+LEG.ref+'</span>'+statusPill()+'</div>'+
    '<button data-open-trip style="all:unset;display:block;cursor:pointer;width:100%"><div class="route">'+LEG.from+'<span class="ar">→</span>'+LEG.to+'</div><div class="meta">'+LEG.reg+' · '+LEG.model+' · you are PIC with '+SIC.name+'</div>'+
    '<div class="times"><div><span>Departs</span><b>'+loc(LEG.out,'TEB')+'</b><span>'+LEG.out+' UTC</span></div><div><span>Arrives</span><b>'+loc(LEG.inn,'VNY')+'</b><span>'+LEG.inn+' UTC</span></div></div></button>'+
    '<div class="prog" aria-label="'+doneN+' of '+s.length+' steps done">'+s.map(function(x){return '<i class="'+(x.done?'ok':(cur&&x.k===cur.k?'on':''))+'"></i>';}).join('')+'</div>'+nb+'</div>';}
  var duty=S.duty?(function(){var end=S.dutyEnd||S.now,used=mins(end)-mins(S.duty),pct=Math.min(100,Math.round(used/840*100));
    return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><span class="eyebrow">Duty today</span><span class="pill '+(S.dutyEnd?'mute':'ok')+'"><i></i>'+(S.dutyEnd?'Off duty':'On duty')+'</span></div>'+
      '<div style="display:flex;align-items:baseline;gap:8px;margin:10px 0 8px"><b style="font-size:26px;letter-spacing:-.02em">'+dur(S.duty,end)+'</b><span class="muted small">of the 14 h company limit</span></div>'+
      '<div style="height:8px;border-radius:99px;background:var(--line);overflow:hidden"><div style="height:100%;width:'+pct+'%;background:var(--accent-grad);border-radius:99px;transition:width .6s var(--z)"></div></div>'+
      '<div class="small muted" style="margin-top:10px">Report '+S.duty+' UTC'+(S.dutyEnd?' · release '+S.dutyEnd+' UTC':' · limit reached at '+hm(mins(S.duty)+840)+' UTC')+'. You are asked for a fatigue check-in if duty passes 12 h.</div></div>';})():'';
  var notices=unack.length?'<div class="sec"><span class="eyebrow">To acknowledge</span></div><div class="list">'+unack.map(function(n){return '<button class="li" data-notice="'+n.id+'"><span class="ico warn">'+ic('bell',20)+'</span><span class="lc"><span class="lt">'+esc(n.title)+'</span><span class="ls">'+esc(n.x)+'</span></span><span class="chev">'+ic('chev',18)+'</span></button>';}).join('')+'</div>':'';
  var quick='<div class="sec"><span class="eyebrow">Quick actions</span></div><div class="list">'+
    li('phone','Call OCC','Numbers work with no signal','call')+li('chat','Message Flight Ops','Dispatch and OCC','chatops')+li('wrench','Log a squawk','On '+LEG.reg,'squawk')+li('alert','Report sick or fatigued','Takes effect now, no approval needed','sick','alert')+'</div>';
  return '<header class="ah"><div style="display:flex;flex-direction:column;gap:2px;flex:1"><span class="muted small">'+greet()+', '+ME.first+'</span><h1>Today</h1></div><button class="avatar" data-tab-go="me" aria-label="Me">'+ME.ini+'</button></header>'+
    '<div class="bd">'+hero+(duty?'<div style="height:14px"></div>'+duty:'')+notices+quick+'<p class="small muted" style="text-align:center;margin:22px 0 0"><span class="sample">Sample data</span></p></div>';}
function li(icon,t,s,a,tone){return '<button class="li" data-q="'+a+'"><span class="ico'+(tone?' '+tone:'')+'">'+ic(icon,20)+'</span><span class="lc"><span class="lt">'+t+'</span>'+(s?'<span class="ls">'+s+'</span>':'')+'</span><span class="chev">'+ic('chev',18)+'</span></button>';}
function greet(){var h=mins(S.now)/60+(-5);h=(h+24)%24;return h<12?'Good morning':h<18?'Good afternoon':'Good evening';}
function stepIcon(k){return {accept:'plane',duty:'clock',ffd:'ucheck',checkin:'clip',frat:'shield',release:'doc',ms:'flag',log:'book',end:'clock'}[k];}
function btnLabel(k){return {accept:'Review and accept',duty:'Report for duty',ffd:'Declare Fit for Duty',checkin:'Check in',frat:'Start the FRAT',release:'Review the release',ms:'Post '+(nextMs()||''),log:'Complete the flight log',end:'End duty'}[k];}
function statusPill(){if(S.unfit)return '<span class="pill alert"><i></i>Off assignment</span>';if(S.ms.Landed)return '<span class="pill ok"><i></i>Landed</span>';if(S.ms.Departed)return '<span class="pill ok"><i></i>In flight</span>';
  if(S.release==='accepted')return '<span class="pill ok"><i></i>Released</span>';if(S.release==='held')return '<span class="pill warn"><i></i>Release held</span>';if(S.release==='released')return '<span class="pill"><i></i>Release ready</span>';if(!S.accepted)return '<span class="pill warn"><i></i>To accept</span>';return '<span class="pill mute"><i></i>Not released</span>';}

/* ---------- Trip ---------- */
function rTrip(){
  var s=steps(),cur=current();
  var st=s.map(function(x,i){var cls=x.done?'done':(x.held?'held':(cur&&x.k===cur.k&&!S.unfit?'now':''));return '<button class="st '+cls+'" data-act="'+x.k+'"><span class="sd">'+(x.done?ic('check',18,2.4):(x.held?'!':i+1))+'</span><span class="sc"><b>'+x.t+'</b><span>'+esc(x.d)+'</span></span><span class="sa">'+ic('chev',18)+'</span></button>';}).join('');
  var ms=MS.map(function(m){var t=S.ms[m],n=!t&&m===nextMs();return '<div class="msr '+(t?'done':(n?'next':'pend'))+'"><i>'+(t?ic('check',12,3):'')+'</i><b>'+m+'</b><em>'+(t?t+' UTC':(n?'Next':''))+'</em></div>';}).join('');
  var crewSt=function(name,ffd,chk){return '<span class="small muted">'+(ffd?'Fit for Duty '+ffd:'Not declared yet')+' · '+(chk?'checked in '+chk:'not checked in')+'</span>';};
  return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Today</button><h2>'+LEG.from+' → '+LEG.to+'</h2><span style="width:72px"></span></header><div class="bd">'+
   '<div class="hero"><div style="display:flex;justify-content:space-between;align-items:center"><span class="eyebrow">'+LEG.ref+' · Fri, Nov 6</span>'+statusPill()+'</div><div class="route">'+LEG.from+'<span class="ar">→</span>'+LEG.to+'</div><div class="meta">'+LEG.reg+' · '+LEG.model+' · Part 135 · '+LEG.pax+' passengers</div>'+
   '<div class="times"><div><span>Departs</span><b>'+loc(LEG.out,'TEB')+'</b><span>'+LEG.out+' UTC</span></div><div><span>Arrives</span><b>'+loc(LEG.inn,'VNY')+'</b><span>'+LEG.inn+' UTC</span></div></div>'+
   (S.delay?'<div class="note warn" style="margin-top:12px">'+ic('flag',18)+'<span>Delay reported '+S.delay.at+' UTC · new estimate '+S.delay.est+' UTC · '+esc(S.delay.why)+'</span></div>':'')+'</div>'+
   '<div class="sec"><span class="eyebrow">Trip day</span></div><div class="steps">'+st+'</div>'+
   '<div class="sec"><span class="eyebrow">Milestones</span>'+(S.ms.Departed||S.unfit?'':'<button class="lnk" data-q="delay">Report a delay</button>')+'</div><div class="card"><div class="ms">'+ms+'</div>'+
   (nextMs()&&!S.unfit?'<button class="btn sec full" style="margin-top:14px" data-act="ms">Post '+nextMs()+'</button>':'')+'</div>'+
   '<div class="sec"><span class="eyebrow">Crew</span></div><div class="card crew"><div class="cm"><span class="avatar">'+ME.ini+'</span><div class="lc"><b>'+ME.name+' · PIC</b>'+crewSt(ME.name,S.ffd,S.checkin&&S.checkin.at)+'</div></div>'+
   '<div class="cm"><span class="avatar">'+SIC.ini+'</span><div class="lc"><b>'+SIC.name+' · SIC</b>'+crewSt(SIC.name,S.evFfd,S.evCheck)+'</div><button class="ib" data-q="chattrip" aria-label="Message the crew">'+ic('chat',20)+'</button></div></div>'+
   '<div class="sec"><span class="eyebrow">Aircraft and services</span></div><div class="card"><div class="kv"><div><span>Aircraft</span><b>'+LEG.reg+' · '+LEG.model+'</b></div><div><span>Airframe</span><b>'+(S.log?S.log.hours.toFixed(1):LEG.hours.toFixed(1))+' h</b></div>'+
   '<div><span>Squawks and MEL</span><b>'+(S.squawks.length?S.squawks.length+' logged today':'None open')+'</b></div><div><span>Passengers</span><b>'+LEG.pax+' on the manifest</b></div>'+
   '<div><span>Catering</span><b>For 4 · on board</b></div><div><span>Fuel</span><b>'+(S.fuel?S.fuel.gal+' US gal ordered':'No fuel order')+'</b></div></div>'+
   '<div style="display:flex;gap:10px;margin-top:16px"><button class="btn sec sm" style="flex:1" data-q="fuel">'+ic('fuel',18)+'Order fuel</button><button class="btn sec sm" style="flex:1" data-q="squawk">'+ic('wrench',18)+'Log a squawk</button></div></div>'+
   '<div class="sec"><span class="eyebrow">Help</span></div><div class="list">'+li('phone','Call OCC','Saved on this phone','call')+li('chat','Message Flight Ops','About this trip','chatops')+'</div>'+
   '<p style="text-align:center;margin:20px 0 0"><span class="sample">Sample data</span></p></div>';}

/* ---------- step screens and sheets ---------- */
function acceptSheet(){sheet({title:'Accept ORB-24118',sub:'TEB → VNY · Fri, Nov 6 · '+LEG.out+' UTC · you are PIC',body:'<div class="kv" style="margin-bottom:16px"><div><span>Aircraft</span><b>'+LEG.reg+' · '+LEG.model+'</b></div><div><span>SIC</span><b>'+SIC.name+'</b></div><div><span>Departs</span><b>'+loc(LEG.out,'TEB')+'</b></div><div><span>Arrives</span><b>'+loc(LEG.inn,'VNY')+'</b></div></div><div class="note">'+ic('info',18)+'<span>ORBY checked your duty, rest and qualifications before assigning you. If you can’t fly it, call or message Flight Ops.</span></div>',
  actions:[{label:'Call Flight Ops',cls:'sec',onClick:function(){setTimeout(callSheet,340);}},{label:'Accept the trip',cls:'pri',onClick:function(){at('06:50');S.accepted=S.now;refresh();toast('Trip accepted. Flight Ops can see it.');}}]});}
function dutySheet(){sheet({title:'Report for duty',sub:'Starts today’s duty period in your duty record',body:field({id:'dt',label:'Report time (UTC)',v:hm(Math.max(mins(S.now),mins('06:52'))),mode:'numeric',hint:'The time you started duty. Your 14 h company limit counts from here.'}),
  actions:[{label:'Cancel'},{label:'Start duty',cls:'pri',onClick:function(el){var v=val(el,'dt');if(!timeOk(v))return err(el,'dt','Enter a time as HH:MM in UTC.');at(v);S.duty=v;refresh();toast('On duty from '+v+' UTC.');}}]});}
function openFfd(){push(function(){return screen(rFfd(),{notabs:true,render:rFfd,name:'ffd'});});setTimeout(function(){var s=top();wireFfd(s);},20);}
function rFfd(){var q=[['I am fit for this duty','No illness, injury, medication or fatigue that affects my ability to fly today.'],['I have had the required rest','Rest before this duty meets 135.273 and your company rules.'],['My outside flying is declared','Any flying for other operators is declared below. It counts in the 135.267 totals.']];
  return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Trip</button><h2>Fit for Duty</h2><span style="width:72px"></span></header><div class="bd">'+
   (S.ffd?'<div class="note ok" style="margin-bottom:16px">'+ic('check',18,2.2)+'<span>Declared '+S.ffd+' UTC for ORB-24118. If anything changes, withdraw it here. The release is then blocked until you declare again.</span></div>':'<p class="muted small" style="margin:4px 4px 16px">Answer three questions for this release. Each crew member declares for themselves; your answer is kept with the release.</p>')+
   q.map(function(x,i){return '<label class="opt"><input type="checkbox" data-ffq="'+i+'"'+(S.ffd?' checked disabled':'')+'><span><b>'+x[0]+'</b><span>'+x[1]+'</span></span></label>';}).join('')+
   '<div class="fld" style="margin-top:8px"><span class="lb">Outside flying since your last declaration</span>'+stepper('out','Hours',S.outside||0)+'<span class="hint">None declared so far. Flying for other operators counts in the 135.267(a) totals.</span></div>'+
   '<span class="err" data-err="ffq"></span><div style="height:8px"></div>'+
   (S.ffd?'<button class="btn danger full" data-ffw>Withdraw Fit for Duty</button>':'<button class="btn pri full" data-ffd>Declare Fit for Duty</button>')+
   '<p class="tiny muted" style="margin:14px 4px 0">Question wording is a sample. Your company sets the questions.</p></div>';}
function wireFfd(s){wireSteppers(s);}
function declareFfd(s){var ok=all('[data-ffq]',s).every(function(c){return c.checked;});if(!ok){var e=one('[data-err=ffq]',s);e.textContent='Confirm all three to declare. If you can’t, report sick or fatigued instead.';return;}
  S.outside=stepVal(s,'out');at('06:55');S.ffd=S.now;refresh();pop();toast('Fit for Duty declared '+S.ffd+' UTC.');maybeRelease();}
function withdrawFfd(){sheet({title:'Withdraw Fit for Duty?',sub:'Your 06:55 declaration stays on record.',body:'<div class="note warn">'+ic('alert',18)+'<span>The release is blocked until you declare again'+(S.release==='accepted'||S.release==='released'?', and the current release is revoked. Dispatch releases it again and you accept again':'')+'. Flight Ops are told now.</span></div>',
  actions:[{label:'Keep it'},{label:'Withdraw',cls:'danger',onClick:function(){S.ffd=null;if(S.release!=='none')S.release='held';S.relAcc=null;refresh();if(top().__name==='ffd')pop();toast('Fit for Duty withdrawn. Flight Ops were told.');}}]});}

function openCheckin(){push(function(){return screen(rCheck(),{notabs:true,render:rCheck,name:'checkin'});});setTimeout(function(){wireCheck(top());},20);}
var shots=0;
function rCheck(){return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Trip</button><h2>Check in</h2><span style="width:72px"></span></header><div class="bd">'+
  '<p class="muted small" style="margin:4px 4px 16px">At '+LEG.reg+' before departure. Each crew member checks in with at least one condition photo.</p>'+
  '<div class="fld"><span class="lb">Condition photos</span><div class="photos" data-photos>'+photoTiles()+'</div><span class="hint">Walk-around photos. They are linked to any damage report.</span><span class="err" data-err="ph"></span></div>'+
  '<div class="fld"><span class="lb">Previous crew’s report</span><div class="card" style="padding:14px 16px"><b style="font-size:15px">VNY → TEB · Wed, Nov 4 · '+'James Whitaker, PIC</b><p class="small muted" style="margin:4px 0 0">No defects. Cabin cleaned and restocked at TEB.</p></div>'+
  '<label class="opt" style="margin-top:10px"><input type="checkbox" data-prev><span><b>I have read the previous crew’s report</b></span></label><span class="err" data-err="prev"></span></div>'+
  field({id:'hrs',label:'Airframe hours on the aircraft',v:LEG.hours.toFixed(1),mode:'decimal',hint:'Last flight log: '+LEG.hours.toFixed(1)+' h. A different reading means it may have flown since.'})+
  '<button class="btn pri full" data-chk>Check in</button><p class="tiny muted" style="margin:14px 4px 0"><span class="sample">Sample</span> previous report.</p></div>';}
function photoTiles(){var h='';for(var i=0;i<shots;i++)h+='<div class="ph got">'+ic('cam',22)+'<span>Photo '+(i+1)+'</span></div>';return h+'<label class="ph" aria-label="Add a condition photo">'+ic('cam',24)+'<input type="file" accept="image/*" capture="environment" data-file></label>';}
function wireCheck(s){s.addEventListener('change',function(e){if(e.target.matches('[data-file]')&&e.target.files.length){shots++;one('[data-photos]',s).innerHTML=photoTiles();one('[data-err=ph]',s).textContent='';}});}
function doCheck(s){var ok=true;if(!shots){one('[data-err=ph]',s).textContent='Add at least one condition photo.';ok=false;}
  if(!one('[data-prev]',s).checked){one('[data-err=prev]',s).textContent='Read and acknowledge the previous crew’s report.';ok=false;}else one('[data-err=prev]',s).textContent='';
  var h=val(s,'hrs');if(!/^\d+(\.\d)?$/.test(h.replace(/,/g,''))){err(s,'hrs','Enter the reading, for example '+LEG.hours.toFixed(1)+'.');ok=false;}else err(s,'hrs','');
  if(!ok)return;var diff=Math.abs(parseFloat(h.replace(/,/g,''))-LEG.hours)>0.05;at('07:12');S.checkin={at:S.now,photos:shots,hours:h,diff:diff};S.evCheck='07:12';shots=0;refresh();pop();
  toast(diff?'Checked in. The reading differs from the last flight log, so ops are asked to check.':'Checked in '+S.now+' UTC. Elena Vasquez checked in too.');}

function openFrat(){push(function(){return screen(rFrat(),{notabs:true,render:rFrat,name:'frat'});});setTimeout(function(){wireFrat(top());},20);}
function rFrat(){var ro=!!S.frat;var sel=ro?S.frat.sel:FRAT.map(function(f){return f[3];});
  return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Trip</button><h2>FRAT</h2><span style="width:72px"></span></header><div class="bd">'+
  '<div class="score" data-score></div><p class="muted small" style="margin:0 4px 16px">Only the assigned PIC can submit. Any red item makes the FRAT high, and a high FRAT needs approval before release.</p>'+
  FRAT.map(function(f,i){return '<div class="grp"><div class="fld" style="margin-bottom:8px"><span class="lb">'+f[0]+'</span><span class="hint">'+f[1]+'</span></div>'+
    f[2].map(function(o,j){return '<label class="opt" style="padding:12px 14px"><input type="radio" name="fr'+i+'" value="'+j+'"'+(sel[i]===j?' checked':'')+(ro?' disabled':'')+'><span style="flex:1;display:flex;justify-content:space-between;gap:10px"><b style="font-weight:600">'+o[0]+'</b><span class="pill '+(o[2]?'alert':o[1]?'warn':'ok')+'">'+(o[2]?'Red':o[1])+'</span></span></label>';}).join('')+'</div>';}).join('')+
  (ro?'':'<button class="btn pri full" data-frat>Submit the FRAT</button>')+'<p class="tiny muted" style="margin:14px 4px 0"><span class="sample">Sample</span> FRAT items and scores. Your FRAT Parameters file sets them.</p></div>';}
function fratCalc(s){var sel=FRAT.map(function(f,i){var c=one('input[name=fr'+i+']:checked',s);return c?+c.value:0;});var sc=0,red=false;sel.forEach(function(j,i){sc+=FRAT[i][2][j][1];if(FRAT[i][2][j][2])red=true;});
  var b=BANDS.filter(function(x){return sc>=x[0]&&sc<=x[1];})[0];if(red)b=BANDS[2];return {sel:sel,score:sc,band:b[2],tone:b[3],red:red};}
function wireFrat(s){var up=function(){var c=S.frat||fratCalc(s);one('[data-score]',s).innerHTML='<div><span class="eyebrow">Score</span><br><b>'+c.score+'</b></div><span class="pill '+(c.tone||BANDS.filter(function(x){return x[2]===c.band;})[0][3])+'"><i></i>'+c.band+(c.red?' · red item':'')+'</span>';};up();s.addEventListener('change',up);}
function submitFrat(s){var c=fratCalc(s);at('07:20');S.frat={sel:c.sel,score:c.score,band:c.band,tone:c.tone,red:c.red,at:S.now};
  if(c.band==='High'){S.fratPend=true;refresh();pop();toast('High FRAT sent for approval. The release waits for the decision.');
    setTimeout(function(){S.fratPend=false;at('07:34');refresh();banner('FRAT approved','Approved by the Director of Safety · 07:34 UTC',null);maybeRelease();},3200);}
  else{refresh();pop();toast('FRAT submitted · score '+c.score+' · '+c.band+'.');maybeRelease();}}

function releaseSheet(){sheet({title:'Release · ORB-24118',sub:'Released by Peter Lindgren, Chief Pilot · '+S.relAt+' UTC',body:
  '<div class="list" style="margin-bottom:14px">'+[['ucheck','Fit for Duty','You '+S.ffd+' · Elena Vasquez '+S.evFfd],['clip','Check-in',S.checkin?'Both crew checked in '+S.checkin.at:'Not checked in yet · warning only'],['shield','FRAT','Score '+S.frat.score+' · '+S.frat.band],['wrench','MEL and squawks','None open on '+LEG.reg],['clock','Duty','Within the 14 h company limit']].map(function(r){return '<div class="li" style="cursor:default"><span class="ico ok">'+ic(r[0],20)+'</span><span class="lc"><span class="lt">'+r[1]+'</span><span class="ls">'+r[2]+'</span></span></div>';}).join('')+'</div>'+
  '<div class="note">'+ic('info',18)+'<span>Only the PIC accepts the release. Departed can be posted once it is accepted.</span></div>',
  actions:[{label:'Not now'},{label:'Accept the release',cls:'pri',onClick:function(){at(hm(mins(S.relAt)+2));S.release='accepted';S.relAcc=S.now;refresh();toast('Release accepted '+S.now+' UTC.');}}]});}

function msSheet(m){var body='',defT=hm(Math.max(mins(S.now),mins(MST[m])));
  if(m==='Departed'&&S.release!=='accepted'){toast('Accept the release first. Departed can only be posted on a released trip.');return;}
  if(m==='Passengers boarded')body=stepper('pax','Passengers',LEG.pax)+'<p class="hint" style="margin:8px 4px 16px;font-size:13.5px;color:var(--mute)">Against '+LEG.pax+' on the manifest. Fewer shows as a no-show.</p>';
  if(m==='Departed')body='<div class="row2" style="margin-bottom:14px">'+field({id:'mo',label:'OUT (UTC)',v:'08:31',mode:'numeric'})+field({id:'mf',label:'OFF (UTC)',v:'08:42',mode:'numeric'})+'</div>';
  if(m==='Landed')body='<div class="row2" style="margin-bottom:14px">'+field({id:'mn',label:'ON (UTC)',v:'14:08',mode:'numeric'})+field({id:'mi',label:'IN (UTC)',v:'14:16',mode:'numeric'})+'</div><div class="note" style="margin-bottom:14px">'+ic('book',18)+'<span>Posting Landed opens your flight log.</span></div>';
  else body+=m==='Departed'?'':field({id:'mt',label:'Time it happened (UTC)',v:defT,mode:'numeric',hint:'The time of the event, not the time you post it.'});
  sheet({title:m,sub:'ORB-24118 · Ops, OCC and the client portal see it',body:body,mount:wireSteppers,actions:[{label:'Cancel'},{label:'Post '+m,cls:'pri',onClick:function(el){
    var t;
    if(m==='Departed'){var o=val(el,'mo'),f=val(el,'mf');if(!timeOk(o))return err(el,'mo','Enter OUT as HH:MM.');if(!timeOk(f))return err(el,'mf','Enter OFF as HH:MM.');if(mins(f)<mins(o))return err(el,'mf','OFF is before OUT.');S.mv.out=o;S.mv.off=f;t=o;}
    else if(m==='Landed'){var n=val(el,'mn'),i=val(el,'mi');if(!timeOk(n))return err(el,'mn','Enter ON as HH:MM.');if(!timeOk(i))return err(el,'mi','Enter IN as HH:MM.');if(mins(i)<mins(n))return err(el,'mi','IN is before ON.');if(mins(n)<mins(S.mv.off||'00:00'))return err(el,'mn','ON is before OFF ('+S.mv.off+').');S.mv.on=n;S.mv.inn=i;t=i;}
    else{t=val(el,'mt');if(!timeOk(t))return err(el,'mt','Enter a time as HH:MM in UTC.');}
    if(m==='Passengers boarded'){S.boarded=stepVal(el,'pax');}
    var prev=S.now;at(t);S.ms[m]=t;refresh();
    toast(m+' posted '+t+' UTC'+(m==='Passengers boarded'&&S.boarded<LEG.pax?' · '+(LEG.pax-S.boarded)+' no-show':'')+'.',function(){delete S.ms[m];if(m==='Departed'){delete S.mv.out;delete S.mv.off;}if(m==='Landed'){delete S.mv.on;delete S.mv.inn;}S.now=prev;tick();refresh();});
    if(m==='Landed')setTimeout(function(){banner('Flight log open','Due within 24 h of block-in · tap to complete',function(){act('log');});},700);}}]});}

function openLog(){push(function(){return screen(rLog(),{notabs:true,render:rLog,name:'log'});});setTimeout(function(){var s=top();wireSeg(s);wireSteppers(s);},20);}
function rLog(){var L=S.log,ro=!!L,ft=dec(S.mv.off,S.mv.on),bt=dec(S.mv.out,S.mv.inn);
  var times='<div class="row2" style="margin-bottom:12px">'+field({id:'lo',label:'OUT',v:L?L.out:S.mv.out,mode:'numeric'})+field({id:'lf',label:'OFF',v:L?L.off:S.mv.off,mode:'numeric'})+'</div><div class="row2" style="margin-bottom:6px">'+field({id:'ln',label:'ON',v:L?L.on:S.mv.on,mode:'numeric'})+field({id:'li',label:'IN',v:L?L.inn:S.mv.inn,mode:'numeric'})+'</div>'+
    '<p class="small muted" style="margin:6px 4px 18px">Block '+bt+' h · flight '+ft+' h · from Movement Times. Correct them here if they are wrong.</p>';
  return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Trip</button><h2>Flight log</h2><span style="width:72px"></span></header><div class="bd">'+
   (ro?'<div class="note ok" style="margin-bottom:16px">'+ic('check',18,2.2)+'<span>Submitted '+L.at+' UTC. Ops review it. You can correct a submitted log for 3 days.</span></div>':'<p class="muted small" style="margin:4px 4px 16px">'+LEG.ref+' · '+LEG.reg+' · due within 24 h of block-in ('+S.mv.inn+' UTC).</p>')+
   '<div class="sec" style="margin-top:0"><span class="eyebrow">Times (UTC)</span></div>'+times+
   '<div class="sec"><span class="eyebrow">Crew</span></div><div class="fld"><span class="lb">Pilot flying</span>'+seg('pf',['You','Elena Vasquez'],L?L.pf:0)+'</div>'+
   '<div class="sec"><span class="eyebrow">Takeoffs, landings and approaches</span></div><div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px">'+stepper('tod','Day takeoffs',L?L.tod:0)+stepper('ton','Night takeoffs',L?L.ton:1)+stepper('ldd','Day landings',L?L.ldd:1)+stepper('ldn','Night landings',L?L.ldn:0)+stepper('apr','Instrument approaches',L?L.apr:0)+'</div>'+
   '<div class="row2" style="margin-bottom:16px">'+field({id:'nt',label:'Night (h)',v:L?L.nt:'0.4',mode:'decimal'})+field({id:'it',label:'Instrument (h)',v:L?L.it:'0.0',mode:'decimal'})+'</div>'+
   '<div class="sec"><span class="eyebrow">Fuel</span></div><div class="row2" style="margin-bottom:12px">'+field({id:'fs',label:'Fuel start (lb)',v:L?L.fs:'14,200',mode:'numeric'})+field({id:'fa',label:'Fuel added (US gal)',v:L?L.fa:(S.fuel?S.fuel.gal:''),mode:'numeric',ph:'0 if none'})+'</div>'+field({id:'fe',label:'Fuel end (lb)',v:L?L.fe:'3,900',mode:'numeric'})+
   '<div class="sec"><span class="eyebrow">Engines</span></div><div class="row2" style="margin-bottom:12px">'+field({id:'e1',label:'Engine 1 (h)',v:L?L.e1:ft,mode:'decimal'})+field({id:'e2',label:'Engine 2 (h)',v:L?L.e2:ft,mode:'decimal'})+'</div>'+field({id:'e3',label:'Engine 3 (h)',v:L?L.e3:ft,mode:'decimal'})+
   '<p class="small muted" style="margin:-4px 4px 18px">No APU on '+LEG.reg+'.</p>'+
   (ro?'':'<span class="err" data-err="lg"></span><button class="btn pri full" data-log>Submit the flight log</button>')+'<p class="tiny muted" style="margin:14px 4px 0"><span class="sample">Sample</span> fuel figures.</p></div>';}
function submitLog(s){var t={};['lo','lf','ln','li'].forEach(function(k){t[k]=val(s,k);});
  for(var k in t)if(!timeOk(t[k]))return err(s,k,'Enter as HH:MM.');else err(s,k,'');
  if(mins(t.lf)<mins(t.lo))return err(s,'lf','OFF is before OUT.');if(mins(t.ln)<mins(t.lf))return err(s,'ln','ON is before OFF.');if(mins(t.li)<mins(t.ln))return err(s,'li','IN is before ON.');
  if(mins(t.li)>mins(S.now)+1)return err(s,'li','IN is later than now. Save the log after block-in.');
  var num=function(id){return parseFloat(val(s,id).replace(/,/g,''));};
  if(val(s,'fa')===''||isNaN(num('fa')))return err(s,'fa','Enter fuel added in US gallons, 0 if none.');err(s,'fa','');
  if(isNaN(num('fs')))return err(s,'fs','Enter fuel at start in lb.');if(isNaN(num('fe')))return err(s,'fe','Enter fuel at end in lb.');
  if(num('fe')>num('fs')+num('fa')*6.7)return err(s,'fe','Fuel end is more than fuel start. Fuel added before departure belongs in fuel start.');err(s,'fe','');
  var ft=parseFloat(dec(t.lf,t.ln));at(hm(mins(S.ms.Landed)+19));
  S.log={at:S.now,out:t.lo,off:t.lf,on:t.ln,inn:t.li,pf:+(one('[data-seg=pf]',s).dataset.val||0),tod:stepVal(s,'tod'),ton:stepVal(s,'ton'),ldd:stepVal(s,'ldd'),ldn:stepVal(s,'ldn'),apr:stepVal(s,'apr'),nt:val(s,'nt'),it:val(s,'it'),fs:val(s,'fs'),fa:val(s,'fa'),fe:val(s,'fe'),e1:val(s,'e1'),e2:val(s,'e2'),e3:val(s,'e3'),hours:LEG.hours+ft};
  refresh();pop();toast('Flight log submitted. Ops review it.');}
function endSheet(){sheet({title:'End duty',sub:'Records your release time in the duty record',body:field({id:'de',label:'Release time (UTC)',v:hm(Math.max(mins(S.now),mins(S.ms.Landed||S.now)+30)),mode:'numeric'})+'<div class="note">'+ic('info',18)+'<span>Rest starts at your release time. ORBY checks 135.273 rest before your next duty.</span></div>',
  actions:[{label:'Cancel'},{label:'End duty',cls:'pri',onClick:function(el){var v=val(el,'de');if(!timeOk(v))return err(el,'de','Enter a time as HH:MM in UTC.');if(mins(v)<mins(S.duty))return err(el,'de','Release is before your report time ('+S.duty+').');at(v);S.dutyEnd=v;refresh();toast('Duty ended '+v+' UTC · '+dur(S.duty,v)+'.');}}]});}

/* ---------- quick actions ---------- */
function callSheet(){sheet({title:'Call',sub:'Saved on this phone, so they work with no signal',focus:false,body:'<div class="list">'+NUMBERS.map(function(n){return '<a class="li" href="tel:'+n[1].replace(/\s/g,'')+'" style="text-decoration:none;color:inherit"><span class="ico">'+ic('phone',20)+'</span><span class="lc"><span class="lt">'+n[0]+'</span><span class="ls">'+n[1]+'</span></span></a>';}).join('')+'</div><p class="tiny muted" style="margin:12px 4px 0"><span class="sample">Sample</span> numbers. Your company sets them.</p>'});}
function squawkSheet(){var ph=0;sheet({title:'Log a squawk · '+LEG.reg,sub:'Maintenance decides airworthiness. Dispatch sees it on the next release check.',
  body:field({id:'sq',label:'What’s wrong',area:true,ph:'What you saw'})+'<div class="row2" style="margin-bottom:16px">'+field({id:'ata',label:'ATA chapter',opt:true,ph:'ATA 21'})+field({id:'whr',label:'Where',opt:true,ph:'Cabin, left wing…'})+'</div>'+
  '<div class="fld"><span class="lb">Photos <span class="muted">(optional)</span></span><div class="photos" data-sqp><label class="ph">'+ic('cam',24)+'<input type="file" accept="image/*" capture="environment"></label></div></div>'+opts('aw',[['Affects airworthiness','Maintenance reviews it before the next release'],['Not an airworthiness item','Cabin or cosmetic, for example']],1),
  mount:function(el){el.addEventListener('change',function(e){if(e.target.type==='file'&&e.target.files.length){ph++;var w=one('[data-sqp]',el);w.insertAdjacentHTML('afterbegin','<div class="ph got">'+ic('cam',22)+'<span>Photo '+ph+'</span></div>');}});},
  actions:[{label:'Cancel'},{label:'Log squawk',cls:'pri',onClick:function(el){var t=val(el,'sq');if(t.length<3)return err(el,'sq','Add a note: what did you see?');var aw=one('input[name=aw]:checked',el).value==='0';S.squawks.push({x:t,aw:aw,at:S.now,ph:ph});refresh();toast('Squawk logged. Maintenance decides airworthiness.');}}]});}
function fuelSheet(){sheet({title:'Order fuel · '+LEG.reg,sub:'At TEB before ORB-24118',body:field({id:'fg',label:'Quantity (US gal)',v:S.fuel?S.fuel.gal:'',mode:'numeric',ph:'e.g. 900'})+field({id:'fn',label:'Note for the FBO',opt:true,ph:'Prist, timing…'}),
  actions:[{label:'Cancel'},{label:S.fuel?'Update the order':'Order fuel',cls:'pri',onClick:function(el){var g=val(el,'fg').replace(/,/g,'');if(!/^\d+$/.test(g)||+g<1)return err(el,'fg','Enter the quantity in US gallons.');S.fuel={gal:(+g).toLocaleString('en-US'),note:val(el,'fn'),at:S.now};refresh();toast('Fuel ordered · '+S.fuel.gal+' US gal. Fuel added on your flight log starts from this order.');}}]});}
function delaySheet(){sheet({title:'Report a delay',sub:'ORB-24118 · Ops and OCC are alerted',body:field({id:'dl',label:'New estimated departure (UTC)',v:hm(mins(LEG.out)+30),mode:'numeric'})+field({id:'dr',label:'Reason',area:true,ph:'What is causing it'}),
  actions:[{label:'Cancel'},{label:'Report delay',cls:'pri',onClick:function(el){var e=val(el,'dl'),r=val(el,'dr');if(!timeOk(e))return err(el,'dl','Enter a time as HH:MM in UTC.');if(r.length<3)return err(el,'dr','Give the reason, at least 3 characters.');S.delay={est:e,why:r,at:S.now};refresh();toast('Delay reported. Ops and OCC were alerted.');}}]});}
function sickSheet(){sheet({title:'Report sick or fatigued',sub:'It takes effect now, without approval',body:opts('sk',[['Sick',''],['Fatigued','']],0)+field({id:'sn',label:'Note for Flight Ops',opt:true,area:true})+'<div class="note alert">'+ic('alert',18)+'<span>You are taken off assignment now and removed from today’s trip. Flight Ops are told and find another crew member.</span></div>',
  actions:[{label:'Cancel'},{label:'Report now',cls:'danger',onClick:function(el){var k=one('input[name=sk]:checked',el).value==='0'?'Sick':'Fatigued';S.unfit={kind:k,at:S.now,note:val(el,'sn')};S.ffd=null;if(S.release!=='none')S.release='held';refresh();toast(k+' report sent. Flight Ops were told.');}}]});}
function noticeSheet(id){var n=S.notices.filter(function(x){return x.id===id;})[0];sheet({title:n.title,sub:'From dispatch · '+n.t+' UTC',focus:false,body:'<p style="margin:0 0 14px;font-size:16px">'+esc(n.x)+'</p>'+(n.ack?'<div class="note ok">'+ic('check',18,2.2)+'<span>Acknowledged '+n.ack+' UTC.</span></div>':'<div class="note">'+ic('info',18)+'<span>Dispatch sees when you got, opened and acknowledged it.</span></div>'),
  actions:n.ack?[{label:'Close'}]:[{label:'Later'},{label:'Acknowledge',cls:'pri',onClick:function(){n.ack=S.now;refresh();toast('Notice acknowledged.');}}]});}

/* ---------- Trips ---------- */
function rTrips(){var row=function(d,r,m,p,a){return '<button class="li"'+(a?' data-open-trip':' data-past')+'><span class="ico'+(a?'':' ok')+'">'+ic('plane',20)+'</span><span class="lc"><span class="lt">'+r+'</span><span class="ls">'+d+' · '+m+'</span></span>'+p+'<span class="chev">'+ic('chev',18)+'</span></button>';};
  return '<header class="ah"><h1>Trips</h1></header><div class="bd"><div class="sec" style="margin-top:6px"><span class="eyebrow">Today</span></div><div class="list">'+row('Fri, Nov 6 · '+LEG.out+' UTC','TEB → VNY',LEG.reg+' · PIC',statusPill(),true)+'</div>'+
   '<div class="sec"><span class="eyebrow">Next 7 days</span></div><div class="card empty" style="padding:22px">Nothing else assigned. New trips show here, and you are asked to accept them.</div>'+
   '<div class="sec"><span class="eyebrow">Past</span></div><div class="list">'+row('Wed, Nov 4','VNY → TEB','N50HV · PIC','<span class="pill ok">Log accepted</span>')+row('Mon, Nov 2','TEB → VNY','N50HV · PIC','<span class="pill ok">Log accepted</span>')+'</div>'+
   '<p style="text-align:center;margin:20px 0 0"><span class="sample">Sample data</span></p></div>';}

/* ---------- Messages ---------- */
function rMsgs(){var un=S.notices;
  return '<header class="ah"><h1>Messages</h1></header><div class="bd">'+
   '<div class="list" style="margin-top:6px">'+S.threads.map(function(t){var last=t.msgs[t.msgs.length-1];return '<button class="li" data-thread="'+t.id+'"><span class="avatar">'+(t.id==='ops'?ic('chat',18):ic('users',18))+'</span><span class="lc"><span class="lt">'+esc(t.name)+'</span><span class="ls" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc((last.w==='out'?'You: ':'')+last.x)+'</span></span><span style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="tiny muted">'+last.t+'</span>'+(t.unread?'<span class="pill" style="background:var(--accent);color:#fff;height:20px;padding:0 7px">'+t.unread+'</span>':'')+'</span></button>';}).join('')+'</div>'+
   '<div class="sec"><span class="eyebrow">Notices from dispatch</span></div><div class="list">'+un.map(function(n){return '<button class="li" data-notice="'+n.id+'"><span class="ico '+(n.ack?'ok':'warn')+'">'+ic(n.ack?'check':'bell',20)+'</span><span class="lc"><span class="lt">'+esc(n.title)+'</span><span class="ls">'+(n.ack?'Acknowledged '+n.ack+' UTC':'Acknowledgment asked')+'</span></span><span class="chev">'+ic('chev',18)+'</span></button>';}).join('')+'</div>'+
   '<p class="small muted" style="margin:16px 6px 0">The client never sees these messages.</p></div>';}
function openThread(id){var t=S.threads.filter(function(x){return x.id===id;})[0];t.unread=0;save();tabs();
  push(function(){var r=function(){return '<header class="ah sub"><button class="back" data-back>'+ic('back',22,2.2)+'Messages</button><h2>'+esc(t.name)+'</h2><button class="ib" data-q="call" aria-label="Call">'+ic('phone',20)+'</button></header><div class="bd"><p class="tiny muted" style="text-align:center;margin:6px 0">'+esc(t.sub)+'</p><div class="chat">'+
    t.msgs.map(function(m){return '<div class="bub '+m.w+'">'+(m.w==='in'?'<span class="who">'+esc(m.who)+'</span>':'')+esc(m.x)+'<span class="tm">'+m.t+' UTC'+(m.w==='out'?' · delivered':'')+'</span></div>';}).join('')+'</div></div>'+
    '<div class="compose"><textarea rows="1" placeholder="Message '+esc(t.name)+'" aria-label="Message"></textarea><button data-send aria-label="Send">'+ic('send',20)+'</button></div>';};
    var s=screen(r(),{notabs:true,render:r,name:'thread'});s.__thread=t;return s;});
  setTimeout(function(){var bd=one('.bd',top());bd.scrollTop=bd.scrollHeight;},40);}
function send(s){var ta=one('.compose textarea',s),x=ta.value.trim();if(!x)return;var t=s.__thread;t.msgs.push({w:'out',x:x,t:S.now});ta.value='';rerender(s);save();var bd=one('.bd',s);bd.scrollTop=bd.scrollHeight;}

/* ---------- Me ---------- */
function rMe(){
  return '<header class="ah"><h1>Me</h1></header><div class="bd">'+
   '<div class="card" style="display:flex;align-items:center;gap:14px"><span class="avatar" style="width:56px;height:56px;font-size:18px">'+ME.ini+'</span><div style="flex:1"><b style="font-size:18px">'+ME.name+'</b><div class="small muted">'+ME.role+' · base TEB · Example Air Charter</div></div></div>'+
   '<div class="sec"><span class="eyebrow">Duty and limits</span></div><div class="card"><div class="kv"><div><span>Today</span><b>'+(S.duty?dur(S.duty,S.dutyEnd||S.now)+(S.dutyEnd?'':' so far'):'Not on duty')+'</b></div><div><span>Company limit</span><b>14 h a duty day</b></div>'+
   '<div><span>This quarter</span><b>142.6 of 500 h</b></div><div><span>Two quarters</span><b>288.1 of 800 h</b></div><div><span>This year</span><b>611.3 of 1,400 h</b></div><div><span>Outside flying</span><b>'+(S.outside?S.outside+' h declared':'None declared')+'</b></div></div>'+
   '<p class="tiny muted" style="margin:12px 0 0">135.267(a) totals, counted from your flight logs. <span class="sample">Sample</span></p></div>'+'<div class="card" style="margin-top:14px"><div class="kv"><div><span>Flight time · last 24 h</span><b>'+(S.log?(parseFloat(dec(S.log.off,S.log.on))).toFixed(1):(S.ms.Departed&&!S.ms.Landed?dec(S.mv.off,S.now):'0.0'))+' of 10 h</b></div><div><span>Last rest</span><b>12 h 00 m · 10 h needed</b></div>'+'<div><span>Fit for Duty</span><b>'+(S.ffd?'Declared '+S.ffd+' UTC':'Not declared')+'</b></div><div><span>'+(S.dutyEnd?'Available from':'Rest must start by')+'</span><b>'+(S.dutyEnd?hm(mins(S.dutyEnd)+600)+' UTC':S.duty?hm(mins(S.duty)+840)+' UTC':'No duty today')+'</b></div></div>'+'<p class="tiny muted" style="margin:12px 0 0">135.267(b) two-pilot and 135.267(d) rest. Duty figures are kept current on this device.</p></div>'+
   '<div class="sec"><span class="eyebrow">Requests and records</span></div><div class="list">'+
   li('cal','Time off',S.timeoff.length?S.timeoff.length+' request'+(S.timeoff.length>1?'s':'')+' waiting for approval':'Request time off, or report sick or fatigued','timeoff')+
   li('book','Logbook',S.logbook?'October record '+S.logbook:'October record to review and sign','logbook',S.logbook?'':'warn')+
   li('doc','Manuals',S.manual?'GOM revision acknowledged':'GOM revision to acknowledge','manual',S.manual?'':'warn')+
   li('receipt','Expenses',S.expenses.length?S.expenses.length+' waiting for approval':'Reimbursed in the next payroll once approved','expense')+
   li('hazard','File a hazard report','Confidential: your name is never in the record','hazard')+'</div>'+
   '<div class="sec"><span class="eyebrow">App</span></div><div class="list">'+li('phone','Call numbers','Saved on this phone','call')+
   '<button class="li" data-q="dark" role="switch" aria-checked="'+S.dark+'"><span class="ico">'+ic('moon',20)+'</span><span class="lc"><span class="lt">Dark mode</span></span><span style="width:46px;height:28px;border-radius:99px;position:relative;background:'+(S.dark?'var(--accent)':'var(--line)')+'"><span style="position:absolute;top:3px;left:'+(S.dark?21:3)+'px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .2s"></span></span></button>'+
   li('sync','Synced '+S.now+' UTC','Works offline. Changes sync when you’re back online.','sync')+li('sync','Reset sample records','Start the trip day again','reset')+'</div>'+
   '<p style="text-align:center;margin:20px 0 0"><span class="sample">Sample data</span></p></div>';}
function timeoffSheet(){sheet({title:'Time off',sub:'Requests wait for approval and aren’t on the schedule until approved',body:
  (S.timeoff.length?'<div class="list" style="margin-bottom:16px">'+S.timeoff.map(function(t){return '<div class="li" style="cursor:default"><span class="ico warn">'+ic('cal',20)+'</span><span class="lc"><span class="lt">'+esc(t.from)+(t.to!==t.from?' – '+esc(t.to):'')+'</span><span class="ls">Waiting for approval'+(t.note?' · '+esc(t.note):'')+'</span></span></div>';}).join('')+'</div>':'')+
  '<div class="row2" style="margin-bottom:14px">'+field({id:'tf',label:'From',type:'date',v:'2026-11-16'})+field({id:'tt',label:'To',type:'date',v:'2026-11-17'})+'</div>'+field({id:'tn',label:'Note',opt:true,ph:'Anything Flight Ops should know'})+
  '<button class="btn ghost full" data-q="sick" style="margin-top:4px">Report sick or fatigued instead</button>',
  actions:[{label:'Cancel'},{label:'Request time off',cls:'pri',onClick:function(el){var f=val(el,'tf'),t=val(el,'tt');if(!f)return err(el,'tf','Choose the first day.');if(!t||t<f)return err(el,'tt','The last day is before the first day.');
    var d=function(v){var p=v.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2])).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'});};S.timeoff.push({from:d(f),to:d(t),note:val(el,'tn')});refresh();toast('Time off requested. It waits for approval.');}}]});}
function logbookSheet(){sheet({title:'October logbook record',sub:'Review the month and sign it. A dispute goes to records staff.',focus:false,body:
  '<div class="card" style="margin-bottom:14px"><div class="kv"><div><span>Flights</span><b>21 legs</b></div><div><span>Flight time</span><b>48.7 h</b></div><div><span>Night</span><b>6.1 h</b></div><div><span>Landings</span><b>19 day · 2 night</b></div></div><p class="tiny muted" style="margin:12px 0 0"><span class="sample">Sample</span> from your flight logs, locked once every log in the month is accepted.</p></div>'+
  (S.logbook?'<div class="note ok">'+ic('check',18,2.2)+'<span>'+esc(S.logbook)+'.</span></div>':field({id:'lbn',label:'If something is wrong, say what',opt:true,area:true,ph:'Only needed to dispute an entry'})),
  actions:S.logbook?[{label:'Close'}]:[{label:'Dispute',cls:'sec',onClick:function(el){var n=val(el,'lbn');if(n.length<3)return err(el,'lbn','Say what is wrong, at least 3 characters.');S.logbook='disputed '+S.now+' UTC · with records staff';refresh();toast('Dispute sent to records staff.');}},{label:'Sign the record',cls:'pri',onClick:function(){S.logbook='signed '+S.now+' UTC';refresh();toast('October record signed.');}}]});}
function manualSheet(){sheet({title:'GOM revision',sub:'Acknowledge within 14 days',focus:false,body:'<div class="card" style="margin-bottom:14px"><b>General Operations Manual · revision 12</b><p class="small muted" style="margin:6px 0 0">Changes to chapter 4: duty and rest, fatigue check-in after 12 h of duty.</p><p class="tiny muted" style="margin:10px 0 0"><span class="sample">Sample</span> revision.</p></div>'+
  (S.manual?'<div class="note ok">'+ic('check',18,2.2)+'<span>Acknowledged '+S.manual+' UTC. The record keeps the time and this device.</span></div>':'<label class="opt"><input type="checkbox" data-mack><span><b>I have read and understood this revision</b><span>The record keeps the time and this device.</span></span></label><span class="err" data-err="mack"></span>'),
  actions:S.manual?[{label:'Close'}]:[{label:'Later'},{label:'Acknowledge',cls:'pri',onClick:function(el){if(!one('[data-mack]',el).checked){one('[data-err=mack]',el).textContent='Tick the statement to acknowledge.';return false;}S.manual=S.now;refresh();toast('Revision acknowledged.');}}]});}
function expenseSheet(){var ph=0;sheet({title:'Add expense',sub:'It waits for approval and is reimbursed in the next payroll',body:field({id:'xw',label:'What for',ph:'Ground transport to the FBO'})+'<div class="row2" style="margin-bottom:14px">'+field({id:'xa',label:'Amount (USD)',mode:'decimal',ph:'0.00'})+field({id:'xd',label:'Date',type:'date',v:'2026-11-06'})+'</div>'+
  '<div class="fld"><span class="lb">Receipt</span><div class="photos" data-xp><label class="ph">'+ic('cam',24)+'<input type="file" accept="image/*,application/pdf" capture="environment"></label></div><span class="err" data-err="xr"></span></div><p class="tiny muted" style="margin:0 4px">Ground transport between hotel or home and the FBO on a duty day is reimbursable.</p>',
  mount:function(el){el.addEventListener('change',function(e){if(e.target.type==='file'&&e.target.files.length){ph++;one('[data-xp]',el).insertAdjacentHTML('afterbegin','<div class="ph got">'+ic('receipt',22)+'<span>Receipt</span></div>');one('[data-err=xr]',el).textContent='';}});},
  actions:[{label:'Cancel'},{label:'Submit expense',cls:'pri',onClick:function(el){if(val(el,'xw').length<3)return err(el,'xw','Say what it was for.');var a=val(el,'xa').replace(/[$,]/g,'');if(!/^\d+(\.\d{1,2})?$/.test(a)||+a<=0)return err(el,'xa','Enter the amount, for example 42.50.');if(!ph){one('[data-err=xr]',el).textContent='Add a photo of the receipt.';return false;}
    S.expenses.push({w:val(el,'xw'),a:a});refresh();toast('Expense submitted. It waits for approval.');}}]});}
function hazardSheet(){sheet({title:'File a hazard report',sub:'Confidential: you appear as Confidential reporter, never by name',body:field({id:'hz',label:'What happened',area:true,ph:'Describe the hazard'})+field({id:'hw',label:'Where',opt:true,ph:'Airport, aircraft, ramp…'}),
  actions:[{label:'Cancel'},{label:'File report',cls:'pri',onClick:function(el){if(val(el,'hz').length<10)return err(el,'hz','Describe the hazard in a few words.');S.hazards++;refresh();toast('Hazard report filed. It is in the hazard queue for review.');}}]});}

/* ---------- events ---------- */
var ROOTS={today:function(){return screen(rToday(),{render:rToday,name:'today'});},trips:function(){return screen(rTrips(),{render:rTrips,name:'trips'});},messages:function(){return screen(rMsgs(),{render:rMsgs,name:'messages'});},me:function(){return screen(rMe(),{render:rMe,name:'me'});}};
function openTrip(){push(function(){return screen(rTrip(),{render:rTrip,name:'trip'});});}
R.addEventListener('click',function(e){
  var t=e.target;
  if(t.closest('[data-back]')){pop();return;}
  var a=t.closest('[data-act]');if(a&&!a.closest('.sheet')){act(a.dataset.act);return;}
  if(t.closest('[data-open-trip]')){if(S.unfit){toast('You were removed from this trip.');return;}openTrip();return;}
  if(t.closest('[data-past]')){toast('Past trips open read-only with their flight log. Designed in the next step.');return;}
  var g=t.closest('[data-tab-go]');if(g){root(g.dataset.tabGo);return;}
  var n=t.closest('[data-notice]');if(n){noticeSheet(n.dataset.notice);return;}
  var th=t.closest('[data-thread]');if(th){openThread(th.dataset.thread);return;}
  if(t.closest('[data-ffd]')){declareFfd(top());return;} if(t.closest('[data-ffw]')){withdrawFfd();return;}
  if(t.closest('[data-chk]')){doCheck(top());return;} if(t.closest('[data-frat]')){submitFrat(top());return;} if(t.closest('[data-log]')){submitLog(top());return;}
  if(t.closest('[data-send]')){send(top());return;}
  var q=t.closest('[data-q]');if(!q)return;var k=q.dataset.q;
  if(q.closest('.sheet')&&sheetOpen){sheetOpen(true);}
  var go={call:callSheet,chatops:function(){root('messages');openThread('ops');},chattrip:function(){root('messages');openThread('trip');},squawk:squawkSheet,sick:sickSheet,fuel:fuelSheet,delay:delaySheet,
    timeoff:timeoffSheet,logbook:logbookSheet,manual:manualSheet,expense:expenseSheet,hazard:hazardSheet,
    dark:function(){S.dark=!S.dark;R.classList.toggle('dark',S.dark);refresh();},sync:function(){toast('Up to date. Synced '+S.now+' UTC.');},
    reset:function(){var d=S.dark;S=fresh();S.dark=d;shots=0;save();tick();root('today');toast('Sample records reset.');}}[k];
  if(go)setTimeout(go,q.closest('.sheet')?330:0);
});
R.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&e.target.matches('.compose textarea')){e.preventDefault();send(top());}});
R.classList.toggle('dark',!!S.dark);tick();root('today');
window.__crew={S:function(){return S;},act:act};
})();
/* orby-type-scale-v1 */
