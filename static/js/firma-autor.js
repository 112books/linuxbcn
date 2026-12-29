/* Pluja de Matrix darrere la firma-autor, amb les mateixes ordres que la pàgina 404. */
(function () {
  var box = document.querySelector('.firma-autor');
  if (!box) return;
  var canvas = box.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var size = 13, drops = [], timer = null;
  var chars = '$ ls -la grep sudo chmod apt git commit push pull init bash ./run make EOF 0 1 ~ / {} [] <> root dev tmp etc'.split('');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    drops = Array.from({ length: Math.ceil(canvas.width / size) }, function () { return Math.random() * -30; });
  }

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = size + 'px Courier New, monospace';
    drops.forEach(function (y, i) {
      ctx.fillStyle = Math.random() > 0.97 ? '#cccccc' : 'rgb(0,' + Math.floor(70 + Math.random() * 185) + ',18)';
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
      drops[i] = y * size > canvas.height && Math.random() > 0.97 ? 0 : y + 0.45;
    });
  }

  resize();
  window.addEventListener('resize', resize);

  // Sense moviment: una imatge fixa ja caiguda.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (var n = 0; n < 90; n++) draw();
    return;
  }

  // Només es mou mentre es veu.
  new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !timer) timer = setInterval(draw, 38);
    if (!entries[0].isIntersecting && timer) { clearInterval(timer); timer = null; }
  }).observe(box);
})();
