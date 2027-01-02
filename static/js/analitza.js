// Tast gratuït del web: prova de treball contra robots, encàrrec i consulta del resultat.
(function () {
  "use strict";
  var API = "/analitza-api";
  var form = document.getElementById("analitza-form");
  if (!form) return;
  var en = document.documentElement.lang === "en";
  var T = en
    ? { espera: "Checking that you are not a robot…", corre: "Analysing the website. It usually takes less than a minute.",
        buit: "Enter a website address.", error: "We could not analyse this website. Check the address and try again.",
        xarxa: "The service is not available right now. Try again later.", pagines: " pages analysed.",
        be: "Nothing to fix was detected.", no: "Not evaluated." }
    : { espera: "Comprovant que no ets un robot…", corre: "Analitzant el web. Sol trigar menys d'un minut.",
        buit: "Escriviu l'adreça d'un web.", error: "No hem pogut analitzar aquest web. Reviseu l'adreça i torneu-ho a provar.",
        xarxa: "Ara mateix el servei no està disponible. Torna-ho a provar més tard.", pagines: " pàgines analitzades.",
        be: "No s'hi ha detectat res a corregir.", no: "No avaluat." };
  var estat = document.getElementById("analitza-estat");
  var resultat = document.getElementById("analitza-resultat");
  var boto = form.querySelector("button");

  function dorm(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function zeros(bytes) {
    var n = 0;
    for (var i = 0; i < bytes.length; i++) {
      if (bytes[i] === 0) { n += 8; continue; }
      return n + Math.clz32(bytes[i]) - 24;
    }
    return n;
  }

  async function resol(text, bits) {
    var codifica = new TextEncoder();
    for (var base = 0; ; base += 500) {
      var lot = [];
      for (var i = 0; i < 500; i++) lot.push(crypto.subtle.digest("SHA-256", codifica.encode(text + ":" + (base + i))));
      var resums = await Promise.all(lot);
      for (var j = 0; j < resums.length; j++)
        if (zeros(new Uint8Array(resums[j])) >= bits) return String(base + j);
    }
  }

  async function demana(cami, dades) {
    var resposta = await fetch(API + cami, dades
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dades) }
      : { cache: "no-store" });
    return { ok: resposta.ok, codi: resposta.status, dades: await resposta.json() };
  }

  function element(etiqueta, classe, text) {
    var e = document.createElement(etiqueta);
    if (classe) e.className = classe;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function barra(nota) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "lbcn-analitza__barra");
    svg.setAttribute("viewBox", "0 0 100 4");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    [100, nota].forEach(function (ample) {
      var r = document.createElementNS(ns, "rect");
      r.setAttribute("width", ample);
      r.setAttribute("height", "4");
      svg.appendChild(r);
    });
    return svg;
  }

  function pinta(informe) {
    document.getElementById("analitza-titol").textContent = informe.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    // per al formulari d'auditoria: el web analitzat ja hi surt escrit
    try { sessionStorage.setItem("tast", JSON.stringify({ url: informe.url, nota: informe.total })); } catch (e) {}
    document.getElementById("analitza-total").textContent = informe.total === null ? "–" : informe.total;
    document.getElementById("analitza-pagines").textContent = informe.pagines + T.pagines;
    var llista = document.getElementById("analitza-arees");
    llista.textContent = "";
    informe.arees.forEach(function (area) {
      var li = element("li");
      var cap = element("div", "lbcn-analitza__cap");
      cap.appendChild(element("span", "", area.nom));
      cap.appendChild(element("b", "", area.nota === null ? "–" : area.nota));
      li.appendChild(cap);
      li.appendChild(barra(area.nota || 0));
      if (area.principals.length) {
        var ul = element("ul");
        area.principals.forEach(function (p) {
          var punt = element("li");
          punt.appendChild(element("strong", "", p.titol));
          if (p.per_que) punt.appendChild(element("span", "", " " + p.per_que));
          ul.appendChild(punt);
        });
        li.appendChild(ul);
      } else {
        li.appendChild(element("p", "lbcn-analitza__nota", area.nota === null ? T.no : T.be));
      }
      llista.appendChild(li);
    });
    resultat.hidden = false;
    resultat.scrollIntoView({ block: "start" });
  }

  var limit = document.getElementById("analitza-limit");

  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var url = document.getElementById("analitza-url").value.trim();
    if (!url) { estat.textContent = T.buit; return; }
    boto.disabled = true;
    resultat.hidden = true;
    limit.hidden = true;
    estat.textContent = T.espera;
    try {
      var inici = Date.now();
      var repte = await demana("/repte");
      var nonce = await resol(repte.dades.repte, repte.dades.bits);
      await dorm(Math.max(0, 3300 - (Date.now() - inici)));
      var encarrec = await demana("/analisi", { url: url, repte: repte.dades.repte, nonce: nonce, web: form.elements.web.value });
      if (!encarrec.ok) {
        estat.textContent = encarrec.dades.error;
        if (encarrec.codi === 429) {  // límit: que pugui demanar-nos-ho, amb el web ja escrit
          try { sessionStorage.setItem("tast", JSON.stringify({ url: url })); } catch (e) {}
          limit.hidden = false;
        }
        return;
      }
      estat.textContent = T.corre;
      for (var i = 0; i < 100; i++) {
        var x = (await demana("/analisi/" + encodeURIComponent(encarrec.dades.id))).dades;
        if (x.estat === "fet") { estat.textContent = ""; pinta(x.informe); return; }
        if (x.estat === "error") break;
        await dorm(3000);
      }
      estat.textContent = T.error;
    } catch (e) {
      estat.textContent = T.xarxa;
    } finally {
      boto.disabled = false;
    }
  });
})();
