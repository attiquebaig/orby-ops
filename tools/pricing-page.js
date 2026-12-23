/* pricing page */
(function(){
var root=document.querySelector('[data-ppage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={plus:'M12 5v14M5 12h14',ok:'M5 12.5l4.5 4.5L19 7.5',info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
 edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',tag:'M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
 radar:'M12 12l6-6M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5',search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',star:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
 arrow:'M5 12h14M13 6l6 6-6 6',chev:'M9 6l6 6-6 6',plane:'M10.5 21l1.5-5 7-2.5V11l-7 1-1-7.5L9 4l-1 8-4.5 1-1 2.5 5.5 0z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',history:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',ticket:'M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM13 7v10',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo,soon=window.__orbySoon;
var PHONE=matchMedia('(max-width:760px)');
/*@@DATA@@*/
var M=FX.money,dl=FX.dlong,ds=FX.dshort,dy=FX.dyear,S=BZ.S;
var M0=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var opt=function(l,v){return l.map(function(x){var k=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return '<option value="'+esc(k)+'"'+(String(k)===String(v)?' selected':'')+'>'+esc(t)+'</option>';}).join('');};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var num=function(v){v=String(v==null?'':v).replace(/[^0-9.\-]/g,'');return v===''?NaN:parseFloat(v);};
var acBy=function(r){return (FL||[]).find(function(a){return a.reg===r;});};
var acName=function(r){var a=acBy(r);return a?r+' · '+a.model:r;};
var NOWD=FX.D(NOW_ISO);
var uid=function(p){return p+Math.random().toString(36).slice(2,7);};
var dateFmt=function(iso){return iso?ds(iso):'';};
var yr=function(iso){return FX.D(iso).getUTCFullYear();};
var rangeTxt=function(a,b){return yr(a)===yr(b)?ds(a)+' – '+ds(b)+', '+yr(b):ds(a)+', '+yr(a)+' – '+ds(b)+', '+yr(b);};

/* ---------- state ---------- */
var profiles=function(){return BZ.PROF.concat(S.profNew).filter(function(p){return !S.profDel[p.id];}).map(function(p){return Object.assign({},p,S.prof[p.id]||{});});};
var seasons=function(){return S.seasons||BZ.SEASONS;};
var events=function(){return S.events||BZ.EVENTS;};
var policies=function(){return S.policy||BZ.POLICY;};
var curPolicy=function(){var l=policies();return l[l.length-1];};
var savedRule=function(r){return Object.assign(BZ.RULE_DEF(acBy(r)),S.rules[r]||{});};
var draft={};/* unsaved pricing-rule edits per aircraft */
var ruleOf=function(r){return Object.assign(savedRule(r),draft[r]||{});};
var dirty=function(){return Object.keys(draft).some(function(r){var s=savedRule(r),d=draft[r];return Object.keys(d).some(function(k){return String(d[k])!==String(s[k]);});});};
var st={q:'',ac:'all',chip:'all',rule:(FL&&FL[0]&&FL[0].reg)||'N555EX',
  trip:{date:'2026-12-02',time:'14:00',to:'wholesale',h:3,ph:3,n:1,pax:4,legs:1,intl:false},
  calc:{ex:'Established',f:[0,0,2,4,4],fl:300,avg:30000,fee:1,pre:false}};

/* ---------- profiles ---------- */
var whenTxt=function(p){if(p.when==='within')return 'Departing within '+p.hrs+' h';if(p.when==='between')return p.yearly?ds(p.from)+' – '+ds(p.until)+' · every year':rangeTxt(p.from,p.until);return 'Always · base rate';};
var soldTxt=function(p){return p.to==='all'?'All companies':(p.cos.length===1?p.cos[0]:p.cos.length+' companies');};
var level=function(p){return p.when==='within'?3:(p.when==='between'?2:1);};
var spanDays=function(p){return p.when==='between'?Math.round((FX.D(p.until)-FX.D(p.from))/864e5)+1:9999;};
function chipCount(c){return profiles().filter(function(p){return c==='all'||(c==='drafts'?!p.active:(p.type.toLowerCase()===c&&p.active));}).length;}
function profRows(){var q=st.q.trim().toLowerCase();
  return profiles().filter(function(p){if(st.ac!=='all'&&p.ac!==st.ac)return false;if(st.chip==='drafts'&&p.active)return false;if(st.chip!=='all'&&st.chip!=='drafts'&&(p.type.toLowerCase()!==st.chip||!p.active))return false;
    return !q||[p.name,p.ac,acName(p.ac),p.type,soldTxt(p),p.cos.join(' ')].join(' ').toLowerCase().indexOf(q)>-1;})
   .sort(function(a,b){return a.ac===b.ac?(level(b)-level(a)||a.name.localeCompare(b.name)):a.ac.localeCompare(b.ac);});}
function chan(p){return '<span class="pchan" aria-label="'+(p.mkt?'On ORBY marketplace':'Not on ORBY marketplace')+', '+(p.avi?'on Avinode':'not on Avinode')+'"><i class="'+(p.mkt?'on':'')+'" title="ORBY marketplace'+(p.mkt?'':' · off')+'">'+ic('star',12,2)+'</i><i class="'+(p.avi?'on':'')+'" title="Avinode'+(p.avi?'':' · off')+'">'+ic('radar',12,2)+'</i></span>';}
function profilesHtml(){var L=profRows(),all_=profiles(),act=all_.filter(function(p){return p.active;}),acs={};act.forEach(function(p){acs[p.ac]=1;});
  var chips=[['all','All'],['wholesale','Wholesale'],['retail','Retail'],['drafts','Drafts']].map(function(c){return '<button type="button" data-pchip="'+c[0]+'" aria-pressed="'+(st.chip===c[0])+'">'+c[1]+'<span>'+chipCount(c[0])+'</span></button>';}).join('');
  var acs_=[['all','All aircraft']].concat(FL.map(function(a){return [a.reg,a.reg+' · '+a.model];}));
  var head='<div class="bhd"><div><h2>Pricing profiles</h2><p>Hourly rates for each aircraft by who you sell to and when the trip departs. The most specific active profile prices the trip.</p></div></div>'
   +'<div class="btools"><div class="bchips" role="group" aria-label="Profile type">'+chips+'</div><label class="bsel"><select class="dfield" data-pac aria-label="Aircraft">'+opt(acs_,st.ac)+'</select></label><label class="ssearch">'+ic('search',16)+'<input type="search" data-pq placeholder="Search profiles" aria-label="Search profiles" value="'+esc(st.q)+'"></label></div>';
  var rows=L.map(function(p){var a=acBy(p.ac);
    return '<div class="ltr bzpr'+(p.active?'':' draft')+'" role="row" data-prof="'+p.id+'" tabindex="0">'
     +'<span role="cell" class="pn"><b>'+esc(p.name)+'</b><small>'+esc(p.trips)+(p.active?'':' · draft')+'</small></span>'
     +'<span role="cell" data-l="Price type">'+pill(p.type,p.type==='Retail'?'accent':'')+'</span>'
     +'<span role="cell" data-l="Sold to" class="fzb">'+esc(soldTxt(p))+'<small>'+(p.to==='selected'?(p.cos.length===1?'Selected company only':esc(p.cos.join(', '))):(p.type==='Retail'?'Direct clients and ORBY members':'Brokers and other operators'))+'</small></span>'
     +'<span role="cell" data-l="Rates" class="fzb prates"><b>'+M0(p.pax)+'<span class="u"> / pax hr</span></b><small>'+M0(p.pos)+' / positioning hr</small></span>'
     +'<span role="cell" data-l="When it applies" class="fzb">'+esc(whenTxt(p))+'<small>'+(p.when==='within'?'Last-minute (ASAP)':(p.when==='between'?'Date range':'Base rate'))+'</small></span>'
     +'<span role="cell" data-l="Aircraft" class="fzb pac">'+chan(p)+'<span>'+esc(a?a.model:'')+' · <button class="fzlink" data-fleet="'+p.ac+'">'+p.ac+'</button></span></span>'
     +'<span role="cell" class="pact"><button class="ftog sm" role="switch" data-ptog="'+p.id+'" aria-checked="'+p.active+'" aria-label="'+(p.active?'Active':'Draft')+': '+esc(p.name)+'"></button>'
     +'<button class="ib sm" data-pdup="'+p.id+'" aria-label="Duplicate '+esc(p.name)+'" title="Duplicate">'+ic('copy',15)+'</button><button class="ib sm" data-pdel="'+p.id+'" aria-label="Delete '+esc(p.name)+'" title="Delete">'+ic('trash',15)+'</button></span></div>';}).join('');
  var tblH=L.length?'<div class="ltbl fzt ptbl" role="table"><div class="lth" role="row"><span>Profile</span><span>Price type</span><span>Sold to</span><span>Rates</span><span>When it applies</span><span>Aircraft</span><span>Active · actions</span></div>'+rows+'</div>'
    :'<div class="kempty">'+ic('tag',22,1.6)+'<b>'+(st.q||st.ac!=='all'||st.chip!=='all'?'No profiles match':'No pricing profiles yet')+'</b><span>'+(st.q||st.ac!=='all'||st.chip!=='all'?'Clear the search or pick another aircraft or type.':'Trips are priced from the pricing rule below until you add one.')+'</span><button class="cta-soft sm" data-pnew>'+ic('plus',14,2.2)+'New pricing profile</button></div>';
  var foot='<p class="bfoot">'+act.length+' active of '+all_.length+' profiles on '+Object.keys(acs).length+' aircraft. Precedence: departing within beats a date range, a shorter date range beats a longer one, and any condition beats the base rate. A profile for named companies beats an all-companies one at the same level. Trips no profile covers use the pricing rule below.</p>';
  return head+tblH+foot;}

function profDialog(p){var isNew=!p;var T=isNew?{name:'',ac:st.ac!=='all'?st.ac:FL[0].reg,type:'Wholesale',trips:'All trips',to:'all',cos:[],pax:'',pos:'',when:'always',from:'',until:'',yearly:false,hrs:12,mkt:true,avi:true,active:true}:JSON.parse(JSON.stringify(p));
  var seg=function(k,l){return '<div class="kseg bseg" role="radiogroup">'+l.map(function(x){return '<button type="button" role="radio" data-seg="'+k+'" data-v="'+x[0]+'" aria-checked="'+(String(T[k])===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';};
  var tg=function(k,t,s){return '<label class="fztog"><span><b>'+t+'</b><small>'+s+'</small></span><input type="checkbox" role="switch" data-pk="'+k+'"'+(T[k]?' checked':'')+'></label>';};
  var info=function(){var others=profiles().filter(function(x){return x.ac===T.ac&&x.active&&x.type===T.type&&(!p||x.id!==p.id);}).length;
    var tail=T.when==='within'?'Departing within beats every date range and the base rate.':(T.when==='between'?'A date range beats the base rate, and a shorter range beats a longer one.':'Any date range or departing-within profile beats this base rate.');
    return others+' other active '+T.type.toLowerCase()+' profile'+(others===1?'':'s')+' on '+T.ac+'. '+tail;};
  var whenBody=function(){if(T.when==='between')return '<div class="dgrid"><label class="dlab">From<input class="dfield" type="date" data-pk="from" value="'+esc(T.from)+'"></label><label class="dlab">To<input class="dfield" type="date" data-pk="until" value="'+esc(T.until)+'"></label></div>'+tg('yearly','Repeats every year','Uses the month and day only, so Dec 29 – Jan 12 applies every season.');
    if(T.when==='within')return '<label class="dlab">Hours before departure<input class="dfield" inputmode="numeric" data-pk="hrs" value="'+esc(T.hrs)+'"><small class="dm">Prices trips that depart this soon after they are booked. Use it for last-minute (ASAP) rates.</small></label>';return '';};
  var body=function(){return '<div class="dgrid"><label class="dlab"><span>Profile name <i class="req">*</i></span><input class="dfield" data-pk="name" placeholder="e.g. Falcon December Peak Season" value="'+esc(T.name)+'"></label>'
     +'<label class="dlab">Aircraft<select class="dfield" data-pk="ac">'+opt(FL.map(function(a){return [a.reg,a.reg+' · '+a.model];}),T.ac)+'</select></label></div>'
     +'<div class="dgrid"><div class="dlab">Price type'+seg('type',[['Wholesale','Wholesale'],['Retail','Retail']])+'<small class="dm">Wholesale: brokers and other operators. Retail: your direct clients and ORBY members.</small></div>'
     +'<div class="dlab">Trips'+seg('trips',[['All trips','All trips'],['Charter only','Charter only'],['Empty legs only','Empty legs only']])+'</div></div>'
     +'<div class="dlab">Sold to'+seg('to',[['all','All companies'],['selected','Selected companies']])+'</div>'
     +(T.to==='selected'?'<div class="bcos" role="group" aria-label="Companies">'+BZ.COS.map(function(c){return '<label class="bco"><input type="checkbox" data-co="'+esc(c)+'"'+(T.cos.indexOf(c)>-1?' checked':'')+'><span>'+esc(c)+'</span></label>';}).join('')+'</div>':'')
     +'<div class="dgrid"><label class="dlab"><span>Rate per passenger hour (USD) <i class="req">*</i></span><input class="dfield" inputmode="decimal" data-pk="pax" placeholder="5300" value="'+esc(T.pax)+'"><small class="dm">Occupied flight hours.</small></label>'
     +'<label class="dlab"><span>Rate per positioning hour (USD) <i class="req">*</i></span><input class="dfield" inputmode="decimal" data-pk="pos" placeholder="5300" value="'+esc(T.pos)+'"><small class="dm">Empty repositioning hours.</small></label></div>'
     +'<div class="dlab">When it applies'+seg('when',[['always','Always · base rate'],['between','Departing between'],['within','Departing within']])+'</div>'+whenBody()
     +'<h4 class="dsub">Publish to</h4><div class="fztogs">'+tg('mkt','ORBY marketplace','Members see these rates and can instant-book under your limit.')+tg('avi','Avinode','Brokers see these rates on your Avinode listing.')+tg('active','Active','Off keeps it as a draft. A draft never prices a trip.')+'</div>'
     +'<div class="bzinfo" data-pinfo>'+ic('info',16)+'<span>'+esc(info())+'</span></div><span class="derr"></span>';};
  var grab=function(el){all('[data-pk]',el).forEach(function(i){T[i.dataset.pk]=i.type==='checkbox'?i.checked:i.value;});if(T.to==='selected')T.cos=all('[data-co]',el).filter(function(i){return i.checked;}).map(function(i){return i.dataset.co;});};
  var d=dialog({wide:true,title:isNew?'New pricing profile':'Edit pricing profile',sub:isNew?'Set the rates for one aircraft, who they are for and when they apply.':esc(p.name)+' · '+p.ac,body:'<div data-pbody>'+body()+'</div>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:isNew?'Create profile':'Save profile',cls:'cta sm',onClick:function(el){grab(el);
     T.name=T.name.trim();if(!T.name)return err(el,'Give the profile a name.');
     var px=num(T.pax),po=num(T.pos);if(!(px>0))return err(el,'Enter the rate per passenger hour.');if(!(po>0))return err(el,'Enter the rate per positioning hour.');
     if(T.to==='selected'&&!T.cos.length)return err(el,'Pick at least one company, or sell to all companies.');
     if(T.when==='between'){if(!T.from||!T.until)return err(el,'Enter both dates.');if(T.until<T.from)return err(el,'The end date is before the start date.');}
     if(T.when==='within'){var h=num(T.hrs);if(!(h>=1&&h<=168))return err(el,'Hours before departure must be between 1 and 168.');T.hrs=h;}
     var rec={name:T.name,ac:T.ac,type:T.type,trips:T.trips,to:T.to,cos:T.to==='selected'?T.cos:[],pax:px,pos:po,when:T.when,from:T.from,until:T.until,yearly:!!T.yearly,hrs:T.hrs,mkt:!!T.mkt,avi:!!T.avi,active:!!T.active};
     if(isNew){rec.id=uid('pn');S.profNew.push(rec);}else S.prof[p.id]=rec;BZ.save();renderProfiles();renderTrip();
     toast(isNew?(rec.active?rec.name+' is active. It prices new quotes on '+rec.ac+'.':rec.name+' saved as a draft.'):'Profile saved. New quotes use it; quotes already sent keep their price.');}}]});
  var el=d.el,re=function(){grab(el);var b=one('[data-pbody]',el),sc=el.querySelector('.dbd');var y=sc?sc.scrollTop:0;b.innerHTML=body();if(sc)sc.scrollTop=y;};
  el.addEventListener('click',function(e){var s=e.target.closest('[data-seg]');if(!s)return;grab(el);T[s.dataset.seg]=s.dataset.v;re();});
  el.addEventListener('change',function(e){if(e.target.matches('[data-pk="ac"],[data-pk="active"]')){grab(el);one('[data-pinfo] span',el).textContent=info();}});}

/* ---------- pricing rule + sample trip ---------- */
var RF=[['rate','Hourly rate','$'],['pos','Positioning rate','$'],['minh','Minimum hours',''],['taxi','Taxi time (h)',''],['daymin','Daily minimum hours',''],['night','Overnight fee','$'],['crew','Crew fee per day','$'],['land','Default landing fee','$'],['hand','Default handling fee','$'],['intl','International fee','$'],['wait','Waiting time rate','$'],['fuel','Fuel surcharge (%)','%'],['deice','De-icing pass-through','$']];
var fmtF=function(k,v,u){if(v===''||v==null||isNaN(v))return '';return u==='$'?M0(v):String(v);};
function ruleHtml(){var r=ruleOf(st.rule),a=acBy(st.rule),d=draft[st.rule]||{},sv=savedRule(st.rule);
  var f=RF.map(function(x){var ch=d[x[0]]!=null&&String(d[x[0]])!==String(sv[x[0]]);return '<label class="dlab'+(ch?' chg':'')+'">'+x[1]+'<input class="dfield" inputmode="decimal" data-rk="'+x[0]+'" data-u="'+x[2]+'" value="'+esc(fmtF(x[0],r[x[0]],x[2]))+'"></label>';}).join('');
  var lim=r.limit==null?'':M0(r.limit);
  return '<div class="bhd"><div><h2>Pricing rule</h2><p>Default rates when no profile matches, plus the fees every quote carries.</p></div><label class="bsel"><select class="dfield" data-rac aria-label="Aircraft for the pricing rule">'+opt(FL.map(function(x){return [x.reg,x.reg+' · '+x.model];}),st.rule)+'</select></label></div>'
   +'<div class="rgrid">'+f+'</div>'
   +'<div class="rinst"><label class="fztog bare"><input type="checkbox" role="switch" data-rk="instant"'+(r.instant?' checked':'')+'><span><b>Instant book for this aircraft</b></span></label>'
   +'<label class="rlim">Instant-book limit<input class="dfield" inputmode="decimal" data-rk="limit" data-u="$" placeholder="No limit" value="'+esc(lim)+'"'+(r.instant?'':' disabled')+'></label></div>'
   +'<p class="bznote">Instant-book airports: any airport without a special rule. <b>DCA is off Instant Book</b> (slot reservation and DASSP security); trips there go out as a quote. Above the limit, a trip goes out as a quote too.</p>';}
function matchFor(T){var dep=FX.D(T.date+'T'+(T.time||'00:00')+':00Z'),hrs=(dep-NOWD)/36e5,type=T.to==='retail'?'Retail':'Wholesale',md=function(iso){return iso.slice(5);};
  var L=profiles().filter(function(p){if(!p.active||p.ac!==st.rule||p.type!==type||p.trips==='Empty legs only'||p.to!=='all')return false;
    if(p.when==='within')return hrs>=0&&hrs<=p.hrs;
    if(p.when==='between'){var d=T.date;if(!p.yearly)return d>=p.from&&d<=p.until;var a=md(p.from),b=md(p.until),x=md(d);return a<=b?(x>=a&&x<=b):(x>=a||x<=b);}
    return true;});
  L.sort(function(a,b){return level(b)-level(a)||spanDays(a)-spanDays(b);});return L[0]||null;}
function seasonFor(T){return seasons().filter(function(s){return T.date>=s.from&&T.date<=s.until&&(s.ac==='all'||s.ac===st.rule);}).sort(function(a,b){return b.mult-a.mult;})[0]||null;}
function quote(){var T=st.trip,r=ruleOf(st.rule),p=matchFor(T),s=seasonFor(T),rate=p?p.pax:r.rate,prate=p?p.pos:r.pos,mult=s?s.mult:1;
  var h=Math.max(+T.h||0,+r.minh||0,(+r.daymin||0)*(+T.n||0)),fl=FX.r2(h*rate*mult),pos=FX.r2((+T.ph||0)*prate),fuel=FX.r2((fl+pos)*(+r.fuel||0)/100),night=(+T.n||0)*(+r.night||0),days=(+T.n||0)+1,crew=days*(+r.crew||0),lh=(+T.legs||0)*((+r.land||0)+(+r.hand||0)),intl=T.intl?(+r.intl||0):0;
  var ch=FX.r2(fl+pos+fuel+night+crew+lh+intl),fet=FX.r2(ch*0.075),seg=FX.r2(SEG*(+T.pax||0)*(+T.legs||0)),allin=FX.r2(ch+fet+seg),base=FX.r2(ch-pos),fee=FX.r2(base*FEE.now/100);
  return {p:p,s:s,rate:rate,prate:prate,h:h,mult:mult,fl:fl,pos:pos,fuel:fuel,night:night,days:days,crew:crew,lh:lh,intl:intl,ch:ch,fet:fet,seg:seg,allin:allin,base:base,fee:fee,pay:FX.r2(ch-fee),r:r};}
function tripHtml(){var T=st.trip,f=function(k,l,attr){return '<label class="dlab">'+l+'<input class="dfield" data-tk="'+k+'" value="'+esc(T[k])+'" '+(attr||'inputmode="decimal"')+'></label>';};
  return '<div class="bhd"><div><h2>Sample trip</h2><p>Prices a trip on '+esc(acName(st.rule))+' with the rules on this page.</p></div></div>'
   +'<div class="bztgrid"><label class="dlab">Departs (UTC)<span class="tdt"><input class="dfield" type="date" data-tk="date" value="'+esc(T.date)+'"><input class="dfield" type="time" data-tk="time" value="'+esc(T.time)+'"></span></label>'
   +'<label class="dlab">Sold to<select class="dfield" data-tk="to">'+opt([['retail','Direct client (retail)'],['wholesale','Any other company (wholesale)']],T.to)+'</select></label>'
   +f('h','Flight hours')+f('ph','Positioning hours')+f('n','Overnights','inputmode="numeric"')+f('pax','Passengers','inputmode="numeric"')+f('legs','Passenger legs','inputmode="numeric"')
   +'<label class="fztog bare tintl"><input type="checkbox" role="switch" data-tk="intl"'+(T.intl?' checked':'')+'><span><b>International trip</b></span></label></div><div data-tout>'+tripOut()+'</div>';}
function tripOut(){var q=quote(),r=q.r,T=st.trip,row=function(l,v,cls){return '<div class="bztl'+(cls?' '+cls:'')+'"><span>'+l+'</span><b>'+v+'</b></div>';};
  var who=T.to==='retail'?'Retail':'Wholesale';
  var mt=q.p?'<div class="tmatch on">'+ic('tag',16)+'<span><b>'+esc(q.p.name)+'</b><small>'+who+' · '+esc(whenTxt(q.p))+' · '+M0(q.p.pax)+' per pax hr</small></span></div>'
     :'<div class="tmatch">'+ic('tag',16)+'<span><b>No profile matches</b><small>'+who+' · priced from the pricing rule defaults</small></span></div>';
  if(q.s)mt+='<div class="tmatch season">'+ic('cal',16)+'<span><b>'+esc(q.s.name)+' · ×'+q.s.mult.toFixed(2)+'</b><small>'+rangeTxt(q.s.from,q.s.until)+' · multiplies the hourly rate</small></span></div>';
  var hNote=q.h>(+T.h||0)?' (minimum '+q.h.toFixed(1)+' h)':'';
  var lim=r.instant?(r.limit==null?null:r.limit):-1,note;
  if(lim===-1)note='Instant Book is off for this aircraft, so every trip goes out as a quote.';else if(lim!=null&&q.allin>lim)note='Over your '+M(lim)+' instant-book limit, so this trip goes out as a quote.';else note='Within your instant-book limit, so a client can book it without a quote, unless an airport needs one.';
  note+=' Positioning legs carry no passengers, so no segment fee. On ORBY channels the client sees one total that already includes ORBY’s service fee; you see your price only.';
  return mt+'<div class="tlines">'+row('Flight time · '+q.h.toFixed(1)+' h at '+M0(q.rate)+(q.mult!==1?' × '+q.mult.toFixed(2):'')+hNote,M(q.fl))+row('Positioning · '+(+T.ph||0).toFixed(1)+' h at '+M0(q.prate),M(q.pos))
   +row('Fuel surcharge · '+(+r.fuel||0)+'% of '+M(q.fl+q.pos)+' (flight and positioning)',M(q.fuel))+row('Overnight fee · '+(+T.n||0)+' night'+((+T.n)===1?'':'s'),M(q.night))+row('Crew fee · '+q.days+' day'+(q.days===1?'':'s'),M(q.crew))
   +row('Landing and handling'+((+T.legs)>1?' · '+T.legs+' legs':''),M(q.lh))+(T.intl?row('International fee',M(q.intl)):'')
   +row('Charter price',M(q.ch),'strong')+row('Federal excise tax · 7.5% of '+M(q.ch),M(q.fet))+row('Segment fee · $'+SEG.toFixed(2)+' × '+(+T.pax||0)+' pax × '+(+T.legs||0)+' leg'+((+T.legs)===1?'':'s')+' (2026 rate)',M(q.seg))+'</div>'
   +'<div class="tall"><span>All-in, what a direct or broker client pays</span><b data-allin>'+M(q.allin)+'</b></div>'
   +'<div class="tlines sm">'+row('Per flight hour (charter price)',M(q.h?q.ch/q.h:0))+row('ORBY operator fee · '+FEE.now+'% of '+M(q.base)+', not on positioning',M(-q.fee))+row('Your payout',M(q.pay),'strong')+'</div><p class="bznote">'+note+'</p>';}

/* ---------- seasons, events, policy ---------- */
function seasonsHtml(){var S_=seasons(),E=events();
  var sRows=S_.length?S_.map(function(s){return '<div class="brow" data-srow="'+s.id+'" tabindex="0"><span class="bic">'+ic('cal',16)+'</span><span class="bb"><b>'+esc(s.name)+'</b><small>'+rangeTxt(s.from,s.until)+' · '+(s.ac==='all'?'All aircraft':esc(acName(s.ac)))+'</small></span><span class="bmult'+(s.mult<1?' down':'')+'">×'+s.mult.toFixed(2)+'<small>'+(s.mult>=1?'+'+Math.round((s.mult-1)*100)+'%':'−'+Math.round((1-s.mult)*100)+'%')+'</small></span><span class="bacts"><button class="ib sm" data-sedit="'+s.id+'" aria-label="Edit '+esc(s.name)+'">'+ic('edit',15)+'</button><button class="ib sm" data-sdel="'+s.id+'" aria-label="Delete '+esc(s.name)+'">'+ic('trash',15)+'</button></span></div>';}).join('')
     :'<p class="bempty">No seasons yet. Add one to raise or lower the hourly rate for trips that depart inside the dates.</p>';
  var eRows=E.length?E.map(function(e){return '<div class="brow" data-erow="'+e.id+'" tabindex="0"><span class="bic">'+ic('ticket',16)+'</span><span class="bb"><b>'+esc(e.name)+'</b><small>'+rangeTxt(e.from,e.until)+' · '+e.apt.join(' · ')+(e.el?' · empty legs too':'')+'</small></span><span class="bmult">'+M0(e.fee)+'<small>per leg</small></span><span class="bacts"><button class="ib sm" data-eedit="'+e.id+'" aria-label="Edit '+esc(e.name)+'">'+ic('edit',15)+'</button><button class="ib sm" data-edel="'+e.id+'" aria-label="Delete '+esc(e.name)+'">'+ic('trash',15)+'</button></span></div>';}).join('')
     :'<p class="bempty">No event fees yet.</p>';
  return '<div class="bhd"><div><h2>Seasonal rates</h2><p>Multiplies the hourly rate for trips that depart inside the dates.</p></div><button class="cta-soft sm" data-snew>'+ic('plus',14,2.2)+'Add season</button></div><div class="blist">'+sRows+'</div>'
   +'<div class="bhd sub"><div><h3>Special event fees</h3><p>One fee per leg (the highest that matches), on the airport-local date of departure or arrival. Passenger legs only; empty legs only when set on the fee.</p></div><button class="cta-soft sm" data-enew>'+ic('plus',14,2.2)+'Add event fee</button></div><div class="blist">'+eRows+'</div>'
   +'<p class="bznote">Peak multipliers and event fees are shown on the quote and at checkout before the client pays, together with the incidentals notice (see <button class="fzlink" data-inc>Incidentals</button>).</p>';}
function seasonDialog(s){var isNew=!s,T=isNew?{name:'',from:'2026-12-25',until:'2027-01-11',mult:'1.1',ac:'all'}:Object.assign({},s);
  dialog({title:isNew?'Add seasonal rate':'Edit seasonal rate',sub:'Multiplies the hourly rate for trips that depart inside the dates.',
   body:'<label class="dlab"><span>Name <i class="req">*</i></span><input class="dfield" data-k="name" placeholder="e.g. Art Basel Miami" value="'+esc(T.name)+'"></label><div class="dgrid"><label class="dlab"><span>Starts <i class="req">*</i></span><input class="dfield" type="date" data-k="from" value="'+esc(T.from)+'"></label><label class="dlab"><span>Ends <i class="req">*</i></span><input class="dfield" type="date" data-k="until" value="'+esc(T.until)+'"></label></div>'
     +'<div class="dgrid"><label class="dlab"><span>Multiplier <i class="req">*</i></span><input class="dfield" inputmode="decimal" data-k="mult" value="'+esc(T.mult)+'"><small class="dm">1.10 adds 10%. Below 1.00 is a discount.</small></label><label class="dlab">Applies to<select class="dfield" data-k="ac">'+opt([['all','All aircraft']].concat(FL.map(function(a){return [a.reg,a.reg+' · '+a.model];})),T.ac)+'</select></label></div>'
     +'<p class="dm">New quotes and bookings use it. Quotes already sent keep their price.</p><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:isNew?'Add season':'Save season',cls:'cta sm',onClick:function(el){all('[data-k]',el).forEach(function(i){T[i.dataset.k]=i.value;});
     T.name=T.name.trim();if(!T.name)return err(el,'Give the season a name.');if(!T.from||!T.until)return err(el,'Enter both dates.');if(T.until<T.from)return err(el,'The end date is before the start date.');
     var m=num(T.mult);if(!(m>=0.5&&m<=3))return err(el,'Use a multiplier between 0.50 and 3.00.');T.mult=Math.round(m*100)/100;
     var L=seasons().slice();if(isNew){T.id=uid('s');L.push(T);}else L=L.map(function(x){return x.id===s.id?T:x;});L.sort(function(a,b){return a.from<b.from?-1:1;});S.seasons=L;BZ.save();renderSeasons();renderTrip();toast(isNew?T.name+' added. New quotes inside the dates use ×'+T.mult.toFixed(2)+'.':'Season saved.');}}]});}
function eventDialog(e){var isNew=!e,T=isNew?{name:'',from:'2027-04-29',until:'2027-05-03',apt:'',fee:'2000',el:false}:Object.assign({},e,{apt:e.apt.join(' · ')});
  dialog({title:isNew?'Add special event fee':'Edit special event fee',sub:'A flat fee on every leg to or from these airports inside the dates.',
   body:'<label class="dlab"><span>Event <i class="req">*</i></span><input class="dfield" data-k="name" placeholder="e.g. Kentucky Derby" value="'+esc(T.name)+'"></label><div class="dgrid"><label class="dlab"><span>Starts <i class="req">*</i></span><input class="dfield" type="date" data-k="from" value="'+esc(T.from)+'"></label><label class="dlab"><span>Ends <i class="req">*</i></span><input class="dfield" type="date" data-k="until" value="'+esc(T.until)+'"></label></div>'
     +'<div class="dgrid"><label class="dlab"><span>Airports <i class="req">*</i></span><input class="dfield" data-k="apt" placeholder="e.g. SDF · LOU" value="'+esc(T.apt)+'"><small class="dm">Airport codes, separated by spaces or commas.</small></label><label class="dlab"><span>Fee per leg (USD) <i class="req">*</i></span><input class="dfield" inputmode="decimal" data-k="fee" value="'+esc(T.fee)+'"></label></div>'
     +'<div class="fztogs"><label class="fztog"><span><b>Also on empty legs</b><small>Off: passenger legs only.</small></span><input type="checkbox" role="switch" data-k="el"'+(T.el?' checked':'')+'></label></div><span class="derr"></span>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:isNew?'Add fee':'Save fee',cls:'cta sm',onClick:function(el){all('[data-k]',el).forEach(function(i){T[i.dataset.k]=i.type==='checkbox'?i.checked:i.value;});
     T.name=T.name.trim();if(!T.name)return err(el,'Name the event.');if(!T.from||!T.until)return err(el,'Enter both dates.');if(T.until<T.from)return err(el,'The end date is before the start date.');
     var codes=String(T.apt).toUpperCase().split(/[\s,·;\/]+/).filter(Boolean);if(!codes.length)return err(el,'Add at least one airport.');var bad=codes.filter(function(c){return !/^[A-Z0-9]{3,4}$/.test(c);});if(bad.length)return err(el,'“'+bad[0]+'” isn’t an airport code. Use 3 or 4 letters, like SDF or KSDF.');
     var f=num(T.fee);if(!(f>0))return err(el,'Enter the fee per leg.');var rec={id:isNew?uid('e'):e.id,name:T.name,from:T.from,until:T.until,apt:codes,fee:f,el:!!T.el};
     var L=events().slice();if(isNew)L.push(rec);else L=L.map(function(x){return x.id===e.id?rec:x;});L.sort(function(a,b){return a.from<b.from?-1:1;});S.events=L;BZ.save();renderSeasons();toast(isNew?rec.name+' fee added: '+M0(f)+' per leg at '+codes.join(', ')+'.':'Event fee saved.');}}]});}
