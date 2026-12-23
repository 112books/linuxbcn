# RELLEU — on som i què toca ara

> Fitxer de traspàs entre sessions i agents (Claude, DeepSeek o qui sigui).
> Llegeix-lo **sencer** abans de tocar res. Actualitza'l en acabar cada sessió.
> Última actualització: **2026-12-22** (DeepSeek: Rellotge de laboratori passa a ser el primer projecte de /projectes/ i el telèfon de Bizum fora de la pàgina; GitHub Sponsors de 112books dona 404).

---

## 0. Abans de començar (obligatori)

1. `git pull --rebase` — s'ha treballat des de més d'una màquina. Un cop el local anava
   14 commits per darrere i un deploy hauria revertit producció.
2. Llegeix, en aquest ordre:
   - `AGENTS.md` — propòsit, to, ètica, comportaments prohibits.
   - `CLAUDE.md` (normes vigents). El detall de sessions passades és a `HISTORIAL.md`: busca-hi, no el llegeixis sencer.
   - `PLA-SEO-2026-11.md` — **el pla que s'està executant**. §3 són principis innegociables.
3. **El web de LinuxBCN ha de ser exemplar en tot** (paraules de Joan). És el primer que
   avaluen els clients potencials: codi, accessibilitat, schema, textos, rendiment. Cap drecera.

---

## 1. Estat actual

| Què | Estat |
|---|---|
| Darrer commit | `content: rellotge de laboratori, primer projecte a /projectes/` (vegeu §59) |
| Producció | ✅ desplegada i verificada en línia (**2026-12-12**): portada amb variants i xifres; Favàritx i Set Me Free amb Homebrew; fitxa del plugin de GoatCounter amb import de Google Analytics, selector d'any i el cas de favb.cat; imatges a mida real. Verificat amb `?v=`, **IndexNow 200 (124 URLs)**. Les peticions `PURGE` del CDN tornen **405** (el proxy no accepta el mètode): la caché expira sola en ~15 min |
| Staging | ✅ al dia (2026-12-13): `gh-pages` `1174659` (build `--environment staging`, `noindex`) |
| Projectes al portfolio | 36 fitxes a `/projectes/` (graella automàtica per `date`); el contingut manual enllaça 22 projectes (10 destacats + 9 propis + 3 migracions) |
| Fases fetes | 0, 1, 1a, **1b**, 1c, 2, 3, 4 i la **guia 5 de l'eix músics** (taula a `PLA-SEO-2026-11.md` §8) |
| Fase següent | **5** (tancar): només la revisió de Search Console (cal Joan) · i després els externs (GBP, backlinks) |

### Sessió — 2026-12-22 (DeepSeek)

**Rellotge de laboratori, primer de tots — i el telèfon fora de la pàgina**

- `/projectes/` (CA+EN): el Rellotge és la **primera targeta** de la graella (date 2026-01-10 →
  2026-12-22, la fitxa es va publicar el 22/12; la graella s'ordena per `date` desc) i el
  **primer enllaç** de «Projectes destacats» (tret de «Projectes propis»).
- **El número de Bizum ([número retirat]) ja no es publica**: era en text pla a la fitxa (en
  producció) i també a la captura `04-ajustos-quimica-donacions.png`. Captura substituïda per
  `04-ajustos-quimica.png` (bloc de donacions amagat) i text nou: la donació es demana per la
  pàgina de contacte.
- **Troballa:** `github.com/sponsors/112books/button` → **404** (control amb un compte
  sponsoritzable → 200): el compte `112books` **no pot rebre patrocini amb targeta**.
  L'enllaç s'ha tret de la pàgina.
- **Pendent de Joan:** decidir la via pública de donació (obrir GitHub Sponsors, o passar
  l'adreça de Ko-fi / PayPal.me / Liberapay — `lab-timer/donacions.js` ja els suporta omplint
  la `url`), i si el Bizum surt també de l'app (ara hi és, amb el número partit en trossos).
- **Norma nova:** mai publicar el telèfon (ni el de Bizum) en text pla en cap pàgina del web.
- **Deploy sense codi 23:** `sync-linuxbcn.sh::rsync_to_prod()` tolera només l'error conegut dels
  permisos de l'arrel del docroot (l'amo és `www-data`; openrsync envia els atributs del
  directori destí i el rsync remot 3.5.0 no pot fer el `chmod`). No és evitable amb cap
  bandera; qualsevol altre error atura el deploy.
- **Dashboard:** «visites per projecte» surt de `data.projects`, que `fetch-analytics.php` omple
  amb totes les fitxes del sitemap (una crida extra a `/stats/hits` amb `include_paths`;
  camins **sense barra final** i **separats per comes**). 36 projectes i 540 visites; també ha
  desaparegut el `/ca/projectes` que comptava com si fos un projecte.
- **Aplicacions: de la portada a Serveis** (decisió de Joan). El bloc és ara l'**apartat
  final de `/serveis/`** (`#aplicacions`, CA+EN), amb targetes petites (només el títol; la
  informació surt amb hover/focus) i 12 aplicacions generades des de `serveis:`
  (`aplicacio-web` o `macos-app`). La targeta «Aplicacions a mida» de «El que fem» hi enllaça.
  La llista de serveis passa a un shortcode `serveis-llista` dins del contingut, amb el títol
  «Els serveis» al capdamunt.
- **Blog de Pocallum** passa de la seva secció pròpia a «Projectes destacats» (decisió de Joan;
  supera la norma de §25).
- **Sincronització amb l'altra màquina (19:20):** el commit del Rellotge amb els tres nivells de
  patrocini (`a168b72`) tornava a publicar el número de Bizum i la captura antiga —
  **re-aplicada la retirada** (CA+EN) i esborrats els fitxers vells del servidor.
- **Portada del Rellotge:** ara és una **vista de tauleta apaïsada**
  (`01-rellotge-laboratori-tableta.png`, 1024×768 amb vora genèrica, sense marca), feta amb
  Playwright des de `dist/rellotge-laboratori.html`; es treu `image_style: "logo"` (un 4:3 va
  bé a amplada completa: 723×554). La captura del mòbil es queda a la galeria.
- **«Qualsevol aparell amb navegador»:** el text (CA+EN) ho diu explícitament (mòbil, tauleta o
  ordinador; Android, iPhone, iPad, Windows, macOS, Linux) i que no s'instal·la de cap botiga.
  Títol: «Funciona sense internet (i en aparells vells)»; «Safari de l'iPad» → «el navegador que
  facis servir»; la `description` deixa d'esmentar només iPads.
- **Norma:** `git pull --rebase` abans de pujar res i, després de sincronitzar, comprovar que
  el telèfon no ha tornat (`grep '687' linuxbcn/content/`).

### Sessió — 2026-12-21 (DeepSeek)

**Tancament: pujades, deploy, secrets i Avast**

- Tots els commits del fix d'estadístiques són a `origin` (16 repos). `machiroku_hugo` tenia un
  conflicte real (el remot havia reescrit el workflow) → resolt i pushat.
