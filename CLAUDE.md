# CLAUDE.md — linuxbcn.com

> Normes vigents del projecte. **Màxim 200 línies**: es carrega sencer a cada sessió.
> - Comportament i to dels agents: [`AGENTS.md`](AGENTS.md)
> - Estat actual, pendents i validació: [`RELLEU.md`](RELLEU.md)
> - Sessions passades i el perquè de les decisions (§11 en endavant): [`HISTORIAL.md`](HISTORIAL.md). No el llegeixis sencer: busca-hi amb `grep`.
>
> **En acabar una sessió:** el relat va al final de `HISTORIAL.md`; aquí només s'hi afegeix una norma si és nova i permanent.

## 1. El projecte

**LinuxBCN** és una consultoria d'identitat digital per a artistes, col·lectius culturals, associacions, mitjans i microempreses amb valors. El web és la seva presència pública i **ha de ser exemplar en tot**: és el primer que avaluen els clients.

- Producció: https://linuxbcn.com · Responsable: Joan Martínez Serres (Joan Linux) · Des del **1999**
- Idiomes: català (principal) i anglès. Castellà descartat.
- Repo públic `112books/linuxbcn`. El repo privat de clients és a `../privat`: les seves dades no poden arribar mai aquí.

## 2. Arquitectura

- **Hugo** amb tema 100 % propi, configuració TOML a `config/{_default,staging,production}/`. `[taxonomies]` buit expressament: `sector` i `serveis` són paràmetres.
- **Cara nova (2027):** classes `nc-`; textos d’interfície a `data/{nova,pagines,blocs}/`, fitxes a `data/fitxes/` (cada projecte nou hi necessita entrada CA i EN) i famílies a `data/llistes.json`. To en «vosaltres».
- **CSS:** només `assets/css/main.css` (Hugo Pipes). **JS:** fitxers propis a `static/js/`, sense llibreries externes (Chart.js self-hosted, només al panell).
- **CMS:** cap al repo actualment (Decap era el pla inicial).
- **Formulari:** `static/formulari/` (PHP propi, testimoni HMAC, rate limit, camps trampa). Descarta la brossa en silenci.
- **Correu ofuscat:** shortcode `email`; mai l'adreça en text pla a l'HTML (`security.txt` és l'excepció).

### Analítica (GoatCounter)
- Comptador first-party: `static/js/m.js` → `static/v/index.php` (IP anonimitzada). Un domini nou s'ha d'afegir a `HOSTS_PERMESOS`.
- Panell `/admin/`: Basic Auth; `fetch-analytics.php` genera `analytics-cache.json` al servidor.
- API: crides **seqüencials amb 350 ms**; `end` és exclusiu (per incloure avui, `end` = demà).
- El total surt **sempre** de `/stats/total`, **sense `limit`** (amb `limit` dona 400). `/stats/hits` té un sostre de 100 pàgines: només per a rànquings.
- `include_paths`: un sol valor separat per comes, camins sense barra final.

### Secrets
Mai al repo. Al servidor, `~/.linuxbcn-secrets.php` (600, fora de `www/`); es recrea amb `./crear-secrets.sh`.

## 3. Entorns i deploy

| Entorn | URL | Com |
|---|---|---|
| Local | http://localhost:1313 | `hugo server` |
| Staging | https://112books.github.io/linuxbcn/ (`noindex`) | opció 4 → branca `gh-pages` |
| Producció | https://linuxbcn.com | opció 5 → rsync a Dinahosting |

- **`git pull --rebase` abans de tocar res**: es treballa des de més d'una màquina i desplegar endarrerit reverteix producció.
- **Desplegar només quan Joan ho demani.** Cometre abans i executar, des d'aquest directori: `echo 5 | ./sync-linuxbcn.sh` (l'script homònim de l'arrel del vault no serveix).
- No hi ha branca `dev`. L'opció 4 fa el build de staging; després, per a producció, cal un build nou (l'opció 5 ja el fa).
- Builds manuals sempre amb `--cleanDestinationDir`: les restes de `public/` amaguen enllaços trencats.
- El CDN fa caché ~15 min: verificar amb `?v=<aleatori>`.
- L'script notifica IndexNow (clau a `static/ae5b2e9e405343b5b21fa81ad8b4b547.txt`).
- El codi 23 d'rsync pels permisos de `www/.` és conegut i inofensiu; qualsevol altre error atura el deploy.

### Servidor: intocable
- **Mai `rsync --delete`.** Treure un fitxer del repo no l'esborra del servidor: cal fer-ho a mà.
- **`www/formularis/` i `www/apps/taro/`**: no s'esborren ni se sobreescriuen mai; no són d'aquest repo.
- `/admin/analytics-cache.json` queda exclòs del deploy.
- `.htaccess`: redireccions amb destí **absolut `https://linuxbcn.com/…`** i cap redirecció HTTP→HTTPS (el proxy SSL provoca un bucle).

## 4. Estructura

- `content/<secció>/` amb `index.ca.md` + `index.en.md` (o `_index.*`): solucions, serveis, guies, projectes, com-treballem, qui-som, contacte, powered-by-linuxbcn i legals
- `data/resolt/{ca,en}.yaml`: blocs «Què hem resolt» (emeten `FAQPage`) · `i18n/`: textos d'interfície
- `layouts/partials/head.html`: metes, hreflang i JSON-LD
- `static/llms.txt` i `llms-full.txt`: actualitzar-los amb cada projecte o servei nou

## 5. Contingut

**Tota pàgina nova es fa en CA i EN alhora**, amb `description` ≤ 160 caràcters i `lastmod`.