var tierLab=function(t,i,L){var hrs=function(x){return x.u==='d'?x.lb*24:x.lb;},prev=i>0?L[i-1]:null,unit=function(x){return x.u==='d'?x.lb+' day'+(x.lb===1?'':'s'):x.lb+' h';};
  if(i===0)return '≥ '+unit(t);if(hrs(t)===0)return '< '+unit(prev)+' or no-show';return unit(t)+' to < '+unit(prev);};
function policyHtml(){var P=curPolicy(),L=P.tiers;
  var rows=L.map(function(t,i){return '<div class="ltr" role="row"><span role="cell"><b>'+tierLab(t,i,L)+'</b><small>before departure</small></span><span role="cell" data-l="Penalty retained" class="fzn"><b>'+t.pct+'%</b></span><span role="cell" data-l="Refunded" class="fzn">'+(100-t.pct)+'%'+(P.credit&&t.pct<100?'<small>or as a client credit</small>':'')+'</span></div>';}).join('');
  var hist=policies().slice().reverse().map(function(p,i){return '<div class="phv"><b>Version '+p.v+(i===0?' '+pill('Live','ok'):'')+'</b><small>'+(i===0?'Live since ':'Published ')+dy(p.at)+' · by '+esc(p.by)+' · accepted on '+p.acc+' bookings</small><span>'+p.tiers.map(function(t,j){return tierLab(t,j,p.tiers)+': '+t.pct+'%';}).join(' · ')+(p.credit?' · credit offered':'')+'</span></div>';}).join('');
  return '<div class="bhd"><div><h2>Cancellation policy</h2><p>Version '+P.v+' · live since '+dy(P.at)+' · accepted on '+P.acc+' bookings</p></div><button class="cta-soft sm" data-pol>'+ic('edit',14)+'Edit policy</button></div>'
   +'<div class="ltbl fzt poltbl" role="table"><div class="lth" role="row"><span>Client cancels (lower bound inclusive)</span><span>Penalty retained</span><span>Refunded</span></div>'+rows+'</div>'
   +'<div class="bzinfo">'+ic('shield',16)+'<span>The retained penalty is yours: ORBY takes no share of it. FET on the whole cancelled charter is refunded and the penalty carries none. FET on the refunded amount is reversed in the tax ledger, and a full refund inside a penalty tier is a staff override that needs a reason. Operator cancellations and force majeure (weather, ATC, airport closure) refund in full or as a client credit, the client’s choice. Clients accept a specific version at booking; publishing a new one only affects new bookings.</span></div>'
   +'<details class="phist"><summary>'+ic('history',15)+'Version history <span>'+policies().length+'</span></summary>'+hist+'</details>';}
