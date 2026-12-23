/* audit fixes: sidebar position, phone back arrow, tab position, add button and tap areas */
(function(){if(window.__orbyAF)return;window.__orbyAF=1;
  var PH=matchMedia('(max-width:760px)'),$=function(s,r){return (r||document).querySelector(s);};
  /* the sidebar opens with the current page in view */
  function side(){var p=$('aside.panel'),a=p&&p.querySelector('a.nav.on');if(!a||PH.matches)return;var r=a.getBoundingClientRect(),q=p.getBoundingClientRect(),b=Math.min(q.bottom,innerHeight);
    if(r.bottom>b-12)p.scrollTop+=r.bottom-b+24;else if(r.top<q.top)p.scrollTop-=q.top-r.top+12;}
  addEventListener('load',function(){side();setTimeout(side,400);});
  /* phone, Settings: the back arrow closes the open section first */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('header.top .mback');if(!b||!PH.matches)return;var k=$('[data-back2]');
    if(k&&k.offsetParent){e.preventDefault();e.stopImmediatePropagation();k.click();}},true);
  /* phone: a tap beside a small checkbox still counts */
  document.addEventListener('click',function(e){if(!PH.matches||!e.target.classList||!e.target.classList.contains('axnc'))return;var i=$('input:not(:disabled)',e.target);if(i)i.click();});
  /* phone: when tab content starts below the screen, bring the tabs up so the change is visible */
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('main [role=tab]');if(!t||!PH.matches)return;var L=t.closest('[role=tablist]');
    setTimeout(function(){if(!L.isConnected)return;var y=L.getBoundingClientRect().top;if(y>innerHeight*.5)scrollBy({top:y-70,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});},60);});
  /* phone: the floating add button steps aside while scrolling down; content fades out behind the tab bar */
  var fade=null;function marks(){if(!PH.matches)return;[].forEach.call(document.querySelectorAll('main header .cta,main>.cta'),function(c){var f=getComputedStyle(c).position==='fixed';if(c.classList.contains('af-fab')!==f)c.classList.toggle('af-fab',f);});
    var bar=$('.mbar');if(!bar)return;if(!fade){fade=document.createElement('div');fade.className='af-fade';fade.setAttribute('aria-hidden','true');bar.parentNode.insertBefore(fade,bar);}
    var s=getComputedStyle(bar),on=s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.1&&bar.getBoundingClientRect().top<innerHeight-10;if(fade.hidden===on)fade.hidden=!on;}
  var tm;function later(){clearTimeout(tm);tm=setTimeout(marks,120);}
  new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});addEventListener('resize',later);setTimeout(marks,200);
  var last=new WeakMap();document.addEventListener('scroll',function(e){if(!PH.matches)return;var n=e.target===document?document.scrollingElement:e.target;if(!n||n.scrollHeight-n.clientHeight<80||(n!==document.scrollingElement&&n.clientHeight<200))return;
    var y=n.scrollTop,l=last.get(n)||0;if(Math.abs(y-l)<8)return;last.set(n,y);var end=y>n.scrollHeight-n.clientHeight-40;document.body.classList.toggle('fabhide',y>l&&y>40&&!end);},{capture:true,passive:true});
})();
