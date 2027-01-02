---
title: "Guies d'Arquitectura i Urbanisme de Barcelona"
seo_title: "Guies de Barcelona: de WordPress a Hugo Server | LinuxBCN"
slug: "guies-barcelona"
weight: 1
featured: true
year: 2026
date: 2026-12-24
client: "El Globus Vermell"
sector: "cultura"
perfils: ["collectius", "microempreses", "associacions"]
description: "Web de les guies d'arquitectura d'El Globus Vermell, migrat de WordPress a Hugo Server: 653 elements al mapa, filtres, fitxes d'arquitectes i 13 plànols-guia."
lastmod: "2026-12-24"
draft: false
serveis: ["web-a-mida", "migracio-wordpress"]
etiquetes: ["HugoServer", "Sveltia CMS", "Mapes", "Migració des de WordPress"]
web: "https://guiesbarcelona.elglobusvermell.org/"
image: "guies-desktop-portada.png"
slides: ["guies-desktop-portada.png", "guies-portada-mapa.png", "guies-portada-guies.png"]
---

## Una eina per llegir la ciutat

[El Globus Vermell](https://elglobusvermell.org/) publica des del 2016 una col·lecció de plànols-guia sobre l'arquitectura,
l'art i els espais públics de Barcelona. El repte no era fer una web més bonica, sinó convertir
les guies de paper en una eina per sortir al carrer amb el mòbil: buscar un edifici per barri o
per època, seguir un tema i descobrir el que no sabies que hi era.

Això demana decidir coses que no són tècniques: què és una fitxa, quina informació hi ha de ser,
com s'ordenen els arquitectes o com s'explica un edifici amb diverses reformes. Hem treballat colze
a colze amb l'equip d'El Globus Vermell, i la seva exigència i el seu bon fer es noten en cada detall.

## El que hi hem aportat

- **L'aposta per deixar enrere [WordPress](https://wordpress.org/):** hem simplificat el projecte combinant [Hugo Server](https://gohugo.io/), [Sveltia CMS](https://github.com/sveltia/sveltia-cms) i mapes lliures
- **Mapes lliures amb l'estètica del projecte:** [OpenStreetMap](https://www.openstreetmap.org/), [Leaflet](https://leafletjs.com/) i [Stadia Maps](https://stadiamaps.com/), adaptats al disseny que demanaven les guies
- **Geolocalització:** el mapa us pot situar, que és on agafa més sentit quan es consulta des del mòbil, al carrer
- **Com una app al telèfon:** la webapp es pot [instal·lar a la pantalla d'inici del mòbil](https://guiesbarcelona.elglobusvermell.org/instal-la-al-mobil/), tant a iPhone com a Android
- **Gestor de continguts a mida:** hem adaptat [Sveltia CMS](https://github.com/sveltia/sveltia-cms) a les necessitats del projecte i hem [aportat la traducció al català](https://github.com/sveltia/sveltia-cms/pull/867) a la comunitat
- **Independència tecnològica:** funciona en ordinadors, tauletes i, que era l'objectiu, telèfons de qualsevol marca; només cal un navegador i dades
- **Accessibilitat:** seguint com a referència les pautes [WCAG 2.1](https://www.w3.org/TR/WCAG21/), nivell AA, amb lectura en veu alta de les fitxes per a persones amb dificultats visuals
- **Arquitectes i estudis:** cada mapa porta als seus protagonistes, amb enllaços a l'[Arxiu del COAC](https://www.arquitecturacatalana.cat/) i a la [Viquipèdia](https://ca.wikipedia.org/)

El resultat són 653 elements al mapa, filtres per publicació, període, tipologia, barri, tema,
dècada i arquitecte, fitxes de més de 300 arquitectes, estudis i artistes, i 13 plànols-guia amb
la versió en PDF de descàrrega gratuïta.

## De WordPress a Hugo Server

El web vivia en un WordPress. Ara és un web generat amb Hugo Server i servit des del servidor de
l'entitat, a la mateixa adreça de sempre. És, sobretot, contingut que creix i canvia: amb Hugo Server
cada canvi queda registrat al repositori, el web es construeix i es publica sol i, si alguna
cosa va malament, es pot tornar enrere.

Programari lliure i cap dependència de Google: tipografies locals i analítica amb [GoatCounter](https://www.goatcounter.com).

Així era el web abans de la migració:

{{< gallery "guies-abans-mapa.png" "guies-abans-credits.png" >}}

## Una administració per a l'equip

L'equip de l'entitat manté el web des d'un espai propi:

- **Editor de continguts** amb Sveltia CMS i previsualització, per a edificis, pàgines, plànols-guia i arquitectes
- **Accés amb GitHub**, sense un sistema d'usuaris propi que calgui mantenir
- **Estadístiques d'ús** amb dades de [GoatCounter](https://www.goatcounter.com), explicades en llenguatge planer
- **Guies** per a editors i per a la gestió d'usuaris

{{< gallery "guies-admin-inici.png" "guies-admin-editor.png" "guies-admin-estadistiques.png" "guies-admin-guia-editors.png" "guies-admin-guia-usuaris.png" >}}

## El web nou

{{< gallery "guies-desktop-mapa.png" "guies-desktop-filtres.png" "guies-desktop-fitxa.png" "guies-desktop-arquitectes.png" "guies-desktop-paper.png" "guies-mobil-mapa.png" "guies-mobil-fitxa.png" "guies-mobil-arquitectes.png" >}}

## Gràcies

Volem donar les gràcies a l'equip d'El Globus Vermell per haver apostat pel nostre projecte, una
proposta un xic arriscada perquè surt dels estàndards del mercat, i per les facilitats per
desenvolupar-lo, amb cordialitat i una comunicació fluida. Ha estat un projecte que hem gaudit
des del primer minut.

Moltes gràcies a tot l'equip: en Xavi Ruiz, la Mar Balcells, en Joan Vitòria i la Laia Borau.

El Globus Vermell ho explica al seu web: [Nova web app de les guies d'arquitectura i urbanisme de Barcelona](https://elglobusvermell.org/nova-web-app-guies-darquitectura-i-urbanisme-de-barcelona/).

→ [guiesbarcelona.elglobusvermell.org](https://guiesbarcelona.elglobusvermell.org/)
