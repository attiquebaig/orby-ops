/* theme: kept per tab and window, and changed only by the theme toggle (no syncing between open copies of the app) */
(function(){
  var R=document.querySelector('.orby');if(!R||window.__orbyTheme)return;window.__orbyTheme=1;
  var KEY='orby-theme-tab',PREF='orby-theme-pref',RX=/(?:^|;)orby-theme=(dark|light|system)/,MQ=matchMedia('(prefers-color-scheme: dark)');
  function ok(v){return v==='dark'||v==='light'||v==='system'?v:null;}
  /* this tab's choice first, then the last choice made anywhere; light until someone chooses */
  function read(){var v=null;try{v=sessionStorage.getItem(KEY);}catch(e){}if(!v){var m=RX.exec(window.name||'');if(m)v=m[1];}if(!ok(v)){try{v=localStorage.getItem(PREF);}catch(e){}}return ok(v)||'light';}
  function write(v,keep){try{sessionStorage.setItem(KEY,v);}catch(e){}try{var n=(window.name||'').replace(RX,'').replace(/^;|;$/g,'');window.name=(n?n+';':'')+'orby-theme='+v;}catch(e){}if(keep)try{localStorage.setItem(PREF,v);}catch(e){}}
  var self=0;
  function apply(v){var dk=v==='dark'||(v==='system'&&MQ.matches);if(R.classList.contains('dark')===dk)return;
    var tb=document.querySelector('[data-theme]')||document.querySelector('button[aria-label^="Switch to"]');self=1;if(tb)tb.click();self=0;
    if(R.classList.contains('dark')!==dk)R.classList.toggle('dark',dk);}
  apply(read());write(read());
  /* record the toggle, and only the toggle */
  var tb=document.querySelector('[data-theme]');
  if(tb)tb.addEventListener('click',function(){if(self)return;setTimeout(function(){write(R.classList.contains('dark')?'dark':'light',1);dispatchEvent(new Event('orby-theme'));},0);});
  window.__orbyThemeMode={get:read,set:function(v){if(!ok(v))return;write(v,1);apply(v);}};
  var follow=function(){if(read()==='system')apply('system');};if(MQ.addEventListener)MQ.addEventListener('change',follow);
  addEventListener('pageshow',function(e){if(e.persisted)apply(read());});
})();
