---
title: "The Ressona map — what's playing in Catalonia"
seo_title: "The Ressona map: live music in Catalonia | LinuxBCN"
slug: "ressona-map"
weight: 3
year: 2027
date: 2027-01-01
lastmod: "2027-01-01"
client: "own project"
sector: "cultura"
perfils: ["musics", "collectius", "associacions"]
description: "A map of upcoming concerts in Catalonia built on open data, by county, style and date, updated every morning."
draft: false
serveis: ["web-a-mida", "cas-propi"]
tags: ["Python", "OpenData", "OpenStreetMap"]
web: "https://ressona.eu/en/the-map/"
image: "mapa-portada.png"
card_image: "mapa-card.png"
---

**Which concerts are on in your county this month?** The Ressona map answers in one place: upcoming concerts and shows in Catalonia, spaces where events can be programmed, record shops and record fairs. The map itself is currently in Catalan.

It grew out of [Ressona](/en/projectes/ressona/), our digital identity project for artists, and stands on its own: a service open to everyone, not only to clients.

## Who it is for

- **People looking for music:** what is playing nearby, when and where.
- **Programmers:** check what else is on that day before fixing a date.
- **Venues, theatres, community centres and organisations:** show their programme alongside the whole region's.
- **Musicians, bands and labels:** show where they play.

## What it does

- Filters by **county, style, month and day**, plus a button to see what is **nearby**.
- Every concert **links to its source**, and filters can be **shared as a web address**.
- A **form** to get on the map, correct something or ask for a sponsorship quote.
- Adapted to **phones and tablets**.

![The map on a phone](mapa-mobil.png)

## How it is built

The data is **open**: Generalitat de Catalunya, Barcelona City Council and Barcelona Provincial Council, with record shops from OpenStreetMap. We don't copy other websites' listings without permission.

The map is **a single static page**, with no database or user accounts. A Python program downloads the sources every morning, removes duplicates across listings and publishes it. If a source fails or returns far fewer events than the day before, nothing is published and an alert is sent.

- **Privacy:** your location is not sent or stored; visits are counted without cookies.
- **Security:** third-party text is escaped and the page restricts what the browser may contact.
- **Free software:** Python, Leaflet and OpenStreetMap.

## Nothing hidden

There is far more programming from Barcelona than from elsewhere, and many concerts still have no identified style. Venues, organisations and bands that want to be on it help complete it: **it is free**. Calendars published by [Envelat](/en/projectes/envelat/) can be connected, with permission.

{{< gallery "mapa-presentacio.png" "mapa-formulari.png" >}}

→ [Open the map](https://ressona.eu/mapa/) · [How to get on it](https://ressona.eu/en/the-map/)
