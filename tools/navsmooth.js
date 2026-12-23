/* nav-smooth: prepare menu pages ahead of a click (prerender on hover/press), so menu links open without an in-between blank frame */
(function(){if(window.__orbyNavSmooth)return;window.__orbyNavSmooth=1;
  function quiet(v){if(!v)return;['ready','finished','updateCallbackDone'].forEach(function(k){try{v[k]&&v[k].catch(function(){});}catch(e){}});}
  addEventListener('pagereveal',function(e){quiet(e.viewTransition);});addEventListener('pageswap',function(e){quiet(e.viewTransition);});
  try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var s=document.createElement('script');s.type='speculationrules';
    s.textContent=JSON.stringify({prerender:[{where:{and:[{href_matches:'/*'},{selector_matches:'aside.panel a[href], nav.mbar a[href], .msheet a[href]'}]},eagerness:'moderate'}]});document.head.appendChild(s);}}catch(e){}
})();
