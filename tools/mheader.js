/* m-header: phone notifications sheet (scrim, slide-down close, drag to close) */
(function(){if(window.__orbyNpSheet)return;window.__orbyNpSheet=1;var PH=matchMedia('(max-width:760px)'),RM=matchMedia('(prefers-reduced-motion:reduce)');
  function init(){var np=document.querySelector('.npop'),nb=document.querySelector('[data-nbtn]');if(!np||!nb)return;var wrap=np.parentNode,tm=0,closing=0;
    var sc=document.createElement('div');sc.className='npscrim';sc.setAttribute('aria-hidden','true');wrap.insertBefore(sc,np);
    function isOpen(){return nb.getAttribute('aria-expanded')==='true';}
    function sync(){var o=isOpen()&&PH.matches;if(o)document.documentElement.classList.add('np-sheet');sc.classList.toggle('on',o);document.documentElement.classList.toggle('np-open',o);
      if(isOpen()&&closing){clearTimeout(tm);closing=0;np.classList.remove('mout');np.style.removeProperty('--npdy');}}
    new MutationObserver(sync).observe(nb,{attributes:true,attributeFilter:['aria-expanded']});
    new MutationObserver(function(){if(!PH.matches||RM.matches){if(np.hidden)document.documentElement.classList.remove('np-sheet');return;}
      if(np.hidden&&!closing&&!isOpen()&&np.dataset.shown){closing=1;np.hidden=false;np.classList.add('mout');
        tm=setTimeout(function(){np.hidden=true;np.classList.remove('mout');np.style.transform='';np.style.removeProperty('--npdy');closing=0;delete np.dataset.shown;document.documentElement.classList.remove('np-sheet');},150);}
      else if(!np.hidden&&!closing){np.dataset.shown='1';}
      if(np.hidden&&!closing)document.documentElement.classList.remove('np-sheet');}).observe(np,{attributes:true,attributeFilter:['hidden']});
    function shut(){if(isOpen())nb.click();}
    sc.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();shut();});
    var y0=null,dy=0;
    np.addEventListener('touchstart',function(e){if(!PH.matches)return;var head=e.target.closest('.nhead')||e.touches[0].clientY-np.getBoundingClientRect().top<56;var l=np.querySelector('.nlist');if(!head&&!(l&&l.contains(e.target)&&l.scrollTop<=0))return;y0=e.touches[0].clientY;dy=0;},{passive:true});
    np.addEventListener('touchmove',function(e){if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);if(dy>4){np.classList.add('drag');np.style.transform='translateY('+dy+'px)';}},{passive:true});
    np.addEventListener('touchend',function(){if(y0==null)return;y0=null;np.classList.remove('drag');
      if(dy>90){np.style.setProperty('--npdy',dy+'px');np.style.transform='';shut();}
      else if(dy>0){np.classList.add('snap');np.style.transform='';setTimeout(function(){np.classList.remove('snap');},320);}dy=0;});
    PH.addEventListener('change',sync);sync();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