function policyDialog(){var P=curPolicy(),T={credit:P.credit,tiers:P.tiers.map(function(t){return Object.assign({},t);})},nv=P.v+1;
  var body=function(){return '<p class="dm">Each tier starts at its lower bound, inclusive: a cancellation exactly 72 hours out falls in the 72 h tier. Order tiers from furthest out to departure; the last one covers no-shows.</p>'
     +'<div class="ptiers">'+T.tiers.map(function(t,i){var last=i===T.tiers.length-1;return '<div class="ptier"><span class="pti">'+(i+1)+'</span><label class="dlab">From'+(last?'<input class="dfield" value="Departure or no-show" disabled>':'<span class="pin"><input class="dfield" inputmode="numeric" data-tlb="'+i+'" value="'+t.lb+'"><select class="dfield" data-tu="'+i+'">'+opt([['d','days'],['h','hours']],t.u)+'</select></span>')+'</label>'
       +'<label class="dlab">Penalty retained<span class="pin pct"><input class="dfield" inputmode="numeric" data-tp="'+i+'" value="'+t.pct+'"><i>%</i></span></label>'+(T.tiers.length>2&&!last?'<button class="ib sm" data-trm="'+i+'" aria-label="Remove tier '+(i+1)+'">'+ic('trash',15)+'</button>':'<span></span>')+'</div>';}).join('')+'</div>'
     +(T.tiers.length<6?'<button class="cta-soft sm" data-tadd>'+ic('plus',14,2.2)+'Add tier</button>':'')
     +'<div class="fztogs"><label class="fztog"><span><b>Offer a client credit instead of a refund</b><small>Credits expire 12 months after issue (check state rules).</small></span><input type="checkbox" role="switch" data-tcr'+(T.credit?' checked':'')+'></label></div><span class="derr"></span>';};
  var grab=function(el){T.tiers.forEach(function(t,i){var a=one('[data-tlb="'+i+'"]',el),u=one('[data-tu="'+i+'"]',el),p=one('[data-tp="'+i+'"]',el);if(a)t.lb=a.value;if(u)t.u=u.value;if(p)t.pct=p.value;});var c=one('[data-tcr]',el);T.credit=c?c.checked:T.credit;};
  var d=dialog({wide:true,title:'Edit cancellation policy',sub:'Saving publishes version '+nv+'. Existing bookings keep the version they accepted.',body:'<div data-tb>'+body()+'</div>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Publish version '+nv,cls:'cta sm',onClick:function(el){grab(el);var L=T.tiers,hrs=[];
     for(var i=0;i<L.length;i++){var last=i===L.length-1,lb=last?0:num(L[i].lb),p=num(L[i].pct);
       if(!last&&!(lb>0))return err(el,'Tier '+(i+1)+' needs a lower bound above zero.');if(!(p>=0&&p<=100))return err(el,'Tier '+(i+1)+': the penalty must be 0–100%.');
       var h=last?0:(L[i].u==='d'?lb*24:lb);if(i>0&&h>=hrs[i-1])return err(el,'Tier '+(i+1)+' must start closer to departure than tier '+i+'.');if(i>0&&p<num(L[i-1].pct))return err(el,'A tier closer to departure can’t keep less than the one before it.');hrs.push(h);L[i]={lb:last?0:lb,u:last?'h':L[i].u,pct:p};}
     var l=policies().slice();l.push({v:nv,at:NOW_ISO.slice(0,10),by:'Morgan Ellery',credit:T.credit,tiers:L,acc:0});S.policy=l;BZ.save();renderPolicy();toast('Version '+nv+' is live for new bookings. '+P.acc+' existing bookings keep version '+P.v+'.');}}]});
  var el=d.el,re=function(){one('[data-tb]',el).innerHTML=body();};
  el.addEventListener('click',function(e){if(e.target.closest('[data-tadd]')){grab(el);var L=T.tiers,lastReal=L[L.length-2];L.splice(L.length-1,0,{lb:lastReal?(lastReal.u==='d'?24:Math.max(1,Math.floor(lastReal.lb/2))):24,u:'h',pct:lastReal?Math.min(100,+lastReal.pct+25):50});re();}
    var r=e.target.closest('[data-trm]');if(r){grab(el);T.tiers.splice(+r.dataset.trm,1);re();}});}

