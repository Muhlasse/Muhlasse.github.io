(function(){
  var h=document.documentElement,l=new URLSearchParams(location.search).get('lang');
  try{l=l||localStorage.getItem('langue')}catch(x){}
  if(l!=='fr'&&l!=='en')l=(navigator.language||'en').slice(0,2)==='fr'?'fr':'en';
  function poser(v){h.setAttribute('data-l',v);h.lang=v;try{localStorage.setItem('langue',v)}catch(x){}}
  poser(l);
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-langue]').forEach(function(b){b.onclick=function(){poser(h.getAttribute('data-l')==='en'?'fr':'en')}});
    var barre=document.querySelector('.lecture');
    if(barre){var defile=function(){var m=h.scrollHeight-innerHeight;barre.style.transform='scaleX('+(m>0?scrollY/m:0)+')'};
      addEventListener('scroll',defile,{passive:true});defile()}
    var z=document.getElementById('zoom');
    if(!z)return;
    var zi=z.querySelector('img');
    function fermer(){z.classList.remove('ouvert');zi.removeAttribute('src')}
    document.querySelectorAll('[data-zoom]').forEach(function(a){a.onclick=function(ev){ev.preventDefault();zi.src=a.getAttribute('href');z.classList.add('ouvert')}});
    z.onclick=fermer;
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape')fermer()});
  });
})();
