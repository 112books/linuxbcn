---
llicencia: "GPL-2.0"
title: "LinuxBCN Analytics for GoatCounter"
seo_title: "Analytics per a GoatCounter: plugin WordPress | LinuxBCN"
slug: "LinuxBCN-Analytics-for-GoatCounter"
weight: 3
year: 2026
date: 2026-07-13
client: "LinuxBCN"
sector: "eines"
description: "Plugin de WordPress de codi obert per integrar GoatCounter: analítica sense cookies, import de l'històric de Google Analytics i informes any a any."
lastmod: "2026-12-13"
draft: false
serveis: ["tema-wordpress", "cas-propi"]
etiquetes: ["WordPress", "ProgramariLliure"]
web: "https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/"
repo: "https://github.com/112books/goatcounter-wp"
image: "goatcounter-wp-temporal.png"
---

## El problema amb Google Analytics

La majoria de webs fan servir Google Analytics. És gratis, és potent, i fa anys que és el estàndard. Però té un cost ocult: requereix un banner de consentiment de cookies, transmet dades a servidors de Google, i posa el vostre trànsit en mans d'una plataforma publicitària.

Per a molts projectes — blogs, webs d'artistes, editorials independents, petites empreses — Google Analytics és un excés. El que necessiten és saber quantes visites reben, quines pàgines funcionen millor, i d'on venen els visitants. Res més.

**GoatCounter** resol exactament això. Sense cookies. Sense dades personals. Sense cap necessitat de banner de consentiment GDPR.

---

## Un plugin, no una integració manual

GoatCounter ja ofereix una manera senzilla d'integrar-se: un sol script JavaScript a l'`<head>` o al `<footer>`. Però per a WordPress, volíem alguna cosa millor:

- Que l'script s'injectés automàticament sense tocar codi
- Que les estadístiques fossin visibles **directament al tauler d'administració**, sense haver d'obrir una altra pestanya
- Que estigués disponible en **català**

Vam construir el plugin des de zero.

---

## Tres pestanyes i un selector d'any

El panell d'estadístiques s'organitza en tres vistes. Les captures són del **cas real de favb.cat** (més avall us expliquem la migració):