/* ---------- ORBY pricing ---------- */
function glanceHtml(){var subRows=BZ.SUB.map(function(s){return '<div class="ltr" role="row"><span role="cell"><b>'+s[0]+'</b><small>'+s[1]+'</small></span><span role="cell" data-l="Month" class="fzn">'+M(s[2])+'</span><span role="cell" data-l="Year" class="fzn">'+M(s[2]*12)+'</span><span role="cell" data-l="Prepaid year" class="fzn">'+M(s[2]*10)+'</span></div>';}).join('');
  return '<div class="bhd"><div><h2>ORBY pricing at a glance</h2><p>What ORBY charges you. Clients never see these.</p></div><button class="cta-soft sm" data-billing>ORBY billing</button></div>'
   +'<div class="gfee"><h3>Operator fee · '+FEE.now+'% of trip value</h3>'
   +'<div class="gfr"><span><b>Every trip you run through ORBY</b><small>Whether the client came from ORBY or from you · Charged on the trip value: the charter price before taxes and the ORBY client fee, including landing, handling and security fees in the quote. Incidentals billed at cost after the trip carry no fee.</small></span><b class="gv">'+FEE.now+'%</b></div>'
   +'<div class="gfr"><span><b>No operator fee</b><small>Owner Part 91 flight · Positioning or ferry leg · Maintenance flight</small></span><b class="gv">0%</b></div>'
   +'<p class="bznote">A leg carries the fee rate in force on the later of its booking’s accepted date and your agreement start ('+FEE.start+'): '+FEE.steps+'. A leg flown before the agreement started carries no ORBY operator fee. On ORBY channels the client sees one total that already includes ORBY’s service fee; you see your price only.</p></div>'
   +'<h3 class="gh">Aircraft subscription · per aircraft</h3><div class="ltbl fzt subtbl" role="table"><div class="lth" role="row"><span>Category</span><span>Month</span><span>Year</span><span>Prepaid year</span></div>'+subRows+'</div>'
   +'<p class="bznote">Billed monthly in advance for every active aircraft, prorated by day when one joins or leaves. Pay the year up front and get two months free. ORBY assigns each aircraft model to one category.</p>'
   +'<h3 class="gh">Agreement</h3><div class="gkv"><span>Term</span><b>12 months</b><span>Onboarding fee · one time</span><b>Not set yet by ORBY</b><span>Status</span><b>Founding operator #1 · 0.5% Fri, Jan 1, 2027 – Sat, Jan 1, 2028</b><span>Founding operators (first 5)<small>From the start of their agreement; the 3 years at 1% run past the 12-month term</small></span><b>0.5% for 12 months, then 1% for the next 3 years</b></div>';}