### Projecte nou
- `date:` (data de producció; ordena la graella), `web:` i/o `repo:` (**mai `url:`**, canviaria l'adreça), `image:`, `sector`, `serveis` i, si escau, `perfils` (`musics`, `collectius`, `associacions`, `mitjans-editorials`, `microempreses`).
- La graella de `/projectes/` és automàtica. **A mà:** les llistes de `content/projectes/_index.{ca,en}.md`, iguals en els dos idiomes.
- Imatge principal només via `image:`; no repetir-la al cos.
- Icona d'aplicació: `image_style: "icon"` + `card_image_contain: true`. Logotip: `image_style: "logo"`.
- Si s'instal·la amb Homebrew, la `description` ho ha de dir.
- `serveis` amb `aplicacio-web` o `macos-app` fa que surti a `/serveis/#aplicacions`.

### Enllaços i imatges
- Enllaços interns `/seccio/slug/`, sense idioma. Si el `slug` no coincideix amb el directori: `{{< relref "seccio/directori" >}}`.
- Imatges del bundle en Markdown normal: el render hook en fa WebP responsiu. Es mostren a mida intrínseca, sense ampliar.
- Noms de fitxer sense `.cat.` ni codis d'idioma (Hugo no els troba) i extensió en minúscules.
- Bloc de tancament: `{{% cta %}} … {{% /cta %}}`. El monoespaiat es reserva a les línies d'enllaç d'acció: al Markdown comencen amb →, que `content.html` treu i el CSS substitueix per un quadret d'accent. **No es pinten fletxes.**
- **Color (aprovat per Joan el 02/01/2027):** accent `#ff7a00` (logotip, botons, quadrets, ratlles). El text d'enllaços i etiquetes va en tinta (`--accent-text`), perquè el taronja viu no es llegeix com a lletra. Els botons són taronja amb lletra negra.
- **Com es presenta LinuxBCN:** sempre les dues portes, identitat digital i webs/programari a mida.

### Mai
- **El telèfon** (ni el de Bizum) en cap pàgina ni captura. Després de sincronitzar: `grep -r '687' content/`.
- Costos d'infraestructura en textos de venda (excepció: fitxa de Ressona).
- Anti-WordPress: cal dir també quan WordPress encara convé.
- El Globus Vermell en textos fins que Joan ho digui (sí que surt a `data/colaboracions`).

## 6. Convencions

- Slugs i fitxers: minúscules, sense accents, guions.
- CSS: variables `--lbcn-` i classes BEM pròpies; sense Tailwind ni Bootstrap.
- Commits: `tipus: descripció en català` (feat · fix · style · content · config · docs · refactor).
- Branques: `main` (producció), `gh-pages` (staging, generada), `feature/nom`.
- **Cap canvi de disseny sense aprovació explícita de Joan.**

## 7. Qualitat

- **HTML/accessibilitat:** semàntic, W3C sense errors, un sol `h1`, WCAG 2.1 AA (panell: 2.2 AA), contrast 4.5:1, vores de camps 3:1, teclat, `alt`, `prefers-reduced-motion`.
- **CSP estricta** (`script-src 'self'; style-src 'self'`): cap script ni estil en línia. JSON-LD permès.
- **JSON-LD:** `{{ .Title }}` **sense `jsonify`**; Markdown → `markdownify | plainify | htmlUnescape`. En *leaf bundles* `.File.TranslationBaseName` val `index`: comparar amb `.RelPermalink`.
- Per estilitzar Markdown segons el text, fer-ho al build (`partials/content.html`), no amb `:has()`.
- Scripts amb hash o `mtime` a la URL (`?v=`): el `.htaccess` els dona un any de caché.
- **Rendiment:** Core Web Vitals en verd, WebP, `loading="lazy"` excepte above-the-fold.
- **Abans de cometre:** `hugo --minify --environment production --cleanDestinationDir --destination <dir temporal>` sense errors ni avisos, JSON-LD vàlid (`RELLEU.md` §4) i cap enllaç intern trencat.

## 8. Contacte

- Prospects: formulari web i hola@linuxbcn.com (l'adreça pública del web). **Cap telèfon públic.**
- Clients actius: canal privat de Telegram i paquets d'hores prepagades.
- Xarxes: Instagram `@linuxbcn_oficial` (al peu). Fediverse si escau.

## 9. Decisions ètiques inamovibles

No es reconsideren:

1. **Programari lliure** sempre que hi hagi alternativa equivalent
2. **Sense Google** (Analytics, Fonts, Maps, reCAPTCHA, Tag Manager)
3. **Sense Meta** (Pixel, SDK, cap script)
4. **Sense Kit Digital**: ni esmentar-lo ni recomanar-lo
5. **Sense dependències JS no auditades** ni CDN externs
6. **Fonts self-hosted** o del sistema
7. **Analítica lliure i sense cookies** (GoatCounter)
8. **Formularis sense backend propietari** de tercers
9. **RGPD per disseny**
10. **Cap enllaç de pagament** a processadors que no respectin la privacitat

## 10. Estètica i veu

- **Visual:** minimal, hacking, jazz Monk (estructura rígida, irregularitat elegant). Animacions subtils i CSS-first. Fotografia pròpia, mai d'estoc.
- **Text:** llenguatge inclusiu, expert sense pedanteria, proper. Sense jerga («ecosistema», «sinergies»).
- **Veu d'entitat**, no de persona: LinuxBCN parla de desenvolupament i disseny digital.
- **Tagline:** «Solucions digitals a mida. Programari lliure, sense complicacions.»
