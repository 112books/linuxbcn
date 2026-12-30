---
llicencia: "GPL-2.0"
title: "LinuxBCN Analytics for GoatCounter"
seo_title: "Analytics for GoatCounter: WordPress plugin | LinuxBCN"
slug: "LinuxBCN-Analytics-for-GoatCounter"
weight: 3
year: 2026
date: 2026-07-13
client: "LinuxBCN"
sector: "tools"
description: "Open-source WordPress plugin for GoatCounter: cookieless analytics, Google Analytics history import and year-by-year reports."
lastmod: "2026-12-13"
draft: false
serveis: ["tema-wordpress", "cas-propi"]
tags: ["WordPress", "FreeSoftware"]
web: "https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/"
repo: "https://github.com/112books/goatcounter-wp"
image: "goatcounter-wp-temporal.png"
---

## The problem with Google Analytics

Most websites use Google Analytics. It's free, powerful, and has been the standard for years. But it has a hidden cost: it requires a cookie consent banner, it sends data to Google's servers, and it puts your traffic data in the hands of an advertising platform.

For many projects — blogs, artist websites, independent publishers, small businesses — Google Analytics is overkill. What they need is to know how many visits they're getting, which pages perform best, and where visitors come from. Nothing more.

**GoatCounter** solves exactly that. No cookies. No personal data. No GDPR consent banner required.

---

## A plugin, not a manual integration

GoatCounter already offers a simple integration path: a single JavaScript snippet in the `<head>` or `<footer>`. But for WordPress, we wanted something better:

- The script injected automatically, no code editing needed
- Stats visible **directly in the WordPress admin**, no extra tabs
- Available in **Catalan** (and English)

We built the plugin from scratch.

---

## Three tabs and a year selector

The stats dashboard is organised in three views. The screenshots come from the **real favb.cat case** (the migration is explained further down):

![Temporal tab with favb.cat data — year selector (2023–2026), monthly chart, summary metrics and day-of-week distribution](goatcounter-wp-temporal.png)

**Temporal** — The main view. Shows visits over time with an SVG bar chart, a summary of key metrics (total visits, page views, countries, top browser), and a day-of-week distribution with percentage and visit count.

![Pages tab with favb.cat's most visited sections and the date range of the selected year](goatcounter-wp-pages.png)

**Pages** — Most visited pages and sections with the WordPress page title (not just the URL), percentage, and a direct link.

![Devices tab — browsers, operating systems and countries with percentage bars](goatcounter-wp-devices.png)

**Devices** — Browsers, operating systems and countries, all with visual percentage bars.

The period selector is a five-option navigation bar: today, 7 days, 30 days, quarter (90 days) and year (365 days). The active tab is remembered across page reloads using localStorage.

And since **v1.3.1**, above the chart there is a **year selector**: only years with visits are listed (2023, 2024, 2025, 2026…) and, once you pick one, the monthly chart, the heading and the date range follow that calendar year. That is what makes it possible to close an **annual report** with real data, or compare one year with another without exporting anything.

---

## A real case: favb.cat

The Barcelona Federation of Neighbourhood Associations (FAVB) had years of history in Google Analytics and wanted out without losing the past. The whole switch:

1. **Export** the Google Analytics 4 history from Looker Studio as a CSV.
2. **Import it** into the plugin, under *Analytics → Import*: past visits reach GoatCounter with their original date, in batches, with a progress bar and no terminal. If you close the tab, it resumes where it was.
3. **Cut the cord**: out goes the Google script. From that moment on, no cookies and no data to Google.

The screenshots above are favb.cat's: whole years of history inside the site's own WordPress dashboard.

The import is approximate by design: daily visits per page are kept, but hours, browsers and countries for those years are not. It's explained in the [migration guide](https://github.com/112books/goatcounter-wp/blob/main/docs/migrating-from-google-analytics.md).

---

## The chart

The bar chart is SVG generated directly in PHP. It adapts its granularity automatically to the selected period:

- **Today**: bars per hour
- **7 days**: bars per day
- **30 days** and **quarter**: bars per week
- **Year** or any calendar year from the selector: bars per month

Brand red gradient fill, horizontal grid lines with values, and date labels adapted in Catalan (Mon–Sun for weekly periods).

---

## No cookies. No banner.

GoatCounter does not use cookies. It does not collect IP addresses or any personal data. Therefore, **no GDPR consent banner is required**.

Data stays on GoatCounter's servers (or your own if you self-host). Nothing goes to Google, Meta, or any advertising platform. At favb.cat it translated into something very concrete: the site no longer loads any Google script and needs no banner at all.

---

## Setup in three steps

![Settings page — site code and API token fields](goatcounter-wp-config.png)

1. Create a free account at [goatcounter.com](https://www.goatcounter.com). Confirm your email (check spam — the confirmation email often lands there). **The API token section only appears after your email is confirmed.**
2. In **Analytics → Settings** in your WordPress admin, enter your site code (the subdomain of your GoatCounter dashboard URL) and your API token.
3. Done. The tracking script is injected automatically in the footer.

---

## Latest update: v1.4.1

- **v1.4.1 — Settings page notice**: a reminder for users to keep a copy of their site code and API token in a safe place. If they are lost (for instance after reinstalling the plugin), the API token needs to be regenerated at GoatCounter.
- **v1.4.0 — full internationalisation**: every UI string now goes through WordPress's translation API. The plugin can be translated from [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/linuxbcn-analytics-for-goatcounter/). The Catalan translation (143 strings) ships bundled with the package.
- **v1.3.2**: if the API query fails, the year filter no longer gets stuck on a single year.
- **v1.3.1 — calendar-year filter**: 2023, 2024, 2025, 2026… Only years with visits are listed, and the chart, heading and date range follow the selected year.
- **v1.3.0 — Google Analytics import**: new *Analytics → Import* screen to upload the Looker Studio CSV and send the history to GoatCounter through the API, keeping the original dates, in batches of 250 visits, with a progress bar and resume if the tab is closed. Automatic column detection in Catalan, Spanish and English.

The new version is already in the WordPress.org directory and it arrives as an **automatic update** in the WordPress dashboard, like any other plugin in the catalogue: no ZIP to download and no files to touch.

## Open source · Approved by WordPress.org

{{< img src="icon-linuxbcn-analytics.png" alt="LinuxBCN Analytics for GoatCounter plugin icon" class="plugin-icon" >}}

The plugin is **GPL-2.0**, approved and published by [linuxbcn](https://profiles.wordpress.org/linuxbcn/) in the official WordPress.org plugin directory:

→ [wordpress.org/plugins/linuxbcn-analytics-for-goatcounter](https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/)

You can install it directly from your WordPress dashboard: **Plugins → Add New** → search for "LinuxBCN Analytics".

The full source code is also available on GitHub:

→ [github.com/112books/goatcounter-wp](https://github.com/112books/goatcounter-wp)

---

## Technology

PHP · WordPress Plugin API · GoatCounter API v0 · CSV import (Looker Studio) · SVG · CSS Grid · JavaScript · localStorage · GitHub Actions

---

→ [wordpress.org/plugins/linuxbcn-analytics-for-goatcounter](https://wordpress.org/plugins/linuxbcn-analytics-for-goatcounter/)
→ [github.com/112books/goatcounter-wp](https://github.com/112books/goatcounter-wp)
→ [Guide: migrating from Google Analytics](https://github.com/112books/goatcounter-wp/blob/main/docs/migrating-from-google-analytics.md)
→ [112books.eu website — related project](/en/projectes/112books-theme/)
