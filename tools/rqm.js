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
