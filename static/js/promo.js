// Avís de promoció: a la cantonada, sense tapar la pàgina; tancat, no torna en 30 dies.
(function () {
  var caixa = document.getElementById("promo-far");
  if (!caixa || /\/(analitza|contacte|projectes\/far)\//.test(location.pathname)) return;
  var clau = "promo-far-tancat";
  try { if (Date.now() - Number(localStorage.getItem(clau)) < 30 * 864e5) return; } catch (e) {}
  function tanca() {
    caixa.hidden = true;
    try { localStorage.setItem(clau, String(Date.now())); } catch (e) {}
  }
  setTimeout(function () { caixa.hidden = false; }, 8000);
  caixa.querySelector("button").addEventListener("click", tanca);
  caixa.addEventListener("keydown", function (e) { if (e.key === "Escape") tanca(); });
  Array.prototype.forEach.call(caixa.querySelectorAll("a"), function (a) { a.addEventListener("click", tanca); });
})();
