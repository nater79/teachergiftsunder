/* Progressive enhancement: occasion filter on tier pages. No network calls, no storage. */
(function(){
  var wrap=document.querySelector('.filters'); var grid=document.getElementById('grid');
  if(!wrap||!grid) return;
  wrap.hidden=false;
  var items=[].slice.call(grid.querySelectorAll('.product'));
  var btns=[].slice.call(wrap.querySelectorAll('.chip'));
  var count=document.getElementById('count');
  function apply(key){
    var n=0;
    items.forEach(function(li){
      var show=key==='all'||(' '+li.getAttribute('data-occ')+' ').indexOf(' '+key+' ')>-1;
      li.hidden=!show; if(show) n++;
    });
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-filter')===key));});
    count.textContent=key==='all'?'':('Showing '+n+' of '+items.length+' ideas');
  }
  btns.forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-filter'));});});
})();
