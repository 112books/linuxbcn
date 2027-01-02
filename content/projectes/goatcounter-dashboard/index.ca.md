---
llicencia: "MIT"
title: "GoatCounter Dashboard"
seo_title: "GoatCounter Dashboard: analítica sense cookies | LinuxBCN"
slug: "goatcounter-dashboard"
weight: 15
year: 2026
date: 2026-05-09
client: "LinuxBCN"
sector: "eines"
description: "Dashboard d'analítica web self-hosted sense cookies, sobre l'API de GoatCounter: privacitat per disseny per a clients de LinuxBCN."
lastmod: "2026-06-24"
draft: false
serveis: ["cas-propi", "tema-wordpress", "aplicacio-web"]
etiquetes: ["WebApp", "ProgramariLliure"]
repo: "https://github.com/112books/goatcounter-dashboard"
image: "goatcounter-dashboard-kpis.png"
---

## Estadístiques clares per a webs estàtics

Un dashboard d'analítica web que mostra exactament el que necessiteu saber
sobre els vostres visitants. Sense soroll. Sense cookies. Sense subscripcions.

---

## El problema

Les eines d'analítica convencionals —Google Analytics i similars—
estan pensades per a equips de màrqueting que volen seguiment agressiu.
Per a un negoci local, una escola o una associació,
resulten excessives, invasives i sovint bloquejades pels navegadors.

GoatCounter és una alternativa lliure i respectuosa amb la privacitat.
Però la seva interfície no és immediata: cal interpretar taules,
navegar per panells, i el flux de treball és manual i lent.

---

## La solució

El **GoatCounter Dashboard** és un panel lleuger que llegeix les dades
de GoatCounter i les mostra de forma directa, clara i útil.

Una sola crida a l'API, un fitxer JSON en cache, i un dashboard
que carrega a l'instant. Sense base de dades, sense servidor propi,
sense dependències externes.

![KPIs i gràfic temporal de visites](goatcounter-dashboard-kpis.png)

**El que mostra:**

- Visites d'avui / últims 7 dies / 30 dies / total anual
- Mitjana de visites diàries
- Gràfic temporal interactiu (dia / setmana / mes · 7d / 30d / 3m / 1a)
- Pàgines i seccions més visitades
- Distribució per idioma i per referrer
- Localització per país
- Navegadors, sistemes operatius i tipus de dispositiu

---

## El que revelen les dades

Quan instal·leu el dashboard a la web d'un restaurant,
les dades confirmen el que intuïeu — i us ajuden a actuar:

**El 60% dels visitants usa Safari. El 77% visita des d'un mòbil.**

![Navegadors i sistemes operatius](goatcounter-dashboard-dispositius.png)

Té tota la lògica: la gent busca on anar a sopar mentre camina,
o decideix on menjar des del sofà un dissabte al migdia.

Saber-ho amb dades concretes no és un exercici acadèmic.
Significa que el disseny ha de ser impecable en pantalla petita.
Que la informació ha d'estar visible sense desplaçar.
Que el telèfon del restaurant ha d'estar a un sol toc.

Les dades no canvien la intuïció — la confirmen
i us donen arguments per prendre decisions sense dubtar.

---

## Com funciona

El dashboard s'integra amb qualsevol web estàtic:
Hugo, Jekyll, Eleventy, o fins i tot una carpeta HTML simple.

Un script PHP —o un workflow de GitHub Actions per a llocs
completament estàtics— consulta l'API de GoatCounter una vegada,
escriu un fitxer `analytics.json` en cache,
i a partir d'aquí tot funciona des del navegador.

L'accés està protegit amb contrasenya (SHA-256, sense servidor).
El disseny utilitza IBM Plex Mono, funciona bé en mòbil
i no carrega cap recurs extern.

---

## Resultat

Un dashboard que s'instal·la en minuts i funciona durant anys
sense manteniment, sense renovar subscripcions,
sense cedir dades a tercers.

La informació que realment importa, presentada de forma que
qualsevol persona del negoci pugui llegir i entendre.

---

## Sense cookies, de disseny

Sense cookies no cal bàner de consentiment per a les estadístiques: no es desa res al dispositiu del visitant, cap identificador sobreviu d'una pàgina a la següent i cap dada personal s'escriu a una base de dades. El que veus és l'agregat: pàgines, procedències, navegadors i dispositius.

També vol dir que les xifres són honestes sobre els seus límits. Sense cookies no hi ha recorregut individual ni remarketing, així que no us podem dir quin anunci ha portat una venda. Per a un restaurant, una escola o una associació això no és una pèrdua: és informació que no hauríeu fet servir, i estalvia un problema legal en lloc d'afegir-ne un.

## Comparat amb Google Analytics

Google Analytics és gratuït perquè les dades tenen valor per a Google. També és més pesant per al visitant, està bloquejat per un nombre creixent de navegadors i extensions i, en la majoria de casos, obliga a demanar consentiment.

Una alternativa self-hosted i sense cookies dona menys mètriques i més fiables: menys visites perdudes per bloquejadors, cap bàner i cap tercer llegint el vostre tràfic. Si necessiteu embuts, audiències o atribució publicitària, aquesta no és l'eina, i us ho diem abans de contractar-nos.

## Agent d'intel·ligència setmanal

El dashboard és el punt de partida. L'agent automatitza el seguiment.

Cada dilluns, un workflow de GitHub Actions executa quatre detectors
sobre les dades de GoatCounter i Google Search Console:

- **URLs mortes amb tràfic** — pàgines que reben visites però retornen 404
- **Oportunitats de keyword** — termes on el lloc apareix entre les posicions 4–20
- **Caigudes de secció** — seccions amb caiguda de tràfic superior al 30%
- **Conversió baixa** — pàgines de contacte o serveis amb poc tràfic relatiu

Els resultats s'empaqueten en un informe HTML i s'envien per correu.
Cada finding inclou evidència, acció recomanada i estimació d'esforç.
Quan l'acció és clara, l'agent obre un GitHub Issue directament al repositori.

![Informe setmanal HTML amb KPIs i findings accionables](goatcounter-dashboard-informe-setmanal.png)

Cap manual de revisió. Cap panel obert. L'informe arriba, es llegeix, i es decideix.

---

## Tecnologia

Hugo · GoatCounter · PHP · GitHub Actions · Chart.js · IBM Plex Mono · Google Search Console · Python

---

→ [Repositori a GitHub](https://github.com/112books/goatcounter-dashboard)
→ [GoatCounter — analítica respectuosa](https://www.goatcounter.com)
