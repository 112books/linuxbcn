---
llicencia: "MIT"
title: "Set Me Free — Allibera'm!"
seo_title: "Set Me Free: allibera la memòria RAM del Mac des de la barra de menús | LinuxBCN"
slug: "setmefree"
weight: 5
year: 2026
date: 2026-12-04
client: "LinuxBCN"
sector: "MacOSX Apps"
description: "App lliure per a macOS: mostra la pressió de memòria, diu qui gasta més RAM i permet tancar programes o purgar memòria. S'instal·la amb Homebrew."
image: "setmefree-icona.png"
lastmod: "2026-12-12"
draft: false
serveis: ["macos-app", "cas-propi", "productivitat"]
etiquetes: ["App Mac", "ProgramariLliure"]
repo: "https://github.com/112books/set-me-free"
---

## El problema

Un MacBook M1 amb 8 GB de RAM va bé fins que deixa d'anar bé. Amb unes quantes pestanyes del navegador obertes, el correu, la música i un parell d'eines de desenvolupament, el Mac comença a anar lent: les finestres tarden a respondre i el ventall de colors apareix massa sovint.

La solució habitual era obrir Cleaner One i esperar que acabés una anàlisi completa del sistema, només per poder alliberar la memòria. Massa estona per a una cosa que s'hauria de fer amb un sol clic.

## Què és Set Me Free

**Set Me Free** és una petita app que viu a la barra de menús superior del Mac. La icona és un xip amb ales, i al costat hi ha el percentatge de memòria que fas servir.

![La icona de Set Me Free a la barra de menús, en taronja perquè la memòria està sota pressió](setmefree-barra.png)

En fer-hi clic, s'obre un panell amb:

- **La pressió de memòria** (normal, avís o crítica). És l'indicador que importa de debò. La icona també canvia de color: es veu normal quan tot va bé, taronja quan hi ha avís i vermella quan la situació és crítica.
- **El desglossament de la RAM:** memòria de les apps, wired, comprimida, memòria cau i swap, amb els mateixos números que el Monitor d'Activitat.
- **Qui consumeix més:** els vuit programes que gasten més memòria. Agrupa els processos auxiliars, de manera que totes les pestanyes del navegador surten en una sola línia.
- **Un botó per tancar** cada programa, directament des del panell.
- **Un botó per purgar** la memòria, que s'executa a l'instant, sense haver d'esperar cap anàlisi.
- **Avisos** quan la memòria entra en pressió, i l'opció que l'app s'obri sola en iniciar sessió.

Els processos sense finestra també surten amb un nom entenedor: en lloc d'un "node" genèric, veieu quina eina és (per exemple, `node · @deepseek-ai/dsh`). Així sabeu de seguida que teniu una sessió oberta a la terminal des de fa dies.

