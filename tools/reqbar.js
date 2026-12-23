
/* requests: the page title lives in the top bar */
(function(){
  var main=document.querySelector('main.main');if(!main||!/\/requests\//.test(location.pathname)||document.body.classList.contains('tbpage'))return;
  document.body.classList.add('tbpage');
  var top=document.querySelector('header.top');
  if(top&&!top.querySelector('.tbtitle')){var t=document.createElement('span');t.className='tbtitle';t.textContent='Requests';
    var ws=top.querySelector(':scope>[data-dc-tpl="10"]')||top.querySelector(':scope>a');if(ws&&ws.nextSibling)top.insertBefore(t,ws.nextSibling);else top.appendChild(t);}
  var mt=top&&top.querySelector('.mtitle');if(mt&&!mt.textContent.trim())mt.textContent='Requests';
  var nb=main.querySelector('[data-newreq]');if(nb)nb.setAttribute('aria-label','New request');
})();
