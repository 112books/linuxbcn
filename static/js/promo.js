// Avís de promoció a la cantonada: surt, es queda uns segons i es plega en una pestanya.
// Mentre s'hi passa per sobre o s'hi navega, no es plega. Tancat, no torna en 30 dies.
(function () {
  var caixa = document.getElementById("promo-far"), pestanya = document.getElementById("promo-far-pestanya");
  if (!caixa || !pestanya || /\/(analitza|contacte|projectes\/far)\//.test(location.pathname)) return;
  var TANCAT = "promo-far-tancat", PLEGAT = "promo-far-plegat", ARRIBA = 8000, ESTADA = 10000, rellotge = null, aMa = false;
  try { if (Date.now() - Number(localStorage.getItem(TANCAT)) < 30 * 864e5) return; } catch (e) {}
  function desa(magatzem, clau, valor) { try { magatzem.setItem(clau, valor); } catch (e) {} }
  function plega() {
    caixa.hidden = true; pestanya.hidden = false; aMa = false;
    desa(window.sessionStorage, PLEGAT, "1");
  }
  function espera() { clearTimeout(rellotge); if (!aMa) rellotge = setTimeout(plega, ESTADA); }
  function atura() { clearTimeout(rellotge); }
  function obre() { caixa.hidden = false; pestanya.hidden = true; }
  function tanca() { atura(); caixa.hidden = true; pestanya.hidden = true; desa(window.localStorage, TANCAT, String(Date.now())); }
  var jaPlegat = false;
  try { jaPlegat = sessionStorage.getItem(PLEGAT) === "1"; } catch (e) {}
  if (jaPlegat) pestanya.hidden = false;
  else setTimeout(function () { obre(); espera(); }, ARRIBA);
  pestanya.addEventListener("click", function () { aMa = true; atura(); obre(); caixa.querySelector("button").focus(); });
  caixa.addEventListener("mouseenter", atura);
  caixa.addEventListener("mouseleave", espera);
  caixa.addEventListener("focusin", atura);
  caixa.addEventListener("focusout", function (e) { if (!caixa.contains(e.relatedTarget)) espera(); });
  caixa.querySelector("button").addEventListener("click", tanca);
  caixa.addEventListener("keydown", function (e) { if (e.key === "Escape") tanca(); });
  Array.prototype.forEach.call(caixa.querySelectorAll("a"), function (a) { a.addEventListener("click", tanca); });
})();
