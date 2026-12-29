/* Presentació d'Envelat: la targeta baixa al centre, al cap d'uns segons s'amaga a la dreta i es pot tornar
   a treure; la presentació s'obre en una finestra. Sense JavaScript, els enllaços hi porten igual. */
(function () {
  var root = document.querySelector('[data-presentacio]');
  if (!root || !window.HTMLDialogElement) return;
  var card = root.querySelector('.presentacio__targeta'), tab = root.querySelector('.presentacio__pestanya');
  var dialog = root.querySelector('dialog'), frame = dialog.querySelector('iframe'), bar = card.querySelector('.presentacio__temps');
  // Fora de l'article: així la posició fixa no depèn de cap contenidor.
  document.body.append(card, tab, dialog);
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = 12000, timer, clock, opener;
  var centre = 'translate(-50%,-50%)', above = 'translate(-50%,calc(-50vh - 100%))', right = 'translate(calc(50vw + 10%),-50%)';
  function move(from, to, done) {
    if (calm || !card.animate) { if (done) done(); return; }
    card.animate([{ transform: from }, { transform: to }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = done || null;
  }
  function stop() { clearTimeout(timer); if (clock) clock.cancel(); }
  function start() {
    stop();
    if (bar.animate && !calm) clock = bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: wait, fill: 'forwards' });
    timer = setTimeout(dock, wait);
  }
  function open(auto) {
    tab.hidden = true;
    card.hidden = false;
    bar.hidden = !auto;
    move(auto ? above : right, centre);
    if (auto) start();
  }
  function dock() {
    stop();
    if (card.hidden) return;
    var inside = card.contains(document.activeElement);
    try { sessionStorage.setItem('presentacio', '1'); } catch (e) {}
    move(centre, right, function () { card.hidden = true; tab.hidden = false; if (inside) tab.focus(); });
  }
  function show(e) {
    e.preventDefault();
    opener = e.currentTarget;
    if (!card.hidden) { stop(); card.hidden = true; tab.hidden = false; try { sessionStorage.setItem('presentacio', '1'); } catch (x) {} }
    if (!frame.src) frame.src = frame.dataset.src;
    dialog.showModal();
  }
  document.querySelectorAll('[data-presentacio-obre]').forEach(function (a) { a.addEventListener('click', show); });
  dialog.querySelector('[data-presentacio-tanca]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () { if (opener && opener.offsetParent) opener.focus(); else tab.focus(); });
  ['mouseenter', 'focusin'].forEach(function (t) { card.addEventListener(t, stop); });
  card.addEventListener('mouseleave', function () { if (!bar.hidden && !card.hidden && !card.contains(document.activeElement)) start(); });
  card.querySelector('.presentacio__tanca').addEventListener('click', dock);
  tab.addEventListener('click', function () { open(false); card.querySelector('a').focus(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dialog.open) dock(); });
  var seen;
  try { seen = sessionStorage.getItem('presentacio'); } catch (e) {}
  if (seen) tab.hidden = false; else setTimeout(function () { if (!dialog.open) open(true); }, 900);
})();
