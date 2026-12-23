/* mobile menu icons: one consistent rounded line set for the tab bar and the More sheet */
(function(){
  if(window.__orbyIcons)return;window.__orbyIcons=1;
  var P={
   Overview:'<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M15 21v-7a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v7"/>',
   Requests:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
   Messages:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
   Schedule:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M16 2.5v4M8 2.5v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
   More:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
   Fleet:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
   Crew:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
   Compliance:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
   Logbooks:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
   Maintenance:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
   Damage:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/>',
   Finance:'<path d="M3 21h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3l8 5H4z"/>',
   Wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-3a2 2 0 0 0 0 4h3v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>',
   Incidentals:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
   Clients:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
   Pricing:'<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><path d="M7.5 7.5h.01"/>',
   'Empty legs':'<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18z"/>',
   'ORBY billing':'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
   'Ask ORBY':'<path d="M9.94 14.06 12 21l2.06-6.94L21 12l-6.94-2.06L12 3 9.94 9.94 3 12z"/><path d="M19 3v4M17 5h4"/>',
   'Help and support':'<circle cx="12" cy="12" r="9.5"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
   'Dark mode':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'};
  /* filled versions for the selected state: solid ORBY purple, details cut out in the indicator colour */
  var F={
   Overview:'<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><rect class="c" x="10.1" y="14" width="3.8" height="7.6" rx=".6"/>',
   Requests:'<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path class="c" d="M20.6 12H16l-2 3h-4l-2-3H3.4"/>',
   Messages:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path class="c" d="M8 12h.01M12 12h.01M16 12h.01" stroke-width="2.4"/>',
   Schedule:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path class="s" d="M16 2.5v4M8 2.5v4"/><path class="c" d="M3.9 10h16.2M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" stroke-width="1.9"/>',
   More:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
   Fleet:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
   Crew:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z"/><circle cx="9" cy="7" r="4"/><path class="s" d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
   Compliance:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path class="c" d="m9 12 2 2 4-4" stroke-width="2"/>',
   Logbooks:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/><path class="c" d="M12 8.5v11" stroke-width="1.5"/>',
   Maintenance:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
   Damage:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path class="c" d="M12 9v4M12 17h.01" stroke-width="2"/>',
   Finance:'<path d="M12 3l8 5H4z"/><path class="s" d="M3 21h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/>',
   Wallet:'<rect x="3" y="5" width="18" height="15" rx="2.5"/><path class="s" d="M17 5V4.5A1.5 1.5 0 0 0 15.5 3H5a2 2 0 0 0-2 2"/><circle class="c" cx="16.6" cy="12.6" r="1.3"/>',
   Incidentals:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path class="c" d="M8 8h8M8 12h8M8 16h5"/>',
   Clients:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"/><path class="s" d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path class="c" d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
   Pricing:'<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><path class="c" d="M7.5 7.5h.01" stroke-width="2.6"/>',
   'Empty legs':'<path class="s" d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18z"/>',
   'ORBY billing':'<rect x="2" y="5" width="20" height="14" rx="3"/><path class="c" d="M2.9 10h18.2M6 15h4"/>',
   'Ask ORBY':'<path d="M9.94 14.06 12 21l2.06-6.94L21 12l-6.94-2.06L12 3 9.94 9.94 3 12z"/><path class="s" d="M19 3v4M17 5h4"/>',
   'Help and support':'<circle cx="12" cy="12" r="9.5"/><path class="c" d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" stroke-width="1.9"/>',
   'Dark mode':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'};
  var fsvg=function(n,s){return F[n]?'<svg class="fico" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+F[n]+'</svg>':'';};
  var svg=function(n,s){return '<svg class="oico" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';};
  var swap=function(el,n,s){if(!el||!P[n]||el.querySelector('svg.oico'))return;var old=el.querySelector('svg');if(old)old.outerHTML=svg(n,s)+fsvg(n,s);else el.insertAdjacentHTML('afterbegin',svg(n,s)+fsvg(n,s));if(F[n])el.classList.add('has-f');};
  function bar(){[].forEach.call(document.querySelectorAll('nav.mbar .mtab'),function(t){var n=t.getAttribute('data-mt'),l=((t.querySelector('.ml')||{}).textContent||'').trim();/* the More tab shows the current page when it is one of the More pages */if(n==='More'&&l&&l!=='More'&&P[l])n=l;if(n&&P[n])swap(t.querySelector('.mi'),n,22);});}
  function sheet(s){[].forEach.call(s.querySelectorAll('[data-mg]'),function(g){swap(g.querySelector('.ic'),g.getAttribute('data-mg'),21);});
    [].forEach.call(s.querySelectorAll('.mrowb'),function(r){var t=r.textContent.trim();Object.keys(P).forEach(function(k){if(t.indexOf(k)===0)swap(r,k,20);});});}
  bar();new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches('.msheet'))sheet(n);else if(n.querySelector){var s=n.querySelector('.msheet');if(s)sheet(s);if(n.matches('nav.mbar')||n.querySelector('nav.mbar'))bar();}});});}).observe(document.body,{childList:true,subtree:true});
  var nb=document.querySelector('nav.mbar');if(nb)new MutationObserver(bar).observe(nb,{childList:true,subtree:true});
})();
