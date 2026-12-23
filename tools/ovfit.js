/* overview on desktop: the page fits the screen; the greeting stays, the dashboard scrolls */
(function(){var m=document.querySelector('main.main.ovp');if(!m||m.dataset.ovfit)return;m.dataset.ovfit='1';m.classList.add('ovfit');
  var fit=function(){m.style.setProperty('--mtop',Math.max(0,Math.round(m.getBoundingClientRect().top+(window.scrollY||0)))+'px');};fit();addEventListener('resize',fit);setTimeout(fit,300);})();