function calcOut(){var c=st.calc,ac=c.f.reduce(function(a,b){return a+(+b||0);},0),mo=c.f.reduce(function(a,b,i){return a+(+b||0)*BZ.SUB[i][2];},0),tv=(+c.fl||0)*(+c.avg||0),fee=tv*c.fee/100,sub=c.pre?mo*10:mo*12,tot=fee+sub;
  return '<div class="bztl"><span>Trip value a year</span><b>'+M(tv)+'</b></div><div class="bztl"><span>Operator fee · '+c.fee+'%</span><b>'+M(fee)+'</b></div><div class="bztl"><span>Aircraft subscription · '+ac+' aircraft · '+M(mo)+'/month · '+(c.pre?'prepaid year (10 months)':'12 months')+'</span><b>'+M(sub)+'</b></div>'
   +'<div class="bztl strong"><span>Total a year</span><b>'+M(tot)+'</b></div><div class="bztl"><span>Share of trip value</span><b>'+(tv?(tot/tv*100).toFixed(2)+'%':'—')+'</b></div><div class="bztl"><span>Cost per flight</span><b>'+((+c.fl)?M(tot/c.fl):'—')+'</b></div>';}
function costHtml(){var c=st.calc;
  var ex=BZ.EXAMPLES.map(function(e){var mo=e.f.reduce(function(a,b,i){return a+b*BZ.SUB[i][2];},0),fee=e.fl*e.avg*0.01,tot=fee+mo*12,fleet=e.f.map(function(n,i){return n?n+' '+BZ.SUB[i][0].replace(' jet','').toLowerCase():'';}).filter(Boolean).join(', ');
    return '<button class="ltr exr'+(c.ex===e.n?' on':'')+'" role="row" data-ex="'+e.n+'"><span role="cell"><b>'+e.n+'</b><small>'+fleet+'</small></span><span role="cell" data-l="Flights" class="fzn">'+e.fl+'</span><span role="cell" data-l="Avg trip" class="fzn">'+M0(e.avg)+'</span><span role="cell" data-l="1% fee" class="fzn">'+M0(fee)+'</span><span role="cell" data-l="Subscription" class="fzn">'+M0(mo*12)+'<small>'+M0(mo)+'/mo</small></span><span role="cell" data-l="Total / year" class="fzn"><b>'+M0(tot)+'</b></span><span role="cell" data-l="Share" class="fzn">'+(tot/(e.fl*e.avg)*100).toFixed(2)+'%</span></button>';}).join('');
  var nf=function(i){return '<label class="dlab">'+BZ.SUB[i][0]+'<input class="dfield" inputmode="numeric" data-cf="'+i+'" value="'+esc(c.f[i])+'"></label>';};
  return '<div class="bhd"><div><h2>What ORBY costs a year</h2><p>Try a fleet and a year of flying, or start from one of ORBY’s worked examples.</p></div><label class="bsel"><span>Example</span><select class="dfield" data-cex>'+opt([['','Custom']].concat(BZ.EXAMPLES.map(function(e){return [e.n,e.n];})),c.ex)+'</select></label></div>'
   +'<div class="bzcgrid"><div><h3 class="gh">Fleet by category</h3><div class="cf">'+[0,1,2,3,4].map(nf).join('')+'</div>'
   +'<div class="cf2"><label class="dlab">Flights a year<input class="dfield" inputmode="numeric" data-cc="fl" value="'+esc(c.fl)+'"></label><label class="dlab">Average trip ($)<input class="dfield" inputmode="numeric" data-cc="avg" value="'+esc(c.avg)+'"></label>'
   +'<label class="dlab">Operator fee<select class="dfield" data-cc="fee">'+opt([['1','1% (standard)'],['0.5','0.5% (founding operator, first 12 months)']],String(c.fee))+'</select></label><label class="bchk"><input type="checkbox" data-cc="pre"'+(c.pre?' checked':'')+'><span>Pay the year up front (2 months free)</span></label></div></div>'
   +'<div class="cout"><h3 class="gh">Your cost</h3><div class="tlines" data-cout>'+calcOut()+'</div></div></div>'
   +'<div class="ltbl fzt extbl" role="table"><div class="lth" role="row"><span>Operator · fleet</span><span>Flights</span><span>Avg trip</span><span>1% fee</span><span>Subscription</span><span>Total / year</span><span>Share</span></div>'+ex+'</div>'
   +'<p class="bznote">Worked examples from ORBY’s operator pricing proposal. Flights and average trip values are illustrative. Pick a row to load it above.</p>';}

