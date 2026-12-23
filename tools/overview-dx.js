
/* overview: progressive disclosure. The essentials show first; details open on demand and nothing is removed */
(function(){
  var main=document.querySelector('main.main');if(!main||!document.querySelector('[aria-labelledby="att-h"]'))return;
  var PHONE=matchMedia('(max-width:760px)');
  var get=function(k,d){try{var v=localStorage.getItem('orby-ov-'+k);return v===null?d:v==='1';}catch(e){return d;}};
  var put=function(k,v){try{localStorage.setItem('orby-ov-'+k,v?'1':'0');}catch(e){}};
  var CHEV='<i class="ochev" aria-hidden="true"></i>';
  /* 1. Needs your attention: one line with a count and a summary; expands to every item */
  var att=document.querySelector('[aria-labelledby="att-h"]'),head=att.firstElementChild,rows=[].slice.call(att.querySelectorAll('.att'));
  att.classList.add('ocard');head.classList.add('ohead');
  var h2=head.querySelector('h2'),note=h2.nextElementSibling;
  var badge=document.createElement('span');badge.className='obadge';badge.textContent=rows.length;badge.setAttribute('aria-label',rows.length+' items need attention');h2.appendChild(badge);
  var sum=document.createElement('span');sum.className='osum';
  sum.innerHTML=rows.map(function(r,i){var t=(r.querySelector('.at b')||{}).textContent||'',m=t.trim().match(/^(\d+)\s+(\w+)/);return '<span class="'+(i===0?'crit':'')+'">'+(m?m[1]+' '+m[2]:t.trim())+'</span>';}).join('');
  head.insertBefore(sum,note);
  var tg=document.createElement('button');tg.type='button';tg.className='otoggle';tg.innerHTML=CHEV;head.appendChild(tg);
  function setAtt(open,save){att.classList.toggle('ocol',!open);tg.setAttribute('aria-expanded',open);tg.setAttribute('aria-label',open?'Collapse Needs your attention':'Expand Needs your attention');if(save)put('att',open);}
  setAtt(get('att',false));
  head.addEventListener('click',function(e){if(e.target.closest('a,input,textarea')&&!e.target.closest('.otoggle'))return;setAtt(att.classList.contains('ocol'),true);});
  /* 2. long lists: show the first few, "Show all" reveals the rest */
  var clamps=[];
  function clamp(list,sel,n,noun,nPhone){if(!list)return;var btn=document.createElement('button');btn.type='button';btn.className='omore';var open=false;
    var anchor=list.closest('table')||list;anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    function vis(){return [].slice.call(list.querySelectorAll(sel)).filter(function(x){return x.style.display!=='none';});}
    function apply(){var v=vis(),k=PHONE.matches&&nPhone?nPhone:n;[].forEach.call(list.querySelectorAll(sel),function(x){x.classList.remove('oclip');});
      if(!open)v.slice(k).forEach(function(x){x.classList.add('oclip');});
      btn.hidden=v.length<=k;btn.innerHTML=(open?'Show less':'Show all '+v.length+' '+noun)+CHEV;btn.setAttribute('aria-expanded',open);}
    btn.addEventListener('click',function(){open=!open;apply();if(!open)anchor.scrollIntoView({block:'nearest',behavior:'smooth'});});
    new MutationObserver(apply).observe(list,{subtree:true,attributes:true,attributeFilter:['style']});
    var c={apply:apply,expand:function(){open=true;apply();}};clamps.push(c);apply();return c;}
  clamp(document.querySelector('#flights ol'),'li',4,'flights',3);
  var crew=document.querySelector('#crew .pane');
  if(crew){[].forEach.call(crew.querySelectorAll('[data-toggle][aria-expanded="true"]'),function(b){b.click();});clamp(crew,'[data-alert]',3,'crew alerts',3);}
  clamp(document.querySelector('#fleet tbody'),'tr',5,'aircraft',4);
  /* 3. live map and readiness fold away on phones */
  var fl=document.querySelector('#fleet .fl');
  if(fl){var mb=document.createElement('button');mb.type='button';mb.className='omap';fl.parentNode.insertBefore(mb,fl);
    function setMap(on,save){fl.classList.toggle('oshut',!on);mb.innerHTML=(on?'Hide map and readiness':'Show map and readiness')+CHEV;mb.setAttribute('aria-expanded',on);if(save)put('map',on);}
    setMap(get('map',false),false);mb.addEventListener('click',function(){setMap(fl.classList.contains('oshut'),true);});}
  if(PHONE.addEventListener)PHONE.addEventListener('change',function(){clamps.forEach(function(c){c.apply();});});
  /* deep links (notifications, search, Ask ORBY) always land on something visible */
  function reveal(){var h=location.hash.slice(1);if(!h)return;if(/^att|flags/.test(h))setAtt(true,false);if(/^(crew|flight|fleet)/.test(h))clamps.forEach(function(c){c.expand();});}
  addEventListener('hashchange',reveal);reveal();
})();
