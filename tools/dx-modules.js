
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
  function run(){q=0;cards();checks();}
  new MutationObserver(function(){if(!q)q=requestAnimationFrame(run);}).observe(main,{childList:true,subtree:true});run();
})();
