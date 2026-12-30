---
llicencia: "MIT"
title: "Forçats"
seo_title: "Forçats: a darkroom notebook for film development with timer and sounds | LinuxBCN"
slug: "forcats"
weight: 5
year: 2026
date: 2026-12-27
client: "own project"
sector: "photography"
description: "A darkroom notebook for film development and pushes: keep your tested combinations, work out stops pushed, note your results and develop with a timer and sounds. Free software, no server."
lastmod: "2026-12-27"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
tags: ["WebApp", "FreeSoftware"]
web: "https://forcats.linuxbcn.com/"
repo: "https://github.com/112books/forcats"
image: "forcats-logo.png"
image_style: "icon"
card_image_contain: true
---

## Why Forçats

When we develop film in the darkroom, the starting point is usually Digital Truth's [Massive Dev Chart](https://www.digitaltruth.com/devchart.php). It is a very rich source of information: it lets you start developing almost any film with almost any developer. There is the web version, with its unmistakable yellowish background, and a very good paid app. But neither is designed to **keep our own recipes**: what we tried, with what result, and what we would change next time.

Forçats does not try to replace it but to **complement it**. You start from the Massive Dev Chart data and here you note down, neatly, your own formulas and experiments so they are not lost.

For examples of pushes, from the mildest to the most extreme, we especially recommend [FilmDev](https://filmdev.org/recipe/search?search=lomography), a recipe database shared by its own users.

It is also always advisable to check the **official page of each manufacturer** (of the film and of the developer): that is where you will find their reference data and the recommendations they have tested themselves.

## The notebook, with your results

Each record keeps film, developer, dilution, nominal ISO and development ISO, time, temperature, agitation and notes, plus the recipe's status (tested or pending). The developers and dilutions you use are added to the suggestions automatically: Rodinal, HC-110, 510pyro… or any other.

- **Stops pushed.** The app works out how many stops each combination was pushed (or pulled) from the film's **nominal ISO** (box speed) to the development ISO, in thirds of a stop: a 400 film developed at 1600 is **+2**; a 125 film developed at 400 is **+1⅔**. By default the development ISO equals the nominal one, that is, no push.
- **Result notes.** Inside each record you can keep adding dated comments describing what you got: density, contrast, grain, hard or soft light, what you would cut or extend. Each development keeps its own history.

## Develop with a timer and sounds

Pick a record and press **Revelar** (develop). The app walks you through the 6-step chain: develop, stop, fix, wash, wetting agent and dry. During development there is a tick every second in the first minute; after that, only in the first 10 seconds of each minute, with a soft warning 5 seconds earlier. A signal at every change of step. The interface is **black and red only**, like a safelight, and the screen stays on.

## Your recipes on tablet, smartphone and computer

Records are stored in **your own private GitHub repo**. Every time the app opens it checks for changes; if there are none, it uses the local copy, so it **also works offline** in the darkroom. The repo is also your backup: lose your phone and you lose nothing. Without GitHub it works on a single device with export and import.

### Creating the token, step by step

1. **Create a repo for the recipes**: on GitHub, *New repository*, give it a name (for example `forcats-dades`), mark it **Private** and create it empty. No file is needed: the app will create `forcats.json` there the first time you save a record.
2. **Create the token**: *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*.
   - *Token name*: `forcats`
   - *Expiration*: whatever you like (a year, for instance; you will repeat this step when it expires)
   - *Repository access*: **Only select repositories** → the recipes repo
   - *Repository permissions* → **Contents: Read and write** (the rest stays at its default)
3. **Copy the token** (`github_pat_…`): it is shown only once.
4. **Paste it into the app**: press **Connexió** (connection), fill in **Propietari de GitHub** (your GitHub username), **Repo privat** (the name of the data repo) and **Token**, then press **Desa i sincronitza** (save and sync).
5. **Other devices**: in the same panel, **Mostra el QR per a un altre aparell** (show a QR code for another device) gives a QR code with the settings; scan it with the other device's camera and accept. The QR code contains the token: do not share it or take screenshots of it.

If you see **«GitHub no accepta el token»** (GitHub rejects the token), it has expired or was mistyped; if you see **«No trobo el repo…»** (repo not found), check the repo name and the token permissions. The same manual, in more detail, is in the [repository README](https://github.com/112books/forcats).

## On your phone, tablet and desktop

The same app on any screen: the timer running on the phone, a record with its stops pushed and comments on the tablet, and the list of developments on the desktop. The screenshots use sample data.

{{< gallery "forcats-mobil-revelat.png" "forcats-tauleta-fitxa.png" "forcats-escriptori-llista.png" >}}

## Free software, no server

Just static files (MIT licence): no account, no ads, no analytics, no server to maintain. The app ships **empty**: everyone adds their own combinations and keeps them in their own private repo.

The source code is open: [Forçats repository on GitHub](https://github.com/112books/forcats).

## How to get it

- **Use it right now:** open https://forcats.linuxbcn.com/ in any browser. No account, no sign-up.
- **On a phone or tablet:** to keep it on the home screen and have it work offline, open it in the browser and choose *Add to Home Screen* (iOS: the Share button → *Add to Home Screen*; Android: menu → *Install app*).
- **Install it on your own server:** it is free software (MIT licence) and just static files: clone the [repository](https://github.com/112books/forcats) (or take `index.html`, `estil.css`, `manifest.json`, `sw.js`, `js/` and `icones/`) and put them anywhere (a web server, GitHub Pages, a subfolder of your site…). There is also `eines/publica.sh`, which pushes them over `rsync` to an SSH server.
