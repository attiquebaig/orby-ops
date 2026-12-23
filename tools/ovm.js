
/* overview: greeting as the page heading, title in the top bar; dedicated phone components */
(function(){
  var main=document.querySelector('main.main.ovp');if(!main||main.dataset.ovm)return;main.dataset.ovm='1';
  document.body.classList.add('ovpage');
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var tx=function(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';};
  var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var I={chev:'M9 6l6 6-6 6',plane:'M10.5 21l1.5-6-6.5-1.5L4 15l-1.5-1.5L6 9l6.5 1.5L18 4.5a1.8 1.8 0 0 1 2.5 2.5L14.5 13 16 19.5 14.5 21 13 19l-2.5 2z',warn:'M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    ok:'M5 12.5l4.5 4.5L19 7.5',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',map:'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',expand:'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',search:'M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z',arrow:'M5 12h14M13 6l6 6-6 6'};
  var ic=function(n,s,w){return '<svg width="'+(s||16)+'" height="'+(s||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.9)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+I[n]+'"/></svg>';};

  /* ---------- heading: the greeting is the page heading ---------- */
  var hd=$(':scope>header.rv',main),h1=hd&&$('h1',hd),hp=hd&&$('p',hd);
  if(h1&&hp){var g=$('.ovg',hp),r=$('.ovr',hp);var greet=tx(g||hp).replace(/\.$/,'');
    h1.textContent=greet;h1.classList.add('ovh');if(g)g.remove();if(r){hp.textContent=tx(r);}hp.remove();}


  /* ---------- data from the page ---------- */
  var upd=(tx(hd&&hd.lastElementChild).match(/(\d\d):(\d\d) UTC/)||[0,'08','00']);var nowM=+upd[1]*60+(+upd[2]);
  var FL=$$('#flights .frow').map(function(a,i){var sp=a.children,t=sp[0],m=sp[1],st=sp[2];var times=$$(':scope>span',t);
    var rt=tx(m.children[0]).split('·')[0].trim(),tail=tx($('[data-dc-tpl="504"]',m)).replace(/^·\s*/,'');
    return {i:i,el:a,utc:tx(times[0]),loc:tx(times[1]),from:rt.split('→')[0].trim(),to:(rt.split('→')[1]||'').trim(),tail:tail,why:tx(m.children[1]),st:tx(st)};});
  var CR=$$('#crew [data-alert]').map(function(d){var b=$('button.row',d);var spans=$$('[data-dc-tpl="531"]',b);
    var met=tx($('[data-dc-tpl="533"]',b));var mm=met.match(/([\d.]+)\s*\/\s*([\d.]+)/);
    return {id:d.dataset.alert,sev:d.dataset.sev,el:d,name:tx($('[data-dc-tpl="529"]',b)),lab:tx($('[data-dc-tpl="530"]',b)),why:tx(spans[0]),v:mm?+mm[1]:null,lim:mm?+mm[2]:null,met:met,
      tags:$$('[data-dc-tpl="540"]',d).map(tx),sum:tx($('[data-dc-tpl="544"]',d)),cells:$$('[data-dc-tpl="553"]',d).map(function(c){return [tx(c.children[0]),tx(c.children[1]),tx(c.children[2])];}),
      acts:$$('[data-detail] a, [data-detail] button',d).filter(function(x){return tx(x);})};});
  var AC=$$('#fleet table.ft tr.row').map(function(r,i){var st=$('[data-dc-tpl="709"]',r),note=$$('[data-dc-tpl="708"]>*',r).slice(1).map(tx).join(' · ');
    var lk=$('a.lnk',r);return {i:i,reg:tx($('[data-dc-tpl="705"]',r)),model:tx($('[data-dc-tpl="706"]',r)),st:tx(st),note:note,route:tx($('[data-dc-tpl="715"]',r)),time:tx($('[data-dc-tpl="716"]',r)),act:tx(lk),lk:lk,ds:r.dataset.st||''};});
  var ring=(function(){var k=$$('section.g12 .k3',main).filter(function(c){return /Aircraft ready/i.test(tx(c));})[0];var m=tx(k).match(/Aircraft ready\s*(\d+)\s*of\s*(\d+)/i);return m?{ready:+m[1],total:+m[2]}:null;})();

  /* ---------- upcoming flights: a carousel of ticket cards ---------- */
  var SC={blocked:'alert',held:'warn',boarding:'accent',released:'ok',scheduled:''};
  var due=function(f){var m=f.utc.match(/(\d\d):(\d\d)/);if(!m)return '';var d=(+m[1]*60+(+m[2]))-nowM;if(d<0)return 'Departed';if(d<60)return 'Departs in '+d+' min';var h=Math.floor(d/60),mi=d%60;return 'Departs in '+h+' h'+(mi?' '+mi+' min':'');};
  var stc=function(s){return SC[s.toLowerCase()]!==undefined?SC[s.toLowerCase()]:'';};
  var cnt=function(s){return FL.filter(function(f){return f.st.toLowerCase()===s;}).length;};
  var flAll=false,FLN=3;
  var flRow=function(f){var c=stc(f.st),tl=f.tail.split(' · '),bad=c==='alert'||c==='warn';
    return '<button class="ovm-fr '+c+'" data-ovm-fl="'+f.i+'" aria-label="'+esc(f.from+' to '+f.to+', '+f.utc+' UTC, '+f.st)+'">'
     +'<span class="tm"><b>'+esc(f.utc)+'</b><small>UTC</small></span>'
     +'<span class="b"><span class="rt">'+esc(f.from)+'<i aria-hidden="true">'+ic('arrow',13,2.2)+'</i>'+esc(f.to)+'</span>'
     +'<small>'+esc(tl[0])+(tl[1]?' · '+esc(tl.slice(1).join(' · ')):'')+'</small>'
     +(bad?'<small class="why">'+ic('warn',12,2.2)+'<span>'+esc(f.why)+'</span></small>':'')+'</span>'
     +'<span class="st"><span class="ovm-pill sm '+c+'">'+esc(f.st)+'</span><small>'+esc(due(f).replace('Departs in ','in ').replace('Departed','Departed'))+'</small></span></button>';};
  var flList=function(){var l=flAll?FL:FL.slice(0,FLN);return l.map(flRow).join('')+(FL.length>FLN?'<button class="ovm-more" data-ovm-flall>'+(flAll?'Show fewer':'Show all '+FL.length+' flights')+'</button>':'');};
  var flHtml='<section class="ovm ovm-fl" aria-label="Upcoming flights"><div class="ovm-h"><div><h2>Upcoming flights</h2><p>'+FL.length+' flights'+(cnt('blocked')?' · <b class="a">'+cnt('blocked')+' blocked</b>':'')+(cnt('held')?' · <b class="w">'+cnt('held')+' held</b>':'')+'</p></div><button class="ovm-link" data-ovm-go="schedule">Schedule'+ic('chev',14,2.2)+'</button></div>'
   +'<div class="ovm-grp" data-ovm-fll>'+flList()+'</div></section>';

  /* ---------- KPI tiles: four at a glance, each opens what the desktop card opens ---------- */
  var KC=$$('section.okpi>a.k3',main),KI={0:'plane',1:'ok',2:'warn',3:'arrow'};
  var kSub=[function(t){var m=t.match(/(\d+)\s*blocked/i);return m?['a',m[1]+' blocked']:['',''];},
    function(t){var m=t.match(/(\d+)\s*grounded/i);return m?['a',m[1]+' grounded']:['',''];},
    function(t){var m=t.match(/(\d+)\s*require action/i);return m?['w',m[1]+' need action']:['',''];},
    function(t){var m=t.match(/(\d+%)/);return m?['o','\u2191 '+m[1]+' · 30 d']:['',''];}];
  var kHtml='<div class="ovm-kp" role="list">'+KC.map(function(k,i){var t=tx(k),lab=tx(k.querySelector('span')),n=k.querySelector('[data-ov-text]'),v=n?n.getAttribute('data-ov-text'):'';
    if(i===1&&ring)v=ring.ready+'<small>/'+ring.total+'</small>';else v=esc(v);var sb=(kSub[i]||function(){return ['',''];})(t);
    return '<button class="ovm-kt kt'+i+'" data-ovm-k="'+i+'" role="listitem"><span class="ki">'+ic(['plane','ok','warn','arrow'][i]||'arrow',16,2)+'</span><span class="kl">'+esc(lab.replace(/,? last 30 days/,''))+'</span><b class="kv">'+v+'</b>'+(sb[1]?'<small class="ks '+sb[0]+'">'+esc(sb[1])+'</small>':'')+'</button>';}).join('')+'</div>';
  /* ---------- crew alerts: compact rows, details in a sheet ---------- */
  var crTab='all',crAll=false;
  var crRow=function(a){var ini=a.name.split(' ').map(function(x){return x.charAt(0);}).join('').slice(0,2);var over=a.v!=null&&a.v>a.lim;
    return '<button class="ovm-ca" data-ovm-ca="'+a.id+'"><span class="av '+a.sev+'">'+esc(ini)+'</span><span class="b"><span class="n"><b>'+esc(a.name)+'</b><span class="ovm-pill sm '+(a.sev==='act'?'warn':'')+'">'+esc(a.lab)+'</span></span><small>'+esc(a.why.split(' · ')[0])+'</small>'
     +(a.v!=null?'<i class="bar'+(over?' over':'')+'"><i style="width:'+Math.min(100,a.v/a.lim*100)+'%"></i></i>':'')+'</span>'
     +(a.v!=null?'<span class="m'+(over?' over':'')+'"><b>'+a.v.toFixed(1)+'</b><small>/ '+a.lim+' h</small></span>':'')+ic('chev',16,2)+'</button>';};
  var crList=function(){var l=CR.filter(function(a){return crTab==='all'||a.sev===crTab;});var shown=crAll?l:l.slice(0,3);
    return shown.map(crRow).join('')+(l.length>3?'<button class="ovm-more" data-ovm-crall>'+(crAll?'Show fewer':'Show all '+l.length+' crew alerts')+'</button>':'');};
  var crTabs=function(){var n=function(k){return CR.filter(function(a){return k==='all'||a.sev===k;}).length;};
    return [['all','All'],['act','Action'],['watch','Watch']].map(function(x){return '<button role="tab" data-ovm-ct="'+x[0]+'" aria-selected="'+(crTab===x[0])+'">'+x[1]+' <span>'+n(x[0])+'</span></button>';}).join('');};
  var crHtml='<section class="ovm ovm-cr" aria-label="Crew alerts"><div class="ovm-h"><div><h2>Crew alerts</h2><p>GOM and Part 135 duty limits</p></div><button class="ovm-link" data-ovm-go="crew">Crew'+ic('chev',14,2.2)+'</button></div>'
   +'<div class="ovm-seg" role="tablist" aria-label="Filter crew alerts" data-ovm-cts>'+crTabs()+'<i class="ind" aria-hidden="true"></i></div><div class="ovm-cal" data-ovm-cal>'+crList()+'</div></section>';

  /* ---------- fleet: readiness at a glance, attention first ---------- */
  var SA={ready:'ok',attention:'warn',grounded:'alert'},DS={ok:'ready',warn:'attention',bad:'grounded'};var sk=function(s){if(s&&typeof s==='object')return DS[s.ds]||sk(s.st);var k=s.toLowerCase();for(var x in SA)if(k.indexOf(x)>-1)return x;return k.indexOf('hold')>-1?'attention':'ready';};
  var look=AC.filter(function(a){return sk(a)!=='ready';}),ok=AC.filter(function(a){return sk(a)==='ready';});
  var acRow=function(a){var k=sk(a);return '<button class="ovm-ac" data-ovm-ac="'+a.i+'"><span class="dot '+SA[k]+'"></span><span class="b"><b>'+esc(a.reg)+'</b><small>'+esc(a.model.split('·')[0].trim())+(k!=='ready'?' · <em class="'+SA[k]+'">'+esc(a.st)+'</em>':'')+'</small>'+(a.note&&k!=='ready'?'<small class="nt">'+esc(a.note)+'</small>':'')+'</span>'
     +(a.route?'<span class="nx"><b>'+esc(a.route)+'</b><small>'+esc(a.time)+'</small></span>':'<span class="nx"><small>No trips</small></span>')+'<span class="ovm-act'+(/release/i.test(a.act)?' rel':'')+'">'+esc(/release/i.test(a.act)?'Release':'View')+ic('chev',12,2.4)+'</span></button>';};
  var nxt=ok.filter(function(a){return a.route;}).sort(function(a,b){return a.time<b.time?-1:1;})[0];
  var pct=ring?Math.round(ring.ready/ring.total*100):0,C=2*Math.PI*22;
  var nAtt=AC.filter(function(a){return sk(a)==='attention';}).length,nGr=AC.filter(function(a){return sk(a)==='grounded';}).length;
  (function(){var k=$$('section.g12 .k3',main).filter(function(c){return /Aircraft ready/i.test(tx(c));})[0],t=tx(k),m1=t.match(/(\d+)\s*attention/i),m2=t.match(/(\d+)\s*grounded/i);if(m1)nAtt=Math.max(nAtt,+m1[1]);if(m2)nGr=Math.max(nGr,+m2[1]);})();
  var ftHtml='<section class="ovm ovm-ft" aria-label="Fleet"><div class="ovm-h"><div><h2>Fleet</h2><p>'+(ring?ring.total:AC.length)+' aircraft · live</p></div><button class="ovm-link" data-ovm-go="fleet">Fleet'+ic('chev',14,2.2)+'</button></div>'
   +'<div class="ovm-fcard"><button class="ovm-mapc" data-ovm-map aria-label="Open the live fleet map"><span class="ovm-mapw" data-ovm-mapw></span><span class="ovm-mapl"><i aria-hidden="true"></i>Live map</span><span class="ovm-mapx">'+ic('expand',14,2.2)+'Expand</span></button><div class="ovm-sum">'+(ring?'<span class="ring" aria-hidden="true"><svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="22" fill="none" stroke-width="6" class="tr"/><circle cx="28" cy="28" r="22" fill="none" stroke-width="6" stroke-linecap="round" class="fg" stroke-dasharray="'+(C*pct/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 28 28)"/></svg><b>'+pct+'%</b></span><span class="b"><b>'+ring.ready+' of '+ring.total+' ready</b><small>'+(nAtt?'<em class="warn">'+nAtt+' attention</em>':'')+(nAtt&&nGr?' · ':'')+(nGr?'<em class="alert">'+nGr+' grounded</em>':'')+'</small></span>':'')
   +'</div></div>'
   +(ok.length?'<div class="ovm-rd" data-ovm-rd><button class="ovm-rdh" data-ovm-rdt aria-expanded="false"><span class="ic" aria-hidden="true">'+ic('ok',16,2.4)+'</span><span class="b"><b>'+ok.length+' ready for today\u2019s flights</b><small>'+(nxt?'Next: '+esc(nxt.route)+' at '+esc(nxt.time):'Release each flight before departure')+'</small></span><span class="sh">Show</span><i class="ch" aria-hidden="true"></i></button><div class="ovm-acl in">'+ok.map(acRow).join('')+'</div></div>':'')+'</section>';

  /* ---------- mount after the KPI cards ---------- */
  var wrap=document.createElement('div');wrap.className='ovm-wrap';wrap.innerHTML=flHtml+crHtml+ftHtml;
  var after=$('.odots',main)||$('section.okpi',main);if(after&&after.parentNode)after.parentNode.insertBefore(wrap,after.nextSibling);else main.appendChild(wrap);

  /* segmented indicator */
  var seg=$('[data-ovm-cts]',wrap);var place=function(){var s=$('[aria-selected="true"]',seg),ind=$('.ind',seg);if(s&&ind){ind.style.width=s.offsetWidth+'px';ind.style.transform='translateX('+(s.offsetLeft-4)+'px)';}};requestAnimationFrame(place);addEventListener('resize',place);

  /* ---------- actions: the same controls the desktop uses ---------- */
  var go=window.__orbyGo||function(p){location.href='../'+p.replace('#','')+'/index.html';};
  wrap.addEventListener('click',function(e){var t=e.target,x;
    if((x=t.closest('[data-ovm-go]'))){go(x.dataset.ovmGo+'#');return;}
    if((x=t.closest('[data-ovm-fl]'))){var f=FL[+x.dataset.ovmFl];if(f)f.el.click();return;}
    if(t.closest('[data-ovm-flall]')){flAll=!flAll;$('[data-ovm-fll]',wrap).innerHTML=flList();return;}
    if((x=t.closest('[data-ovm-k]'))){var kc=KC[+x.dataset.ovmK];if(kc)kc.click();return;}
    if((x=t.closest('[data-ovm-ct]'))){crTab=x.dataset.ovmCt;crAll=false;seg.innerHTML=crTabs()+'<i class="ind" aria-hidden="true"></i>';$('[data-ovm-cal]',wrap).innerHTML=crList();place();return;}
    if(t.closest('[data-ovm-crall]')){crAll=!crAll;$('[data-ovm-cal]',wrap).innerHTML=crList();return;}
    if((x=t.closest('[data-ovm-ca]'))){alertSheet(CR.filter(function(a){return a.id===x.dataset.ovmCa;})[0]);return;}
    if((x=t.closest('[data-ovm-ac]'))){var a=AC[+x.dataset.ovmAc];if(a&&a.lk)a.lk.click();else go('fleet#');return;}
    if(t.closest('[data-ovm-map]')){mapSheet();return;}
    if((x=t.closest('[data-ovm-rdt]'))){var g=x.closest('[data-ovm-rd]'),o=!g.classList.contains('open');g.classList.toggle('open',o);x.setAttribute('aria-expanded',o);$('.sh',x).textContent=o?'Hide':'Show';return;}});
  /* deep links on phones go to the phone components */
  var PH=matchMedia('(max-width:760px)');
  var flash=function(el){if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('ovm-flash');void el.offsetWidth;el.classList.add('ovm-flash');};
  function onHash(){if(!PH.matches)return;var h=decodeURIComponent(location.hash.slice(1));if(!h)return;
    if(/^flight-\d{4}$/.test(h)){var t=h.slice(7,9)+':'+h.slice(9),f=FL.filter(function(x){return x.utc===t;})[0];
      if(f&&f.i>=FLN&&!flAll){flAll=true;$('[data-ovm-fll]',wrap).innerHTML=flList();}flash(f?$('[data-ovm-fl="'+f.i+'"]',wrap):$('.ovm-fl',wrap));}
    else if(/^crew-/.test(h)){var id=h.slice(5),ix=CR.map(function(x){return x.id;}).indexOf(id);if(ix<0)return;crTab='all';crAll=ix>2;seg.innerHTML=crTabs()+'<i class="ind" aria-hidden="true"></i>';$('[data-ovm-cal]',wrap).innerHTML=crList();place();flash($('[data-ovm-ca="'+id+'"]',wrap));}
    else if(/^fleet-/.test(h)){var reg=h.slice(6),row=$$('.ovm-ac',wrap).filter(function(r){return r.textContent.indexOf(reg)>-1;})[0];if(row){var g=row.closest('[data-ovm-rd]');if(g&&!g.classList.contains('open'))$('[data-ovm-rdt]',g).click();}flash(row||$('.ovm-ft',wrap));}
    else if(h==='crew'||h==='fleet'||h==='flights'){flash($({crew:'.ovm-cr',fleet:'.ovm-ft',flights:'.ovm-fl'}[h],wrap));}}
  addEventListener('hashchange',onHash);setTimeout(onHash,500);
  function alertSheet(a){if(!a||!window.__orbyDialog)return;var over=a.v!=null&&a.v>a.lim;
    var d=window.__orbyDialog({title:a.name,sub:a.lab+' · '+a.why,
      body:(a.tags.length?'<div class="ovm-tags">'+a.tags.map(function(t){return '<span>'+esc(t)+'</span>';}).join('')+'</div>':'')
       +(a.v!=null?'<div class="ovm-meter'+(over?' over':'')+'"><div><b>'+a.v.toFixed(1)+' h</b><span>at release · limit '+a.lim+' h</span></div><i class="bar"><i style="width:'+Math.min(100,a.v/a.lim*100)+'%"></i></i>'+(a.sum?'<small>'+esc(a.sum)+'</small>':'')+'</div>':'')
       +(a.cells.length?'<div class="ovm-cells">'+a.cells.map(function(c){return '<div><span>'+esc(c[0])+'</span><b>'+esc(c[1])+'</b><small>'+esc(c[2])+'</small></div>';}).join('')+'</div>':''),
      actions:a.acts.map(function(b,i){return {label:tx(b),cls:i===a.acts.length-1?'cta sm':'cta-soft sm',onClick:function(){setTimeout(function(){b.click();},60);}};}).concat(a.acts.length?[]:[{label:'Close',cls:'cta-soft sm'}])});}
  function mapSvg(big){var s=$('#fleet .mapbox svg');if(!s)return null;var cl=s.cloneNode(true);$$('[id]',cl).forEach(function(n){n.removeAttribute('id');});cl.removeAttribute('style');cl.setAttribute('viewBox',big?'0 70 600 226':'8 84 584 200');cl.setAttribute('preserveAspectRatio','xMidYMid meet');
    $$('g[font-size]',cl).forEach(function(g){g.setAttribute('font-size',big?'14':'21');});return cl;}
  (function(){var w=$('[data-ovm-mapw]',wrap),m=mapSvg(false);if(w&&m)w.appendChild(m);})();
  function mapSheet(){if(!window.__orbyDialog)return;var cl=mapSvg(true);if(!cl)return;var lg=$('#fleet .maplegend');
    var d=window.__orbyDialog({title:'Live fleet',sub:(ring?ring.ready+' of '+ring.total+' ready':'')+' · positions as of '+upd[1]+':'+upd[2]+' UTC',body:'<div class="ovm-mapbig"></div><div class="ovm-mlg">'+(lg?lg.innerHTML:'')+'</div><p class="ovm-mhint">Drag the map sideways to see the whole fleet.</p>',actions:[{label:'Close',cls:'cta-soft sm'},{label:'Open fleet',cls:'cta sm',onClick:function(){go('fleet#');}}]});
    d.el.classList.add('ovm-mdlg');var bx=$('.ovm-mapbig',d.el);bx.appendChild(cl);requestAnimationFrame(function(){bx.scrollLeft=Math.max(0,(bx.scrollWidth-bx.clientWidth)*.12);});}
})();
