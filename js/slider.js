(function () {
  document.querySelectorAll('.hero-slider').forEach(function (slider) {
    var track = slider.querySelector('.hero-slider__track');
    var count = slider.querySelector('.hero-slider__count');
    var total = track.children.length;

    function current() {
      return Math.round(track.scrollLeft / track.clientWidth);
    }

    slider.querySelectorAll('button[data-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = (current() + Number(btn.dataset.dir) + total) % total;
        track.scrollTo({ left: next * track.clientWidth });
      });
    });

    track.addEventListener('scroll', function () {
      count.textContent = (current() + 1) + ' / ' + total;
    }, { passive: true });
  });
})();
