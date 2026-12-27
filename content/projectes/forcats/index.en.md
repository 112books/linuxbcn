---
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
web: "https://forcats.linuxbcn.com/"
---

## Why Forçats

When we develop film in the darkroom we always reach for the same source: Digital Truth's *Massive Dev Chart*. It is an excellent reference, but it is **paid** and, above all, it **does not let you save your own recipes**: you cannot note what you tried, with what result, or what you would change next time.

Forçats starts there. It does not try to replace the generic catalogue —generic combinations are already on Massive Dev— but to give us **our own archive of every development and push we have done**, what we have really tried and tested, at hand while we are in the lab.

## The notebook, with your results

Each record keeps film, developer, dilution, shooting ISO and development ISO, time, temperature, agitation and notes, plus the recipe's status (tested or pending). The developers and dilutions you use are added to the suggestions automatically: Rodinal, HC-110, 510pyro… or any other.

- **Stops pushed.** The app works out how many stops each combination was pushed (or pulled) from the shooting ISO and the development ISO, in thirds of a stop: 400 to 1600 is **+2**, 125 to 400 is **+1⅔**.
- **Result notes.** Inside each record you can keep adding dated comments describing what you got: density, contrast, grain, hard or soft light, what you would cut or extend. Each development keeps its own history.

## Develop with a timer and sounds

Pick a record and press **Revelar** (develop). The app walks you through the 6-step chain: develop, stop, fix, wash, wetting agent and dry. During development there is a tick every second in the first minute; after that, only in the first 10 seconds of each minute, with a soft warning 5 seconds earlier. A signal at every change of step. The interface is **black and red only**, like a safelight, and the screen stays on.

## Your recipes on iPad, iPhone and computer

Records are stored in **your own private GitHub repo**. Every time the app opens it checks for changes; if there are none, it uses the local copy, so it **also works offline** in the darkroom. The repo is also your backup: lose your phone and you lose nothing. Without GitHub it works on a single device with export and import.

## Free software, no server

Just static files (MIT licence): no account, no ads, no analytics, no server to maintain. The app ships **empty**: everyone adds their own combinations and keeps them in their own private repo.

Try it here: https://forcats.linuxbcn.com/