![Pestanya Temporal amb les dades de favb.cat — selector d'any (2023–2026), gràfic mensual, resum de mètriques i distribució per dia de la setmana](goatcounter-wp-temporal.png)

**Temporal** — La vista principal. Mostra les visites en el temps amb un gràfic de barres SVG, resum de mètriques (visites totals, pàgines vistes, països, navegador principal) i la distribució per dia de la setmana amb percentatge i nombre de visites.

![Pestanya Pàgines amb les seccions més visitades de favb.cat i el rang de dates de l'any triat](goatcounter-wp-pages.png)

**Pàgines** — Les pàgines i seccions més visitades amb el títol de la pàgina WordPress (no la URL), percentatge i accés directe a la pàgina.

![Pestanya Dispositius — navegadors, sistemes operatius i països](goatcounter-wp-devices.png)

**Dispositius** — Navegadors, sistemes operatius i països, tots amb barres de percentatge visuals.

El selector de període és una barra de navegació de cinc opcions: avui, 7 dies, 30 dies, trimestre (90 dies) i any (365 dies). La pestanya activa es recorda entre recàrregues de pàgina gràcies a localStorage.

I, des de la **v1.3.1**, a sobre del gràfic hi ha un **selector d'any**: només surten els anys que tenen visites (2023, 2024, 2025, 2026…) i, en triar-ne un, el gràfic mensual, el títol i el rang de dates segueixen aquell any natural. És el que permet tancar una **memòria anual** amb dades reals o comparar un any amb un altre sense exportar res.

---

## Un cas real: favb.cat

La Federació d'Associacions de Veïns de Barcelona tenia anys d'històric a Google Analytics i volia sortir-ne sense perdre el passat. El canvi, sencer:

1. **Exportar** l'històric de Google Analytics 4 des de Looker Studio, en CSV.
2. **Importar-lo** al plugin, a *Analytics → Import*: les visites antigues arriben a GoatCounter amb la data original, per lots, amb barra de progrés i sense cap terminal. Si tanques la pestanya, es reprèn on era.
3. **Tallar el cordó**: fora el script de Google. Des d'aquell moment, cap cookie i cap dada cap a Google.

Les captures de dalt són les de favb.cat: anys sencers d'històric dins del tauler de WordPress del propi web.

L'import és aproximat per disseny: es conserven les visites per dia i per pàgina, però no les hores, els navegadors ni els països d'aquells anys. Ho expliquem a la [guia de migració](https://github.com/112books/goatcounter-wp/blob/main/docs/migrating-from-google-analytics.md).

---

## El gràfic

El gràfic de barres és SVG generat directament en PHP. Adapta la granularitat automàticament al període:

- **Avui**: barres per hora
- **7 dies**: barres per dia
- **30 dies** i **trimestre**: barres per setmana
- **Any** o un any natural del selector: barres per mes

Degradat vermell corporatiu, línies de guia horitzontals amb valors, i etiquetes de dates adaptades en català (Dl, Dt, Dc, Dj, Dv, Ds, Dg per als períodes setmanals).

---

## Sense cookies. Sense banner.

GoatCounter no fa servir cookies. No recull adreces IP ni cap altra dada personal. Per tant, **no cal cap banner de consentiment GDPR**.

Les dades queden als servidors de GoatCounter (o als vostres propis si el feu servir en mode self-hosted). Cap dada va a Google, Meta ni cap plataforma publicitària. A favb.cat es va traduir en una cosa molt concreta: el web ja no carrega cap script de Google i no necessita cap banner.

---

## Configuració en tres passos

![Pàgina de configuració — codi de lloc i token API](goatcounter-wp-config.png)

1. Crea un compte gratuït a [goatcounter.com](https://www.goatcounter.com). Confirma el correu electrònic (revisa el SPAM — el correu de confirmació hi pot acabar). **Fins que no confirmes el correu, la secció de tokens API no apareix.**
2. A **Analytics → Configuració** del vostre WordPress, introduïu el codi de lloc (el subdomini del vostre dashboard de GoatCounter) i el token API.
3. Fet. L'script de seguiment s'injecta automàticament al footer.

---

## Última actualització: v1.4.1

- **v1.4.1 — avís a la pàgina de Configuració**: recordatori perquè els usuaris guardin una còpia del codi de lloc i del token API en un lloc segur. Si es perden (per exemple després d'una reinstal·lació), cal regenerar el token a GoatCounter.
- **v1.4.0 — internacionalització completa**: tots els textos de la interfície passen per l'API de traducció de WordPress. El plugin ja es pot traduir des de [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/linuxbcn-analytics-for-goatcounter/). La traducció catalana (143 cadenes) arriba inclosa dins el paquet.
- **v1.3.2**: si la consulta a l'API falla, el filtre d'any ja no es queda encallat en un sol any.
- **v1.3.1 — filtre per any natural**: 2023, 2024, 2025, 2026… Només surten els anys amb visites, i el gràfic, el títol i el rang de dates segueixen l'any triat.
- **v1.3.0 — import des de Google Analytics**: pantalla nova *Analytics → Import* per pujar el CSV de Looker Studio i enviar l'històric a GoatCounter per API, amb les dates originals, lots de 250 visites, barra de progrés i represa si tanques la pestanya. Detecció automàtica de columnes en català, castellà i anglès.

La versió nova ja és al directori de WordPress.org i arriba com a **actualització automàtica** al tauler de WordPress, com qualsevol altre plugin del catàleg: no cal descarregar cap zip ni tocar cap fitxer.

## Codi obert · Aprovat per WordPress.org

{{< img src="icon-linuxbcn-analytics.png" alt="Icona del plugin LinuxBCN Analytics for GoatCounter" class="plugin-icon" >}}

El plugin és **GPL-2.0**, aprovat i publicat per [linuxbcn](https://profiles.wordpress.org/linuxbcn/) al directori oficial de WordPress.org:

→ [wordpress.org/plugins/linuxbcn-analytics-for-goatcounter](https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/)

Podeu instal·lar-lo directament des del vostre WordPress: **Plugins → Afegir nou** → cerqueu "LinuxBCN Analytics".

El codi font és també accessible a GitHub:

→ [github.com/112books/goatcounter-wp](https://github.com/112books/goatcounter-wp)

---

## Tecnologia

PHP · WordPress Plugin API · GoatCounter API v0 · Import de CSV (Looker Studio) · SVG · CSS Grid · JavaScript · localStorage · GitHub Actions

---

→ [wordpress.org/plugins/linuxbcn-analytics-for-goatcounter](https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/)
→ [github.com/112books/goatcounter-wp](https://github.com/112books/goatcounter-wp)
→ [Guia: migrar des de Google Analytics](https://github.com/112books/goatcounter-wp/blob/main/docs/migrating-from-google-analytics.md)
→ [Web de 112books.eu — projecte relacionat](/ca/projectes/112books-theme/)
