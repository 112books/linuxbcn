---
llicencia: "GPL-3.0"
title: "Favàritx Tallafoc"
seo_title: "Favàritx: tallafoc de DNS i privacitat per a macOS, lliure i en català | LinuxBCN"
slug: "favaritx"
weight: 5
year: 2026
date: 2026-12-04
client: "LinuxBCN"
sector: "MacOSX Apps"
description: "Tallafoc de DNS per a macOS: xifra les consultes (DNS-over-HTTPS), bloqueja 270.000 dominis de publicitat i rastreig i s'instal·la amb Homebrew."
image: "favaritx-logo.png"
image_style: "icon"
card_image_contain: true
lastmod: "2026-12-12"
draft: false
serveis: ["macos-app", "cas-propi"]
etiquetes: ["App Mac", "ProgramariLliure"]
repo: "https://github.com/112books/favaritx"
---

Un projecte obert, en català i sense cap dependència externa, que fa que les consultes DNS del vostre Mac surtin xifrades i que les llistes de publicitat i rastreig facin la feina. Sense App Store, sense subscripció i sense haver d'escriure contrasenyes cada dia.

## Què és

Favàritx és una aplicació de barra de menú per a macOS que s'interposa en el
**DNS** del sistema. Quan una aplicació del Mac vol saber l'adreça d'un domini, la
pregunta passa per Favàritx: ell la xifra, la du al servidor que hagis triat (Quad9,
Mullvad, Cloudflare, AdGuard o un de propi) i, abans de res, mira si aquell domini és
a les llistes de publicitat, rastreig o malware.

Dit d'una manera planera: **és el porter del vostre Mac**. No mira el que porteu a dins
les maletes (això és xifrat i no hi pot entrar), però sí que decideix amb qui podeu
parlar i a qui podeu trucar.

## Per què al DNS i no a les connexions

Un tallafoc tradicional pregunta per cada connexió: "aquest programa pot parlar amb
aquesta adreça?". Per fer-ho a macOS cal una *Network Extension*, que és un permís
especial d'Apple i una via de pagament. Favàritx no hi entra: treballa una mica abans,
en el moment en què el Mac pregunta "on és aquest domini?".

Això té una conseqüència bona i una de dolenta:

- **Bo**: no necessita permisos especials d'Apple, funciona igual en un Mac de fa
  tres anys, i pot filtrar milers de dominis sense gastar ni un recurs del trànsit.
- **Dolent**: no pot bloquejar **per aplicació**. Si voleu que Telegram no surti i
  Safari sí, això no és a l'abast d'aquest disseny. Ho diem clar perquè és la
  pregunta que tothom fa.

## Què fa, en la pràctica

- **Xifra el DNS** (DNS-over-HTTPS) i li diu al sistema que el seu resolutor és
  `127.0.0.1`. El wifi de l'hotel, el bar o el proveïdor deixen de veure quins
  dominis demanes.
- **Filtra per nom, amb 270.000 dominis** de dues llistes conegudes (StevenBlack i
  1Hosts Lite). Si un domini és a la llista, es respon "no existeix" per a tots els
  tipus de registre, no només per a les adreces.
- **Bloqueja el DNS-over-TLS** (port 853) perquè cap app pugui saltar-se el filtre
  amb el seu propi DNS xifrat.
- **Té mode monitor**: apunta què hauria bloquejat i deixa passar, per provar una
  llista nova sense quedar-se sense res.
- **Recorda les vostres decisions**: cada domini permès o bloquejat a mà queda amb data
  i motiu.
- **Opcionalment, un mode estricte** (kill switch): mentre no hi hagi una VPN
  connectada, no surt res. Amb xarxes de seguretat perquè no us deixi el Mac
  incomunicat: es desarma sol si no detecta cap VPN als cinc minuts.
- **Perfils per xarxa**: a una wifi concreta podeu tenir una configuració diferent.

## Requisits

- macOS 14 o superior.
- Permisos d'administrador: el dimoni DNS i les regles de pf són del sistema.
- El binari publicat és **arm64** (Apple Silicon); en un Mac Intel, compileu-lo vosaltres.
- Per compilar: les *Command Line Tools* (`xcode-select --install`). **No cal Xcode sencer.**

És programari lliure (**GPL-3.0**) i no demana cap subscripció. No està signat amb el
certificat de pagament d'Apple, així que no és a l'App Store ni es distribueix com un
`.dmg` de doble clic. S'instal·la amb Homebrew o amb el zip de la release, i en tots dos
casos qui fa la feina és el mateix `install.sh` del projecte: el podeu llegir abans.

## Instal·lació

**La manera més fàcil — Homebrew:**

```bash
brew install --cask 112books/tap/favaritz
```

Dues coses a saber abans de fer-ho servir:

- **Demana la contrasenya.** La cask executa l'`install.sh` del projecte amb permisos
  d'administrador, perquè instal·la un dimoni del sistema, toca `/etc/pf.conf` i apunta
  el DNS del Mac al proxy local.
- **Homebrew preguntarà si voleu confiar en la cask.** Des de Homebrew 6, les casks dels
  taps de tercers no es carreguen sense permís explícit; respondre «y» només autoritza
  aquesta cask, no la resta del tap.

