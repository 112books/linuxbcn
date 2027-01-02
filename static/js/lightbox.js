(function () {
  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  var lbImg = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('lightbox-close');
  var prevBtn = document.getElementById('lightbox-prev');
  var nextBtn = document.getElementById('lightbox-next');
  var placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  var isCA = (document.documentElement.lang || 'ca').indexOf('en') !== 0;
  var lastFocus = null;

  var triggers = Array.prototype.slice.call(
    document.querySelectorAll('.project-content img, .lightbox-trigger')
  ).filter(function (img) { return img.getAttribute('alt') !== '' && !img.closest('a'); });
  var currentIndex = -1;

  if (triggers.length > 1) {
    if (prevBtn) prevBtn.hidden = false;
    if (nextBtn) nextBtn.hidden = false;
  }

  function showImage(img) {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
  }

  function openLightbox(img) {
    lastFocus = document.activeElement;
    currentIndex = triggers.indexOf(img);
    showImage(img);
    lightbox.classList.add('active');
    if (closeBtn) closeBtn.focus();
    else lightbox.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains('active')) return;
    lightbox.classList.remove('active');
    lbImg.src = placeholder;
    lbImg.alt = '';
    currentIndex = -1;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function goTo(delta) {
    if (triggers.length < 2 || currentIndex < 0) return;
    var i = (currentIndex + delta + triggers.length) % triggers.length;
    currentIndex = i;
    showImage(triggers[i]);
  }

  triggers.forEach(function (img) {
    if (!img.hasAttribute('tabindex')) img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
    if (!img.hasAttribute('aria-label')) {
      var alt = img.getAttribute('alt') || '';
      img.setAttribute('aria-label', alt
        ? alt + (isCA ? ' — ampliar' : ' — enlarge')
        : (isCA ? 'Ampliar imatge' : 'Enlarge image'));
    }
    img.addEventListener('click', function () { openLightbox(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        openLightbox(img);
      }
    });
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === closeBtn) return;
    if (e.target === prevBtn || e.target === nextBtn) return;
    closeLightbox();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () { closeLightbox(); });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); goTo(-1); });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); goTo(1); });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(-1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(1);
      return;
    }
    if (e.key === 'Tab') {
      var focusables = lightbox.querySelectorAll('button:not([hidden]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) {
        e.preventDefault();
        lightbox.focus();
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
