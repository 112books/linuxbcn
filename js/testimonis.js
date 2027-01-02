/* Un sol testimoni a cada visita. L'HTML els porta tots (indexables i visibles sense JS). */
(function () {
  document.querySelectorAll('.testimonis').forEach(function (group) {
    var all = group.querySelectorAll('.testimoni');
    var pick = Math.floor(Math.random() * all.length);
    all.forEach(function (quote, i) { quote.hidden = i !== pick; });
  });
})();