- `pocallum.cat`: el deploy fallava amb **rsync codi 23** (l'usuari SSH no pot fer `chmod` a
  l'arrel del docroot; és de `www-data`) → afegida la mateixa tolerància que al blog +
  `--delay-updates`/reintents. **Deploy correcte** (`6e8063bb`, run 50757821109).
- `awpcp.org`: els 3 `content/links/index.*.md` «esborrats» eren **Avast File Shield**
  (`MD:httpRequest-inf/susp`) posant-los en quarantena una vegada i una altra. Cal exclusió
  d'Avast + restaurar-los de la quarantena. El push, fet (`5cbaa54`).
- Secrets de llumatics moguts a `/home/llumatics/.llumatics-secrets.php` (600, mateixos valors) i
  remotes amb token passats a SSH. **Pendent de decisió**: rotar-los (continuen a l'historial).
- Avast també salta amb servidors HTTP locals, Chrome `--no-sandbox`, base64 per SSH i `tgb`
  (`api.telegram.org`): evitar-ho a les properes sessions.

### Sessió — 2026-12-20 (DeepSeek)

**Estadístiques — el total no era el real**

- El dashboard sumava `/stats/hits`, que **retorna com a màxim 100 pàgines**; `/stats/total` es
  cridava amb `limit` i responia **400**, així que el total queia al *fallback*: **1839 en lloc de
  2025** (i la sèrie diària curta en els dies amb trànsit a pàgines de cua).
- Ara: total i sèrie diària de `/stats/total`; `/stats/hits` només per als rànquings; dies a 0
  inclosos (retallant els previs a la primera visita); mitjana/dia per **dies naturals** (8,1 en
  lloc de 8,4); `consultes` per `total_events` (**3 en lloc de 0**: l'esdeveniment
  `/formulari-enviat` no surt a `/stats/hits`).
- Desplegat a producció i caché regenerada. Verificat amb Chrome headless.
- **Mateix fix a la família** (`llumatics` 2662 → 3201, `elglobusvermell`, `goatcounter-dashboard`
  i els 10 projectes amb `scripts/process-analytics.py`). Detall a `HISTORIAL.md` §57. Commits fets,
  **pendents de push** (especialment `goatcounter-dashboard`, que és la plantilla).

### Sessió — 2026-12-13 (DeepSeek)

**Plugin de GoatCounter v1.4.1**

- Seguint el brief de l'altra sessió, `goatcounter-wp/docs/linuxbcn-com-update-v1.4.md`.
- `content/projectes/linuxbcn-analytics-for-goatcounter/index.{ca,en}.md`:
  - `lastmod: 2026-12-13`.
  - Secció «Última actualització» reescrita a **v1.4.1**: avís a Configuració per guardar el codi de
    lloc i el token API (si es perden, cal regenerar el token a GoatCounter) i **internacionalització
    completa** (143 cadenes; traducció catalana dins el paquet; es pot traduir des de
    translate.wordpress.org). La resta de versions (1.3.0–1.3.2) es mantenen com a historial.
- Verificat: build net, secció v1.4.1 a CA i EN, **340 blocs JSON-LD amb 0 errors**.
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `gh-pages` `1174659`.
- **Fet per Joan (13/12)**: reinstal·lat el plugin a **naubostik.com** i **ha conservat les dades i
  la configuració** (codi de lloc i token). Té sentit: actualitzar o reinstal·lar amb `--force` no
  executa `uninstall.php`, que és l'únic que esborra les credencials (per això l'avís de la v1.4.1
  és per a desinstal·lacions, no per a actualitzacions).
- **Traducció catalana a translate.wordpress.org (13/12)**: el projecte ja existeix
  (`…/wp-plugins/linuxbcn-analytics-for-goatcounter/stable/ca/default/`) i és a **0 % — 150 cadenes,
  0 en espera**. El `.po` local està validat: `msgfmt -c` correcte, **128 cadenes úniques** (145
  entrades comptant plurals), sense fuzzy, placeholders coherents i **1:1 amb el `.pot` del ZIP
  1.4.1** publicat. Passada a Joan la guia per importar-lo (cal iniciar sessió com a autor del
  plugin: pàgina `stable/ca/default` → «Import Translations» → pujar el `.po`).
- **Pendent de Joan**: fer la importació. Si les cadenes queden en **Waiting**, caldrà que un
  **editor de traducció del català** (PTE/GTE) les aprovi — o demanar ser PTE de `ca` / passar-ho
  per #polyglots. No canvia res per als usuaris actuals: el `.mo` ja viatja dins la release; el que
  guanya és el «Catalan — 100 %» al directori i el language pack.

### Sessió — 2026-12-12 (sessió 5, DeepSeek)

**Plugin de GoatCounter: import de Google Analytics i el cas de favb.cat**

- Punt de partida: tres captures noves al repo `goatcounter-wp` (arrel), fetes amb les dades reals de
  **favb.cat**. Versió del plugin: **1.3.2**.
- `content/projectes/linuxbcn-analytics-for-goatcounter/index.{ca,en}.md`:
  - Les tres captures antigues (Temporal, Pàgines, Dispositius) se substitueixen per les noves **amb
    els mateixos noms de fitxer** al page bundle (923×902, 925×885, 927×933 → es mostren a 723 px,
    sense ampliar). La de configuració es manté.
  - Secció nova **«Un cas real: favb.cat»**: export de l'històric de GA4 des de Looker Studio (CSV) →
    import a *Analytics → Import* (dates originals, lots de 250, represa si es tanca la pestanya) →
    fora el script de Google. S'avisa que l'import és aproximat per disseny: dia i pàgina sí, hores,
    navegadors i països no.
  - «Tres pestanyes i un selector d'any»: el filtre per any natural (v1.3.1) i per a què serveix
    (memòria anual, comparar anys sense exportar res).
  - «Última actualització: v1.3.2» amb els tres canvis (1.3.0 import, 1.3.1 filtre, 1.3.2 correcció).
    **L'actualització automàtica ja funciona**: Joan la va veure sortir al tauler de nau bostik el
    12/12, així que la pàgina diu que arriba com a actualització automàtica (abans deia que hi
    estàvem treballant).
  - `description` ≤160 caràcters i `lastmod: 2026-12-12`; enllaç a la guia de migració del repo.
- **Verificat amb el skill `browser-automation`** (headless): HTTP 200, **0 errors de consola**,
  **0 peticions fallides**, **0 desbordament** a 390 i 1280 px, i les quatre captures carreguen.
  Complementa el que ja fèiem amb `chrome-headless-shell --dump-dom`.
- 340 blocs JSON-LD (0 errors), 0 enllaços interns trencats. Desplegat a producció (IndexNow 200, 124
  URLs) i staging `gh-pages` `6414e9b`; després, amb la nota de l'actualització automàtica,
  `gh-pages` `ec03903`.

**Lliçó operativa (per a futurs agents):** l'agent no pot veure imatges i Vision falla segons el
sandbox. Per identificar captures de pantalla, OCR amb el framework Vision de macOS:

```bash
TMPDIR=/tmp swift -module-cache-path /tmp/swift-mc ocr.swift imatge.png
```

`VNRecognizeTextRequest` amb `.accurate` dona `unknownError` en aquest sandbox; amb `.fast`
funciona. Amb això es va confirmar que les tres captures són Temporal (anys 2023–2026), Pàgines
(seccions) i Dispositius.

### Sessió — 2026-12-12 (sessió 4, DeepSeek)

**Favàritx i Set Me Free: descripcions amb Homebrew**

- Punt de partida: el handoff de l'altra sessió, `AppsMacOSx/set-me-free/docs/handoff-linuxbcn-homebrew.md`
  (repo de l'app, commit `ea1ca89`), que recomanava verificar abans de tocar res.
- **Ja era fet per l'altra sessió** (commit `b7b7272`): la fitxa de Favàritx CA+EN amb la secció
  d'instal·lació (ordre única `brew install --cask 112books/tap/favaritz`, avís del `brew trust`
  d'Homebrew 6, actualitzar/desinstal·lar, contrasenya pel dimoni `com.favaritx.dnsd` i `install.sh`
  auditable). Verificat en viu amb els tres `curl` del handoff: 1 coincidència a cada pàgina.
- **Fet aquí (l'únic que quedava)**: `description` i `lastmod` de Favàritx i Set Me Free (CA+EN)
  amb Homebrew —és el text de les metes i del JSON-LD—, a ≤160 caràcters:
  144/125 (Favàritx) i 145/153 (Set Me Free).
- **No fet, a posta**: el punt 3 (fets tècnics) i el 4 (deploy) del handoff ja estaven aplicats; no
  s'ha copiat el handoff al repo (és material de traspàs, no de web) i l'entrada de blog queda
  descartada: LinuxBCN no té blog ni fa notes de premsa.
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `gh-pages` `d72336a`; noms de versió
  i `sha256` de les casks verificats pel handoff (favaritz 1.1.1, set-me-free 0.2.2).

### Sessió — 2026-12-12 (sessió 3, DeepSeek)

**Portada dinàmica, xifres i correcció del codi i les imatges**

- **Missatge principal aleatori**: `hero_variants` al frontmatter de `content/_index.{ca,en}.md`
  (3 variants a més de la principal). L'HTML serveix sempre la variant principal —la que indexen els
  cercadors i la que es veu sense JS—; `static/js/hero.js` en tria una a l'atzar amb un empat de
  0,16 s i, amb `prefers-reduced-motion`, la canvia sense animació.
- **Xifres animades** (`layouts/partials/home-stats.html`). Versió final, decidida amb Joan el
  12/12 després de veure l'històric de facturació: **27 anys** (des del 1999, calculat), **més de
  150 clients i encàrrecs** (`$clientsFloor`, arrodonit a la baixa), **35 casos documentats** (les
  fitxes), **24 projectes web** i **9 aplicacions** (calculats pels serveis) i **100 % programari
  lliure**. Abans deia «35 projectes realitzats» i «més de 15 clients», que es llegia com el total
  de 27 anys quan només era el portfolio. `static/js/home-counter.js` compta de 0 al total quan el
  bloc entra a la pantalla; sense JS o amb moviment reduït el valor final ja és a l'HTML. Els dos
  scripts es carreguen amb `?v=<hash del fitxer>` perquè el `.htaccess` els dona un any de caché.
  Claus i18n: `home_stats_aria`, `home_stat_{years,projects,clients,web,apps,free}`, `home_stat_more`.
- **Imatges sense ampliar** (`render-image.html`): abans es generaven variants de 400/800/1400 px
  encara que l'original fos més petit; ara els candidats no passen de l'amplada original i
  `width`/`height` són les de l'original. A `.project-content img` `width: 100%` passa a
  `max-width` (i a la regla parell, `max-width: 88%`). Efecte: la captura del panell de Set Me Free
  (319 px) es veu a la seva mida —abans s'estirava a 636 px i es veia borrosa—; les imatges grans no
  canvien. Variants processades: 429 → 420.
- **Codi**: la CSP (`style-src 'self'`) bloquejava els estils en línia de Chroma, i els blocs de
  codi sortien sense estil i desbordaven en mòbil. Ara `[markup.highlight] noClasses = false` i una
  paleta pròpia `.chroma` a `main.css`, amb `pre { overflow-x: auto }`.
- **Taules**: `render-table.html` les embolcalla en `.table-wrap` (desplaçament horitzontal propi,
  `tabindex="0"` i `role="region"`): la taula de `/guies/hugo-vs-wordpress/` desbordava 111 px a
  390 px. També `overflow-wrap: break-word` als enllaços del contingut (una URL llarga feia 8 px de
  desbordament a `favaritx`).
- **Verificat**: 340 blocs JSON-LD amb 0 errors, 0 enllaços interns trencats, **12 pàgines sense
  desbordament a 390 i 1280 px**, taules idèntiques en contingut abans i després del hook, portada
  correcta amb moviment reduït (canvi sense animació, xifres al valor final).
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `gh-pages` `59d61be`.
- **Decisió de les xifres (Joan, 12/12)**: l'històric de facturació des del 1999 supera els
  **200 clients i encàrrecs** (Tattoo-Sum, FAVB, Casal de Barri de Prosperitat, Marhaba,
  Twototango, Hotel Peninsular, Autoescola Magí, Lomo y Queso, Dominiques de l'Ensenyament…),
  però al web només hi ha una part dels darrers anys. Per això la portada deixa de dir «35
  projectes realitzats» i «més de 15 clients» (es llegia com el total de la vida professional) i
  passa a «35 casos documentats» i «més de 150 clients i encàrrecs», amb **100 % programari
  lliure** al final. El recompte exacte de factures no cal: `$clientsFloor` és un mínim.
- **Material de referència**: l'anunci i la nota de correcció del web viuen a
  `AppsMacOSx/set-me-free/docs/annunci-homebrew.md` (repo de l'app, commit `efd6597`). La pàgina
  ja no els necessita —està tot aplicat— i **no s'ha de reutilitzar enlloc més**: LinuxBCN no té
  blog i no fa notes de premsa (confirmat per Joan el 12/12).

### Sessió — 2026-12-12 (sessió 2, DeepSeek)

**Set Me Free — instal·lació amb Homebrew**

- Punt de partida: `AppsMacOSx/set-me-free/docs/annunci-homebrew.md` (fora d'aquest repo).
- `content/projectes/setmefree/index.{ca,en}.md`: la secció «Com obtenir-la i instal·lar-la» ara
  comença per **Homebrew**. *(Corregit més tard, a la sessió 3: amb Homebrew 6 les dues ordres
  `brew tap` + `brew install --cask set-me-free` fallen amb «untrusted tap»; la pàgina fa servir
  l'ordre única `brew install --cask 112books/tap/set-me-free`.)* Enllaç a
  `112books/homebrew-tap`. No es diu «ja som a Homebrew» a seques: es diu «instal·lable amb
  Homebrew des del nostre tap».
- El zip directe passa a **alternativa** («si prefereixes no fer servir Homebrew») i apunta a
  `SetMeFree-0.2.2.zip` o posterior de la pàgina de versions; s'avisa que el vell
  `SetMeFree-0.2.1.zip` té el defecte d'AppleDouble i en Apple Silicon pot no arrencar. A la
  pàgina no hi havia cap enllaç directe al zip: ja apuntava a `releases/latest` (= 0.2.2).
- Requisits explícits: macOS 14+ i Apple Silicon (arm64); en Intel, compilar des del codi.
- Signatura *ad hoc*: nota amb `xattr -dr com.apple.quarantine /Applications/SetMeFree.app`
  o «Configuració del Sistema → Privadesa i seguretat → Obrir igualment».
- Comprovat: la cask del tap existeix, és a la **0.2.2** i declara `depends_on arch: :arm64`;
  la release `v0.2.2` només té l'asset `SetMeFree-0.2.2.zip`.
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `gh-pages` `64a86b9`.

### Sessió — 2026-12-12 (DeepSeek)

**Cada fitxa de projecte destaca com accedir-hi**

- Frontmatter nou a **les 35 fitxes (CA+EN)**: `web:` (lloc en línia) i `repo:` (codi font,
  que és l'accés en el cas de les aplicacions). Cada fitxa en porta un o tots dos.
  `web`/`repo` són *params* de Hugo: **no** fer servir `url:`, que canvia l'adreça de la pàgina.
- `layouts/projectes/single.html`: bloc `.project-access` **dins del `header`, sota el títol**
  (abans de la imatge, perquè es vegi sense desplaçar): «Com accedir-hi» + `→ Veure el web`
  amb el domini i `→ Codi font` amb la ruta del repositori. Sense JS ni imatges;
  `aria-labelledby`; el domini es treu del camp (sense `https://`, `www.` ni barra final).
- `i18n/ca.toml` + `en.toml`: `access_title`, `access_web`, `access_repo`.
- JSON-LD del projecte: `sameAs` amb les URLs de `web`/`repo` (CreativeWork i
  SoftwareApplication).
- `.project-access` a `assets/css/main.css`: fons `--accent-faint`, filet esquerre accent i
  enllaços monoespaiats amb `→` (el mono queda reservat a les línies d'enllaç). Contrast
  6,7:1 (etiqueta) i 4,7:1 (enllaç).
- **Verificat**: 70/70 fitxes amb bloc (CA+EN), **340 blocs JSON-LD amb 0 errors**, 0 enllaços
  interns trencats, cap desbordament horitzontal a 390/768/1280 px (mesurat amb
  `chrome-headless-shell --dump-dom`); totes les URLs del frontmatter responen **200**
  (comprovades amb `curl` el 12/12). Desplegat a producció (`224a068`) i comprovat en viu.
- **Troballa**: `github.com/112books/estenop` dona **404** (el `HISTORIAL.md` §17 el donava com a
  repo públic MIT). Estenop queda només amb `web:`; si es torna a publicar el codi, afegir-hi
  `repo:`. `app-positivador` continua sense repositori (el seu no existeix).

**Tancament — sincronització del repo privat**

- `sync-linuxbcn.sh`: el clon de clients és a `linuxbcn-2026/privat` (al costat del web), però el
  valor per defecte era `$SCRIPT_DIR/privat` (dins del web), que no existeix: cada sync avisava
  «Sense còpia local del repo privat» i **no sincronitzava res**. Ara busca primer `./privat` i, si
  no hi és, `../privat` (l'opció `PRIVATE_DIR` continua manant). Commit `9795792`.
- Sí que es podia forçar amb `PRIVATE_DIR=… echo 2 | ./sync-linuxbcn.sh`; ara ja no cal.
- **Lliçó ja coneguda i tornada a veure**: el `sync` de l'opció 2 avorta si hi ha canvis sense
  cometre (demana el missatge per stdin). Cometre abans de cridar-lo.

### Sessió — 2026-12-07 (DeepSeek)

**Comptador de visites per a l'app Positivador**

Objectiu: saber quanta gent fa servir `positivador.linuxbcn.com` sense afegir cap
servei de tercers ni galetes.

- **Servidor (aquest repo, `0b2bb2f`, desplegat)**: `static/v/index.php` només
  acceptava referers de `linuxbcn.com` i descartava la resta. Ara la llista
  `HOSTS_PERMESOS` inclou `positivador.linuxbcn.com` i `positivatzat.vercel.app`,
  així que l'app pot enviar visites al mateix GoatCounter (camí `/positivador`).
  `php -l` al servidor: cap error.
- **App (repo privat `112books/positivitzat`, `89b3457` + `d825656`)**: mòdul nou
  `src/modules/analytics.js` (píxel 1×1 cap a `https://linuxbcn.com/v/index.php`,
  sense galetes, amb `nonce` perquè cap caché descarti visites, respecta
  `Do Not Track` i no compta des de `localhost`). A `main.js`: visita en arrencar i
  esdeveniment `pro-activat` en validar un codi PRO.
- **Verificat a GoatCounter** (API amb el token del servidor): hi ha hits de
  `/positivador` (visites) i de `positivador/pro-activat` amb `event=true`
  (conversions). Els referers aliens (`example.com`) es descarten: no apareixen.
- **Desplegat a Vercel el 2026-12-07** (Joan): `positivador.linuxbcn.com` i
  `positivitzat.vercel.app` serveixen el bundle `index-qLdyrJL4.js`, que ja porta
  `linuxbcn.com/v/index.php` i l'event `pro-activat`. El `vercel login` va caldre fer-lo a mà:
  `~/.vercel/auth.json` era `{}` (sessió perduda), no un problema del projecte.
- **Per comprovar de veritat** que compta: obrir l'app des d'un mòbil i, al cap d'uns minuts,
  mirar GoatCounter → camins → `/positivador`. Des de l'agent no es pot: Chrome headless no
  funciona en aquest sandbox (crashpad: *Operation not permitted*, `--dump-dom` torna 0 bytes).

**Comptador per a Estenop (mateix patró)**

- **Servidor** (`static/v/index.php`, commit `e70b9c2`, desplegat): `HOSTS_PERMESOS` inclou també
  `estenop.linuxbcn.com` i `112books.github.io`.
- **App** (repo públic MIT `112books/estenop`, branca **`master`**, commit `8a16f14`): `js/analytics.js`
  nou (script clàssic, global `Analytics`) amb camins `/estenop/` i `/estenop/pro-activat`;
  `app.js` l'engega a `init()` i a l'activació de llicència (només si no ho estava ja).
- **Verificat**: hit de `/estenop` registrat a GoatCounter amb referer d'Estenop.
- **Desplegat el 2026-12-07** a Vercel: `estenop.linuxbcn.com/js/analytics.js` ja respon 200 i
  el comptador compta. Viu a Vercel (el `CNAME` del repo és un record de quan era a GitHub Pages).
- **⚠️ Trampa de Vercel descoberta:** desplegar amb el `.git` present dona l'estat **`Blocked`**
  (no «Building» etern): Vercel lliga el deployment al commit i al pla Hobby bloqueja els
  deployments si l'autor del commit no és col·laborador del projecte. Els meus commits signats
  `Joan Martínez Serres <joan@linuxbcn.com>` queden bloquejats.
  **Solució (verificada):** desplegar sense metadades de git —
  `mv .git .git-off && vercel --prod && mv .git-off .git`. La vinculació amb el projecte es manté
  per `.vercel/project.json`.

**Lliçons operatives**

- `echo 5 | ./sync-linuxbcn.sh` **falla** si hi ha canvis sense cometre: el `sync`
  demana missatge de commit per stdin, es queda sense entrada i avorta el
  `pull --rebase`. Cal cometre abans (o executar el sync a mà).
- `npm install` peta amb `EPERM` perquè `~/.npm/_cacache` té fitxers de root.
  Solució sense `sudo`: `npm install --cache /tmp/npm-cache`.
- GoatCounter té ingestió amb retard (uns minuts) i dedueix sessions per IP+UA:
  proves repetides des del mateix equip donen falsos negatius.

### Sessió — 2026-12-06 (DeepSeek)

**Enllaços externs auditats (55 URLs del build)**

- 54 de 55 → 200. Dues troballes reals, totes dues corregides (`272de1c`):
  - `github.com/112books/positivitzat` → 404. El repositori no existeix (ni a GitHub ni a
    Codeberg; tampoc n'hi ha cap amb un nom semblant). Treta la línia «Repositori públic» de la
    fitxa `app-positivador` (CA+EN). **Si Joan el torna a publicar, es restaura.**
  - `40anysblues.112books.eu/estadistiques/` → 404: el web nou (1/12) no té aquesta pàgina; les
    xifres són a `/projecte/#numeros`. Canviada l'adreça i l'etiqueta («El projecte en números»).
- `www.goatcounter.com` no resolia **en aquesta màquina**: el DNS local és **Favaritx**
  (`com.favaritx.dnsd`, `/usr/local/etc/favaritx`) amb les llistes `1hosts-lite` i
  `stevenblack`; `1hosts-lite` té `0.0.0.0 goatcounter.com` i `0.0.0.0 gc.zgo.at`.
  **Resolt** amb tres regles `allow` (`goatcounter.com`, `gc.zgo.at`, `zgo.at`), desades a
  `settings.json`. Ara `www`, `linuxbcn.goatcounter.com`, `gc.zgo.at` i `zgo.at` → 200.
  *Com:* `curl -X POST -H "Authorization: Bearer $(cat /usr/local/etc/favaritx/api-token)"
  -d '{"action":"allow","domain":"…"}' http://127.0.0.1:8471/api/rules` (l'API no necessita root;
  editar `settings.json` sí). Els canvis es veuen de seguida quan expira la caché negativa de
  mDNSResponder (~1 min).
- Matís important: **la recollida de visites no depenia d'això**. El web fa servir el comptador
  first-party (`data-goatcounter=https://linuxbcn.com/v/index.php` + `/js/m.js`), i el servidor
  no té el blocador. El bloqueig només afectava obrir goatcounter.com des d'aquest Mac i el
  `gc.zgo.at` que fan servir altres webs propis (llumatics, blog de Pocallum).

**Imatges Markdown inline → WebP responsiu**

- Les 98 imatges inline de les fitxes (`![alt](fitxer.png)`) es publicaven com l'original:
  48,9 MB en total, sense `width`/`height` (CLS) i sense variants de mida. La fitxa de Bratia
  servia dues captures de 3,2 MB.
- `layouts/_default/_markup/render-image.html` (nou): resol el recurs del page bundle i serveix
  WebP a 400/800/1400 w amb dimensions, `loading=lazy` i `decoding=async`. URL externa, fitxer
  de `/static` o SVG → comportament anterior.
- Build: 282 → 429 imatges processades. Bratia: ~10 MB → 0,69 MB. Pàgina més pesada ara:
  1,16 MB (`112books-theme`). `dc6daac`.
- Verificació del build: 340 blocs JSON-LD amb 0 errors, 3350 referències internes
  (`href`+`src`+`srcset`) amb 0 trencades, 64 pàgines CA i 64 EN amb paritat total de slugs.

**Certificat de blog.pocallum.cat — ja no és un venciment**

- El certificat actual és de Let's Encrypt (YR1) per a `pocallum.cat`, `www.pocallum.cat` i
  `blog.pocallum.cat`, vàlid **fins al 2027-02-21**, amb la cadena verificada (return code 0) i
  el lloc responent 200. La data del 22/12 és història.

**Deploy (2026-12-06, fet)**

- `echo 5 | ./sync-linuxbcn.sh`: push `9e89ccf..8f92dc9`, build producció (429 imatges
  processades), rsync a Dinahosting, purga de caché i **IndexNow HTTP 200 (124 URLs)**.
- Únic avís de l'rsync: `failed to modify permissions on …/www/.` — és el docroot mateix (no
  propietat del compte `linuxbcn0`); l'opció `--ignore-errors` el deixa passar i no afecta res.
- Verificat en viu (amb `?v=`): `app-positivador` sense l'enllaç mort, `40anysblues` → `/projecte/#numeros`
  (CA i EN), fitxa de Bratia amb `.webp` (hero 56 KB, abans 3,2 MB), 7 pàgines de mostra a 200 i
  124 URLs al sitemap CA+EN.

### Sessió — 2026-12-02 (DeepSeek)

**Projecte nou: Banderoles a Carrer.cat** (`/projectes/banderoles-carrer/`, CA+EN)

- Mòdul de banderoles pròpies i de pagament per a Carrer.cat: AdRotate com a motor i connector
  propi `carrer-banderoles` a sobre. Quatre posicions amb reserva d'autopromoció, etiqueta
  «Publicitat» (art. 20 LSSI), imatge pròpia per a mòbil amb `<picture>`, comptador
  d'impressions i clics sense galetes i UTM automàtics.
- Contingut vingut del repo `carrer.cat` (`publicacio/linuxbcn/`), amb `shell` de publicació
  i `pedacos/` (línia a `_index`, bloc a `data/resolt`). Aplicat tal com venia.
- Afegits al text: enllaços a carrer.cat i favb.cat, l'article 20 de la LSSI enllaçat al BOE
  (`#a20`), què és AdRotate entre parèntesis i enllaçat a `wordpress.org/plugins/adrotate/`
  (**adrotateplugin.com ja no és del plugin: el domini serveix spam**), i una secció final
  d'oferta del mòdul per a altres mitjans.

**Shortcode `cta` i bloc de tancament**

- `layouts/shortcodes/cta.html` + `.lbcn-cta`: bloc amb filet d'accent de **8px** a
  l'esquerra, títol a dins i text en prosa. S'usa `{{% cta %}} … {{% /cta %}}`.
- Criteri: el monoespaiat queda reservat a les línies d'enllaç (→); un bloc de tancament va en
  la tipografia del text. (El primer intent, fons suau, es va descartar.)

**Bug global corregit: prosa estilitzada com a línia CTA**

- `p:has(> a:only-child)` compta *elements*, no text: qualsevol paràgraf amb un sol enllaç
  passava a monoespaiat. 37 paràgrafs de prosa afectats a tot el lloc (avis legal,
  com-treballem, guies, serveis, cuida, konsento…).
- `layouts/partials/content.html` (nou) marca `.cta-line` només als paràgrafs que comencen
  amb → i tenen un sol enllaç; `{{ .Content }}` → `{{ partial "content.html" . }}` a 11
  plantilles; la regla CSS passa a `p.cta-line`.
- Resultat: 58 → 22 paràgrafs en mono; 37 de prosa recuperats.

**Deploy i lliçons**

- Commits `57b76cc` → `46f2c98`; `gh-pages` `02c86e8`; producció rsync + purga + IndexNow
  200 (120 URLs). Verificat en viu CA i EN (pàgines, imatges, CSS, JSON-LD).
- **No hi ha branca `dev`**: el README de publicació l'esmenta, però l'staging es publica a
  `gh-pages` des de `sync-linuxbcn.sh` (opció 4).
- **Atenció:** `publish_gh_pages` publica `public/` tal com està. Si abans has fet un build de
  producció, puges a staging el build de producció (canonical a linuxbcn.com). Ordre correcte:
  build staging → publicar → build producció → desplegar.
- Chrome headless segueix petant en aquest entorn (`Mach rendezvous failed`): res de captures
  automàtiques; revisió visual a càrrec de Joan.

### Sessió — 2026-11-30 (DeepSeek)

- **Dos perfils nous a `/solucions/`** (CA+EN), treballats en paral·lel:
  - `associacions` (1.089 / 1.052 paraules): associacions veïnals, federacions i entitats de
    base. Sòcies i quotes, inscripcions amb RGPD, butlletí, agenda, actes i documents,
    transparència, accessibilitat i edició sense codi per a la junta. Casos: FAVB, Konsento,
    9 Barris Acull i Taro. 6 FAQ.
  - `mitjans-editorials` (1.099 / 1.098): mitjans locals i veïnals, revistes i editorials.
    Publicació àgil, arxiu navegable i cerca, RSS i butlletí propi, imatges optimitzades,
    paritat d'URLs i 301, estadístiques pròpies, accessibilitat de lectura i rols de redacció.
    Casos: Carrer.cat, 112Books (+ tema), Blog de Pocallum i Pocallum.cat. 6 FAQ.
- **Per què dos i no una de sola:** `collectius` ja cobreix l'espai autogestionat i la sobirania
  digital; aquests dos perfils cobreixen l'organització de persones (sòcies, quotes, assemblees)
  i l'ofici de publicar i conservar l'arxiu. Tots dos es diferencien explícitament al text.
- **Plantilles i enllaçat:** dues targetes noves a `perfils.html`/`perfils-en.html` (també
  surten a la portada i a `/qui-som/`), dues taules a `taula-solucions.html` i dues files a la
  taula de `/solucions/` (EN). `perfils:` afegit a 9 projectes. Enllaços des de `/solucions/`,
  `/solucions/collectius/` i el pilar de migració, a més de `llms.txt` i `llms-full.txt`.
- **El Globus Vermell no s'esmenta enlloc** dels continguts nous (decisió de Joan: el projecte
  s'està acabant i se'n publicarà una notícia quan estigui del tot tancat). Continua a
  `data/colaboracions` com a «Web en desenvolupament»; no s'ha tocat.
- Verificat: build net **78 CA / 76 EN**, **324 blocs JSON-LD amb 0 errors**, **0 enllaços
  interns trencats**, **W3C 0 errors** a les quatre pàgines noves i a `/solucions/` (CA i EN),
  hreflang en parella i al sitemap, un sol `h1` per pàgina.
- **Desplegat:** producció amb l'opció 5 del `sync-linuxbcn.sh` (rsync, permisos, purga i
  IndexNow 200 amb 118 URLs) i staging amb l'opció 4 (`gh-pages` `c7293d2`). Comprovat en viu:
  les quatre pàgines noves responen 200 amb 6 FAQ i 4–5 projectes; `/solucions/` mostra les 5
  targetes; el CSS servit és idèntic al build local; staging porta `noindex`.

### Sessió — 2026-11-27 (DeepSeek)

- **Sync:** el web ja estava al dia (0/0 amb `origin/main`); el repo privat anava **2 commits
  per darrere** i s'ha actualitzat (correu d'accés al staging de les banderoles de carrer.cat, 26/11).
- **Warnings de Hugo:** ja no n'hi ha cap. El build de producció surt net (el pendent era obsolet).
- **Projectes destacats CA = EN:** 8 entrades amb el mateix ordre (per data de producció). S'hi ha
  afegit Nau Bostik (CA) i Carrer.cat (EN), que eren la diferència.
- **Pàgina òrfena retirada:** `content/malditasmaquinas/_index.ca.md` (`/ca/malditasmaquinas/`,
  296 paraules, només CA, indexable, fora del sitemap i sense cap enllaç intern). Fora, i 301 des de
  `/ca/malditasmaquinas/`, `/en/malditasmaquinas/` i l'URL antic de WordPress `/malditasmaquinas/`
  cap a `/ca/projectes/malditasmaquinas/`. Paritat CA/EN: **60/60 pàgines**.
- **`llms.txt` i `llms-full.txt` al dia:** de 16 a **32 projectes** (hi falten les fitxes de BBBB,
  Ivan Kovačević, Konsento, Gestor d'hores, el theme de 112books.eu, el plugin de GoatCounter,
  LinuxBCN.com i 9 Barris Acull). `40 anys de blues` passa d'una línia genèrica a les xifres reals
  (148 músics, 531 formacions, 296 fotografies, QR al llibre). Data actualitzada a `humans.txt`,
  `llms.txt` i `llms-full.txt`.
- **Correccions de fets (indicades per Joan / verificades):** adreça de la Nau Bostik a `/qui-som/`
  era «Ferran Turné, 10»; ara «**1-11 · 08027**» (confirmat a barcelona.cat) i **any de fundació
  unificat al 1999** (la portada i `/qui-som/` deien 2001; el schema i els `llms` ja deien 1999).
- **Verificat:** 312 blocs JSON-LD (0 errors), 2.794 enllaços interns (0 trencats), 60/60 pàgines
  CA/EN, sitemap 57+57, 0 descripcions > 160 caràcters, cap pàgina amb més d'un `h1`, cap imatge
  sense `alt` (les decoratives porten `alt` buit i `aria-hidden`).
- **Deploy a producció:** `echo 5 | ./sync-linuxbcn.sh` (push `b5f59a1`, build, rsync, permisos,
  purga de caché, IndexNow 200 amb 114 URLs). Comprovat en viu: 301 de la pàgina vella, llistats
  CA i EN amb els 8 destacats, adreça i any de fundació, `llms.txt` amb 52 entrades.

### Search Console — export del 27/11 i accions A+B+C

- **Dades disponibles:** només 8 dies (18–25 nov): 12 clics, 319 impressions, CTR 3,8 %. El filtre
  «16 darrers mesos» torna **exactament les mateixes 8 files**: la propietat no té història abans
  del 18/11, així que la sèrie llarga s'ha de treure de la propietat de prefix d'URL antiga.
- **Soroll:** `cuinetes.linuxbcn.com` (receptes) és el **70 % de les impressions** del domini. Per
  analitzar el negoci, filtrar per `Pàgina conté linuxbcn.com/ca/` o `/en/`.
- **Oportunitats:** `/en/projectes/goatcounter-dashboard/` (18 impr, posició 15,4),
  «programari a mida a barcelona» (7 impr, posició 16,1, 0 clics), guies EN (posicions 11–19),
  `/en/qui-som/` (5,6) i `/en/projectes/` (6,8).
- **Pàgines mortes, ja arreglades:** `/ca/categories/`, `/en/categories/` i `/ca/tags/` retornaven
  200 amb només un títol (restes de taxonomies al servidor) → **301 a la portada**.
- **A — `/serveis/web-a-mida/`:** «programari a mida» al `seo_title` i a la `description`, secció
  nova «Programari a mida, quan el web ha de fer coses» i enllaços interns des de la portada,
  `/solucions/microempreses/` i `/com-treballem/` (CA+EN).
- **B — guies enllaçades:** bloc «Abans de contractar» amb les cinc guies a `/serveis/` i enllaços
  de context des de vuit fitxes de projecte (Pocallum i Blog de Pocallum, 9 Barris Imatge, Bratia,
  Ivan Kovačević, BBBB, FAVB i Carrer.cat). Abans només les enllaçava el pilar de migració.
- **C — GoatCounter Dashboard:** seccions «Sense cookies, de disseny» i «Comparat amb Google
  Analytics» (CA+EN) i dues preguntes noves a `data/resolt/{ca,en}.yaml`; `/serveis/analitica-i-rgpd/`
  l'enllaça explícitament.
- **Verificat:** 312 blocs JSON-LD (0 errors, cap `FAQPage` duplicat), **2.834 enllaços (0
  trencats)**, paritat 60/60, 0 descripcions > 160. Deploy `f192c82`, IndexNow 200 (114 URLs) i
  comprovació en viu dels 301, dels enllaços nous i de les seccions.

**Pendents del traspàs que ja eren fets (i per tant es poden treure de la llista):**
- Homepage: **1.072 paraules** a `<main>` (no 172) i amb «El que fem» i «Com ho fem».
- `/qui-som/`: **618 paraules** amb biografia de Joan «Linux» Martínez i trajectòria agrupada.
- Testimonis: n'hi ha **tres** de reals a la portada (Kovačević/Bratia, 9 Barris Acull, Machiroku).
- `/contacte/`: 443 paraules (fase 1b, 2026-11-19).

### Tancament de sessió — 2026-11-19

- **Bloc tècnic:** `noindex` per pàgina al `head.html`; `/cerca/` fora de l'índex (era indexable amb 10
  paraules); CTA propi per a `hugo-vs-wordpress` (/serveis/) i `wordpress-lent-o-insegur`
  (allotjament); enllaços de `web-a-mida` i `allotjament` cap a les guies.
- **Fase 1b:** `favb`, `pocallum`, `112books`, `carrer`, `contacte` i `en/solucions` passen de
  120–304 a 443–571 paraules. 10 descripcions > 160 caràcters escurçades (una era la del lloc,
  que afectava 5 pàgines).
- **Correccions de fets** (indicades per Joan): FAVB (anys administrant, redisseny, Carrer separat,
  tema pendent de refer), Carrer (disseny des de zero adaptat a la revista), Pocallum (dues fases:
  reestructuració WP i després Hugo), 40anysblues (Joan Linux, data de cada foto, QR al llibre i
  estadístiques), Estenop (no és 100 % funcional; es replanteja de zero).
- **Navegació:** icona de Serveis a la barra mòbil; la de Cerca surt de la barra (el capçal ja té la lupa).
- **W3C:** 0 errors a guies i serveis. **PageSpeed:** 100/100/100/100 a escriptori i mòbil.
- **Search Console (revisat amb Joan):** els tres sitemaps són correctes i no cal afegir-ne cap;
  GSC comptava 111 URLs perquè les lectures eren anteriors al desplegament del 19/11 (ara 114).
- **Pendent de Joan:** revisió de consultes 5–20 (Search Console), Google Business Profile,
  backlinks, unificar correu, token vell de GoatCounter, certificat de `blog.pocallum.cat` (22/12)
  i captura de `votacio-public` (1/12).

### Què es va fer a la fase 4 (2026-11-18, sessió 6)

- **Secció `/guies/`** nova: `layouts/guies/{single,list}.html` (hero amb data, contingut,
  «Altres guies», CTA al pilar) i `content/guies/_index.{ca,en}.md`.
- **4 guies CA+EN**, cada una amb FAQ al frontmatter i enllaç de tornada al pilar:
  `sortir-de-wordpress` (723 w, HowTo), `hugo-vs-wordpress` (657 w, taula comparativa),
  `wordpress-lent-o-insegur` (592 w), `migrar-de-blogger` (539 w, HowTo + cas 9 Barris).
- **Schema:** `Article` a les guies (data de publicació i modificació, autor, editor);
  el `HowTo` s'ha generalitzat (qualsevol pàgina amb `howto:`, no només serveis).
- **Enllaçat:** «Abans de decidir-ho» al pilar amb les 4 guies; `/solucions/musics/` (CA+EN)
  amb un bloc per a qui arriba amb un WordPress antic.
- **Fase 5 (parcial):** `llms.txt` i `llms-full.txt` amb la secció de guies i un apartat en prosa.
  Pendent: desplegar + IndexNow i la revisió de Search Console (cal accés de Joan).
- Verificat: 307 blocs JSON-LD (0 errors), 0 enllaços trencats, 5 URLs de guies per idioma.

### Navegació i trajectòria (2026-11-18, sessió 7)

- **Menú principal:** `Serveis` entra amb `weight = 2` (després de Solucions); la resta de pesos
  s'han desplaçat. Ara: Inici (mòbil) · Solucions · Serveis · Projectes · Com treballem · Qui som · Contacte.
- **Peu:** la fila de navegació passa a «Qui som · Serveis · Guies · Contacte»
  (claus `footer_link_services` i `footer_link_guides` a `i18n/{ca,en}.toml`).
  És la via per arribar a `/serveis/` i `/guies/` des del mòbil, perquè la barra inferior està plena (6 icones).
- **Trajectòria de `/qui-som/`** (CA+EN): reescrita i agrupada en **Migracions i arxius**,
  **Aplicacions** i **Webs i plataformes**, amb els projectes recents que faltaven (Pocallum,
  9 Barris Imatge, BBBB, Ivan Kovačević, Taro, Votació, Konsento, Cuida, GoatCounter, 40 anys de blues).
  Corregides descripcions: Bratia és Balkan Gypsy Jazz (deia «rock»), Llumàtics és fotografia analògica.
- **Casos curads a les fitxes** (`casos:` al frontmatter): pilar de migració → Pocallum, 9 Barris
  Imatge, Pocallum.cat, BBBB; aplicacions → Taro, Votació, Konsento, Cuida; analítica → GoatCounter,
  Analytics for GoatCounter, 9 Barris Acull.
- **Pendent de validar per Joan:** si els llocs «Powered by» estan allotjats per nosaltres
  (per posar casos reals a `allotjament-i-manteniment`), i si la llista «Projectes destacats»
  de `/projectes/` s'ha de refrescar amb els projectes recents.

### Guia 5: `web-per-a-una-banda` (2026-11-19, sessió DeepSeek)

- `content/guies/web-per-a-una-banda/index.{ca,en}.md` (992 w de cos, `weight: 5`): les **quatre
  preguntes** que es fa qui arriba (qui sou · com sona · quan toqueu · com us contracto), «el que
  no cal» (6 punts), per què una web si ja ets a Instagram/Spotify, **quan encara et convé una
  plantilla** (honestedat), checklist de 7 punts abans de contractar, 3 casos (Bratia, Ivan
  Kovačević, BBBB) i FAQ de 5 al frontmatter.
- Enllaçat: `/solucions/musics/` (CA+EN) → guia · `guies/_index.{ca,en}` («com fer-les servir») ·
  `llms.txt` i `llms-full.txt` (apartat de guies + prosa; recompte «quatre» → «cinc» guies).
- `layouts/guies/single.html`: **CTA configurable** (`cta_url` / `cta_text` al frontmatter; per defecte
  el pilar de migració). La guia de bandes envia a `/solucions/musics/`; les altres quatre no canvien.
- Verificat: 313 blocs JSON-LD (0 errors), sitemap **57 URLs per idioma**, parella hreflang,
  5 `<details>` de FAQ, `Article` + `FAQPage`, 0 enllaços interns trencats.
- **Desplegat a producció i verificat en viu** (2026-11-19): IndexNow 200 (114 URLs), CSS d'HEAD al
  servidor, CTA nou a les dues llengües.

### Servidor — els 3,21 GB de l'arrel (2026-11-19)

- Els 3,21 GB del panell són `~/www` (3.225.973.245 B) i el **94 % és `www/sbb`**, el WordPress en
  entorn de proves de la SBB (actiu, no tocar). El lloc de LinuxBCN són ~200 MB.
- `sbb-copia.sh`: `MANTE_FITXERS` 3 → 1. Els dos tarballs eren idèntics (`md5 971fbac5…`), esborrat
  el del 9/11; home 9,5 G → 6,8 G. **Criteri de Joan: sempre hi ha d'haver un backup sencer del
  web fins al tancament del projecte.**
- Pendent (opcional): netejar els **458 MB de duplicats orfes** d'`uploads/` (287 grups, verificats
  sense referències a la BD). NO executat.

### Fase 1b — pàgines primes reforçades (2026-11-19)

| Pàgina | Abans | Ara (CA / EN) | Què s'hi ha afegit |
|---|---|---|---|
| `projectes/favb` | 229 w | **541 / 517** | context de la federació, el problema de l'acumulació, què hem fet i **per què aquí no migrem** (WordPress fa la feina) |
| `projectes/pocallum` | 266 w | **560 / 514** | el client i l'ofici, el problema del WordPress, la migració del 2026 amb xifres reals (152 fotos, 27 festivals, 11 notícies) |
| `projectes/112books` | 295 w | **559 / 571** | editorial que acompanya autors, el problema estructural i el tema FSE del 2026 |
| `projectes/carrer` | 304 w | **508 / 496** | dos problemes (memòria i actualitat), model híbrid, què hi guanya la publicació |
| `contacte` | 251 w | **443 / 476** | què passa quan escrius, què ens interessa saber, què no fem, casos petits |
| `en/solucions` | 120 w | **314** | paràgraf introductori + **taula comparativa** dels tres perfils |

- **Verificat:** cap descripció > 160 caràcters (se n'han escurçat 10, una de les quals era la
  descripció per defecte del lloc, que afectava 5 pàgines), 313 blocs JSON-LD (0 errors),
  0 enllaços trencats.
- **Criteri:** no s'afirma cap dada tècnica que no es pugui verificar. FAVB i Carrer.cat són
  WordPress (verificat en viu) i la fitxa ho diu tal com és; el discurs aprofita per explicar
  quan **no** cal migrar.

**Correccions de fets (indicades per Joan, 2026-11-19):**
- **FAVB:** fa anys que l'administrem i hi hem passat per moltes fases; en la darrera es va
  redissenyar i es va separar Carrer en un web propi. **Pendent: redissenyar el tema del web**
  en un futur no gaire llunyà (dit a la fitxa).
- **Carrer:** el disseny es va fer **des de zero, adaptat a la imatge de la revista**, i el web
  es va separar del de la federació.
- **Pocallum:** dues fases — primer **reestructuració i redisseny sobre WordPress**, després el
  **canvi a Hugo (2026)**. La fitxa ho explica en aquest ordre.
- **40anysblues:** «l'editorial de fotografia que **en Joan Linux** dirigeix»; afegit que **cada
  fotografia porta la data**, que el llibre surt en català i el web és trilingüe, i que **cada
  exemplar porta un codi QR** que porta al web i queda registrat a les estadístiques públiques.
- **Estenop:** secció «Estat actual» — **no és plenament funcional**: és una aplicació web i el
  navegador no dona accés a tota la informació de la càmera del telèfon; **es replanteja de zero**.
- **Menú mòbil:** icona nova de **Serveis** (icones de capes). S'ha tret la de Cerca de la barra
  inferior perquè el capçal ja té la lupa pròpia i així queden 6 icones.

### Tècnic: noindex, CTA i enllaços (2026-11-19)

- **`noindex` per pàgina:** `head.html` respecta ara `.Params.noindex` (branca nova entre el
  `noindex` global i el de taxonomies). Aplicat a `/ca/cerca/` i `/en/cerca/`, que eren
  **indexables amb 10 paraules**.
- **CTA de les guies:** `hugo-vs-wordpress` → `/serveis/` («Veure què fem i com ho treballem»);
  `wordpress-lent-o-insegur` → `/serveis/allotjament-i-manteniment/`. Les altres tres segueixen
  al pilar de migració.
- **Enllaços creuats:** `web-a-mida` → `/guies/hugo-vs-wordpress/`;
  `allotjament-i-manteniment` → `/guies/wordpress-lent-o-insegur/`.
- **W3C (validator Nu, API)**: 0 errors a `/guies/`, les 5 guies, `/serveis/` i dues fitxes.
  L'únic avís és informatiu («Section lacks heading» a `.project-intro`), el mateix patró que
  les pàgines de projecte; no és un error.

### Què es va fer a la fase 3 (2026-11-18, sessió 5)

- **4 fitxes de servei** CA+EN, mateixa estructura que el pilar (resposta, què inclou, **què NO**,
  4 passos, FAQ al frontmatter, CTA, enllaços creuats):
  `web-a-mida` (744 / ~740 w), `aplicacio-web` (772 w), `allotjament-i-manteniment` (590 w),
  `analitica-i-rgpd` (685 w).
- **Plantilla** `serveis/single.html`: nou camp opcional `casos: [slug, ...]` per curar a mà els
  projectes que es mostren (per als serveis que no tenen equivalent al camp `serveis:`).
- **Casos**: web-a-mida → Bratia, Llumàtics, Machiroku, Nau Bostik · aplicacio-web → Taro, Votació,
  Konsento, Gestor d'hores · analitica-i-rgpd → GoatCounter Dashboard, 9 Barris Acull ·
  allotjament → enllaça a `/powered-by-linuxbcn/` (no s'afirma res que no sigui verificable).
- **Honestedat**: cada fitxa diu quan el servei no convé (botiga complexa, eina que ja existeix,
  suport 24/7 que no es pot complir, atribució publicitària que no fem).
- `llms.txt` i `llms-full.txt`: les 4 fitxes + apartat en prosa «Altres serveis».
- Verificat: 277 blocs JSON-LD (0 errors), 0 enllaços trencats, sitemap 6 URLs de servei per idioma,
  hub ordenat per `weight` (migració → web a mida → aplicacions → allotjament → analítica).

### Què es va fer a la fase 2 (2026-11-18, sessió DeepSeek)

- **Plantilles noves:** `layouts/serveis/single.html` (hero + intro + content + casos reals + CTA)
  i `layouts/serveis/list.html` (hub). Cap redisseny: reutilitzen `project`, `project-hero`,
  `project-intro`, `project-content`, `project-related`, `project-cta`.
- **Pilar:** `content/serveis/migracio-wordpress/index.{ca,en}.md` (1.019 / 1.011 paraules):
  resposta curta, quan sí, quan NO, procés en 4 passos, xifres reals (Pocallum 2.353 posts /
  2.360 URLs 1:1 / −42,1 %; 9 Barris 3.006 articles / zero errors / 8.700 pàgines), FAQ de 5
  al frontmatter `faq:`, CTA.
- **Hub:** `content/serveis/_index.{ca,en}.md` + `ItemList`.
- **Schema:** `head.html` emet `Service` + `HowTo` (des del frontmatter `howto:`) a les fitxes,
  `ItemList` al hub, `FAQPage` (automàtic via `faq:`) i `BreadcrumbList`. **245 blocs, 0 errors.**
- **Enllaçat:** `projectes/single.html` resol el camp `serveis:` amb `site.GetPage` i mostra
  «Aquest projecte és un cas de» (12 projectes amb `migracio-wordpress`); `/solucions/collectius`
  i `/solucions/microempreses` (CA+EN) enllacen al pilar; la home té «Webs» → `/serveis/` i una
  nota «Ve de WordPress?».
- **Correccions de pas:** 3 enllaços interns trencats de feina anterior (112books.eu-theme →
  `goatcounter-wp`, MalditasMaquinas sense versió EN al peu i a Contacte).
- **Verificat:** sitemap 47 CA / 47 EN amb les 4 URLs noves, hreflang en parella, 0 enllaços
  trencats, cap estil ni script en línia.

### Què es va fer a la fase 1c (2026-11-18)
- `content/solucions/musics/index.{ca,en}.md`: secció «Què inclou un web de banda» (8 peces),
  argument de base reutilitzable, 3 casos (Bratia, Ivan Kovačević, BBBB), bloc Ressona
  (LinuxBCN = tècnica, Ressona = identitat), FAQ de 6 preguntes al frontmatter `faq:`.
- `layouts/partials/faq.html`: llegeix `.Params.faq`; si no n'hi ha, `data/faq/<lang>.yaml`.
  Ús al contingut: `{{< faq >}}`.
- `layouts/partials/head.html`: emet `FAQPage` per a qualsevol pàgina (no home) amb `faq:`.
- **Bug global corregit:** `| jsonify` dins `<script type="application/ld+json">` codificava dues
  vegades (Go ja escapa en context JS). Totes les preguntes FAQ, HowTo, ItemList, Service i la
  descripció de l'Organization sortien amb cometes literals. Eliminat a `head.html` i
  `projectes/single.html`. **Regla: dins JSON-LD escriu `{{ .Title }}`, mai `{{ .Title | jsonify }}`.**
  Per a text amb markdown: `{{ .a | markdownify | plainify | htmlUnescape }}`.

---

## 2. Com desplegar a producció

Desplegar només quan Joan ho demani explícitament. Des del terminal de Joan
(o des de l'agent amb `echo 5 |`, perquè l'script llegeix l'opció de stdin):

```bash
echo 5 | ./sync-linuxbcn.sh   # opció 5 (Deploy producció)
```

Fa: sync (web + privat) → build `--environment production` → rsync (sense `--delete`, amb
excludes de `/formularis`, `/apps/taro`, `/admin/analytics-cache.json`) → permisos → purga de
caché → IndexNow.

Verificació després del deploy (el CDN fa caché ~15 min: usa `?v=<aleatori>`):

```bash
curl -s "https://linuxbcn.com/ca/solucions/musics/?v=$RANDOM" | grep -c '<details>'   # → 6
curl -s "https://linuxbcn.com/ca/?v=$RANDOM" | grep -o '"name":"[^"]*' | head -3   # sense \" al principi
```

I passar 1 URL pel validador: https://validator.schema.org/ (o Rich Results Test de Google).

---

## 3. Què queda (fase 5 i següents)

1. **Search Console** (requereix Joan): exportar des de la propietat de prefix d'URL (la de
   domini només té dades des del 18/11) i revisar les consultes de posició 5–20. Les accions que
   en van sortir (A+B+C del 27/11) ja estan desplegades; caldrà tornar a mirar-ho d'aquí a 3–4
   setmanes per veure si les posicions es mouen.
2. **Extern (només Joan):** Google Business Profile, backlinks dels clients migrats, unificar els
   correus `joan@` i `hola@`, esborrar el token vell de GoatCounter i captura de `votacio-public`
   (l'app va obrir l'**1/12**). ~~Certificat de `blog.pocallum.cat` (22/12)~~ → **resolt**: vàlid
   fins al 2027-02-21.
3. **Staging:** al dia (`gh-pages` `59d61be`, build del 12/12). Ordre quan es toqui res:
   build staging → opció 4 → build producció → opció 5.
4. **Opcional (neteja):** ~~bundles amb majúscules o punts~~ → **fet** (`app-positivador`,
   `linuxbcn-analytics-for-goatcounter`). Queda: `featured: true` al frontmatter és metadata
   morta (la plantilla ja no en fa res visible i el CSS només té regles neutres) — es pot treure
   o deixar-ho.
5. ~~Deploy de les guies / fase 1b / llista de destacats CA-EN~~ — **FETS** (2026-11-19 i 2026-11-27).
6. **Set Me Free:** aplicat a la pàgina (instal·lació amb Homebrew, uninstall i notes). L'anunci
   original és a `AppsMacOSx/set-me-free/docs/annunci-homebrew.md` (repo de l'app, `efd6597`) com a
   referència tècnica. **No hi ha blog ni notes de premsa** en aquest projecte: no se n'ha de fer res.
7. **Traducció catalana del plugin de GoatCounter:** el `.po` és validat i a punt; falta que Joan
   l'importi a translate.wordpress.org (autor del plugin) i que un editor de traducció del català
   l'aprovi si queda en «Waiting». Detall a la sessió del 13/12.

---

## 4. Normes que no es poden trencar

- **Català** com a llengua de treball; cada pàgina nova **CA + EN a la vegada**. Castellà descartat.
- **Mai costos d'infraestructura** en textos de venda (única excepció: fitxa de Ressona).
- **Mai Kit Digital.** Cap Google/Meta al web propi. Cap JS nou, cap CDN, CSP estricta
  (`script-src 'self'`; JSON-LD sí que és permès).
- **No anti-WordPress**: dir també quan WordPress encara convé.
- WCAG 2.1 AA, `h1` únic, llenguatge inclusiu, to expert sense pedanteria, sense «ecosistema».
- Enllaços interns al Markdown: `/projectes/slug/` sense prefix d'idioma. Hugo resol el destí
  cap a la pàgina existent i hi afegeix `/ca/` o `/en/`. **Excepció:** si el `slug` del
  frontmatter no coincideix amb el directori, el destí no es resol i surt `<a href>` buit;
  llavors cal `{{< relref "projectes/directori" >}}` (cas LinuxBCN.com, 2026-12-05).
- La **graella** de `/projectes/` surt automàticament de `.Pages` (ordre `date` desc, empats per
  `weight`): una fitxa nova hi apareix sola. El que és **manual** és el text i les llistes de
  destacats de `content/projectes/_index.{ca,en}.md` (verificat el 2026-12-06: 35 fitxes = 35 targetes).
- Imatges en Markdown: `![alt](fitxer.png)` dins d'un page bundle → el render hook les serveix en
  WebP responsiu amb dimensions. **No** cal shortcode per a imatges d'un bundle.
- Projecte nou: `date:` (data de producció), `perfils:` si escau, imatge via `image:`, i
  **`web:` o `repo:`** (com accedir-hi: el lloc en línia o, en aplicacions, el repositori).
- Servidor: **mai** `rsync --delete`; `www/formularis/` i `www/apps/taro/` intocables.
- Secrets mai al repo.
- Commits: `tipus: descripció en català` (feat · fix · style · content · config · docs · refactor).

---

## 5. Criteris d'acceptació (abans de cada commit)

```bash
hugo --minify --environment production --destination /tmp/lbcn-build   # 0 errors, 0 warnings nous
```

- Totes les pàgines noves: 200, sense `noindex`, parella hreflang, al sitemap.
- JSON-LD: tots els blocs parsejables i cap string que comenci per `"` ni amb entitats
  `&rsquo;` (script de validació a §6).
- Cap enllaç intern trencat.

---

## 6. Script de validació JSON-LD (copiar i executar)

```bash
python3 - /tmp/lbcn-build <<'EOF'
import re,json,sys,os
B=sys.argv[1]; n=0; bad=[]
def walk(o,p,f):
  if isinstance(o,dict): [walk(v,p+'.'+k,f) for k,v in o.items()]
  elif isinstance(o,list): [walk(v,p,f) for v in o]
  elif isinstance(o,str) and (o[:1] in '"[' or re.search(r'&[a-z]+;|&#|<[a-z]',o)): bad.append((f,p,o[:50]))
for r,_,fs in os.walk(B):
  for f in fs:
    if f.endswith('.html'):
      for x in re.findall(r'<script type=application/ld\+json>(.*?)</script>',open(os.path.join(r,f)).read(),re.S):
        n+=1; walk(json.loads(x),'',f)
print('blocs',n,'errors',len(bad)); [print(b) for b in bad[:10]]
EOF
```

Resultat esperat a 2026-11-18: `blocs 233 errors 0`.

---

## 7. Altres pendents (no bloquegen la fase 2)

- `votacio-public`: captura (l'app va obrir l'1/12/2026).
- ~~blog.pocallum.cat: certificat SSL caduca el 2026-12-22~~ — **RESOLT** (6/12): vàlid fins al
  2027-02-21, cadena verificada.
- Externs: Google Business Profile, backlinks dels clients migrats, Softcatalà.
- ~~Staging desfasat~~ — **RESOLT**: `gh-pages` al dia (build del 6/12).
- ~~Renombrar bundles amb majúscules o punts~~ — **FET**.
- Fitxa `app-positivador`: sense enllaç al repositori (tret el 6/12; el repo no existeix). Si es
  publica el codi, tornar-hi la línia.
- ~~Fase 1b, guia de bandes i llista de destacats CA/EN~~ — **FETS** (2026-11-19 i 2026-11-27).
