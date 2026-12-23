// 숨결 Pro 공통 스크립트: 화면 테마, 읽기 진행 막대
(function(){
  var root=document.documentElement;
  function apply(t){root.setAttribute('data-theme',t);var b=document.getElementById('themeBtn');if(b){b.textContent=t==='light'?'🌙':'☀️';b.setAttribute('aria-label',t==='light'?'어두운 화면으로':'밝은 화면으로');}}
  var saved=null;try{saved=localStorage.getItem('sg-theme');}catch(e){}
  apply(saved||'dark');
  document.addEventListener('DOMContentLoaded',function(){
    apply(root.getAttribute('data-theme'));
    var b=document.getElementById('themeBtn');
    if(b)b.addEventListener('click',function(){var t=root.getAttribute('data-theme')==='light'?'dark':'light';apply(t);try{localStorage.setItem('sg-theme',t);}catch(e){}});
    var bar=document.getElementById('progress');
    if(bar){var f=function(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';};window.addEventListener('scroll',f,{passive:true});f();}
  });
})();
