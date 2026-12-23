/* orby billing page */
(function(){
var root=document.querySelector('[data-gpage]');if(!root)return;
var one=function(s,r){return (r||document).querySelector(s);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ICON={card:'M3 6h18v12H3zM3 10h18M7 15h3',doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',pct:'M19 5 5 19M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
 plane:'M2 22h20M6.4 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z',
 save:'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',info:'M12 16v-4M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',down:'M12 4v12M7 11l5 5 5-5M4 20h16',plus:'M12 5v14M5 12h14',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 check:'M20 6 9 17l-5-5',arrow:'M5 12h14M13 6l6 6-6 6',shield:'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z'};
var ic=function(n,w,sw){return '<svg width="'+(w||16)+'" height="'+(w||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';};
var toast=window.__orbyToast,dialog=window.__orbyDialog,go=window.__orbyGo,soon=window.__orbySoon;
/*@@DATA@@*/
var M=FX.money,r2=FX.r2;
var pill=function(t,c){return '<span class="fpill '+(c||'')+'">'+esc(t)+'</span>';};
var err=function(el,t){one('.derr',el).textContent=t;return false;};
var NOWD=FX.D(NOW_ISO);
var WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
var dlong=function(iso){var d=FX.D(iso);return WD[d.getUTCDay()]+', '+MO[d.getUTCMonth()]+' '+d.getUTCDate()+', '+d.getUTCFullYear();};
var dsh=function(iso){var d=FX.D(iso);return MO[d.getUTCMonth()]+' '+d.getUTCDate();};
var dim=function(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate();};

/* ---------- account (sample workspace) ---------- */
var KEY='orby-bill',S;try{S=JSON.parse(sessionStorage.getItem(KEY)||'null');}catch(e){S=null;}
if(!S)S={contact:null,removed:{},card:{brand:'VISA',last4:'4242',exp:'12/2028'}};
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
var AG={id:'platform-2026.1',start:'2026-09-01',end:'2027-08-31',accepted:'2026-08-24',by:'Ross Avery · account owner',founding:1};
var catOf=function(model){var c=BZ.CAT[model]||'Midsize jet';return BZ.SUB.find(function(s){return s[0]===c;})||BZ.SUB[2];};
var SHORT={'Turboprop':'Turboprop','Light jet':'Light','Midsize jet':'Midsize','Super-midsize jet':'Super midsize','Heavy jet':'Heavy'};
var FROM={N27CJ:'2026-10-15'};
var subs=function(){return (FL||[]).filter(function(a){return !a.off&&!S.removed[a.reg];}).map(function(a){var c=catOf(a.model);return {reg:a.reg,model:a.model,cat:c[0],mo:c[2],from:FROM[a.reg]||AG.start,a:a};});};
var past=[{reg:'N06SW',model:'Phenom 300',cat:'Light jet',mo:200,from:AG.start,to:'2026-10-31',why:'Taken off the fleet Sat, Oct 31'}];
var monthly=function(){return subs().reduce(function(s,x){return s+x.mo;},0);};
var fleetStatus=function(a){if((a.mel||[]).length)return ['MEL deferral','warn'];if((a.squawks||[]).some(function(q){return q.ground;}))return ['Grounded','bad'];return ['Ready','ok'];};

/* operator fee lines: legs flown in a month, 1% of the trip value (charter price before tax) */
var legsIn=function(y,m){return TR.filter(function(t){var d=new Date(t.dep);return t.st==='flown'&&d.getUTCFullYear()===y&&d.getUTCMonth()===m&&d.getTime()>=Date.parse(AG.start+'T00:00:00Z');});};
var feeRate=function(iso){return FX.D(iso)>=FX.D('2027-01-01')&&FX.D(iso)<FX.D('2028-01-01')?0.5:1;};

/* statements: aircraft fees in advance for the month, operator fee for the month before */
function statement(y,m,st){var mo=MON[m]+' '+y,prev=m===0?[y-1,11]:[y,m-1],lines=[],ac=[];
  var start=Date.UTC(y,m,1),days=dim(y,m);
  (FL||[]).forEach(function(a){if(a.off&&a.reg!=='N06SW')return;var c=catOf(a.model),from=Date.parse((FROM[a.reg]||AG.start)+'T00:00:00Z'),to=a.reg==='N06SW'?Date.parse('2026-10-31T00:00:00Z'):Infinity;
    if(S.removed[a.reg]&&y*12+m>2026*12+10)return;
    if(from<=start&&to>=Date.UTC(y,m,days))ac.push({t:a.reg+' · '+c[0]+' · full month, billed in advance',v:c[2]});});
  if(y===2026&&m===10){var d0=15,dd=31-d0+1,c=catOf('Citation CJ3+');ac.push({t:'N27CJ · '+c[0]+' · '+dd+' of 31 days (10-15 to 10-31), joined after the October statement',v:r2(c[2]*dd/31)});}
  var legs=legsIn(prev[0],prev[1]).map(function(t){var r=feeRate(t.dep);return {t:t.ref+' · '+t.rt+' · '+dsh(t.dep)+' · '+r+'% of '+M(t.sub),v:r2(t.sub*r/100)};});
  var tot=r2(ac.reduce(function(s,x){return s+x.v;},0)+legs.reduce(function(s,x){return s+x.v;},0));
  var num='ORBY-INV-'+String(y).slice(2)+p2(m+1)+(st==='draft'?'-draft':'-0001');
  return {num:num,ver:1,period:mo,y:y,m:m,prev:MON[prev[1]]+' '+prev[0],ac:ac,legs:legs,total:tot,st:st,issued:new Date(start).toISOString(),due:new Date(start+15*864e5).toISOString()};}
function p2(n){return (n<10?'0':'')+n;}
var STM=function(){return [statement(2026,11,'draft'),statement(2026,10,'open'),statement(2026,9,'paid'),statement(2026,8,'paid')];};
var stPill=function(s){if(s.st==='draft')return pill('Draft · waiting for ORBY to issue','mute');if(s.st==='open')return pill('Issued · due '+dlong(s.due).replace(/, \d{4}$/,''),'accent');return pill('Paid · netted from your payouts','ok');};

var W={};
/* ---------- tiles ---------- */
function tilesHtml(){var mo=monthly(),n=subs().length,L=STM().find(function(s){return s.st!=='draft';});
  var t=function(k,l,v,s,i,cls){return '<button class="ztile'+(cls?' '+cls:'')+'" data-jump="'+k+'"><span class="ztl">'+ic(i,15)+l+'</span><b class="ztv">'+v+'</b><span class="zts">'+s+'</span></button>';};
  return '<div class="ztiles bz">'+t('subs','Monthly aircraft fees',M(mo),n+' aircraft · billed in advance on the 1st','plane')
   +t('agree','Operator fee today',FEE.now+'%','0.5% from Fri, Jan 1, 2027 · founding operator','pct','accent')
   +t('agree','Annual prepay',M(mo*10),'saves '+M(mo*2)+' a year','save','ok')
   +t('stm','Latest statement',M(L.total),L.period+' · due '+dsh(L.due),'doc')+'</div>';}

/* ---------- statements ---------- */
function stmHtml(){var L=STM();
  var rows=L.map(function(s){return '<div class="ltr gsr glink" role="row" tabindex="0" data-stm="'+s.num+'"><span role="cell" class="fzb"><b>'+esc(s.num)+'</b><small>Version '+s.ver+'</small></span><span role="cell" data-l="Period" class="fzb">'+esc(s.period)+'<small>'+(s.st==='draft'?'Issues '+dlong(s.issued):'Issued '+dlong(s.issued))+'</small></span>'
    +'<span role="cell" data-l="Lines" class="fzn">'+(s.ac.length+s.legs.length)+'</span><span role="cell" data-l="Total due" class="fzn"><b>'+M(s.total)+'</b></span><span role="cell" data-l="Status">'+stPill(s)+'</span><span role="cell" class="gact"><span class="cta-soft sm">View</span></span></div>';}).join('');
  return '<div class="bhd"><div><h2>Monthly statements</h2><p>One ORBY invoice a month. A correction is a new version with the same number.</p></div></div>'
   +'<div class="ltbl fzt gtbl gS" role="table"><div class="lth" role="row"><span>Statement</span><span>Period</span><span>Lines</span><span>Total due</span><span>Status</span><span></span></div>'+rows+'</div>'
   +'<p class="bznote">A statement turns past due 15 days after it is issued. After 30 more days, new listings pause until it is paid; release, crew and safety functions are never affected. The ORBY client fee on trips booked through the ORBY app is ORBY’s charge to the client: it never appears on your statements, payouts or owner statements.</p>';}
function stmDialog(num){var s=STM().find(function(x){return x.num===num;});if(!s)return;
  var ln=function(L){return '<div class="glines">'+L.map(function(x){return '<div class="gline"><span>'+esc(x.t)+'</span><b>'+M(x.v)+'</b></div>';}).join('')+'</div>';};
  var body='<div class="gkvbox"><div><small>Billed to</small><b>Example Air Charter, Inc.</b><small>'+esc(S.contact?S.contact.name+' · '+S.contact.email:'No billing contact set')+'</small></div><div><small>Period</small><b>'+esc(s.period)+'</b></div>'
   +'<div><small>'+(s.st==='draft'?'Issues':'Due')+'</small><b>'+(s.st==='draft'?dlong(s.issued):dlong(s.due))+'</b></div><div><small>Status</small>'+stPill(s)+'</div><div><small>Total due</small><b class="gbig">'+M(s.total)+'</b></div><div><small>Lines</small><b>'+(s.ac.length+s.legs.length)+'</b></div></div>'
   +'<h4 class="gh4">Aircraft fees and one-time charges · '+esc(s.period)+', in advance</h4>'+(s.ac.length?ln(s.ac):'<p class="bznote">No aircraft fees.</p>')
   +'<h4 class="gh4">Operator fee · legs flown in '+esc(s.prev)+'</h4>'+(s.legs.length?ln(s.legs):'<p class="bznote">'+(s.st==='draft'?'No legs flown yet. A line is added as each leg lands.':'No legs flown under the agreement in '+esc(s.prev)+'. Legs flown before '+dlong(AG.start)+' carry no operator fee.')+'</p>')
   +'<div class="gtot"><div class="gline"><span>Charges on this statement</span><b>'+M(s.total)+'</b></div><div class="gline big"><span>Total due</span><b>'+M(s.total)+'</b></div></div>'
   +'<p class="bznote">One line per leg flown, at the rate kept by the booking. Charged on the trip value: the charter price before taxes and the ORBY client fee, including landing, handling and security fees in the quote. Incidentals billed at cost after the trip carry no fee. Sales tax on the subscription depends on your state; FET doesn’t apply to it.</p>';
  var d=dialog({title:'Statement · '+s.period,sub:s.num+' · version '+s.ver,wide:true,body:body,actions:[{label:'Download PDF',cls:'cta-soft sm',onClick:function(){stmPDF(s);return false;}},{label:'Close',cls:'cta sm'}]});d.el.classList.add('gdlg');}


/* ---------- statement PDF: a real file, drawn with the PDF base fonts ---------- */
function stmPDF(s){
  var W={'0':556,'1':556,'2':556,'3':556,'4':556,'5':556,'6':556,'7':556,'8':556,'9':556,'$':556,',':278,'.':278,'-':333,'(':333,')':333,' ':278};
  var wid=function(str,sz,bold){var w=0;for(var i=0;i<str.length;i++)w+=(W[str[i]]||(bold?611:540));return w*sz/1000;};
  var MAP={'·':0xB7,'–':0x96,'—':0x97,'’':0x92,'‘':0x91,'“':0x93,'”':0x94,'•':0x95,'é':0xE9};
  var enc=function(str){var o='';str=String(str).replace(/→/g,'->').replace(/≥/g,'>=');for(var i=0;i<str.length;i++){var ch=str[i],c=MAP[ch]||ch.charCodeAt(0);if(c>255)c=63;var e=String.fromCharCode(c);o+=(e==='('||e===')'||e==='\\')?'\\'+e:e;}return o;};
  var pages=[],cur=null,y=0,TOP=740,BOT=64;
  var page=function(){cur=[];pages.push(cur);y=TOP;};
  var txt=function(x,str,sz,bold,col){cur.push((col||'0.11 0.11 0.13')+' rg BT /'+(bold?'F2':'F1')+' '+sz+' Tf '+x.toFixed(1)+' '+y.toFixed(1)+' Td ('+enc(str)+') Tj ET');};
  var rtxt=function(xr,str,sz,bold,col){txt(xr-wid(String(str),sz,bold),str,sz,bold,col);};
  var rule=function(x1,x2,g){cur.push((g||'0.86 0.86 0.89')+' RG 0.6 w '+x1+' '+(y).toFixed(1)+' m '+x2+' '+(y).toFixed(1)+' l S');};
  var need=function(h){if(y-h<BOT){page();}};
  var wrap=function(str,sz,maxw){var words=String(str).split(' '),out=[],line='';words.forEach(function(w){var tryL=line?line+' '+w:w;if(wid(tryL,sz)*1.02>maxw&&line){out.push(line);line=w;}else line=tryL;});if(line)out.push(line);return out;};
  var money=function(v){return M(v);};
  page();
  cur.push('0.31 0.12 0.59 rg 56 '+(TOP-6)+' 20 20 re f');txt(84,'ORBY',16,true,'0.31 0.12 0.59');
  rtxt(556,'Statement',16,true);y-=18;rtxt(556,s.num+' · version '+s.ver,9.5,false,'0.42 0.42 0.47');
  y-=34;
  var col=function(x,label,val,bold){var yy=y;txt(x,label,8.5,false,'0.42 0.42 0.47');y-=14;txt(x,val,11,!!bold);y=yy;};
  col(56,'Billed to','Example Air Charter, Inc.',true);col(250,'Period',s.period,true);col(420,s.st==='draft'?'Issues':'Due',s.st==='draft'?dlong(s.issued):dlong(s.due),true);
  y-=32;var contact=S.contact?S.contact.name+' · '+S.contact.email:'No billing contact set';txt(56,contact,9,false,'0.42 0.42 0.47');
  y-=22;rule(56,556,'0.78 0.78 0.82');
  var section=function(title,L,empty){y-=24;need(40);txt(56,title,10.5,true);y-=8;
    if(!L.length){y-=14;wrap(empty,9,500).forEach(function(l){need(14);txt(56,l,9,false,'0.42 0.42 0.47');y-=13;});return;}
    L.forEach(function(x){y-=18;need(18);var lines=wrap(x.t,9.5,390);lines.forEach(function(l,i){txt(56,l,9.5,false);if(i===0)rtxt(556,money(x.v),9.5,false);if(i<lines.length-1)y-=12;});y-=7;rule(56,556);});};
  section('Aircraft fees and one-time charges · '+s.period+', in advance',s.ac,'No aircraft fees.');
  section('Operator fee · legs flown in '+s.prev,s.legs,s.st==='draft'?'No legs flown yet. A line is added as each leg lands.':'No legs flown under the agreement in '+s.prev+'.');
  y-=26;need(50);txt(330,'Charges on this statement',10);rtxt(556,money(s.total),10);y-=20;rule(330,556,'0.31 0.12 0.59');y-=18;txt(330,'Total due',12.5,true);rtxt(556,money(s.total),12.5,true,'0.31 0.12 0.59');
  y-=40;need(60);wrap('One line per leg flown, at the rate kept by the booking. Charged on the trip value: the charter price before taxes and the ORBY client fee, including landing, handling and security fees in the quote. Incidentals billed at cost after the trip carry no fee. Sales tax on the subscription depends on your state; FET doesn’t apply to it.',8.5,500).forEach(function(l){need(12);txt(56,l,8.5,false,'0.42 0.42 0.47');y-=12;});
  pages.forEach(function(pg,i){y=36;pg.push('0.6 0.6 0.64 rg BT /F1 8 Tf 56 36 Td ('+enc('ORBY Ops · '+s.num+' · page '+(i+1)+' of '+pages.length)+') Tj ET');});
  var objs=[],n=pages.length;
  objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
  var kids=[];for(var i=0;i<n;i++)kids.push((5+i*2)+' 0 R');
  objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>';
  objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  pages.forEach(function(pg,i){var c=pg.join('\n');objs[5+i*2]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(6+i*2)+' 0 R >>';objs[6+i*2]='<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream';});
  var out='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n',off=[];for(var k=1;k<objs.length;k++){off[k]=out.length;out+=k+' 0 obj\n'+objs[k]+'\nendobj\n';}
  var xr=out.length;out+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';for(k=1;k<objs.length;k++)out+=('0000000000'+off[k]).slice(-10)+' 00000 n \n';
  out+='trailer\n<< /Size '+objs.length+' /Root 1 0 R /Info << /Title ('+enc('ORBY statement '+s.num)+') /Producer (ORBY Ops) >> >>\nstartxref\n'+xr+'\n%%EOF';
  var bytes=new Uint8Array(out.length);for(k=0;k<out.length;k++)bytes[k]=out.charCodeAt(k)&255;
  var url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download='ORBY statement '+s.num+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},4000);
  toast('Statement '+s.num+' downloaded as a PDF.');}
/* ---------- aircraft on the subscription ---------- */
function subsHtml(){var L=subs().sort(function(a,b){return b.mo-a.mo||a.reg.localeCompare(b.reg);}),mo=monthly();
  var rows=L.map(function(x){var f=fleetStatus(x.a);return '<div class="ltr gar" role="row"><span role="cell" class="fzb"><b>'+esc(x.reg)+'</b><small>'+esc(x.model)+'</small></span><span role="cell" data-l="Size category">'+esc(SHORT[x.cat]||x.cat)+'</span>'
    +'<span role="cell" data-l="Monthly" class="fzn"><b>'+M(x.mo)+'</b></span><span role="cell" data-l="Billed from" class="fzb">'+dlong(x.from)+'</span><span role="cell" data-l="Status on your fleet">'+pill(f[0],f[1])+'</span>'
    +'<span role="cell" class="gact"><button class="gghost" data-rm="'+x.reg+'">Take off the fleet</button></span></div>';}).join('');
  var pr=past.concat(Object.keys(S.removed).map(function(r){var a=(FL||[]).find(function(x){return x.reg===r;}),c=catOf(a.model);return {reg:r,model:a.model,cat:c[0],mo:c[2],to:S.removed[r],why:'Taken off the fleet '+dlong(S.removed[r])};}));
  return '<div class="bhd"><div><h2>Aircraft on your subscription</h2><p>Aircraft join and leave your subscription with your fleet, prorated by the day. The category is set by ORBY for each aircraft model; ask ORBY support if a variant looks wrong.</p></div><span class="gsum">'+L.length+' aircraft · '+M(mo)+' a month</span></div>'
   +'<div class="ltbl fzt gtbl gA" role="table"><div class="lth" role="row"><span>Aircraft</span><span>Size category</span><span>Monthly</span><span>Billed from</span><span>Status on your fleet</span><span></span></div>'+rows+'</div>'
   +'<div class="gfoot"><button class="cta-soft sm" data-addac>'+ic('plus',15,2)+'Add an aircraft</button><span>New aircraft are added on the Fleet page and join the subscription from that day.</span></div>'
   +(pr.length?'<h3 class="gh">No longer billed</h3><div class="gpast">'+pr.map(function(x){return '<div><b>'+esc(x.reg)+'</b><span>'+esc(x.model)+' · '+esc(SHORT[x.cat]||x.cat)+' · '+M(x.mo)+' a month</span><small>'+esc(x.why)+' · billed to '+dsh(x.to)+'</small></div>';}).join('')+'</div>':'');}
function removeDialog(reg){var x=subs().find(function(s){return s.reg===reg;});if(!x)return;var d=FX.D(NOW_ISO),days=dim(d.getUTCFullYear(),d.getUTCMonth()),left=days-d.getUTCDate(),cr=r2(x.mo*left/days);
  dialog({title:'Take '+reg+' off the fleet?',sub:x.model+' · '+(SHORT[x.cat]||x.cat)+' · '+M(x.mo)+' a month',body:'<div class="gkvbox"><div><small>Billed to</small><b>'+dlong(NOW_ISO)+'</b></div><div><small>Credit on the next statement</small><b>'+M(cr)+'</b><small>'+left+' of '+days+' days already paid in advance</small></div></div><p class="bznote">It leaves the subscription and your fleet today: it can’t be scheduled or listed, and its records stay. Trips already booked on it need a new aircraft first. You can add it back from the Fleet page.</p>',
    actions:[{label:'Keep it',cls:'cta-soft sm'},{label:'Take off the fleet',cls:'cta sm gbadfill',onClick:function(){S.removed[reg]=NOW_ISO.slice(0,10);save();render();toast(reg+' taken off the fleet. '+M(cr)+' credit on the December statement.',{action:'Undo',onAction:function(){delete S.removed[reg];save();render();toast(reg+' is back on the subscription.');}});return true;}}]});}

/* ---------- agreement ---------- */
function agreeHtml(){var c=S.contact,cd=S.card;
  var kv=function(l,v,s,act){return '<div class="gbk"><small>'+l+'</small><b>'+v+'</b>'+(s?'<span>'+s+'</span>':'')+(act||'')+'</div>';};
  return '<div class="bhd"><div><h2>Your agreement</h2><p>The terms you accepted with ORBY. ORBY changes them; you can see every version here.</p></div>'+pill('Active · since '+dlong(AG.start),'ok')+'</div>'
   +'<div class="ggrid">'+kv('Agreement',AG.id,'Accepted by '+esc(AG.by)+' · '+dlong(AG.accepted),'<button class="glinkbtn" data-agree>Read the terms'+ic('arrow',13,2)+'</button>')
   +kv('Term','12 months',dlong(AG.start)+' – '+dlong(AG.end))
   +kv('Renewal','Renews automatically','For another 12 months unless either side gives notice')
   +kv('Billing','Monthly, in advance','Statement on the 1st of each month','<button class="glinkbtn" data-prepay>Switch to annual prepay'+ic('arrow',13,2)+'</button>')
   +kv('Payment',cd.brand+' •••• '+cd.last4,'Card on file · expires '+cd.exp+'. Payouts are netted first.','<button class="glinkbtn" data-pay>Payment method'+ic('arrow',13,2)+'</button>')
   +kv('Billing contact',c?esc(c.name):'<span class="gwarn">Not set</span>',c?esc(c.email):'Gets each statement and any past-due notice','<button class="glinkbtn" data-contact>'+(c?'Change':'Set billing contact')+ic('arrow',13,2)+'</button>')
   +kv('Founding operator','Yes · #'+AG.founding+' of 5','Operator fee 0.5% from Fri, Jan 1, 2027 to Sat, Jan 1, 2028, then 1% for the next 3 years. Aircraft fees are the same as everyone’s.','<button class="glinkbtn" data-feesched>Operator fee schedule'+ic('arrow',13,2)+'</button>')
   +kv('Onboarding fee','Not set yet','One time, on the first statement after ORBY sets it')
   +kv('Early termination','30 days’ written notice','Either side · aircraft fees billed to the end of the notice period · no termination fee')+'</div>';}
function priceHtml(){var mine={};subs().forEach(function(x){mine[x.cat]=(mine[x.cat]||0)+1;});
  var rows=BZ.SUB.map(function(s){return '<div class="ltr" role="row"><span role="cell" class="fzb"><b>'+(SHORT[s[0]]||s[0])+'</b><small>'+esc(s[1])+'</small></span><span role="cell" data-l="Monthly" class="fzn">'+M(s[2])+'</span><span role="cell" data-l="Annual prepay" class="fzn">'+M(s[2]*10)+'</span><span role="cell" data-l="Your aircraft" class="fzn">'+(mine[s[0]]?'<b>'+mine[s[0]]+'</b>':'<span class="gmute">0</span>')+'</span></div>';}).join('');
  return '<div class="bhd"><div><h2>Monthly aircraft fees</h2><p>Set by ORBY per aircraft model. Annual prepay bills 12 months for the price of 10.</p></div></div>'
   +'<div class="ltbl fzt gtbl gP" role="table"><div class="lth" role="row"><span>Size category</span><span>Monthly</span><span>Annual prepay</span><span>Your aircraft</span></div>'+rows+'</div>'
   +'<p class="bznote">An aircraft added or removed mid-month is prorated by the day, and a price-list change applies from the day it takes effect.</p>';}

/* ---------- dialogs ---------- */
function payDialog(){var cd=S.card;dialog({title:'Payment method',sub:'How ORBY collects your monthly statement',body:'<div class="gcard">'+ic('card',22)+'<span><b>'+cd.brand+' •••• '+cd.last4+'</b><small>Card on file · expires '+cd.exp+'</small></span>'+pill('Default','ok')+'</div><p class="bznote">ORBY first nets each statement from your payouts; the card is charged for anything left on the due date. A card is added on the card processor’s secure page, so the number never passes through ORBY. Netting and ACH are set up by ORBY billing.</p>',
  actions:[{label:'Close',cls:'cta-soft sm'},{label:'Replace the card',cls:'cta sm',onClick:function(){setTimeout(replaceCard,30);return true;}}]}).el.classList.add('gdlg');}
/* ---------- replace the card: card processor's secure form → check → done ---------- */
var BRANDS=[['VISA',/^4/],['Mastercard',/^(5[1-5]|2[2-7])/],['Amex',/^3[47]/],['Discover',/^6(011|5)/]];
var brandOf=function(n){var b=BRANDS.find(function(x){return x[1].test(n);});return b?b[0]:'';};
var luhn=function(n){var s=0,a=false;for(var i=n.length-1;i>=0;i--){var d=+n[i];if(a){d*=2;if(d>9)d-=9;}s+=d;a=!a;}return s%10===0;};
function replaceCard(){var old=S.card,st={step:1};
  var steps=function(n){return '<ol class="gsteps">'+['Card details','Check','Done'].map(function(x,i){return '<li class="'+(i+1<n?'done':(i+1===n?'on':''))+'"><i>'+(i+1<n?ic('check',12,2.6):(i+1))+'</i>'+x+'</li>';}).join('')+'</ol>';};
  var body=steps(1)+'<div class="gcard old">'+ic('card',20)+'<span><b>Replacing '+old.brand+' •••• '+old.last4+'</b><small>Expires '+old.exp+' · removed once the new card is checked</small></span></div>'
   +'<div class="gsecure"><div class="gsech">'+ic('shield',15,2)+'<b>Secure card form</b><span>Hosted by the card processor · the card number never reaches ORBY</span></div>'
   +'<label class="dlab"><span>Card number <i class="req">*</i></span><span class="gnum"><input class="dfield" data-k="num" inputmode="numeric" autocomplete="cc-number" placeholder="1234 1234 1234 1234" maxlength="23"><em data-brand></em></span></label>'
   +'<div class="dgrid"><label class="dlab"><span>Expiry <i class="req">*</i></span><input class="dfield" data-k="exp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" maxlength="7"></label>'
   +'<label class="dlab"><span>Security code <i class="req">*</i></span><input class="dfield" data-k="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="3 or 4 digits" maxlength="4"></label></div>'
   +'<label class="dlab"><span>Name on card <i class="req">*</i></span><input class="dfield" data-k="name" autocomplete="cc-name" placeholder="As printed on the card"></label>'
   +'<div class="dgrid"><label class="dlab">Country<select class="dfield" data-k="country"><option>United States</option><option>Canada</option><option>United Kingdom</option></select></label>'
   +'<label class="dlab"><span>Billing ZIP <i class="req">*</i></span><input class="dfield" data-k="zip" autocomplete="postal-code" placeholder="e.g. 33054"></label></div></div>'
   +'<label class="elcheck gchk"><input type="checkbox" data-k="auth" checked><span>Charge this card for ORBY statements when payouts don’t cover them</span></label>'
   +'<p class="derr" role="alert"></p>';
  var d=dialog({title:'Replace the card',sub:'For ORBY statements · '+subs().length+' aircraft · next statement Tue, Dec 1',wide:true,body:body,actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Check the card',cls:'cta sm',onClick:function(el){return submit(el);}}]});
  var el=d.el;el.classList.add('gdlg','grep');
  var f=function(k){return one('[data-k="'+k+'"]',el);};
  f('num').addEventListener('input',function(){var v=this.value.replace(/\D/g,'').slice(0,19);this.value=v.replace(/(.{4})/g,'$1 ').trim();var b=brandOf(v);one('[data-brand]',el).textContent=b;one('[data-brand]',el).className=b?'on':'';});
  f('exp').addEventListener('input',function(){var v=this.value.replace(/\D/g,'').slice(0,4);this.value=v.length>2?v.slice(0,2)+' / '+v.slice(2):v;});
  f('cvc').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').slice(0,4);});
  function submit(el_){var n=f('num').value.replace(/\D/g,''),e=f('exp').value.replace(/\D/g,''),c=f('cvc').value,b=brandOf(n);
    if(n.length<13||!luhn(n))return err(el_,'That card number isn’t valid. Check it and try again.');
    if(!b)return err(el_,'ORBY accepts Visa, Mastercard, American Express and Discover.');
    if(e.length!==4)return err(el_,'Enter the expiry as MM / YY.');
    var mm=+e.slice(0,2),yy=2000+(+e.slice(2));if(mm<1||mm>12)return err(el_,'The expiry month must be 01 to 12.');
    var now=FX.D(NOW_ISO);if(yy<now.getUTCFullYear()||(yy===now.getUTCFullYear()&&mm<now.getUTCMonth()+1))return err(el_,'This card has expired.');
    if(c.length!==(b==='Amex'?4:3))return err(el_,'The security code is '+(b==='Amex'?'4':'3')+' digits for '+b+'.');
    if(!f('name').value.trim())return err(el_,'Enter the name on the card.');
    if(!/^[A-Za-z0-9 -]{3,10}$/.test(f('zip').value.trim()))return err(el_,'Enter the billing ZIP or postcode.');
    if(n===('4242424242424242')&&old.last4==='4242')return err(el_,'That’s the card already on file. Use a different card.');
    var nc={brand:b,last4:n.slice(-4),exp:e.slice(0,2)+'/'+(2000+(+e.slice(2)))};
    /* the number and code are cleared from the page straight away: only brand, last 4 and expiry are kept */
    f('num').value='';f('cvc').value='';
    setTimeout(function(){checking(nc,old);},30);return true;}
}
function checking(nc,old){var d=dialog({title:'Checking the card',sub:'A $0 authorization with '+nc.brand+'. Nothing is charged.',wide:true,body:'<ol class="gsteps"><li class="done"><i>'+ic('check',12,2.6)+'</i>Card details</li><li class="on"><i>2</i>Check</li><li><i>3</i>Done</li></ol><div class="gcheck"><span class="gspin" aria-hidden="true"></span><b>'+nc.brand+' •••• '+nc.last4+'</b><small>Your bank may ask you to approve this in its app.</small></div>',actions:[]});
  d.el.classList.add('gdlg','grep');
  setTimeout(function(){d.close();var prev=S.card;S.card=nc;save();render();
    dialog({title:'New card on file',sub:'Saved '+dlong(NOW_ISO),wide:true,body:'<ol class="gsteps"><li class="done"><i>'+ic('check',12,2.6)+'</i>Card details</li><li class="done"><i>'+ic('check',12,2.6)+'</i>Check</li><li class="on"><i>3</i>Done</li></ol>'
      +'<div class="gdone">'+ic('check',26,2.4)+'<b>'+nc.brand+' •••• '+nc.last4+' is your card for ORBY statements</b><small>Expires '+nc.exp+'. '+old.brand+' •••• '+old.last4+' has been removed.</small></div>'
      +'<div class="gkvbox"><div><small>Next statement</small><b>Tue, Dec 1, 2026</b></div><div><small>Paid by</small><b>Payouts first, then this card</b></div></div><p class="bznote">A receipt is sent to '+esc(S.contact?S.contact.email:'the account owner')+'. The change is written to the audit log.</p>',
      actions:[{label:'Done',cls:'cta sm'}]}).el.classList.add('gdlg','grep');
    toast('Card replaced · '+nc.brand+' •••• '+nc.last4+'.',{action:'Undo',onAction:function(){S.card=prev;save();render();toast(prev.brand+' •••• '+prev.last4+' is back on file.');}});},1600);}
function agreeDialog(){var T=['12-month agreement from '+dlong(AG.start)+'.','Every active aircraft billed monthly in advance by its ORBY size category; added or removed mid-month, prorated by the day.','Annual prepay: 12 months for the price of 10.','One-time onboarding fee on the first statement (amount to be set).','Operator fee: 1% of trip value on each leg flown; none on owner Part 91, positioning, ferry or maintenance legs.','Each booking carries the rate in force on the later of the day it is accepted and the agreement start; legs flown before the agreement start carry no fee.','Founding operators (first 5): 0.5% for 12 months, then 1% for the next 3 years. Applied to this agreement as founding operator #'+AG.founding+'.','One ORBY statement a month.','Early termination: either side may end the agreement with 30 days’ written notice; aircraft fees are billed to the end of the notice period; no termination fee.'];
  dialog({title:AG.id,sub:'Accepted by '+AG.by+' · '+dlong(AG.accepted),wide:true,body:'<ul class="gterms">'+T.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>',actions:[{label:'Close',cls:'cta sm'}]}).el.classList.add('gdlg');}
function prepayDialog(){var mo=monthly(),left=10;
  dialog({title:'Switch to annual prepay',sub:'Takes effect with your next statement · Tue, Dec 1, 2026, for the rest of this term',body:'<div class="gcmp"><div><small>Monthly, in advance</small><b>'+M(mo)+' a month</b><span>'+M(mo*12)+' a year</span></div><div class="on"><small>Annual prepay</small><b>'+M(mo*10)+' a year</b><span>12 months for the price of 10</span></div><div class="ok"><small>You save</small><b>'+M(mo*2)+' a year</b><span>on today’s '+subs().length+' aircraft</span></div></div>'
   +'<p class="bznote">The prepay covers the '+(left-1)+' months left in this term at the same 10-for-12 proportion. An aircraft added during a prepaid year is billed for the rest of that year at the same proportion; one removed is credited by the day.</p><div class="ginfo">'+ic('info',16)+'<span>ORBY changes the billing mode on your agreement. Ask your ORBY contact; this page shows the new mode once ORBY records it.</span></div>',
   actions:[{label:'Close',cls:'cta sm'}]}).el.classList.add('gdlg');}
function contactDialog(){var c=S.contact||{name:'',email:''};
  var d=dialog({title:'Billing contact',sub:'Gets each statement and any past-due notice',body:'<div class="dgrid"><label class="dlab"><span>Name <i class="req">*</i></span><input class="dfield" data-c="name" value="'+esc(c.name)+'" placeholder="e.g. Priya Shah"></label><label class="dlab"><span>Email <i class="req">*</i></span><input class="dfield" type="email" data-c="email" value="'+esc(c.email)+'" placeholder="billing@company.com"></label></div><p class="derr" role="alert"></p>',
   actions:[{label:'Cancel',cls:'cta-soft sm'},{label:'Save',cls:'cta sm',onClick:function(el){var n=one('[data-c="name"]',el).value.trim(),e=one('[data-c="email"]',el).value.trim();
     if(!n)return err(el,'Enter a name.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return err(el,'Enter a valid email address.');S.contact={name:n,email:e};save();render();toast('Billing contact saved. ORBY sends statements to '+e+'.');return true;}}]});d.el.classList.add('gdlg');}

/* ---------- shell ---------- */
function shell(){root.querySelector('[data-gws]').innerHTML='<div class="rv" data-sec="tiles"></div><section class="bcard rv" data-sec="stm"></section><section class="bcard rv" data-sec="subs"></section><div class="bpair gpair"><section class="bcard rv" data-sec="agree"></section><section class="bcard rv" data-sec="price"></section></div>';
  ['tiles','stm','subs','agree','price'].forEach(function(k){W[k]=one('[data-sec="'+k+'"]',root);});}
function render(){W.tiles.innerHTML=tilesHtml();W.stm.innerHTML=stmHtml();W.subs.innerHTML=subsHtml();W.agree.innerHTML=agreeHtml();W.price.innerHTML=priceHtml();}
root.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest('[data-gpay]')||t.closest('[data-pay]')){payDialog();return;}
  if(t.closest('[data-gagree]')||t.closest('[data-agree]')){agreeDialog();return;}
  if(t.closest('[data-prepay]')){prepayDialog();return;}
  if(t.closest('[data-contact]')){contactDialog();return;}
  if(t.closest('[data-feesched]')){go('pricing#orby');return;}
  if(t.closest('[data-addac]')){go('fleet#');return;}
  if((b=t.closest('[data-rm]'))){removeDialog(b.dataset.rm);return;}
  if((b=t.closest('[data-stm]'))){stmDialog(b.dataset.stm);return;}
});
root.addEventListener('keydown',function(e){var b=e.target.closest&&e.target.closest('[data-stm]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();stmDialog(b.dataset.stm);}});
shell();render();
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