![El panell de Set Me Free amb la pressió, l'ús de memòria i els programes que més consumeixen](setmefree-panell.png)

## Per què no és un "netejador" més

Mentre la fèiem, vam aprendre una cosa important: **a macOS, veure la RAM plena és normal.** El sistema aprofita la memòria que sobra per guardar fitxers en memòria cau, i la torna de seguida quan un programa la necessita. El que fa anar lent el Mac és la **pressió de memòria**, que arriba quan els programes necessiten més RAM de la que hi ha i el sistema ha de comprimir dades i fer servir el disc (swap).

Per això Set Me Free fa dues coses:

1. **Purgar** (`purge`, l'eina d'Apple) buida la memòria cau de fitxers. Ajuda en els moments justos, i és el mateix que fan, en essència, els netejadors comercials.
2. **Mostrar qui gasta** és la solució de veritat. Sovint descobriu que teniu tres sessions d'una eina obertes des de fa una setmana, o que la Música, que no esteu escoltant, ocupa 1 GB. Tancar-les allibera molta més memòria que qualsevol purga.

## Segura per disseny

La condició principal era que **no es pogués perdre mai cap feina**:

- Tancar un programa des del panell és exactament el mateix que fer Cmd+Q, i sempre demana confirmació. Si hi ha documents sense desar, el programa us preguntarà si els voleu desar, com sempre.
- No força mai el tancament de res i no permet tocar processos del sistema.
- La purga només buida la memòria cau, que es pot tornar a llegir del disc.
- No envia dades enlloc i no depèn de cap servei extern.

## Com obtenir-la i instal·lar-la

El codi és lliure (llicència MIT) i és a GitHub: **[github.com/112books/set-me-free](https://github.com/112books/set-me-free)**.

**La manera més fàcil — Homebrew:** l'app és **instal·lable amb Homebrew des del nostre tap** ([112books/homebrew-tap](https://github.com/112books/homebrew-tap)), amb una sola ordre:

```bash
brew install --cask 112books/tap/set-me-free
```

Homebrew us preguntarà si voleu confiar en aquesta cask (respondre «y»): des de la versió 6, les casks de taps de tercers no es carreguen sense permís explícit. Només autoritzeu aquesta cask, no la resta del tap.

I per actualitzar-la quan surti una versió nova:

```bash
brew upgrade --cask set-me-free
```

El **nom complet** és important: `brew install --cask set-me-free` tot sol no la troba, perquè no és al catàleg central de Homebrew. Si preferiu separar els passos (o ja teniu el tap), l'equivalent és `brew tap 112books/tap`, `brew trust --cask 112books/tap/set-me-free` i `brew install --cask set-me-free`. El tap s'actualitza poques hores després de cada versió.

Funciona a **macOS 14 o posterior amb Apple Silicon**; el binari publicat és arm64.

**Si prefereixes no fer servir Homebrew:** descarrega la darrera versió (`SetMeFree-0.2.2.zip` o posterior) de la [pàgina de versions](https://github.com/112books/set-me-free/releases/latest), descomprimeix-la i mou `SetMeFree.app` a la carpeta Aplicacions. No facis servir el vell `SetMeFree-0.2.1.zip`: té un defecte d'empaquetat (fitxers AppleDouble) i en Apple Silicon pot no arrencar.

**Des del codi:** si aneu amb un Mac Intel o voleu tocar el codi, compileu-la vosaltres. Necessiteu macOS 14 o posterior i les eines de línia d'ordres d'Apple (`xcode-select --install`); no cal Xcode.

```bash
git clone https://github.com/112books/set-me-free.git set-me-free
cd set-me-free
./scripts/bundle.sh
cp -R build/SetMeFree.app /Applications/
open /Applications/SetMeFree.app
```

La icona apareixerà a la barra de menús. L'app està signada *ad hoc*, sense certificat d'Apple, així que macOS la bloqueja el primer cop que s'obre. Es resol un sol cop:

```bash
xattr -dr com.apple.quarantine /Applications/SetMeFree.app
```

o bé amb **Configuració del Sistema → Privadesa i seguretat → Obrir igualment**.

**Opcional:** per defecte, cada purga demana la contrasenya o Touch ID. Si voleu purgar sense que us la demani, executeu `./scripts/install-sudoers.sh`. Aquest script crea una regla que només permet executar `purge`.

## Com desinstal·lar-la

Si l'has instal·lada amb Homebrew:

```bash
brew uninstall --zap --cask set-me-free
```

(`--zap` esborra també les preferències.) Homebrew revoca la confiança de la cask en desinstal·lar-la; si hi tornes sovint, el còmode és confiar en tot el tap un sol cop: `brew trust --tap 112books/tap`.

Si l'has compilada des del codi:

```bash
./scripts/uninstall.sh
```

O bé a mà: cliqueu la icona, trieu **Surt** i esborreu `/Applications/SetMeFree.app`. Si havíeu instal·lat la regla opcional, esborreu-la amb `sudo rm /etc/sudoers.d/setmefree`. L'app no deixa cap altre fitxer al sistema.

## Com l'hem feta

Està escrita en Swift i SwiftUI, sense cap dependència externa. Llegeix la memòria directament amb les funcions del sistema (`host_statistics64`, `proc_pid_rusage`), que són les mateixes que fa servir el Monitor d'Activitat. Hem fet servir com a referència el projecte lliure [Stats](https://github.com/exelban/stats). La icona està dibuixada amb codi, i per això es veu nítida a qualsevol mida.
