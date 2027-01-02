// Formulari guiat de contacte: tres passos sobre el mateix enviament (enviar.php).
(function () {
  var form = document.getElementById('contacte-form');
  if (!form) return;
  var isCA = JSON.parse(form.dataset.contacte || '{}').lang !== 'en';
  var T = isCA ? {
    tipus: 'Trieu una opció per continuar.', nom: 'Escriviu el vostre nom.', email: 'Reviseu l’adreça de correu.', missatge: 'Expliqueu-nos el repte.',
    web: 'Escriviu l’adreça del web.', rgpd: 'Cal acceptar la política de privacitat.', send: 'No hem pogut enviar la consulta. Torneu-ho a provar d’aquí una estona.',
    guia: {
      presencia: ['Expliqueu qui sou, què voleu que passi quan algú us trobi i què teniu ara, si teniu res.', ['Encara no tenim web', 'El web que tenim s’ha quedat antic', 'No ens troben a Internet']],
      web: ['Expliqueu com és el web d’ara i què us costa mantenir.', ['El WordPress ens dona feina', 'No sabem actualitzar el web', 'Volem un web nou i senzill']],
      programari: ['Penseu en la tasca que ara feu a mà o en tres llocs alhora.', ['Portem les dades en fulls de càlcul', 'Necessitem votar o decidir', 'Volem controlar hores o socis']],
      wordpress: ['Expliqueu què hauria de fer el vostre web i ara no fa.', ['Volem publicar l’agenda', 'Volem saber les visites sense galetes', 'El tema se’ns ha quedat petit']],
      nose: ['Cap problema. Expliqueu què us fa perdre temps.', ['Tenim les coses escampades', 'No sabem per on començar', 'Volem una segona opinió']],
      auditoria: ['Digueu-nos quin web és i què us preocupa.', []]
    },
    audit: ['Vull l’auditoria completa', 'Vull que ho arregleu', 'M’interessa far, per a Mac o Linux'], auditTitle: 'Demaneu l’auditoria completa', auditMsg: 'Vull l’auditoria completa del web.', nota: ' Resultat del test: '
  } : {
    tipus: 'Choose an option to continue.', nom: 'Please enter your name.', email: 'Please check the email address.', missatge: 'Tell us your challenge.',
    web: 'Please enter the website address.', rgpd: 'You must accept the privacy policy.', send: 'We could not send your enquiry. Please try again in a while.',
    guia: {
      presencia: ['Tell us who you are, what you want to happen when someone finds you and what you have now, if anything.', ['We have no website yet', 'Our website looks dated', 'People cannot find us online']],
      web: ['Tell us what your site is like and what is hard to maintain.', ['WordPress gives us work', 'We do not know how to update the site', 'We want a new, simple site']],
      programari: ['Think of the task you now do by hand or in three places at once.', ['We keep the data in spreadsheets', 'We need to vote or decide', 'We want to track hours or members']],
      wordpress: ['Tell us what your site should do and does not.', ['We want to publish our agenda', 'We want visit figures without cookies', 'We have outgrown our theme']],
      nose: ['No problem. Tell us what wastes your time.', ['Things are scattered', 'We do not know where to start', 'We want a second opinion']],
      auditoria: ['Tell us which website and what worries you.', []]
    },
    audit: ['I want the full audit', 'I want you to fix it', 'I am interested in far, for Mac or Linux'], auditTitle: 'Request the full audit', auditMsg: 'I want the full audit of the website.', nota: ' Check result: '
  };
  var $ = function (id) { return document.getElementById(id); };
  var radios = [].slice.call(form.querySelectorAll('input[name="tipus"]'));
  var seguent = $('btn-seguent'), textarea = $('missatge'), nom = $('nom'), email = $('email'), rgpd = $('rgpd'), web = $('web_auditar');
  var auditoria = false;

  // Testimoni signat: sense ell, enviar.php descarta l'enviament.
  fetch(form.getAttribute('action').replace(/enviar\.php(?=($|[?#]))/, 'token.php') + '?_=' + Date.now(), { headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'same-origin' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && d.t) { $('form_ts').value = String(d.t); $('form_sig').value = String(d.s || ''); } })
    .catch(function () {});

  function error(camp, id, text) { var e = $(id); if (e) e.textContent = text || ''; if (camp) camp.setAttribute('aria-invalid', text ? 'true' : 'false'); }
  function tipus() { if (auditoria) return 'auditoria'; var r = radios.filter(function (x) { return x.checked; })[0]; return r ? r.value : ''; }

  function ajuda() {
    var g = T.guia[tipus()] || T.guia.nose, idees = $('idees');
    $('pista').textContent = g[0]; idees.textContent = '';
    g[1].forEach(function (text) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nc-chip'; b.textContent = text;
      b.addEventListener('click', function () { if (textarea.value.indexOf(text) < 0) textarea.value = (textarea.value ? textarea.value.replace(/\s+$/, '') + '\n' : '') + text + '. '; textarea.focus(); error(textarea, 'missatge-error'); });
      idees.appendChild(b);
    });
  }
  function ves(pas, focus) {
    [1, 2, 3].forEach(function (n) { $('step-' + n).classList.toggle('active', n === pas); });
    [].forEach.call(form.querySelectorAll('.nc-progres li'), function (li, i) { li.classList.toggle('fet', i < pas); });
    if (pas === 2) ajuda();
    if (focus) $('step' + pas + '-title').focus();
  }
  function valid2() {
    var ok = true;
    if (auditoria && !web.value.trim()) { error(web, 'web_auditar-error', T.web); web.focus(); ok = false; } else error(web, 'web_auditar-error');
    if (!textarea.value.trim()) { error(textarea, 'missatge-error', T.missatge); if (ok) textarea.focus(); ok = false; } else error(textarea, 'missatge-error');
    return ok;
  }
  function valid3() {
    var malament = [];
    [[nom, 'nom-error', T.nom, !!nom.value.trim()], [email, 'email-error', T.email, /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email.value.trim())], [rgpd, 'rgpd-error', T.rgpd, rgpd.checked]]
      .forEach(function (c) { error(c[0], c[1], c[3] ? '' : c[2]); if (!c[3]) malament.push(c[0]); });
    rgpd.closest('.form-check').classList.toggle('error', !rgpd.checked);
    if (malament.length) malament[0].focus();
    return !malament.length;
  }

  radios.forEach(function (r) { r.addEventListener('change', function () { seguent.disabled = false; error(null, 'tipus-error'); }); });
  seguent.addEventListener('click', function () { if (!tipus()) return error(null, 'tipus-error', T.tipus); ves(2, true); });
  $('btn-seguent-2').addEventListener('click', function () { if (valid2()) ves(3, true); });
  [].forEach.call(form.querySelectorAll('.btn-enrere'), function (b) { b.addEventListener('click', function () { ves(Number(b.dataset.pas), true); }); });
  [nom, email, textarea, web].forEach(function (c) { c.addEventListener('input', function () { error(c, c.id + '-error'); }); });
  rgpd.addEventListener('change', function () { error(rgpd, 'rgpd-error'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    $('form-status').textContent = '';
    // La tecla Retorn en un pas anterior no envia: avança.
    if (!auditoria && $('step-1').classList.contains('active')) return seguent.click();
    if (!auditoria && $('step-2').classList.contains('active')) return $('btn-seguent-2').click();
    if (!valid2() || !valid3()) return;
    var boto = form.querySelector('.btn-enviar'); boto.disabled = true;
    function falla() { boto.disabled = false; $('form-status').textContent = T.send; }
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) return falla();
        [1, 2, 3].forEach(function (n) { $('step-' + n).classList.remove('active'); });
        $('step-done').classList.add('active');
        if (window.goatcounter && typeof window.goatcounter.count === 'function') window.goatcounter.count({ path: '/formulari-enviat', title: 'Formulari enviat', event: true });
      })
      .catch(falla);
  });

  // La família pot arribar triada des d'una pàgina: /contacte/?porta=wordpress
  var porta = new URLSearchParams(location.search).get('porta');
  radios.forEach(function (r) { if (r.value === porta) { r.checked = true; seguent.disabled = false; } });

  // Qui ve del test demana l'auditoria: sense triar res, amb el repte i les dades a la mateixa pantalla.
  if (location.hash === '#auditoria') {
    auditoria = true;
    radios.forEach(function (r) { r.required = false; r.checked = false; });
    var oculta = document.createElement('input'); oculta.type = 'hidden'; oculta.name = 'tipus'; oculta.value = 'auditoria'; form.appendChild(oculta);
    var tast = {};
    try { tast = JSON.parse(sessionStorage.getItem('tast') || '{}') || {}; } catch (e) {}
    web.value = tast.url || web.value;
    textarea.value = T.auditMsg + (tast.nota !== undefined ? T.nota + tast.nota + '/100.' : '');
    $('web-group').classList.remove('hidden'); $('checks-group').classList.remove('hidden');
    T.audit.forEach(function (c, i) {
      var l = document.createElement('label'); l.className = 'mini-check';
      var x = document.createElement('input'); x.type = 'checkbox'; x.name = 'interes[]'; x.value = c; x.checked = i === 0;
      var s = document.createElement('span'); s.textContent = c; l.append(x, s); $('checks-list').appendChild(l);
    });
    $('step-1').classList.remove('active'); $('step-2').classList.add('active'); $('step-3').classList.add('active');
    $('accions-2').hidden = true; form.querySelector('#step-3 .btn-enrere').hidden = true;
    form.querySelector('.nc-progres').hidden = true;
    $('step2-title').textContent = T.auditTitle; $('step3-title').textContent = isCA ? 'Qui sou?' : 'Who are you?';
    ajuda();
  }
})();
