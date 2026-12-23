/* fleet map (phone) */
var FMAP={SFO:[46,112,'b'],VNY:[104,168,'r'],LAX:[66,226,'b'],LAS:[172,138,'b'],ASE:[262,100,'b'],DAL:[340,212,'b'],TEB:[530,100,'b'],HPN:[556,66,'l'],OPF:[468,214,'l'],MIA:[488,262,'l']};
var FMR={alert:0,warn:1,accent:2,ok:3,mute:4},FMC={alert:'var(--alert)',warn:'var(--warn)',accent:'var(--accent)',ok:'var(--ok)',mute:'var(--mute)'};
var _fmVis=visible;st.ap=st.ap||'';
visible=function(){var v=_fmVis();return st.ap?v.filter(function(a){return a.loc===st.ap;}):v;};
function fmGroups(){var g={};_fmVis().forEach(function(a){if(!FMAP[a.loc])return;(g[a.loc]=g[a.loc]||[]).push(a);});
  Object.keys(g).forEach(function(k){g[k].sort(function(x,y){return FMR[status(x).c]-FMR[status(y).c];});});return g;}
function fmTrips(){return TRIPS.filter(function(t){return t.kind!=='hold'&&t.e>NOW&&t.s<NOW+DAY&&FMAP[t.from]&&FMAP[t.to]&&acBy(t.reg)&&!acBy(t.reg).off;});}
function fmSvg(big){var g=fmGroups(),tr=fmTrips(),fs=big?17:21,K=big?1.75:1,P=function(k){var p=FMAP[k];return [p[0],Math.round(54+(p[1]-54)*K),p[2]];},s='<svg viewBox="0 54 600 '+Math.round(248*K)+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Where the fleet is now">';
  s+='<g class="fmg">';for(var x=100;x<600;x+=100)s+='<line x1="'+x+'" y1="54" x2="'+x+'" y2="'+Math.round(54+248*K)+'"/>';for(var y=110;y<300;y+=70)s+='<line x1="0" y1="'+Math.round(54+(y-54)*K)+'" x2="600" y2="'+Math.round(54+(y-54)*K)+'"/>';s+='</g>';
  tr.forEach(function(t,i){var a=P(t.from),b=P(t.to),mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-Math.max(28,Math.abs(a[0]-b[0])*.22);
    s+='<path class="fmr'+(t.kind==='pos'?' pos':'')+'" d="M'+a[0]+' '+a[1]+' Q'+mx+' '+my+' '+b[0]+' '+b[1]+'" style="animation-delay:'+(i*.15)+'s"/>';});
  Object.keys(FMAP).forEach(function(k){var p=P(k),l=g[k];
    if(!l){if(tr.some(function(t){return t.from===k||t.to===k;}))s+='<g class="fmo"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5"/><text x="'+(p[2]==='l'?p[0]-11:(p[2]==='r'?p[0]+11:p[0]))+'" y="'+(p[2]==='b'?p[1]+fs:p[1]+fs*.3)+'" text-anchor="'+(p[2]==='l'?'end':(p[2]==='r'?'start':'middle'))+'" font-size="'+(fs-4)+'">'+k+'</text></g>';return;}
    var c=status(l[0]).c,on=st.ap===k,r=big?15:17,d=p[2],lx=d==='r'?p[0]+r+6:(d==='l'?p[0]-r-6:p[0]),ly=d==='b'?p[1]+r+fs+1:p[1]+fs*.34,an=d==='r'?'start':(d==='l'?'end':'middle');
    s+='<g class="fmp'+(on?' on':'')+(st.ap&&!on?' dim':'')+'" data-fmap="'+k+'" role="button" tabindex="0" aria-label="'+k+': '+l.length+' aircraft"><circle class="fmhl" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(r+7)+'" style="fill:'+FMC[c]+'"/><circle class="fmdt" cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" style="fill:'+FMC[c]+'"/><text class="fmn" x="'+p[0]+'" y="'+(p[1]+fs*.36)+'" font-size="'+fs+'">'+l.length+'</text><text class="fmlb" text-anchor="'+an+'" x="'+lx+'" y="'+ly+'" font-size="'+(fs-2)+'">'+k+'</text></g>';});
  return s+'</svg>';}
var FMX='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var FMCLR='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var fmBox=document.createElement('section');fmBox.className='fmapc rv';fmBox.setAttribute('aria-label','Fleet map');fmBox.style.animationDelay='.06s';
one('.frow2',root).insertAdjacentElement('afterend',fmBox);
function fmLegend(){var n={ok:0,warn:0,alert:0,accent:0};_fmVis().forEach(function(a){var c=status(a).c;if(n[c]!=null)n[c]++;});
  return [['ok','Ready'],['warn','MEL'],['alert','Grounded'],['accent','On hold']].filter(function(x){return n[x[0]];}).map(function(x){return '<span><i style="background:'+FMC[x[0]]+'"></i>'+x[1]+' '+n[x[0]]+'</span>';}).join('');}
function fmRender(){var g=fmGroups(),aps=Object.keys(g).length,n=_fmVis().filter(function(a){return FMAP[a.loc];}).length,tr=fmTrips().length;
  fmBox.innerHTML='<div class="fmh"><span class="live" aria-hidden="true"></span><div class="t"><b>Live map</b><small>'+n+' aircraft · '+aps+' airport'+(aps===1?'':'s')+(tr?' · '+tr+' upcoming':'')+'</small></div><button class="fmx" data-fmexp aria-label="Open the full map">'+FMX+'</button></div>'
    +'<div class="fmv">'+fmSvg(false)+'</div><div class="fml">'+fmLegend()+'</div>';
  var c=one('[data-flcount]',L);if(c&&st.ap){c.innerHTML='<button class="fmf" data-fmclear>At '+st.ap+' · '+visible().length+FMCLR+'</button>';}}
var _fmRL=renderList;renderList=function(){_fmRL();fmRender();};
function fmPick(k){st.ap=st.ap===k?'':k;renderList();var f=one('.fls',L);if(f)f.scrollTop=0;}
function fmSheet(){var g=fmGroups(),keys=Object.keys(g).sort(function(a,b){return FMR[status(g[a][0]).c]-FMR[status(g[b][0]).c]||g[b].length-g[a].length;});
  var d=dialog({title:'Live map',sub:'Positions as of '+new Date(NOW).toISOString().slice(11,16)+' UTC · tap an airport to filter the list',wide:true,
    body:'<div class="fmbig">'+fmSvg(true)+'</div><div class="fml">'+fmLegend()+'</div><div class="fmgl">'+keys.map(function(k){return '<div class="fmgr"><button class="fmgh'+(st.ap===k?' on':'')+'" data-fmgo="'+k+'"><b>'+k+'</b><small>'+g[k].length+' aircraft</small><span>'+(st.ap===k?'Showing':'Show in list')+'</span></button>'
      +g[k].map(function(a){var s=status(a),n=nextTrips(a).filter(function(t){return t.kind!=='hold';})[0];return '<button class="fmac" data-fmac="'+a.reg+'"><i style="background:'+FMC[s.c]+'"></i><span><b>'+a.reg+'</b><small>'+esc(a.model)+' · '+s.t+'</small></span><em>'+(n?n.from+' → '+n.to+'<small>'+when(n.s)+' UTC</small>':'<small>Nothing scheduled</small>')+'</em></button>';}).join('')+'</div>';}).join('')+'</div>',
    actions:[{label:'Close',cls:'cta-soft sm'}]});
  d.el.classList.add('fmdlg');
  d.el.addEventListener('click',function(e){var x=e.target.closest('[data-fmap],[data-fmgo]');if(x){d.close();fmPick(x.dataset.fmap||x.dataset.fmgo);return;}
    x=e.target.closest('[data-fmac]');if(x){d.close();st.ap='';select(x.dataset.fmac);}});}
root.addEventListener('click',function(e){var x=e.target.closest('[data-fmap]');if(x&&fmBox.contains(x)){fmPick(x.dataset.fmap);return;}
  if(e.target.closest('[data-fmexp]')||(e.target.closest('.fmv')&&!x)){fmSheet();return;}
  if(e.target.closest('[data-fmclear]')){st.ap='';renderList();return;}
  if(fmBox.classList.contains('mini')&&e.target.closest('.fmh .t')){var f=one('.fls',L);if(f)f.scrollTo({top:0,behavior:'smooth'});}});
root.addEventListener('keydown',function(e){var x=e.target.closest&&e.target.closest('[data-fmap]');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();x.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
/* collapse the map into a strip while the list scrolls */
(function(){var f=one('.fls',L),sc=[f,L].filter(Boolean);sc.forEach(function(el){el.addEventListener('scroll',function(){var y=el.scrollTop;if(y>40&&!fmBox.classList.contains('mini'))fmBox.classList.add('mini');else if(y<6&&fmBox.classList.contains('mini'))fmBox.classList.remove('mini');},{passive:true});});})();
matchMedia('(max-width:760px)').addEventListener('change',function(m){if(!m.matches&&st.ap){st.ap='';renderList();}});
/* end fleet map */