/* ---------- layout ---------- */
var W={};
function shell(){root.querySelector('[data-pws]').innerHTML=
  '<section class="bcard rv" data-sec="prof"></section>'
 +'<div class="bpair"><section class="bcard rv" data-sec="rule"></section><section class="bcard rv tcard" data-sec="trip"></section></div>'
 +'<div class="bpair"><section class="bcard rv" data-sec="seas"></section><section class="bcard rv" data-sec="pol"></section></div>'
 +'<section class="bcard rv" data-sec="glance"></section><section class="bcard rv" data-sec="cost"></section>'
 +'<section class="bcard rv bel" data-sec="el"><div class="bhd"><div><h2>Empty legs</h2><p>Returns, discounts, requests and bookings are managed on their own page. Profiles set to empty legs price them here.</p></div><button class="cta sm" data-el>Open Empty legs</button></div></section>';
  ['prof','rule','trip','seas','pol','glance','cost'].forEach(function(k){W[k]=one('[data-sec="'+k+'"]',root);});}
function renderProfiles(){W.prof.innerHTML=profilesHtml();}
function renderRule(){W.rule.innerHTML=ruleHtml();setSave();}
function renderTrip(){W.trip.innerHTML=tripHtml();}
function refreshTrip(){var o=one('[data-tout]',W.trip);if(o)o.innerHTML=tripOut();}
function renderSeasons(){W.seas.innerHTML=seasonsHtml();}
function renderPolicy(){W.pol.innerHTML=policyHtml();}
function render(){renderProfiles();renderRule();renderTrip();renderSeasons();renderPolicy();W.glance.innerHTML=glanceHtml();W.cost.innerHTML=costHtml();}
var saveBtn=one('[data-psave]',root);
var bar=document.createElement('div');bar.className='bsavebar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Unsaved pricing rule');bar.innerHTML='<span><b>Unsaved changes</b><small data-sbn></small></span><button class="cta-soft sm" data-discard>Discard</button><button class="cta sm" data-psave2>Save</button>';(document.querySelector('.orby')||document.body).appendChild(bar);
function setSave(){var dt=dirty();saveBtn.disabled=!dt;saveBtn.classList.toggle('pulse',dt);var b=one('[data-pdirty]',root);if(b)b.hidden=!dt;bar.classList.toggle('on',dt);var n=Object.keys(draft).filter(function(r){var sv=savedRule(r),d=draft[r];return Object.keys(d).some(function(k){return String(d[k])!==String(sv[k]);});});one('[data-sbn]',bar).textContent='Pricing rule · '+n.join(', ');}
bar.addEventListener('click',function(e){if(e.target.closest('[data-psave2]'))saveRules();if(e.target.closest('[data-discard]')){draft={};renderRule();refreshTrip();toast('Changes discarded.');}});
function saveRules(){if(!dirty()){toast('Nothing to save.');return;}var n=0;Object.keys(draft).forEach(function(r){var d=draft[r],s=S.rules[r]||{};Object.keys(d).forEach(function(k){s[k]=d[k];});S.rules[r]=s;n++;});draft={};BZ.save();renderRule();refreshTrip();toast('Pricing rule saved for '+n+' aircraft. New quotes use it; quotes already sent keep their price.');}

