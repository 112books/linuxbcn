---
title: "Barcelona Architecture and Urbanism Guides"
seo_title: "Barcelona architecture guides: WordPress to Hugo Server | LinuxBCN"
slug: "guies-barcelona"
weight: 1
featured: true
year: 2026
date: 2026-12-24
client: "El Globus Vermell"
sector: "culture"
perfils: ["collectius", "microempreses", "associacions"]
description: "Website for El Globus Vermell's architecture guides, migrated from WordPress to Hugo Server: 653 places on a map, filters, architect pages and 13 printed guides."
lastmod: "2026-12-24"
draft: false
serveis: ["web-a-mida", "migracio-wordpress"]
tags: ["HugoServer", "Sveltia CMS", "Maps", "WordPress migration"]
web: "https://guiesbarcelona.elglobusvermell.org/"
image: "guies-desktop-portada.png"
slides: ["guies-desktop-portada.png", "guies-portada-mapa.png", "guies-portada-guies.png"]
---

## A tool for reading the city

Since 2016 [El Globus Vermell](https://elglobusvermell.org/) has published a series of map guides to Barcelona's architecture,
art and public space. The challenge was not a prettier website but turning the printed guides
into something you can take out into the street on your phone: find a building by neighbourhood
or period, follow a theme and discover what you did not know was there.

That means deciding things that are not technical: what an entry is, what it must contain, how
architects are listed or how to explain a building that has been remodelled several times. We
worked side by side with the El Globus Vermell team, and their high standards and craft show in
every detail.

## What we brought

- **The decision to move away from [WordPress](https://wordpress.org/):** we made the project simpler by combining [Hugo Server](https://gohugo.io/), [Sveltia CMS](https://github.com/sveltia/sveltia-cms) and open maps
- **Open maps in the project's own look:** [OpenStreetMap](https://www.openstreetmap.org/), [Leaflet](https://leafletjs.com/) and [Stadia Maps](https://stadiamaps.com/), adapted to the design the guides called for
- **Geolocation:** the map can show where you are, which matters most when you use it on your phone, out in the street
- **Like an app on your phone:** the web app can be [added to the home screen](https://guiesbarcelona.elglobusvermell.org/instal-la-al-mobil/), on both iPhone and Android
- **A content manager made to fit:** we adapted [Sveltia CMS](https://github.com/sveltia/sveltia-cms) to the needs of the project and [contributed its Catalan translation](https://github.com/sveltia/sveltia-cms/pull/867) to the community
- **Technological independence:** it works on desktops, tablets and, which was the goal, phones of any brand; all they need is a browser and data
- **Accessibility:** built with the [WCAG 2.1](https://www.w3.org/TR/WCAG21/) level AA guidelines as the reference, with read aloud on building pages for people with visual impairments
- **Architects and studios:** each map leads to the people behind it, with links to the [COAC architecture archive](https://www.arquitecturacatalana.cat/) and [Wikipedia](https://en.wikipedia.org/)

The result is 653 places on the map, filters by publication, period, type, neighbourhood, theme,
decade and architect, pages for more than 300 architects, studios and artists, and 13 map guides
with free PDF downloads.

## From WordPress to Hugo Server

The site used to run on WordPress. It is now generated with Hugo Server and served from the
organisation's own server, at the same address as before. This is mostly content that grows and
changes: with Hugo Server every change is recorded in the repository, the site builds and publishes
itself and, if something goes wrong, it can be rolled back.

Free software and no Google dependencies: local fonts and [GoatCounter](https://www.goatcounter.com) analytics.

This is the site before the migration:

{{< gallery "guies-abans-mapa.png" "guies-abans-credits.png" >}}

## An admin area for the team

The organisation's team runs the site from its own admin area:

- **Content editor** with Sveltia CMS and live preview, for buildings, pages, map guides and architects
- **Sign-in through GitHub**, with no separate user system to maintain
- **Usage statistics** from [GoatCounter](https://www.goatcounter.com) data, explained in plain language
- **Guides** for editors and for user management

{{< gallery "guies-admin-inici.png" "guies-admin-editor.png" "guies-admin-estadistiques.png" "guies-admin-guia-editors.png" "guies-admin-guia-usuaris.png" >}}

## The new site

{{< gallery "guies-desktop-mapa.png" "guies-desktop-filtres.png" "guies-desktop-fitxa.png" "guies-desktop-arquitectes.png" "guies-desktop-paper.png" "guies-mobil-mapa.png" "guies-mobil-fitxa.png" "guies-mobil-arquitectes.png" >}}

## Thank you

We want to thank the El Globus Vermell team for backing our proposal, a slightly risky one
because it steps away from the market standard, and for making the work so easy, with warmth and
open communication. We have enjoyed this project from the very first minute.

Many thanks to the whole team: Xavi Ruiz, Mar Balcells, Joan Vitòria and Laia Borau.

El Globus Vermell writes about it on their own site: [the new web app for the Barcelona architecture and urbanism guides](https://elglobusvermell.org/nova-web-app-guies-darquitectura-i-urbanisme-de-barcelona/) (in Catalan).

→ [guiesbarcelona.elglobusvermell.org](https://guiesbarcelona.elglobusvermell.org/)
