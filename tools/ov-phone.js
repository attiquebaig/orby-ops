
/* overview on phones: native-app presentation (compact intro, alert summary, KPI slider, compact flight rows) */
(function(){
  var main=document.querySelector('main.main');if(!main||!document.getElementById('flights'))return;
  main.classList.add('ovp');
  /* intro: keep the greeting, the summary line lives in the KPI cards */
  var hp=main.querySelector(':scope>header.rv p');
  if(hp&&!hp.querySelector('.ovg')){var t=hp.textContent.trim(),i=t.indexOf('.');if(i>0&&i<t.length-1){hp.innerHTML='<span class="ovg">'+t.slice(0,i+1)+'</span> <span class="ovr">'+t.slice(i+1).trim()+'</span>';}}
  /* attention: a leading alert icon for the collapsed summary row */
  var oh=main.querySelector('.ocard .ohead');
  if(oh&&!oh.querySelector('.oic')){var ic=document.createElement('span');ic.className='oic';ic.setAttribute('aria-hidden','true');
    ic.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>';oh.insertBefore(ic,oh.firstChild);}
  /* flights: tag each row with its status so the reason line can carry the colour */
  [].forEach.call(document.querySelectorAll('#flights .frow'),function(r){var tl=r.querySelector('[data-dc-tpl="504"]');if(tl&&tl.firstChild&&tl.firstChild.nodeType===3&&/^·/.test(tl.firstChild.nodeValue.trim())){var sp=document.createElement('span');sp.className='osep';sp.textContent=tl.firstChild.nodeValue;tl.replaceChild(sp,tl.firstChild);}var p=r.querySelector(':scope>span:last-child');if(p)r.dataset.st=p.textContent.trim().toLowerCase();});
  /* KPI slider: page dots on phones */
  var g=main.querySelector('section.g12');if(!g||g.querySelector('.k3')===null)return;g.classList.add('okpi');
  var dots=document.createElement('div');dots.className='odots';dots.setAttribute('aria-hidden','true');
  var cards=[].slice.call(g.querySelectorAll(':scope>.k3'));dots.innerHTML=cards.map(function(){return '<i></i>';}).join('');g.parentNode.insertBefore(dots,g.nextSibling);
  var mark=function(){var x=g.scrollLeft,best=0,bd=1e9;cards.forEach(function(c,i){var d=Math.abs(c.offsetLeft-g.offsetLeft-x-16);if(d<bd){bd=d;best=i;}});[].forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===best);});};
  g.addEventListener('scroll',function(){requestAnimationFrame(mark);},{passive:true});mark();
})();
