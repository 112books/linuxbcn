/* Xifres de la portada: comptador de 0 al total quan el bloc entra a la pantalla.
   L'HTML ja porta el valor final: si no hi ha JavaScript, o el navegador no pinta
   fotogrames (pestanya en segon pla, 'moviment reduït'), el número es queda bé. */
(function () {
  var list = document.querySelector('.home-stats');
  if (!list || !('IntersectionObserver' in window)) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var nums = [].slice.call(list.querySelectorAll('[data-count-to]'));
  if (!nums.length) return;

  function count(el) {
    var end = parseInt(el.getAttribute('data-count-to'), 10);
    if (isNaN(end) || end <= 0) return;
    var duration = 900;
    var start = null;
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      el.textContent = end;
    }

    function frame(now) {
      if (done) return;
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      if (p < 1) {
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased);
        window.requestAnimationFrame(frame);
      } else {
        finish();
      }
    }

    window.requestAnimationFrame(frame);
    /* Xarxa de seguretat: si els fotogrames no arriben, el número final apareix igual. */
    window.setTimeout(finish, duration + 600);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      nums.forEach(count);
    });
  }, { threshold: 0.3 });

  observer.observe(list);
})();
