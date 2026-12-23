/* m-trip: phone only, incidentals trips without an open question fold their lines behind a summary row */
(function(){if(window.__orbyTripFold)return;window.__orbyTripFold=1;var PH=matchMedia('(max-width:760px)'),busy=0,open={};
  function key(s){var h=s.querySelector('.ith h3');return h?h.textContent.split('·')[0].trim():'';}
  function one(s){var lines=s.querySelector('.ilines');if(!lines)return;var k=key(s),q=!!s.querySelector('.iline.q');var bt=s.querySelector(':scope>.mtfold');
    if(!PH.matches||q){s.classList.remove('mtc');if(bt)bt.remove();return;}
    var n=lines.querySelectorAll('.iline:not(.base):not(.tot)').length,tot=s.querySelector('.iline.tot .izr b'),inv=s.querySelector('.iline.tot .izb b');
    if(!bt){bt=document.createElement('button');bt.type='button';bt.className='mtfold';s.insertBefore(bt,lines);
      bt.addEventListener('click',function(){open[k]=!open[k];one(s);});}
    var html='<span><b>'+(inv?inv.textContent.split('·')[0].trim():'Trip total')+'</b><small>'+(n?n+' incidental'+(n>1?'s':'')+' added':'No incidentals yet')+'</small></span><span class="mtv">'+(tot?tot.textContent:'')+'<i aria-hidden="true"></i></span>';
    if(bt.__h!==html){bt.innerHTML=html;bt.__h=html;}
    var c=!open[k];if(s.classList.contains('mtc')!==c)s.classList.toggle('mtc',c);bt.setAttribute('aria-expanded',String(!c));}
  function run(){if(busy)return;busy=1;try{[].forEach.call(document.querySelectorAll('[data-ipage] section.itrip'),one);}finally{setTimeout(function(){busy=0;},0);}}
  function init(){var m=document.querySelector('[data-ipage]');if(!m)return;setTimeout(run,0);new MutationObserver(function(){if(!busy)run();}).observe(m,{childList:true,subtree:true});PH.addEventListener('change',run);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
