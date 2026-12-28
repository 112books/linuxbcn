(function () {
  var form = document.getElementById('comanda-form');
  var status = document.getElementById('form-status');
  var ca = form.querySelector('[name="lang"]').value === 'ca';
  var MSG = ca ? { falta: 'Falta omplir o revisar aquest camp.', error: "No hem pogut enviar la comanda. Reviseu les dades i torneu-ho a provar d'aquí a una estona." }
    : { falta: 'Please fill in or check this field.', error: 'We could not send your order. Check the details and try again in a moment.' };
  fetch(form.getAttribute('action').replace('enviar.php', 'token.php') + '?_=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && d.t) { form.elements.form_ts.value = d.t; form.elements.form_sig.value = d.s || ''; } })
    .catch(function () {});
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    var bad = form.querySelector('input:invalid, textarea:invalid');
    if (bad) {
      bad.setAttribute('aria-invalid', 'true');
      var label = bad.closest('label') || form.querySelector('label[for="' + bad.id + '"]');
      status.textContent = MSG.falta + (label ? ' (' + label.textContent.trim().slice(0, 80) + ')' : '');
      bad.focus();
      return;
    }
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) { throw new Error(); }
        document.getElementById('comanda-camps').hidden = true;
        var done = document.getElementById('comanda-feta');
        done.hidden = false;
        done.focus();
        if (window.goatcounter && window.goatcounter.count) { window.goatcounter.count({ path: '/comanda-envelat', title: 'Comanda Envelat', event: true }); }
      })
      .catch(function () { status.textContent = MSG.error; button.disabled = false; });
  });
})();