/* ---------- events ---------- */
root.addEventListener('input',function(e){var t=e.target;
  if(t.matches('[data-pq]')){st.q=t.value;var pos=t.selectionStart;renderProfiles();var n=one('[data-pq]',root);n.focus();try{n.setSelectionRange(pos,pos);}catch(x){}return;}
  if(t.matches('[data-rk]')&&t.type!=='checkbox'){var k=t.dataset.rk,v=t.value.trim(),u=t.dataset.u;var d=draft[st.rule]=draft[st.rule]||{};
    if(k==='limit'&&v===''){d.limit=null;}else{var n=num(v);if(!isNaN(n))d[k]=n;}t.closest('.dlab,.rlim').classList.toggle('chg',String(d[k])!==String(savedRule(st.rule)[k]));setSave();refreshTrip();return;}
  if(t.matches('[data-tk]')&&t.type!=='checkbox'){var tk=t.dataset.tk;st.trip[tk]=(tk==='date'||tk==='time'||tk==='to')?t.value:(num(t.value)||0);refreshTrip();return;}
  if(t.matches('[data-cf]')){st.calc.f[+t.dataset.cf]=Math.max(0,Math.round(num(t.value)||0));st.calc.ex='';one('[data-cex]',root).value='';one('[data-cout]',root).innerHTML=calcOut();all('.exr',root).forEach(function(r){r.classList.remove('on');});return;}
  if(t.matches('[data-cc="fl"],[data-cc="avg"]')){st.calc[t.dataset.cc]=num(t.value)||0;st.calc.ex='';one('[data-cex]',root).value='';one('[data-cout]',root).innerHTML=calcOut();all('.exr',root).forEach(function(r){r.classList.remove('on');});}});
