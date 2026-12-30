---
title: "Nau Bostik"
seo_title: "Nau Bostik: a faster website and event management | LinuxBCN"
slug: "nau-bostik"
weight: 2
featured: true
year: "2020-2027"
date: 2026-12-22
image: "naubostik-actual.png"
client: "self-managed cultural space"
sector: "culture"
perfils: ["collectius"]
description: "Recovery, optimisation and in-house event tools for Nau Bostik, a sociocultural space in La Sagrera, Barcelona."
lastmod: "2026-12-30"
draft: false
serveis: ["web-a-mida"]
tags: ["WordPress", "Custom software", "WordPress modules", "FreeSoftware"]
web: "https://naubostik.com/"
---

## A project in three phases

Nau Bostik is a self-managed sociocultural space in the La Sagrera neighbourhood of Barcelona: lots of activity, many organisations and an agenda that never stops.

Our work has covered the emergency recovery of the website, a thorough overhaul with new tools (December 2026) and, later on, a move to a static base.

---

## Phase 1: emergency recovery

When the old website stopped working, it had to be solved right away. We built a functional, stable and clean site to keep the space online while the underlying solution was prepared.

---

## Phase 2: overhaul and in-house tools (December 2026)

The site will stay on WordPress for a while, so it had to work well first: lighter, safer and easier for the people who publish on it.

### Performance, security, accessibility and SEO

- The home page went from 6.35 MB to 2.35 MB.
- The image library, from almost 7 GB to under 1 GB.
- The database, from 122 MB to 83 MB, and the theme stylesheet, from 24 KB to 13 KB.
- From 43 active plugins to 15: what was needed was rebuilt as small, documented code of our own.
- Security, accessibility, SEO and data protection audits, with the fixes applied. Fonts served from the same server and legal texts rewritten.
- No contrast errors on the eleven main pages reviewed.

### Header and footer rebuilt

A header that shrinks on scroll, a menu designed for phones and a compact footer arranged in blocks.

![Nau Bostik footer, with the reduced header](naubostik-peu.png)

![Nau Bostik home page on a phone](naubostik-mobil.png)

### Easier publishing for member organisations

Organisations and residents now get a screen with only what they need: their own events, the form, the space, the image with its recommended size and a check that lists what is missing before sending. The team reviews and approves.

![Event form as an organisation sees it](naubostik-entitats.png)

### Missing translations

More than a third of the SEO plugin was still in English. We translated 862 strings into Catalan, editor and analysis included, in a file that updates do not erase and that can be contributed to the WordPress translation project.

### Documentation

Two guides inside the dashboard, also as PDF: one for the team and a short one for member organisations.

---

### Contact, search and motion

Contact is now a single form for general enquiries, space hire, getting involved or reporting an incident, and
every message gets a confirmation by email. The venue's phone and email work with a tap, but stay hidden from
robots.

![Contact form with its four options](naubostik-contacte.png)

Search shows results as you type.

![Nau Bostik search with results appearing](naubostik-cerca.png)

On the home page, the news and the spaces, cards appear with a gentle movement, switched off for anyone who has
asked for fewer animations.

---

## Our own modules

### Events agenda

It replaces The Events Calendar, the plugin we were using: far bigger than the real need, with its own set of add-ons and few alternatives today. Agenda, calendar and event pages are now our own code, and past events were kept without any migration.

### Event management, from proposal to review

An internal tool that follows each event: proposal, decision, production, promotion, the day itself and the review, with tasks and a person in charge at each stage. Tasks by department with a head for each, optional Telegram updates, room occupancy, technical sheets, promotion material, a phone link for the crew and reports by period with charts.

It is a first version presented to the team. Screenshots use sample data.

{{< carrusel "naubostik-gestio-tauler.jpg|Dashboard with room occupancy and weather forecast" "naubostik-gestio-fitxa.jpg|One event, stage by stage" "naubostik-gestio-informes.jpg|Yearly activity report with charts" "naubostik-gestio-webapp.jpg|Phone view for the crew on the day" >}}

### From Nau Bostik to the community: Envelat

The agenda and the management tools were built for a need at Nau Bostik. They have since become an independent
project, [Envelat](/projectes/envelat/), that other organisations can reuse: cultural organisations, civic
centres, neighbourhood centres or senior centres.

{{< modul "agenda" >}}**Agenda** (free software): the public calendar, with repeating events, venues and rooms, artists and tickets.{{< /modul >}}
{{< modul "gestio" >}}**Management** (free software): proposals, room occupancy, team tasks and the event day on the phone.{{< /modul >}}
{{< modul "memories" >}}**Reports** (paid professional add-on): activity reports and grant justification.{{< /modul >}}

Status: Envelat is in development. Nau Bostik has the management installed as an internal tool, on trial, and its
public website keeps its own calendar. The agenda has been submitted to the WordPress.org directory and is
awaiting review.

### The weather on the home page

When there is an empty slot in the home page agenda, it shows the forecast for today and the next five days. On hover, the background animates with the sky: sun, clouds, fog, rain, snow or storm. And as a detail, the foot of the home page always carries, gap or no gap, a discreet line with today and the next five days.

![Home page with the weather card in an empty slot](naubostik-temps.png)

---

## Phase 3: structural replanning (pending)

The long-term goal is a digital tool that matches the space: a collective agenda managed from within, resources shared between collectives and a static, free software base hosted with European providers. The proposal is developed and internally validated; final approval and funding are pending.

![Proposal for the new Nau Bostik web project](naubostik-nouprojecte.png)

---

→ [Solutions for entities and collectives](/solucions/collectius/)
