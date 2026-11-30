---
title: "Solutions for media and publishing"
seo_title: "Websites for media and publishers | LinuxBCN"
subtitle: "Publishing often and keeping what you publish"
slug: "mitjans-editorials"
description: "Websites for local media, magazines and independent publishers in Barcelona: quick publishing, a navigable archive, addresses that survive migration."
lastmod: "2026-11-30"
draft: false
faq:
  - q: "Can we publish every day with nobody technical on the team?"
    a: "Yes. The editor is a form: you write, add images and publish or schedule it for the right time. The templates already exist, so whoever writes doesn't have to decide how the page will look."
  - q: "What happens to the old archive? Will it be usable?"
    a: "It's one of the first things we put in order. Every issue and every article gets its own address, and the PDFs of old issues end up on an archive page you can browse by date, section and author, with internal search."
  - q: "The images we upload are huge. Do we have to resize them by hand?"
    a: "No. On upload the photo is converted to WebP and several sizes are generated for cover, listing and body text, with the original kept. On the Pocallum blog, the same archive went from 19,516 to 25,948 WebP files with 42.1% less weight."
  - q: "If we migrate, do we lose the addresses of our articles?"
    a: "No, as long as there is an inventory first. We keep addresses identical and, where one has to change, we add a 301 redirect. On the Pocallum blog we verified 2,360 addresses one by one before going live."
  - q: "Does WordPress still make sense for a media outlet?"
    a: "Sometimes it does: an editorial team with a review workflow, a shop with stock and payments, or plugins that are critical. Then WordPress remains a reasonable choice, and the job is to put it in order rather than replace it."
  - q: "Can we know how many people read us without third-party trackers?"
    a: "Yes. Reads are counted on your own server with aggregated data: what has been read and where people came from, with no cookies and no reader profiling."
---

## The usual situation

Publishing often with a small team is the underlying problem: the publication works, but the system doesn't keep up with it.

The person who writes is also the person who proofreads, chooses the photos and uploads them. Every new article goes through three screens and a phone call. Images come off the camera at eight megabytes and get pasted just as they arrive: shrinking them is work nobody has time for.

Meanwhile the archive keeps growing. Old issues are on paper, in a drawer, or in a single PDF that only someone who already knew it existed can find. There is no way to walk through ten years of publishing by topic or by date, and what cannot be found ends up counting as if it had never been published.

Underneath, two invisible dependencies: the platform where you publish decides how far what you write gets, and the WordPress that should be maintained every week hasn't been updated in months.

It isn't a lack of will. It's that nobody designed the system with the people who work in it every day in mind.

---

## What we propose

Two jobs at once here: publishing and keeping. We want a system where publishing is as easy as writing, and where what has already been published is still findable ten years from now.

It isn't the same as a collective's site, where the weight falls on internal management, or a micro-business site, where the centre is the catalogue and bookings. Here the centre is regular publishing and the memory of what has been published.

That's why we start with the content structure: what an issue is, what an article is, who signs it, which section it belongs to and how it links to the rest. With that structure clear, the rest follows: the editor is simple because the model is, and search finds things because things have names.

Then there's the part you don't see: images are handled on upload, addresses don't change when the design does, and the site doesn't demand weekly maintenance.

---

## What's included

It includes what you need to publish every week and to keep the archive usable.

**Fast publishing and no-code editing**
- An editor where you write, add images and publish, without touching a file
- Different templates for articles, issues, book pages and author pages
- Drafts, preview and scheduled publishing
- Publishing from your phone with the same quality as from a laptop

**A navigable archive and search**
- Every issue and every article with its own address, linkable and citable
- Internal search by text and browsing by date, section and author
- The PDFs of old issues on one ordered archive page
- Cross-links between articles, issues and the people who published in them

**RSS and newsletter**
- A full RSS feed, readable by any reader, with no middlemen
- A newsletter hosted on your server, with the subscriber list in your hands
- Clear sign-up and unsubscribe, and automatic sending of new articles

**Optimised images**
- WebP conversion and responsive versions generated on upload, with the original kept intact
- Different sizes for cover, listing and body text: phones don't download what they don't need
- On the Pocallum blog, the same archive went from 19,516 to 25,948 WebP files with 42.1% less weight
- Credits and captions as their own fields, not as loose text at the end

**URL parity and 301 redirects**
- An address inventory before touching anything, and a one-to-one map between old and new
- A 301 redirect only when an address really has to change
- Sitemap, canonical address and properly declared language versions
- A crawler test before going live: no 404 where an article used to be

**Your own statistics, with no third-party trackers**
- Reads counted on your server, with aggregated data
- No cookies, no reader profiling and no scripts travelling to third parties
- What gets read, where people come from and which topics work, in a private panel

**Reading accessibility**
- WCAG 2.1 AA at minimum: contrast, text size and heading hierarchy
- Keyboard navigation and respect for anyone who asks for less motion
- Comfortable text on a phone and images with descriptive alternative text

**Several editors with permissions**
- Separate roles: who writes, who reviews and who publishes
- A change log to see who touched what and when
- Nobody can break the site's structure by writing an article

---

## Example projects

They are publications that had to publish often and keep what they published.

- **[Carrer.cat](/projectes/carrer/)** — the magazine of Barcelona's neighbourhood movement, separated from the federation's site so it could have its own voice and image. A full archive of issues in PDF plus current articles between one issue and the next.
- **[112Books](/projectes/112books/)** and the **[new 112books.eu theme](/projectes/112books-theme/)** — a photobook publisher with three clearly separated areas: work with authors, the book catalogue and a directory of who has published with them.
- **[Blog de Pocallum](/projectes/blog-pocallum/)** — 2,353 articles and 2,360 addresses verified one by one, with images reoptimised and authorship recovered.
- **[Pocallum.cat](/projectes/pocallum-estatic/)** — cultural photography on a static site: fast, with no database and nothing to maintain every week.

{{< projectes-perfil "mitjans-editorials" >}}

---

## Who this is for

For anyone who publishes often and doesn't want to lose what they published. Specifically:

- local and neighbourhood media, community magazines and district publications
- independent newsletters and magazines, including irregular ones
- independent publishers: books, photobooks and catalogues
- editorial projects and digital archives that want what they hold to be accessible
- people publishing with two or three others who cannot add a technical person

You don't need a big team: you need to be clear about what gets published and what has to be kept.

---

## Coming from WordPress

Sometimes WordPress is the right answer, and we say so. An editorial team with a review workflow, a shop with stock and payments, or features that depend on specific plugins: there WordPress still makes sense, and the job is to put it in order rather than replace it. That is what we did at [Carrer.cat](/projectes/carrer/).

When the WordPress is an editorial blog nobody can maintain any more, the problem isn't the design: it's maintenance. Then the way forward is [moving the WordPress to a static site](/serveis/migracio-wordpress/). Before that, it's worth reading [how to leave WordPress without losing anything](/guies/sortir-de-wordpress/) and, if the publication goes further back, [how to move a Blogger blog](/guies/migrar-de-blogger/) while keeping addresses, images and comments.

In both cases the condition is the same: no address is lost and nobody finds a 404 where an article used to be.

---

{{< faq >}}

---

## Let's talk

Tell us how you publish now and what wastes most of your time. If the problem is the archive, we will look at the archive; if it is publishing, we will look at publishing.

→ [Contact](/contacte/)
