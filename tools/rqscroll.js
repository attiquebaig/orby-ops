/* requests: a newly chosen request opens at the top of the detail panel */
(function(){var d=document;d.addEventListener('click',function(e){if(!e.target.closest('.rqi'))return;setTimeout(function(){var p=d.querySelector('.rqdetail');if(p&&p.scrollTop)p.scrollTo({top:0,behavior:'auto'});},0);},true);})();