root.addEventListener('change',function(e){var t=e.target;
  if(t.matches('[data-pac]')){st.ac=t.value;renderProfiles();return;}
  if(t.matches('[data-rac]')){st.rule=t.value;renderRule();renderTrip();return;}
  if(t.matches('[data-rk="instant"]')){var d=draft[st.rule]=draft[st.rule]||{};d.instant=t.checked;var l=one('[data-rk="limit"]',root);if(l)l.disabled=!t.checked;setSave();refreshTrip();return;}
  if(t.matches('[data-rk]')&&t.type!=='checkbox'){var r=ruleOf(st.rule);t.value=fmtF(t.dataset.rk,r[t.dataset.rk],t.dataset.u);return;}
  if(t.matches('[data-tk="to"],[data-tk="date"],[data-tk="time"]')){st.trip[t.dataset.tk]=t.value;refreshTrip();return;}
  if(t.matches('[data-tk="intl"]')){st.trip.intl=t.checked;refreshTrip();return;}
  if(t.matches('[data-cex]')){var ex=BZ.EXAMPLES.find(function(x){return x.n===t.value;});if(ex){st.calc.ex=ex.n;st.calc.f=ex.f.slice();st.calc.fl=ex.fl;st.calc.avg=ex.avg;W.cost.innerHTML=costHtml();}return;}
  if(t.matches('[data-cc="fee"]')){st.calc.fee=+t.value;one('[data-cout]',root).innerHTML=calcOut();return;}
  if(t.matches('[data-cc="pre"]')){st.calc.pre=t.checked;one('[data-cout]',root).innerHTML=calcOut();}});
root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-pnew]')){profDialog(null);return;}
  if(t.closest('[data-psave]')){saveRules();return;}
  if((b=t.closest('[data-pchip]'))){st.chip=b.dataset.pchip;renderProfiles();return;}
  if((b=t.closest('[data-ptog]'))){var id=b.dataset.ptog,p=profiles().find(function(x){return x.id===id;}),on=!p.active;S.prof[id]=Object.assign({},S.prof[id]||{},{active:on});BZ.save();renderProfiles();refreshTrip();
    toast(on?p.name+' is active. It prices new quotes on '+p.ac+'.':p.name+' is a draft. It no longer prices trips.',{action:'Undo',onAction:function(){S.prof[id].active=!on;BZ.save();renderProfiles();refreshTrip();}});return;}
  if((b=t.closest('[data-pdup]'))){var src=profiles().find(function(x){return x.id===b.dataset.pdup;}),cp=Object.assign({},src,{id:uid('pn'),name:'Copy of '+src.name,active:false});S.profNew.push(cp);BZ.save();renderProfiles();toast('Duplicated as a draft. Edit it, then switch it on.',{action:'Edit',onAction:function(){profDialog(cp);}});return;}
  if((b=t.closest('[data-pdel]'))){var pd=profiles().find(function(x){return x.id===b.dataset.pdel;});
    dialog({title:'Delete '+pd.name+'?',sub:pd.ac+' · '+pd.type+' · '+whenTxt(pd),body:'<p class="dm">New quotes stop using it straight away. Quotes already sent and bookings keep their price.</p>',actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Delete profile',cls:'cta sm danger',onClick:function(){S.profDel[pd.id]=1;BZ.save();renderProfiles();refreshTrip();toast(pd.name+' deleted.',{action:'Undo',onAction:function(){delete S.profDel[pd.id];BZ.save();renderProfiles();refreshTrip();}});}}]});return;}
  if((b=t.closest('[data-fleet]'))){e.stopPropagation();location.href='../fleet/index.html#'+b.dataset.fleet;return;}
  if((b=t.closest('[data-prof]'))&&!t.closest('button,input,select')){profDialog(profiles().find(function(x){return x.id===b.dataset.prof;}));return;}
  if(t.closest('[data-snew]')){seasonDialog(null);return;}
  if((b=t.closest('[data-sedit]'))){seasonDialog(seasons().find(function(x){return x.id===b.dataset.sedit;}));return;}
  if((b=t.closest('[data-sdel]'))){var sid=b.dataset.sdel,prev=seasons().slice(),sn=prev.find(function(x){return x.id===sid;});S.seasons=prev.filter(function(x){return x.id!==sid;});BZ.save();renderSeasons();refreshTrip();toast(sn.name+' removed.',{action:'Undo',onAction:function(){S.seasons=prev;BZ.save();renderSeasons();refreshTrip();}});return;}
  if(t.closest('[data-enew]')){eventDialog(null);return;}
  if((b=t.closest('[data-srow]'))&&!t.closest('button')){seasonDialog(seasons().find(function(x){return x.id===b.dataset.srow;}));return;}
  if((b=t.closest('[data-erow]'))&&!t.closest('button')){eventDialog(events().find(function(x){return x.id===b.dataset.erow;}));return;}
  if((b=t.closest('[data-eedit]'))){eventDialog(events().find(function(x){return x.id===b.dataset.eedit;}));return;}
  if((b=t.closest('[data-edel]'))){var eid=b.dataset.edel,pe=events().slice(),en=pe.find(function(x){return x.id===eid;});S.events=pe.filter(function(x){return x.id!==eid;});BZ.save();renderSeasons();toast(en.name+' fee removed.',{action:'Undo',onAction:function(){S.events=pe;BZ.save();renderSeasons();}});return;}
  if(t.closest('[data-pol]')){policyDialog();return;}
  if(t.closest('[data-inc]')){go('incidentals#');return;}
  if(t.closest('[data-billing]')){go('billing#');return;}
  if(t.closest('[data-el]')){go('empty-legs#');return;}
  if((b=t.closest('[data-ex]'))){var x=BZ.EXAMPLES.find(function(z){return z.n===b.dataset.ex;});st.calc.ex=x.n;st.calc.f=x.f.slice();st.calc.fl=x.fl;st.calc.avg=x.avg;W.cost.innerHTML=costHtml();var g=one('[data-cout]',root);if(g&&PHONE.matches)g.scrollIntoView({behavior:'smooth',block:'center'});}});
root.addEventListener('keydown',function(e){var sr=e.target.closest&&e.target.closest('[data-srow],[data-erow]');if(sr&&e.target===sr&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sr.click();return;}var r=e.target.closest&&e.target.closest('[data-prof]');if(r&&e.target===r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();profDialog(profiles().find(function(x){return x.id===r.dataset.prof;}));}});
window.addEventListener('beforeunload',function(e){if(dirty()){e.preventDefault();e.returnValue='';}});
shell();render();
var h=(location.hash||'').slice(1);if(h){var tg=one('[data-sec="'+({profiles:'prof',rule:'rule',seasons:'seas',events:'seas',policy:'pol',orby:'glance',cost:'cost'}[h]||'')+'"]',root);if(tg)setTimeout(function(){tg.scrollIntoView({behavior:'smooth',block:'start'});},300);}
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
