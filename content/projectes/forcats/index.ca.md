---
llicencia: "MIT"
title: "Forçats"
seo_title: "Forçats: quadern de revelats de negatiu amb cronòmetre i sons | LinuxBCN"
slug: "forcats"
weight: 5
year: 2026
date: 2026-12-27
client: "projecte propi"
sector: "fotografia"
description: "Quadern de revelats i forçats de negatiu per a la cambra fosca: deseu les vostres combinacions provades, calculeu els passos forçats, apunteu els resultats i reveleu amb cronòmetre i sons. Programari lliure, sense servidor."
lastmod: "2026-12-27"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
etiquetes: ["WebApp", "ProgramariLliure"]
web: "https://forcats.linuxbcn.com/"
repo: "https://github.com/112books/forcats"
image: "forcats-logo.png"
image_style: "icon"
card_image_contain: true
---

## Per què Forçats

Quan revelem negatius a la cambra fosca, el punt de partida sol ser el [Massive Dev Chart de Digital Truth](https://www.digitaltruth.com/devchart.php). És una font molt rica en informació: permet començar a revelar quasi qualsevol pel·lícula amb quasi qualsevol revelador. Hi ha la versió web, amb el seu inconfusible fons groguenc, i una aplicació de pagament que és molt bona. Però cap de les dues està pensada per **desar les nostres pròpies receptes**: què hem provat, amb quin resultat i què canviaríem la propera vegada.

Forçats no pretén substituir-la, sinó **complementar-la**. Partiu de les dades del Massive Dev Chart i aquí hi anoteu ben ordenades les vostres pròpies fórmules i experimentacions, perquè no es perdin.

Per veure exemples de forçats, des dels més moderats fins als més extrems, us recomanem especialment [FilmDev](https://filmdev.org/recipe/search?search=lomography), una base de receptes que comparteixen els mateixos usuaris.

I sempre és recomanable documentar-se també a la **pàgina oficial de cada fabricant** (de la pel·lícula i del revelador): hi trobaràs les dades de referència i les recomanacions que ells mateixos han provat.

## El quadern, amb els vostres resultats

Cada fitxa desa pel·lícula, revelador, dilució, ISO nominal i ISO a revelar, temps, temperatura, agitació i notes, amb l'estat de la recepta (provada o pendent). Els reveladors i les dilucions que feu servir s'afegeixen sols als suggeriments: Rodinal, HC-110, 510pyro… o qualsevol altre.

- **Passos forçats.** L'app calcula quants passos has forçat (o estirat) cada combinació de l'**ISO nominal** de la pel·lícula (el de la caixa) a l'ISO a revelar, en tercs de pas: una pel·lícula de 400 revelada a 1600 és **+2**; una de 125 revelada a 400 és **+1⅔**. Per defecte l'ISO a revelar surt igual que el nominal, és a dir, sense forçar.
- **Comentaris de resultats.** Dins de cada fitxa podeu anar afegint comentaris amb data per descriure el que heu obtingut: densitat, contrast, gra, llum dura o suau, què rebaixaríeu o allargaríeu. Així cada revelat queda amb la seva història.

## Revela amb cronòmetre i sons

Trieu una fitxa i premeu **Revelar**. L'app us guia per la cadena de 6 passos: revelat, stop, fixat, rentat, humectant i assecat. Durant el revelat, un tic cada segon el primer minut; després només els 10 primers segons de cada minut, amb un avís suau 5 segons abans. Un senyal a cada canvi de pas. La interfície és **només negre i vermell**, com la llum de seguretat, amb la pantalla sempre encesa.

## Les vostres receptes a la tauleta, el telèfon intel·ligent i l'ordinador

Les fitxes es guarden en un **repo privat de GitHub vostre**. Cada vegada que s'obre l'app comprova si hi ha novetats; si no n'hi ha, fa servir la còpia local, de manera que **també funciona sense internet** a la cambra fosca. El repo és també la vostra còpia de seguretat: si perdeu el telèfon, no perdeu els revelats. Sense GitHub, funciona en un sol aparell amb exportar i importar.

### Crear el token, pas a pas

1. **Crea un repo per a les receptes**: a GitHub, *New repository*, posa-li un nom (per exemple `forcats-dades`), marca **Private** i crea'l buit. No hi cal cap fitxer: l'app hi farà el `forcats.json` la primera vegada que desis una fitxa.
2. **Crea el token**: *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*.
   - *Token name*: `forcats`
   - *Expiration*: la que vulguis (un any, per exemple; quan caduqui cal repetir el pas)
   - *Repository access*: **Only select repositories** → el repo de les receptes
   - *Repository permissions* → **Contents: Read and write** (la resta queda per defecte)
3. **Copia el token** (`github_pat_…`): només es mostra una vegada.
4. **Enganxeu-lo a l'app**: premeu **Connexió**, ompliu **Propietari de GitHub** (el vostre usuari), **Repo privat** (el nom del repo de dades) i **Token**, i premeu **Desa i sincronitza**.
5. **Altres aparells**: al mateix panell, **Mostra el QR per a un altre aparell** dona un QR amb la configuració; escaneja'l amb la càmera de l'altre aparell i accepta. El QR conté el token: no el comparteixis ni en facis captures.

Si surt **«GitHub no accepta el token»**, el token ha caducat o està mal copiat; si surt **«No trobo el repo…»**, revisa el nom del repo i els permisos del token. El mateix manual, amb més detall, és al [README del repositori](https://github.com/112books/forcats).

## Al mòbil, a la tauleta i a l'escriptori

Mateixa app a qualsevol pantalla: el cronòmetre en marxa al mòbil, una fitxa amb els passos forçats i els comentaris a la tauleta, i la llista de revelats a l'escriptori. Les captures porten dades d'exemple.

{{< gallery "forcats-mobil-revelat.png" "forcats-tauleta-fitxa.png" "forcats-escriptori-llista.png" >}}

## Programari lliure, sense servidor

Són només fitxers estàtics (llicència MIT): no hi ha compte, ni publicitat, ni analítica, ni cap servidor que mantenir. L'app es lliura **buida**: cadascú hi posa les seves pròpies combinacions i les guarda al seu repo privat.

El codi és obert: [repositori de Forçats a GitHub](https://github.com/112books/forcats).

## Com obtenir-la

- **Fer-la servir ara mateix:** obriu https://forcats.linuxbcn.com/ en qualsevol navegador. No cal compte ni registre.
- **Al mòbil i a la tauleta:** per tenir-la a la pantalla d'inici i que funcioni sense internet, obriu-la al navegador i trieu *Afegeix a la pantalla d'inici* (a iOS: el botó Comparteix → *Afegeix a la pantalla d'inici*; a l'Android: menú → *Instal·la l'aplicació*).
- **Instal·lar-la al vostre servidor:** és programari lliure (llicència MIT) i només són fitxers estàtics: cloneu el [repositori](https://github.com/112books/forcats) (o agafeu `index.html`, `estil.css`, `manifest.json`, `sw.js`, `js/` i `icones/`) i poseu-los on vulgueu (servei web, GitHub Pages, una subcarpeta del vostre web…). També hi ha l'script `eines/publica.sh`, que els puja per `rsync` a un servidor SSH.
