---
llicencia: "MIT"
title: "hugo-theme-pocallum — the Pocallum blog theme, out in the open"
seo_title: "hugo-theme-pocallum: Hugo theme for a photography blog (MIT) | LinuxBCN"
slug: "hugo-theme-pocallum"
weight: 4
year: 2026
date: 2026-12-21
client: "Pocallum / LinuxBCN"
sector: "open source"
perfils: ["microempreses","mitjans-editorials"]
description: "hugo-theme-pocallum: the Hugo theme behind the Pocallum blog, released under the MIT licence. Chronological mosaic, camera taxonomies, Pagefind search, full SEO, llms.txt and a parameterised brand."
lastmod: "2026-12-21"
draft: false
serveis: ["cas-propi"]
tags: ["HugoServer", "FreeSoftware"]
repo: "https://github.com/112books/hugo-theme-pocallum"
image: "hugo-theme-pocallum-01.png"
resources:
  - src: "hugo-theme-pocallum-02.png"
    title: "A blog post with its hero photo and the lightbox"
  - src: "hugo-theme-pocallum-03.png"
    title: "The blog archive by year and month"
  - src: "hugo-theme-pocallum-04.png"
    title: "The cameras and lenses page"
---

## A theme born out of a sixteen-year-old blog

The [Pocallum blog](/projectes/blog-pocallum/) has been publishing concert photography, cameras and neighbourhood life since 2010. When we moved it from WordPress to Hugo —2,353 posts, full URL parity— the theme we needed did not exist: none of the public Hugo themes solved what that archive required.

So we wrote it. And once written, we split it off from the blog: **hugo-theme-pocallum** is that theme, under the MIT licence, with none of the original blog's content or branding.

**Repository:** [github.com/112books/hugo-theme-pocallum](https://github.com/112books/hugo-theme-pocallum) (MIT)

---

## What we had to solve

A photography blog with sixteen years of history is not just any blog:

- **Posts are a chronology, not a wall.** 2,353 posts call for an archive you can walk through by year and month, not a page full of «older posts».
- **Every photo has a camera and a lens.** That is a proper taxonomy, with a page for each piece of gear, not a cloud of tags.
- **Images are heavy.** You need WebP, declared dimensions, lazy loading and thumbnails that don't drag a phone down.
- **People arrive from search engines and from social networks.** You need Open Graph, JSON-LD, canonical, sitemap and `llms.txt` for AI crawlers.
- **The theme cannot depend on anything external.** No CDN, no Google Fonts, no service that can go away.

---

## What the theme does

- **Home page** with a chronological mosaic of the last eight posts and animated counters (posts, words, cameras, tags).
- **Archive** — a «time tunnel» by year and month at `/arxiu/`.
- **First-class taxonomies**: categories as cameras and lenses (index at `/categories/`, a page per device at `/category/<slug>/`) and tags at `/tags/`.
- **Search** with [Pagefind](https://pagefind.app) at `/cerca/`: a static index, no server and no third-party services.
- **Post page** with a hero image, a strip of thumbnails from the other posts, a **lightbox**, an album link and Vimeo or YouTube videos embedded by merely pasting the URL.
- **Centralised SEO** in a single partial: title, description, robots, canonical, Open Graph, Twitter Cards and JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`, `Organization`, `Person`, `CollectionPage`, `ItemList`).
- **`llms.txt` and `llms-full.txt`**, RSS at `/feed.xml`, a `robots.txt` that names the AI agents, `sitemap.xml` and a **404** page with the last three posts.
- **giscus comments** and **GoatCounter analytics**, both optional (leave them empty and they don't appear), plus templates for your own statistics dashboard.
- **Accessibility**: skip link, ARIA, visible focus, `prefers-reduced-motion`.

---

## Screenshots

{{< gallery "hugo-theme-pocallum-02.png" "hugo-theme-pocallum-03.png" "hugo-theme-pocallum-04.png" >}}
*A post with its lightbox, the year-and-month archive and the cameras and lenses page, on the theme's example site.*

---

## The brand stays out of the templates

The theme comes from our own house, and you can tell from the work: the blog's name is not written anywhere in the templates. Everything that is branding is a parameter in `[params]`:

```toml
[params]
  brand        = "El meu blog"
  brandDomain  = "el-meu-blog.cat"
  tagline      = "Fotografia i viatges"
  heroEyebrow  = "Fotografia i viatges des del 2026"
  authorShort  = "Nom"
  contactEmail = "hola@el-meu-blog.cat"
```

There are about twenty of them: header, footer, 404, home page, SEO descriptions, `llms.txt`, contact, the «about» page and the archive pages. The brand lives in one partial (`partials/brand.html`) and nowhere else.

That is why the repository ships an **example site** with three posts, legal pages, sample images and a complete configuration: it lets you see the theme running before touching it and copy its settings.

---

## How to use it

```bash
# inside your Hugo site
git submodule add https://github.com/112books/hugo-theme-pocallum.git themes/hugo-theme-pocallum
```

```toml
theme  = "hugo-theme-pocallum"
locale = "ca"
```

And to see the example site:

```bash
hugo server -D -s exampleSite --themesDir ../..
```

To publish with search:

```bash
hugo --minify && npx --yes pagefind@1.5.2 --site public
```

Requirements: **Hugo extended ≥ 0.158** (tested on 0.164 and 0.168) and Pagefind, which runs after the build.

---

## What is not there

We say it before you find out yourself:

- **Catalan only.** The template strings are in Catalan, as are the date and number formats; there is no translation catalogue.
- **One language per site.** It is not built for a bilingual site with duplicated content.
- **Comments and analytics are external.** giscus and GoatCounter are services you switch on if you want them; the theme ships no alternative.
- **No content manager.** The Pocallum blog publishes with Sveltia CMS, but that belongs to the blog, not to the theme.
- **No dark mode.** The design is a single skin.

---

## State of play, no make-up

**Done:**

- Public repository under the **MIT licence**, recognised by GitHub; the scope (what it covers and what it does not) is in `NOTICE.md`.
- An `exampleSite` with three posts, sample images and every page, which builds with **no warnings** on Hugo 0.168.
- **Self-hosted fonts** shipping with their own licences: Inter, Syne and IBM Plex Sans Condensed (SIL OFL 1.1) and ChicagoFLF (public domain).
- **In production** at [blog.pocallum.cat](https://blog.pocallum.cat): 2,353 posts, 5,702 sitemap URLs, no external dependencies.
- Parameterised brand, with no trace of the original blog in the templates or in the theme's images.

**Still to do:**

- The blog uses a copy of the theme in `themes/blog/` instead of a submodule: the two copies have to be kept in sync by hand.
- A translation catalogue for the template strings.

---

## Built with

- **Hugo** (extended) 0.158 or later
- **Pagefind** for search (`npx pagefind --site public`)
- **giscus** and **GoatCounter**, optional
- No third-party JavaScript and no CDN: the CSS, the JS and the fonts live inside the theme

---

## The code is yours

If you have a photography blog with an archive, you can skip the work we did. The theme is yours under the MIT licence: use it, modify it, publish it, commercially too, with one condition — keep the licence text.

And if you want the theme but would rather not touch it, or you need a site like this for your project, that is the kind of thing we do at LinuxBCN.
