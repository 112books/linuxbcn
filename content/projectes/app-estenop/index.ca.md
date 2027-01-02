---
llicencia: "pro"
title: "Estenop — Calculadora pinhole"
seo_title: "Estenop: calculadora d'exposició pinhole | LinuxBCN"
slug: "app-estenop"
weight: 3
year: 2026
date: 2026-04-25
client: "LinuxBCN"
sector: "fotografia"
description: "Estenop — calculadora d'exposició per a càmeres estenopeiques (pinhole): càlcul i reciprocitat per a més de 20 emulsions. En desenvolupament."
lastmod: "2026-06-24"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
etiquetes: ["WebApp"]
web: "https://estenop.linuxbcn.com/"
image: "estenop.png"
---

## La física, resolta al vostre telèfon

La càmera estenopeica no té lent. Té un forat. I aquest forat dicta tot: la llum que entra, el temps que cal, la llum que queda gravada a la pel·lícula.

El problema és que la física de la pinhole no perdona els errors de càlcul. Un diafragma efectiu de f/128 o f/180, combinat amb la reciprocitat de cada emulsió, dona números que no és fàcil fer de cap. Fins ara.

**Estenop V2** converteix el vostre mòbil en el fotòmetre que necessitàveu: llegeix la llum ambient directament des de la càmera, seleccioneu el vostre diafragma i la vostra pel·lícula, i obteniu el temps d'exposició corregit —reciprocitat inclosa— en qüestió de segons.

Sense taules i sense calculadora.

(La V2 corregeix un error important a la fórmula d'exposició i afegeix detecció d'EV per anàlisi de soroll del fotograma, que fa que funcioni a tots els navegadors, inclòs Safari a iOS.)

Proveu la versió actual: [estenop.linuxbcn.com](https://estenop.linuxbcn.com/)

## Estat actual: encara no és al 100 %

Estenop calcula i funciona, però **no és plenament funcional** i no el considerem acabat.

El límit és tècnic i és important: és una **aplicació web**, no una aplicació nativa, i el navegador **no dona accés a tota la informació de la càmera del telèfon**. Sense aquestes dades, la mesura de llum no pot ser fiable en tots els dispositius ni en totes les condicions.

Per això hem decidit **replantejar el programa de zero** en lloc d'anar-hi afegint pedaços. Quan hi hagi una versió que puguem recomanar sense matisos, ho direm aquí. Mentrestant, el que hi ha és una versió de treball que us pot orientar, però no per a confiar-hi una fotografia irrepetible.

---

## Com funciona

1. **Apunteu la càmera del mòbil** a l'escena que voleu fotografiar
2. **Seleccioneu el diafragma** de la vostra càmera estenopeica (f/64, f/128, f/180…)
3. **Trieu la pel·lícula** que teniu carregada — HP5, T-Max, FP4, Pan F, Fomapan i més de 20 emulsions amb les seves corbes de reciprocitat reals
4. **El temps apareix a la pantalla** — i el temporitzador integrat compta per vosaltres fins que podeu tancar el tap

Tot queda al vostre dispositiu. Sense connexió a internet. Sense comptes. Sense dades que surtin del telèfon.

---

## Versions

**Versió gratuïta**
Inclou el càlcul d'exposició complet, la correcció de reciprocitat per a les emulsions més populars i el temporitzador integrat. Suficient per a la majoria de situacions.

**Versió Pro — 10 € (IVA inclòs), pagament únic**
Per als qui volen anar més lluny: mode spot per mesurar zones concretes, biblioteca personal de càmeres i diafragmes, historial d'exposicions i accés prioritari a noves emulsions. Sense subscripció. Sense renovacions. Un cop, per sempre.

És programari artesanal. Si us és útil, el Pro és la manera de dir-ho i de garantir que continuï creixent.

→ [estenop.linuxbcn.com](https://estenop.linuxbcn.com/)
