/* Portada: tria a l'atzar una de les variants del missatge principal.
   L'HTML ja porta la variant per defecte (la que indexen els cercadors i la que
   es veu sense JavaScript); això només la substitueix per una altra d'equivalent. */
(function () {
  var box = document.querySelector('[data-hero]');
  var list = document.querySelector('.hero-variants');
  if (!box || !list) return;

  var heading = box.querySelector('[data-hero-heading]');
  var subtitle = box.querySelector('[data-hero-subtitle]');
  var variants = [].slice.call(list.querySelectorAll('.hero-variant')).filter(function (v) {
    var src = v.querySelector('.hero-variant__heading');
    return src && heading && src.innerHTML.trim() !== heading.innerHTML.trim();
  });
  if (!heading || !variants.length) return;

  var pick = variants[Math.floor(Math.random() * variants.length)];
  var pickHeading = pick.querySelector('.hero-variant__heading');
  var pickSubtitle = pick.querySelector('.hero-variant__subtitle');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function apply() {
    heading.innerHTML = pickHeading.innerHTML;
    if (subtitle && pickSubtitle) subtitle.textContent = pickSubtitle.textContent.trim();
  }

  if (reduce) { apply(); return; }
  box.classList.add('is-swapping');
  window.setTimeout(function () {
    apply();
    box.classList.remove('is-swapping');
  }, 160);
})();
