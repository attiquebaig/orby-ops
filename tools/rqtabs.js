/* rqtabs: the stage tabs and search belong to the All requests list, since they only change that list */
(function(){
  if(!/\/requests\//.test(location.pathname)||window.__rqtabs)return;window.__rqtabs=1;
  var list=document.querySelector('section.rqlist'),tabs=document.querySelector('.rtabs'),srch=document.querySelector('input[aria-label="Search requests"]');
  if(!list||!tabs)return;var row=tabs.parentElement,lab=srch&&srch.closest('label');
  var head=list.firstElementChild,top=document.createElement('div');top.className='rqtop';
  list.insertBefore(top,head);top.appendChild(head);
  var tools=document.createElement('div');tools.className='rqtools';tools.appendChild(tabs);if(lab)tools.appendChild(lab);top.appendChild(tools);
  if(row&&!row.children.length)row.classList.add('rqrow-empty');
  /* keep the chosen tab in view when the row scrolls sideways */
  tabs.addEventListener('click',function(e){var b=e.target.closest('[role="tab"]');if(!b)return;setTimeout(function(){var l=b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2;tabs.scrollTo({left:Math.max(0,l),behavior:'smooth'});},20);});
  /* arrow keys move between tabs */
  tabs.addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var l=[].slice.call(tabs.querySelectorAll('[role="tab"]')),i=l.indexOf(document.activeElement);if(i<0)return;var n=l[(i+(e.key==='ArrowRight'?1:-1)+l.length)%l.length];n.focus();n.click();e.preventDefault();});
})();
