// Cara nova: menú, entrades suaus, lema, destacats de portada i teclat.
(function(){
  var $=function(s){return document.querySelector(s)},tots=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var menu=$('.nc-menu');
  if(menu)menu.addEventListener('click',function(){menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'))});
  var lema=$('.nc-lema');
  if(lema){var l=lema.dataset.lemes.split('|');lema.textContent=l[Math.floor(Math.random()*l.length)]}
  tots('.nc-porta ul').forEach(function(ul){
    var li=Array.prototype.slice.call(ul.children);
    for(var i=li.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=li[i];li[i]=li[j];li[j]=x}
    li.forEach(function(e,n){e.hidden=n>2;ul.appendChild(e)});
    var img=ul.parentNode.querySelector('.nc-foto img');
    if(img&&li[0]&&li[0].dataset.img){img.removeAttribute('width');img.removeAttribute('height');img.src=li[0].dataset.img}
  });
  tots('.nc-foto img').forEach(function(i){function f(){i.classList.toggle('nc-sencer',i.naturalWidth/i.naturalHeight<1.3)}if(i.complete)f();i.addEventListener('load',f)});
  // Només s'amaga el que encara és sota la pantalla: res no parpelleja ni queda ocult sense JavaScript.
  if('IntersectionObserver' in window){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('nc-vist');o.unobserve(e.target)}})});
    tots('.nc-apareix').forEach(function(e){if(e.getBoundingClientRect().top>innerHeight){e.classList.add('nc-espera');o.observe(e)}});
  }
})();
// Portada: fletxes, RePàg/AvPàg i espai salten de bloc en bloc.
(function(){
  if(!document.body.classList.contains('nc-parades'))return;
  var actiu=matchMedia('(min-width:821px) and (min-height:640px)'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
  document.addEventListener('keydown',function(e){
    if(!actiu.matches||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.target.closest&&e.target.closest('input,textarea,select,summary,[contenteditable]'))return;
    if(e.key===' '&&e.target.closest&&e.target.closest('a,button'))return;
    var dir=(e.key==='ArrowDown'||e.key==='PageDown'||(e.key===' '&&!e.shiftKey))?1:(e.key==='ArrowUp'||e.key==='PageUp'||(e.key===' '&&e.shiftKey))?-1:0;
    if(!dir)return;
    var max=document.documentElement.scrollHeight-innerHeight;
    var punts=Array.prototype.map.call(document.querySelectorAll('header,main>section:not(.nc-hero),main>div,footer'),function(b){return Math.min(max,Math.round(b.getBoundingClientRect().top+scrollY))});
    punts[0]=0;
    var seg=dir>0?punts.filter(function(y){return y>scrollY+4})[0]:punts.filter(function(y){return y<scrollY-4}).pop();
    if(seg===undefined)return;
    // Un bloc més alt que la pantalla es llegeix sencer abans de saltar.
    if(Math.abs(seg-scrollY)>innerHeight*1.05)seg=scrollY+dir*Math.round(innerHeight*.85);
    e.preventDefault();
    scrollTo({top:seg,behavior:quiet.matches?'auto':'smooth'});
  });
})();
// Projectes: filtre per família i cercador.
(function(){
  var box=document.querySelector('.nc-llista');if(!box)return;
  var items=[].slice.call(box.querySelectorAll('.nc-item')),chips=[].slice.call(box.querySelectorAll('.nc-chip')),cerca=box.querySelector('#nc-cerca'),compte=box.querySelector('.nc-compte');
  var fam=new URLSearchParams(location.search).get('f')||'';
  function filtra(){
    var q=cerca.value.trim().toLowerCase(),n=0;
    items.forEach(function(i){var ok=(!fam||i.dataset.f===fam)&&(!q||i.dataset.t.indexOf(q)>-1);i.hidden=!ok;if(ok)n++});
    chips.forEach(function(c){c.setAttribute('aria-pressed',String(c.dataset.f===fam))});
    compte.textContent=n?n+' '+(n===1?box.dataset.un:box.dataset.molts):box.dataset.cap;
  }
  chips.forEach(function(c){c.addEventListener('click',function(){fam=c.dataset.f;filtra()})});
  cerca.addEventListener('input',filtra);filtra();
})();
// Títols i titolets: les paraules curtes van enganxades a la següent, a qualsevol pàgina.
(function(){
  var CURTA=/(^|[\s\u00a0(«“])(a|i|o|de|del|al|la|el|els|les|en|un|una|que|amb|per|si|us|no|és|ser|se|ho|hi|ens|to|of|the|and|an|in|on|is|it|we|you) /gi;
  [].forEach.call(document.querySelectorAll('h1,h2,h3,h4,summary,blockquote,.nc-llegenda,.nc-historia,.subtitle'),function(t){
    var w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){var s=n.nodeValue.replace(CURTA,'$1$2\u00a0').replace(CURTA,'$1$2\u00a0');if(s!==n.nodeValue)n.nodeValue=s}
  });
})();