Actualitzar: `brew upgrade --cask favaritz` · Desinstal·lar: `brew uninstall --cask favaritz`

**Amb el zip de la release** (sense Homebrew i sense compilar res): baixa l'última versió
de la [pàgina de versions](https://github.com/112books/favaritx/releases/latest),
descomprimeix-la i executa:

```bash
sudo ./install.sh
```

**Des del codi** (si aneu amb un Mac Intel o voleu tocar el codi):

```bash
git clone https://github.com/112books/favaritx.git
cd favaritx
./build.sh          # compila i empaqueta Favàritx.app
sudo ./install.sh   # dimoni + regles de pf + app a /Applications
```

L'instal·lador fa sis passos i, si alguna cosa surt malament, desfà el que ha tocat:

1. Copia el dimoni a `/usr/local/libexec/favaritx/`.
2. Crea la configuració a `/usr/local/etc/favaritx/` i un token per a l'API local.
3. Insereix els *anchors* de pf a `/etc/pf.conf`, **validant la sintaxi abans
   d'aplicar res**.
4. Instal·la el `LaunchDaemon` que arrenca el dimoni amb el sistema.
5. Activa pf, anotant abans com estava per poder-ho desfer.
6. Copia l'app a `/Applications` i l'obre.

Al final fa la prova que importa: comprova que el **resolutor del sistema** (no només
el proxy) resol noms. Si no, restaura el DNS original i atura el servei en lloc de
deixar-vos sense xarxa.

## Comprovar que funciona

```bash
dig +short example.com            # ha de respondre, passant pel proxy
dig google-analytics.com | grep status:   # ha de dir NXDOMAIN
```

I des de la barra de menú teniu el panell amb l'activitat DNS en directe: cada consulta
amb el domini, el tipus de registre, si ha passat o s'ha bloquejat, i els botons per
permetre o bloquejar amb un clic.

![El panell, amb l'activitat DNS i els comptadors](favaritx-panell.png)

A la barra de menú hi teniu l'accés ràpid: pausar la protecció sense obrir res, veure
quants dominis s'han bloquejat avui, i entrar al panell.

![El menú de la barra de menú](favaritx-menu.png)

## Un detall que ens agrada: la llegenda

Quan surt `A`, `AAAA`, `HTTPS` o `SVCB` al registre, el panell us ho explica: què és
cada tipus de registre i per què importa. Surt de la mateixa taula que fa servir el
motor per escriure el nom, així que la llegenda i el codi no poden divergir.

## Funcions opcionals

**Mode monitor**, per aprendre sense trencar res:

```bash
sudo ./install.sh --set mode=monitor
```

**Desactivar el filtre un moment** (per exemple, perquè una app et molesta):

```bash
sudo ./install.sh --set enabled=false
```

**Provar una altra configuració** sense editar cap fitxer de text:

```bash
sudo ./install.sh --set upstream=mullvad
sudo ./install.sh --set dnsFallback=false   # només el proxy, sense reserva
```

## Desinstal·lar

Si el vas instal·lar amb Homebrew:

```bash
brew uninstall --cask favaritz
```

Si el vas instal·lar amb el zip o des del codi:

```bash
sudo ./uninstall.sh           # restaura el DNS, treu regles, binaris i app
sudo ./uninstall.sh --purge   # a més, esborra la configuració i les llistes
```

L'ordre importa i l'script el respecta: primer torna els servidors DNS originals,
després atura el servei i, al final, buida els *anchors* de pf. Si ho féssiu al revés,
el Mac quedaria una estona apuntant a un proxy aturat.

Un avís honest sobre pf: en instal·lar, Favàritx **activa pf** i anota si ja estava
actiu. En desinstal·lar el deixa com el va trobar. Si abans de Favàritx el tenies
desactivat (que és el valor de fàbrica de macOS), l'script el tornarà a aturar.

## Privacitat: què veu i què no

- Favàritx **veu els noms de domini** que consulta el vostre Mac. Són al vostre ordinador,
  en un registre de 5 MB que rota i que podeu esborrar.
- Favàritx **no veu** el contingut: el trànsit web, els correus o els missatges van
  xifrats i no passen per ell.
- El servidor DoH que triïs **sí que veu** els dominis que demanes (xifrats pel camí,
  però els veu ell). Per això es pot triar: Quad9, Mullvad, AdGuard, Cloudflare o el
  vostre.
- El panell i l'API només escolten a `127.0.0.1`, i l'API demana un token que només
  pot llegir un administrador.

## Què no fa, i no pensem amagar-ho

- No bloqueja per aplicació (caldria un permís especial d'Apple que no tenim).
- No és una VPN: no amaga la vostra adreça IP.
- No xifra el trànsit: això ja ho fa HTTPS.
- No impedeix que una app parli directament amb una IP sense passar pel DNS. És un
  filtre, no una gàbia.

## Estat i enllaços

Versió 1.0, en desenvolupament actiu, **40 proves automàtiques** i documentació en
català: arquitectura, configuració, API, operació i una guia amb cada funció
explicada amb els seus costos.

- Codi: <https://github.com/112books/favaritx>
- Llicència: GPL-3.0
- Documentació: `docs/` del mateix repositori

Si el proveu, digueu-me què us trenca. Sobretot això: **què us trenca**.
