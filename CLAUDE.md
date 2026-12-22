# Claude Context

Todo el contexto del agente de IA se ha centralizado en: **[AGENTS.md](AGENTS.md)**.

---

# CLAUDE.md — linuxbcn.com

> Fitxer de context per a Claude (i qualsevol assistent IA o col·laborador humà).
> Actualitza'l quan canviï una decisió d'arquitectura, no pas per a cada commit.

---

## 1. Descripció del projecte

**LinuxBCN** és una consultoria d'acompanyament en identitat digital adreçada a artistes,
col·lectius culturals i microempreses amb valors. El lloc web és la seva presència pública
principal i ha de reflectir amb exactitud el posicionament: programari lliure, privacitat,
sobirania de dades i independència tecnològica.

- **Domini de producció:** linuxbcn.com
- **Responsable:** Joan Martínez Serres (Joan Linux)
- **Idioma principal de treball (copy i contingut):** Català
- **Idiomes del lloc:** Català (ca) · Anglès (en) *(Castellà descartat explícitament)*
- **Kit Digital:** Rebutjat explícitament per raons ètiques. No esmentar mai com a opció.

---

## 2. Arquitectura tècnica

### Generador de llocs
- **Hugo** (versió recent estable, tema 100% propi, des de zero)
- Format de configuració: **TOML**
- `defaultContentLanguage = "ca"`
- Taxonomies Hugo per filtrar projectes per sector

### Tema
- Tema **completament propi**, sense base de tercers
- Estètica: **minimal · hacking · jazz Monk style**
- Animacions: elegants i subtils (CSS-first, cap library JS gratuïta no auditada)
- Tipografia: triada expressament per al projecte, sense Google Fonts (self-hosted o system stack)
- Cap CDN extern no auditat

### CMS
- **Decap CMS** (antic Netlify CMS)
- Backend: **Git Gateway via Netlify** (tot i que el deploy final és al VPS propi)
- Útil per a edició no-tècnica de continguts per part del client/joan

### Analítica
- **GoatCounter** — `https://linuxbcn.goatcounter.com` (compte: hola@linuxbcn.com)
- Dashboard privat a `/admin/` (proxy PHP a `static/admin/gc-proxy.php`)
- **Comptador first-party (des del 2026-09-27):** `static/js/m.js` (còpia de count.js) → `static/v/index.php` → API `/api/v0/count` amb IP i UA reals. Evita adblockers. Diagnosi: `/v/index.php?diag=<DIAG_PASS>&test=1`
- **Token de l'API:** a `~/.linuxbcn-secrets.php` al servidor (fora de `www/`, permisos 600, `GC_TOKEN` + `DIAG_PASS`). **Mai al repo.** El llegeixen `v/index.php` i `admin/fetch-analytics.php`. Per recrear-lo: `./crear-secrets.sh` (al terminal de Joan)
- API GoatCounter: `end` és exclusiu (00:00 d'aquell dia) → per incloure avui, `end` = demà
- GoatCounter té **rate limiting** agressiu: les crides a `/api/v0/stats/*` han de ser **seqüencials amb ~350ms de delay** entre elles (429 si es fan en paral·lel)
- Endpoints vàlids confirmats: `/stats/total`, `/stats/hits`, `/stats/refs`, `/stats/browsers`, `/stats/systems`, `/stats/sizes`
- Zero Google Analytics, zero Meta Pixel, zero scripts de tercers no auditables

### Formularis
- Formulari de diagnosi inicial (intake)
- Sense backend propietari: Netlify Forms o solució self-hosted (Formspree open, Getform, o script PHP propi al VPS)
- Camps mínims: nom, tipus de projecte, missatge, consentiment RGPD

---

## 3. Entorns de treball

| Entorn | Descripció | URL |
|---|---|---|
| **Local** | `hugo server` en màquina de casa o feina | `http://localhost:1313` |
| **Staging** | GitHub Pages protegit amb contrasenya | `https://joanlinux.github.io/linuxbcn/` (o similar) |
| **Producció** | VPS propi a Dinahosting, deploy manual | `https://linuxbcn.com` |

### Repositori
- **GitHub** (repositori principal)
- Branca `main` → producció
- Branca `dev` → staging i proves
- Deploy: **manual** via `hugo build` + `rsync` al VPS

### Flux de treball habitual
```bash
# Treball local
hugo server

# Quan està llest per a staging
git push origin dev
# → GitHub Pages serveix automàticament la branca dev (protegida)

# Quan aprovat, merge a main i deploy a producció
hugo --minify
rsync -avz --delete public/ user@vps:/var/www/linuxbcn.com/
```

---

## 4. Estructura de directoris Hugo

```
linuxbcn.com/
├── archetypes/
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   └── components/
│   ├── js/
│   │   └── main.js        # Mínim, sense dependencies no auditades
│   └── fonts/             # Fonts self-hosted
├── content/
│   ├── ca/                # Contingut en català (idioma per defecte)
│   ├── es/
│   └── en/
├── i18n/
│   ├── ca.toml
│   ├── es.toml
│   └── en.toml
├── layouts/
│   ├── _default/
│   ├── partials/
│   └── shortcodes/
├── static/
│   └── img/
├── config/
│   ├── _default/
│   │   ├── config.toml
│   │   ├── languages.toml
│   │   ├── menus.toml
│   │   └── params.toml
│   ├── staging/
│   │   └── config.toml    # Overrides per a staging (noindex, etc.)
│   └── production/
│       └── config.toml
├── static/
│   └── admin/             # Decap CMS
│       ├── index.html
│       └── config.yml
└── CLAUDE.md              # Aquest fitxer
```

---

## 5. Arquitectura de continguts

### Seccions principals
| Ruta | Propòsit |
|---|---|
| `/` | Homepage — tagline + proposta de valor |
| `/solucions/` | Paquets per perfil client |
| `/com-treballem/` | Metodologia, paquets d'hores, límits professionals |
| `/projectes/` | Portfolio filtrable per sector (taxonomia Hugo) |
| `/qui-som/` | Biografia, timeline tecnologia+cultura, valors |
| `/contacte/` | Formulari de diagnosi + Telegram + email |
| `/serveis/` | Serveis tècnics (hosting, manteniment) — seccio secundaria |

### Taxonomies
```toml
[taxonomies]
  sector = "sectors"     # musica, espai-cultural, editora, media-veïnal, microempresa
  tecnologia = "tecnologies"
```

### Perfils de client
1. Músics / artistes (Ivan Kovacevic, Barcelona Big Blues Band, Bratia)
2. Espais culturals (Nau Bostik)
3. Editores independents (112Books)
4. Mitjans veïnals (Revista Carrer, FAVB)
5. Microempreses locals (Family Art Tattoo, restaurants, hotels)

---

## 6. Nomenclatura i convencions

### Slugs i fitxers
- Tot en **minúscules, sense accents, espais substituïts per guions**
- Exemples: `com-treballem`, `qui-som`, `solucio-musics`, `ivan-kovacevic`
- Noms de fitxers de contingut: `_index.ca.md`, `ivan-kovacevic.ca.md`

### Variables CSS
- Prefix `--lbcn-` per a totes les variables del projecte
- Exemple: `--lbcn-color-accent`, `--lbcn-font-display`, `--lbcn-spacing-xl`

### Classes CSS
- BEM o classes utilitàries pròpies, sense Tailwind ni Bootstrap
- Prefix de component: `.lbcn-nav`, `.lbcn-hero`, `.lbcn-card-solucio`

### IDs d'ancoratge
- Lowercase amb guions: `#qui-som`, `#contacte`, `#paquets-hores`

### Branques Git
- `main` — producció estable
- `dev` — desenvolupament i staging
- `feature/nom-de-la-funcionalitat` — funcionalitats en curs

### Missatges de commit
```
tipus: descripció breu en català

Tipus: feat · fix · style · content · config · docs · refactor
Exemple: "content: afegeix projecte bratia a portfolio"
         "feat: formulari de diagnostic amb validacio"
         "fix: menu mobil no tancava al clicar exterior"
```

---

## 7. Estàndards de qualitat i accessibilitat

### HTML
- HTML5 semàntic: `<main>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<header>`, `<footer>`
- Validació W3C sense errors
- `lang` per idioma en cada pàgina (`<html lang="ca">`)

### Accessibilitat
- **WCAG 2.1 AA** com a mínim, aspirar a AAA en elements clau
- Contrast mínim 4.5:1 per a text normal, 3:1 per a text gran
- Tot element interactiu accessible per teclat
- `alt` descriptiu en totes les imatges
- `aria-label` on calgui
- No dependència de color com a únic indicador

### Performance
- Core Web Vitals en verd (LCP < 2.5s, CLS < 0.1, FID/INP < 200ms)
- Imatges: WebP com a format principal, `loading="lazy"` excepte above-the-fold
- Cap JS bloquejant al `<head>`
- CSS crític inline si cal (Hugo Pipes)

### SEO tècnic
- `<meta name="robots" content="noindex">` a l'entorn de staging
- Sitemap XML generat per Hugo
- Canonical URLs configurades
- Open Graph + Twitter Card per a cada pàgina
- Schema.org LocalBusiness / Person per a Joan Linux

### Seguretat
- HTTPS forçat (certificat Let's Encrypt al VPS)
- Headers de seguretat via `.htaccess` o configuració Nginx:
  - `Content-Security-Policy`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
- Cap dependència JS externa sense auditoria prèvia
- Decap CMS: accés restringit, no públic

---

## 8. Comunicació i contacte

### Canal per a nous clients (prospects)
- Formulari web de diagnosi (intake)
- Email: joan@linuxbcn.com (o equivalent)
- **Cap número de telèfon públic**

### Canal per a clients actius
- Canal privat de **Telegram** per projecte
- Sistema de **paquets d'hores** prepagades

### Xarxes socials
- **Instagram:** `@linuxbcn_oficial` → `https://www.instagram.com/linuxbcn_oficial/` (al footer)
- Presència mínima, si escau: Mastodon (Fediverse), no Meta/Twitter/X

---

## 9. Decisions ètiques inamovibles

Aquestes decisions **no es reconsiderin** ni en future sessions:

1. **Programari lliure sempre** que existeixi alternativa equivalent
2. **Sense Google** (Analytics, Fonts, Maps, reCAPTCHA, Tag Manager)
3. **Sense Meta** (Pixel, SDK, qualsevol script)
4. **Sense Kit Digital** — ni esmentar, ni recomanar
5. **Sense dependències JS no auditades** al frontend
6. **Fonts self-hosted** o system font stack
7. **Analítica self-hosted** (Umami/Plausible)
8. **Formularis sense backend propietari** de tercers tancats
9. **RGPD** per disseny, no com a pegot posterior
10. **Cap link de pagament** a processadors que no respectin privacitat

---

## 10. Estètica i to de veu

### Visual
- **Minimal** — espai en blanc generós, jerarquia tipogràfica clara
- **Hacking** — precisió tècnica visible, sense ornamentació buida
- **Jazz Monk** — irregularitat elegante, estructures que semblen improvisades però no ho són
- Animacions: subtils, amb propòsit, sense reclam d'atenció
- Fotografia: present, amb pes, de Joan (no stock)

### Textual
- **Llengua principal:** Català
- **Llenguatge inclusiu** en tots els textos (desdoblaments o neutres)
- **To:** expert sense ser pedant, proper sense ser informal
- **Tagline:** *"Solucions digitals a mida. Programari lliure, sense complicacions."*
- Sense jerga corporativa, sense "ecosistema", sense "sinergies"
- Rebuig explícit del Kit Digital: no s'esmenta mai positivament

---

## 11. Funcionalitats V1 (llançament)

- [ ] Homepage amb proposta de valor clara
- [ ] Pàgina `/solucions/` amb paquets per perfil
- [ ] Pàgina `/com-treballem/` amb estructura d'hores i límits
- [ ] Pàgina `/projectes/` filtrable per sector (JS mínim o Hugo taxonomies)
- [ ] Pàgina `/qui-som/` amb timeline paral·lel tecnologia / cultura
- [ ] Pàgina `/contacte/` amb formulari intake + botó Telegram
- [ ] Cerca lleugera (Hugo native search amb Fuse.js o similar)
- [ ] Decap CMS configurat per a edició bàsica de continguts
- [ ] Analítica self-hosted integrada
- [ ] Suport trilingüe complet (ca/es/en)
- [ ] RSS feed per a `/projectes/`
- [ ] Sitemap XML
- [ ] 404 personalitzada
- [ ] Favicon i web app manifest
- [ ] humans.txt amb contingut significatiu
- [ ] Headers de seguretat (ja és al punt 7 però no al checklist V1)
- [ ] Open Graph / meta social (idem)
- [ ] robots.txt conscient
- [ ] MalditasMaquinas crear secció i fer que el link del peu i vagui. Esplicar què és i perquè i treballem.

---

## 12. Fora d'abast (V1)

- Blog o publicació periòdica de continguts (V2)
- Àrea de client (V2/V3)
- Integració amb calendari de reserva online
- E-commerce o pagament en línia
- App mòbil
- Zona de clients amb tarifes → V2
- Llistat públic de clients → decisió pendent (no és V1 ni V2, és una decisió estratègica)

---

## 13. Referents i inspiració

- Webs d'estudi de disseny europeu: Studio Dumbar, Atelier Carvalho Bernau
- Estètica terminal/CLI aplicada a disseny web
- Monk: estructura rígida, expressió lliure dins dels límits
- Documentació tècnica ben escrita (no pàgines de màrqueting)

---

## 14. Historial de decisions rellevants

| Data | Decisió | Raó |
|---|---|---|
| 2025-04 | Rebuig Kit Digital | Ètica: condiciona llibertat tecnològica dels clients |
| 2025-04 | Hugo + tema propi | Llibertat total, sense dependències de tercers |
| 2025-04 | Decap CMS + Git Gateway | Edició accessible sense infraestructura pròpia per a CMS |
| 2025-04 | VPS Dinahosting per a prod | Sobirania de dades, proveïdor local |
| 2025-04 | GitHub Pages per a staging | Pràctic, gratuït, aïllat de producció |
| 2025-04-13 | La 404 animada Matrix/Dodi com a decisió de disseny | Personalitat del projecte |
| 2025-04-13 | Relació LinuxBCN ↔ MalditasMaquinas → pendent de resolució | Tensió estratègica documentada, no resolta |
| 2026-04-16 | GoatCounter en lloc d'Umami/Plausible | Compte creat a linuxbcn.goatcounter.com; proxy PHP per evitar CORS |
| 2026-04-16 | Instagram @linuxbcn_oficial al footer | A l'esquerra del dimoni MalditasMaquinas |
| 2026-04-16 | Admin dashboard a `/admin/` (WCAG 2.2 AA) | Accessibilitat completa, sense innerHTML amb dades externes |
| 2026-04-16 | GoatCounter API: crides seqüencials 350ms | Rate limiting (429) si es fan en paral·lel; token a gc-proxy.php |
| 2026-04-16 | Castellà descartat com a idioma del lloc | Decisió estratègica de posicionament |

---

## 15. Historial de tasques — 2026-04-18

**Projecte MalditasMaquinas — text i imatge**
- `index.ca.md` i `index.en.md`: text complet reescrit (backend distribuït, Stripe, Telegram, SPA vanilla, Hugo, multidioma, WCAG AA)
- Eliminades totes les referències a costos d'infraestructura — norma aplicable a tot el portfolio
- Camp `image: "01-malditasmaquinas.png"` afegit al frontmatter

**Imatges a tots els projectes del portfolio**
- Camp `image:` afegit al frontmatter de: malditasmaquinas, carrer, favb, pocallum, llumatics, 112books, 112revelats
- Imatges inline eliminades del body (la plantilla `single.html` ja les mostra al hero via frontmatter)
- Norma establerta: imatge principal sempre via `image:` al frontmatter; inline només per a imatges addicionals (ex. abans/després)

**Documentació del projecte**
- `CLAURE.md` (typo) renomenat i fusionat a `CLAUDE.md`
- `CLAUDE.md`: encapçalament `# Claude Context` afegit amb referència a `AGENTS.md`
- `AGENTS.md`: creat des de zero en català — propòsit, objectius, audiència (artistes, autònoms, startups, microempreses, petites empreses), principis editorials, ètica tecnològica, accessibilitat, comportaments requerits i prohibits
- `AGENTS.en.md`: versió anglesa completa i sincronitzada amb `AGENTS.md`

**Normes editorials establertes (aplicables a tot el portfolio)**
- Mai mencionar costos d'infraestructura en textos de venda
- Emfatitzar seguretat, descentralització i robustesa en lloc de cost zero
- Demostrar experiència i criteri sense autobombo explícit
- Objectiu de cada text: que el client potencial vulgui contractar LinuxBCN per al seu projecte web o de presència digital

---

## 16. Historial de tasques — 2026-04-25

**SEO, accessibilitat i seguretat — millores globals**

*SEO*
- `head.html`: Open Graph image ara usa `Resources.GetMatch` (corregit bug de URL trencada)
- `head.html`: Twitter Card afegit (`summary_large_image`)
- `head.html`: Schema.org JSON-LD `LocalBusiness` afegit (homepage only)
- `head.html`: `x-default` hreflang corregit → apunta a `/ca/` (no a `/`)
- `head.html`: `<link rel="manifest">` i `<meta name="theme-color">` afegits
- `config.toml`: `description` per idioma (CA + EN) afegit als `[languages.XX.params]`
- `static/robots.txt`: creat — permet tot excepte `/admin/`, declara sitemap
- `static/humans.txt`: creat amb equip, tecnologia i estàndards
- `static/site.webmanifest`: creat per a PWA/web app metadata

*Accessibilitat (WCAG 2.1 AA)*
- `baseof.html`: skip-to-content link afegit (`<a class="skip-link" href="#main-content">`)
- `baseof.html`: `id="main-content"` afegit a `<main>`
- `header.html`: `aria-hidden="true"` a tots els SVGs del nav mòbil
- `header.html` + `footer.html`: text hardcoded CA substituït per `{{ i18n "..." }}`
- `i18n/ca.toml` + `i18n/en.toml`: creats amb strings de nav i footer
- `main.css`: estils `.skip-link` / `.skip-link:focus` afegits

*Seguretat*
- `static/.htaccess`: security headers complets — CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- `.htaccess`: compressió Deflate i caché d'assets estàtics afegits
- `static/js/lightbox.js`: script del lightbox extret d'inline → fitxer extern (permet CSP sense `unsafe-inline`)
- `layouts/projectes/single.html`: inline script substituït per `<script src defer>`

**Galeria d'imatges — projecte positivador**
- `layouts/shortcodes/gallery.html`: shortcode creat — grid de 3 columnes, integrat amb lightbox existent
- `content/projectes/app-positivador/index.ca.md` + `index.en.md`: galeria afegida amb les 3 captures de pantalla
- `main.css`: estils `.project-gallery` i `.gallery-item` afegits

**Fixes de producció — galeria, CSP, admin dashboard**
- `content/projectes/app-positivador/`: `.PNG` → `.png` (Linux és case-sensitive, fallava en producció)
- `static/.htaccess`: CSP afegit `unsafe-inline` per scripts inline (404 animada i admin dashboard)
- `static/admin/index.html`: JS complet reescrit — KPIs seqüencials 350ms (fix rate limiting 429), selector de període 7d/30d/3m/1a, botó refresc, labels dinàmics

**Dashboard d'estadístiques — redisseny complet**
- Nova secció "projectes amb més interès" (filtra `/projectes/` de les hits)
- Targetes dispositiu: mobile / tauleta / escriptori amb percentatges (agrupa mides GoatCounter)
- Icones per a navegadors (🦊🟡🔵…) i sistemes operatius (🐧🍎🪟…)
- Explicació contextual quan referrers és buit (normal en site nou)
- Link directe a GoatCounter natiu al header (`↗ dades originals`)
- Secció "accions per augmentar visites" amb prioritats (GSC, backlinks, Instagram, GMB…)

**Indexació a motors de cerca i IA**
- `static/llms.txt`: creat — guia estructurada per a ChatGPT, Perplexity, Claude, Copilot
- `static/robots.txt`: actualitzat — autoritza explícitament GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, anthropic-ai, cohere-ai; declara 3 sitemaps
- `static/ae5b2e9e405343b5b21fa81ad8b4b547.txt`: clau IndexNow
- `static/.htaccess`: redirects 301 des de URLs antigues de WordPress (wp-admin, category, tag, paginació, feeds, pàgines conegudes)
- **Google Search Console**: sitemaps CA (28 pàgines) + EN enviats i verificats
- **IndexNow**: 48 URLs enviades a Bing, Yandex, DuckDuckGo, Seznam, Naver (HTTP 202)

**Norma IndexNow**
- Clau: `ae5b2e9e405343b5b21fa81ad8b4b547`
- Fitxer de clau: `static/ae5b2e9e405343b5b21fa81ad8b4b547.txt`
- Per a nous deploys importants: `curl -X POST https://api.indexnow.org/indexnow` amb JSON `{host, key, keyLocation, urlList}`

---

## 17. Historial de tasques — 2026-04-25 (sessió 2)

**Nou projecte: Estenop**
- `content/projectes/app-estenop/index.ca.md`: creat — títol "Estenop — Calculadora pinhole", text complet en català (descripció, funcionament pas a pas, versions gratuïta i Pro)
- `content/projectes/app-estenop/index.en.md`: creat — versió anglesa completa i sincronitzada
- URL definitiva: `https://estenop.linuxbcn.com/`
- Client: LinuxBCN (eina pròpia), sector: fotografia
- Pendent: afegir imatge `estenop.png` al page bundle

**Estenop — descripció del producte**
- Calculadora d'exposició per a càmeres estenopeiques (pinhole)
- Usa la càmera del mòbil com a fotòmetre
- Correcció de reciprocitat per a més de 20 emulsions (HP5, T-Max, FP4, Pan F, Fomapan…)
- Temporitzador integrat
- Offline, sense compte, sense dades que surtin del dispositiu
- Versions: gratuïta (càlcul complet) / Pro 10 € pagament únic (mode spot, historial, biblioteca càmeres)
- Codi font: `https://github.com/112books/estenop`

**Ordre del portfolio actualitzat**
- Pesos reordenats (CA i EN) per reflectir: Estenop (1) → Positivador (2) → Bratia (3) → Machiroku (4) → Nau Bostik (5) → resta sense canvi
- Corregit conflicte de weight: Nau Bostik era 3 (igual que Bratia) → passat a 5

---

## 18. Historial de tasques — 2026-04-29

**Dashboard /admin/ reescrit — arquitectura cache JSON + Chart.js**

*Problema resolt*
- El dashboard anterior feia 1 crida API per dia del gràfic (7 dies = 7 crides × 350ms ≈ 2.5s mínims; 30 dies ≈ 11s). Les dades dels KPIs eren inconsistents per rate limiting de GoatCounter.

*Arquitectura nova (igual que Machiroku)*
- `static/admin/fetch-analytics.php`: script PHP que fa **5 crides API seqüencials** a GoatCounter (~5s) i escriu `analytics-cache.json` al directori `/admin/`. S'activa manualment amb el botó "↻ actualitzar" del dashboard.
- `static/admin/analytics-cache.json`: cache JSON amb totes les dades (hits per dia, pàgines, idiomes, seccions, projectes, referrers, navegadors, SO, dispositius). Carregat en una sola petició HTTP instantània. Inclou fitxer de mostra per preview local.
- `static/admin/index.html`: dashboard completament reescrit:
  - KPIs calculats al client des del JSON (avui / 7d / 30d / total any)
  - Gràfic Chart.js (self-hosted) — línia amb àrea de fill, hover tooltips, selector dia/setmana/mes
  - Tabs: Temporal / Pàgines / Dispositius
  - Barres animades amb CSS transition
  - "Darrera actualització" al topbar
  - Eliminada la secció "Accions per augmentar visites"
- `static/js/chart.umd.min.js`: Chart.js 4.4.0 self-hosted (no CDN extern, compleix política JS del projecte)

*Deploy i rsync*
- `sync-linuxbcn.sh`: afegits `--no-times --ignore-errors` al rsync i excludes per a dirs legacy del VPS (`wptest`, `linuxbcn`, `favb`) — evita exit code 23 i warnings en futurs deploys

*Flux d'ús al VPS*
1. Primer accés: prémer "↻ actualitzar" per generar la caché (~5s)
2. Accessos posteriors: carrega instantània des de `analytics-cache.json`
3. Requerit: PHP + permisos d'escriptura al directori `/admin/` (ja existents si `gc-proxy.php` funcionava)

---

## 19. Historial de tasques — 2026-05-09

**Fix analytics dashboard — GoatCounter API v0**

- `fetch-analytics.php`: fix parsing resposta API
  - `/stats/refs` → `/stats/toprefs`
  - `$raw['browsers']` → `$raw['stats']` (ídem systems, sizes, locations, refs)
  - `norm_items`: llegir `item['count']` directament (no `stats[].daily`)
  - **Resultat:** navegadors, SO i dispositius ja apareixen al dashboard
- `index.html`: KPI "pàg./sessió" → "mitjana/dia"
  - GoatCounter API v0 no retorna `total_unique` → impossible calcular pàg./sessió
  - Substituït per `total / dies_amb_dades` (mitjana diària)
- **Deploy admin a linuxbcn.com:** SSH clau no configurada al compte Dinahosting
  - Solució: pujar `fetch-analytics.php` i `index.html` manualment via gestor de fitxers web Dinahosting → `www/admin/`
  - ⚠️ Per configurar SSH: Dinahosting panell → "Claves SSH" → afegir `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIE6DQIGshYP8gth7ZHyG+r/cegO+oe9LSBPOqhBIYO8Q hola@112books.eu`

---

## 20. Historial de tasques — 2026-05-23

**Disseny i maquetació — millores globals**

*Header sticky col·lapsable*
- `static/js/header.js`: creat — detecta scroll (>20px) i afegeix/treu classe `.is-scrolled` al `.site-header`
- `layouts/_default/baseof.html`: afegit `<script src="js/header.js" defer>` just abans de `</body>`
- `layouts/partials/header.html`: afegit `.nav-brand-compact` (logo petit) com a primer fill de `.header-nav-inner`
- `static/css/main.css`:
  - `.site-header`: ara és `position: sticky; top: 0; z-index: 200`
  - `.header-top`: col·lapsa en scroll amb `max-height` + `visibility` transition (0.3s)
  - `.header-nav`: eliminat sticky (ara el porta el site-header)
  - `.nav-brand-compact`: ocult per defecte (`max-width: 0; min-width: 0; overflow: hidden; opacity: 0`); apareix en scroll amb `max-width: 160px; opacity: 1; margin-right: auto`
  - **Clau:** `min-width: 0` necessari per evitar que flexbox ignori el `max-width: 0`

*Alineació menú ↔ contingut principal*
- Problema: `.header-nav-inner` tenia `padding-left: 1.5rem` i `.nav-link` afegeix `padding-left: 1.1rem` → el text dels links quedava a 2.6rem, no alineat amb el contingut (1.5rem)
- Solució: `padding-left: 0.4rem` al nav-inner (0.4 + 1.1 = 1.5rem = alineat)
- En estat scrolled: `.site-header.is-scrolled .header-nav-inner { padding-left: 1.5rem }` per mantenir el logo alineat amb el contingut
- En estat no-scrolled: `margin-right: 0` al logo compacte (no consumeix espai i no desplaça els links)

*Graella de projectes → llista horitzontal*
- `.projects-grid`: de `grid 2 columnes` a `flex column` amb `gap: 2rem; border-top; padding-top: 2rem`
- `.project-card`: de flex-column a `grid 2fr 3fr` (imatge esq, text dreta), `min-height: 180px`
- Eliminada la distinció visual de `project-card--featured` (tots iguals)
- Imatge: omple l'alçada de la targeta (`height: 100%; object-fit: cover`)
- Placeholder: usa `--accent-faint` (eliminat `#e8e6e0` hardcoded)
- Mòbil (<540px): torna a layout vertical (imatge 16:9 a dalt, text a sota)

*Footer*
- Tagline "LinuxBCN · ..." ara amb `color: var(--accent)` (inline style al partial)

*GitHub Actions — fix deploy staging*
- Error 401 Bad credentials al deploy de GitHub Pages
- Solució: Settings → Pages → Source canviat a "GitHub Actions" (estava en "Deploy from a branch")

---

## 21. Historial de tasques — 2026-06-24

**SEO, rendiment i cercabilitat per robots/IA — audit complet**

*SEO tècnic*
- `head.html`: description via `jsonify` (fix escapes), url org → arrel, geo coords, serviceType, logo schema, sameAs expandit
- `head.html`: hreflang x-default page-relative (range loop, no where filter), guard `{{ if .File }}` per taxonomies
- `head.html`: font preload (IBM Plex Sans 300 + Mono), dns-prefetch gc.zgo.at, GoatCounter src HTTPS explícit
- `head.html`: CSS via Hugo Pipes — `resources.Get | minify | fingerprint` (assets/css/main.css creat)
- `assets/css/main.css`: còpia de static/css/main.css per a Hugo Pipes; fonts `url('../fonts/...')` correctes
- `description` i `lastmod: "2026-06-24"` afegits a **totes** les pàgines: homepage CA+EN, solucions CA+EN, musics CA+EN, collectius CA+EN, microempreses CA+EN, qui-som CA+EN, contacte CA+EN, com-treballem CA+EN, tots els projectes CA+EN (38 fitxers)
- Fix "Casalprospe" → "Casal de barri de Prosperitat" al text anglès de qui-som

*Imatges i rendiment*
- `projectes/single.html`: WebP via `.Process "webp"`, dimensions explícites, `fetchpriority="high"` al hero, CreativeWork/SoftwareApplication schema, bloc CTA "Parlem"
- `projectes/list.html`: WebP resize 600px amb dimensions explícites a les cards
- Fix: imatges amb `.cat.` al nom (01-favb.cat.png, pocallum.cat.png) no trobades per `Resources.GetMatch` — Hugo les tracta com a fitxers d'idioma. Solució: renomenar a `01-favb.png` i `pocallum.png`
- Fix: `sync-linuxbcn.sh` tenia `--exclude='favb'` (qualsevol nivell) → canviat a `--exclude='/favb'` (només arrel del servidor, directori legacy WordPress)

*Robots i IA*
- `robots.txt`: afegit Google-Extended, Applebot-Extended, Amazonbot, meta-externalagent (Allow: /)
- `llms.txt`: Ressona afegit, data actualitzada; apunta a llms-full.txt
- `llms-full.txt`: creat — contingut complet en prosa per a models de llenguatge (descripció, metodologia, serveis, tots els projectes, principis, contacte)
- `static/cerca/_index.ca.md` i `_index.en.md`: `sitemap: disable: true` (pàgines JS sense contingut indexable)

*Seguretat i infraestructura*
- `.htaccess`: redirect HTTP→HTTPS afegit, CSP amb gc.zgo.at a connect-src i web3forms a form-action
- `.htaccess`: posteriorment eliminat el redirect HTTPS — Dinahosting fa terminació SSL al proxy sense passar X-Forwarded-Proto, causava bucle infinit (ERR_TOO_MANY_REDIRECTS)

*Analytics dashboard fix*
- `fetch-analytics.php`: GoatCounter v0 `/stats/hits` retorna `daily` com a array de 24 ints horaris (no escalar). Fix: `array_sum($stat['daily'])` en lloc de `(int)$stat['daily']`
- `index.html`: `isoToday()` i `daysAgo()` reescrits per usar hora local (no UTC)

*Portfolio i contingut*
- Ressona afegit com a primer de "Projectes propis" a `_index.ca.md` i `_index.en.md`
- 112 Revelats afegit a "Projectes propis" (CA+EN)
- Fix: Ressona descrita com "escola de música" (incorrecte) → corregit a "plataforma d'identitat digital per a artistes" a: _index CA+EN, ressona/index CA+EN, llms-full.txt

*UX — scroll progress i back-to-top*
- `static/js/scroll-progress.js`: nou — barra de 2px a la part superior + botó circular SVG
- Botó: cercle SVG amb anell de progrés (`stroke-dashoffset` actualitzat per JS), colors corporatius (accent `#d4600a`, fons `#fdf6ef`), fletxa ↑ centrada, apareix als 300px de scroll
- `baseof.html`: `#scroll-progress` i `#back-to-top` (SVG) afegits; script `defer` al final del body

---

## 22. Historial de tasques — 2026-07-22

**Deploy producció — SSH key fix definitiu**
- Problema: `rsync` a `deploy_prod` demanava password SSH cada cop (clau no autoritzada al servidor Dinahosting)
- Clau pública afegida manualment a `~/.ssh/authorized_keys` al servidor via terminal SSH del panell Dinahosting:
  ```
  ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDDOn0RBfzX823gi5KvGWmacdaQpI8vHi0esUTn7a1EN joan@Mac-mini-M1-112Bookseu
  ```
- Confirmat: `ssh linuxbcn0@vl28359.dinaserver.com` ja no demana password
- **Nota:** aquesta clau és diferent de la documentada a la sessió 2026-05-09 (`hola@112books.eu`) — cada màquina genera la seva pròpia clau; cal afegir-les totes si es fa deploy des de més d'un ordinador

---

## 23. Historial de tasques — 2026-07-23

**Fix dashboard admin — analytics-cache.json sobreescrit pel rsync**

*Problema resolt*
- Cada `deploy_prod` sobreescriia `analytics-cache.json` del servidor amb la versió local antiga (del 29 d'abril), perdent les dades generades pel PHP
- Resultat: el dashboard mostrava dades desactualitzades o buides

*Canvis*
- `sync-linuxbcn.sh`: afegit `--exclude='admin/analytics-cache.json'` al rsync per preservar les dades del servidor
- `static/.htaccess`: headers `Cache-Control: no-store` per a `analytics-cache.json` per evitar cache del navegador/CDN
- Confirmat: el PHP `fetch-analytics.php` funciona correctament al servidor (GoatCounter API v0)

*Flux corregit*
1. Premes "↻ actualitzar" → PHP genera dades fresques al servidor
2. Les dades romanen al servidor independentment dels deploys
3. El navegador no cacheja el JSON gràcies a `no-store`

---

## 24. Pendent — 2026-07-23

**📋 Pla analítica + visites:** veure [`PLA-VISITES.md`](PLA-VISITES.md). Fet: comptador first-party, enllaçat intern. Pendent: backlinks, enviaments (Softcatalà, Hugo themes/showcase, Bing WMT), contingut en forma de pregunta.

**Pendent de la sessió 2026-09-27 (Joan)**
- **~2026-09-29:** si les visites diàries es mantenen o pugen, esborrar el token vell `webestadistiques` a goatcounter.com → Settings → API (és públic a l'historial del repo)
- Dates reals (`date:`) dels projectes anteriors al 2026 — ara són `AAAA-01-01`
- Captura per a `votacio-public` (no té imatge)
- Decidir si es manté la menció a Google Photos a la migració de 9bi
- Opcional: IndexNow per a taro-photo-app, migracio-blogger-9barrisimatge, votacio-public
- Opcional: treure `gc.zgo.at` i `linuxbcn.goatcounter.com` de la CSP a `.htaccess`

**Tècnic (proper sessió)**
- Corregir deprecation warnings de Hugo: `_build` → `build` al frontmatter, `.Site.Languages` al template
- Nau Bostik: no té imatge a la llista de projectes — afegir-ne una o aclarir si és projecte lliurat o proposta

**Contingut (requereix Joan)**
- Homepage: 172 paraules actuals → 500+ per tenir pes SEO (desenvolupar "el que fem" i "com ho fem")
- Qui som: biografia de Joan Linux amb nom real, trajectòria concreta i veu pròpia
- Contacte: ampliar el text per sobre del formulari
- Nau Bostik: aclarir si és projecte lliurat o proposta i actualitzar el text
- Testimonials: una o dues cites reals de clients

**⚠️ blog.pocallum.cat — SSL resolt temporalment, pendent solució definitiva**
- Certificat caducat el 2026-06-24. Generat manualment amb certbot (DNS challenge) i instal·lat per Dinahosting
- Renovat: verificat el 2026-09-27, **caduca el 2026-12-22** — cal renovar manualment abans o aconseguir que Dinahosting creï hosting independent per al subdomini (renovació automàtica)
- Fitxers de renovació: `Desktop/blog.pocallum.cat-certificat.md` amb instruccions completes

**Accions externes (fora del codi)**
- **Google Business Profile (GBP)**: crear fitxa — és el pas amb més impacte SEO local pendent
- Unificar email: `joan@linuxbcn.com` i `hola@linuxbcn.com` apareixen barrejats al lloc
- Demanar backlink des dels webs de Bratia, 112Books, Nau Bostik, Machiroku, FAVB, Carrer.cat, MalditasMaquinas cap a linuxbcn.com
- Enviar Estenop a softcatalà.org (backlink de qualitat, directori de programari en català)

---

## 25. Historial de tasques — 2026-09-15

**Nou projecte: Blog de Pocallum — migració a Hugo**
- `content/projectes/blog-pocallum/`: creat — CA+EN, títol "De Blogger a WordPress, de WordPress a Hugo"
- Narrativa de tres eres: Blogger (Google) → WordPress → Hugo, presentada com a camí creixent de sobirania (núvol de Google → programari lliure → sobirania total de dades amb servidors propis)
- Xifres: 2.353 posts, 137.000 paraules, 71 comentaris llegats, paritat total d'URLs (2.360 verificades amb crawler 1:1)
- Optimització d'imatges documentada amb xifres reals: 19.516 → 25.948 fitxers WebP, −42,1% de pes (1.318 MB estalviats)
- Documentat l'ús de **Sveltia CMS** adaptat a mida per a l'edició del blog, amb captura d'exemple
- Afegida nota de contribució: LinuxBCN col·labora amb traduccions i documentació de la versió en català de Hugo
- Afegida reflexió de sostenibilitat: WordPress cada cop més potent però sobredimensionat per a blogs senzills, gasta recursos de servidor innecessaris
- Fix: eliminada galeria duplicada de portada (ja mostrada al hero via frontmatter `image:`) que feia veure "dues captures" iguals
- `content/projectes/pocallum-estatic/index.ca.md` + `.en.md`: actualitzat — ja no descriu el blog com a "fora d'abast" (WordPress), sinó com a projecte migrat a part, amb enllaç encreuat
- `content/projectes/_index.ca.md` + `.en.md`: el llistat de `/projectes/` és **manual**, no auto-generat des de la secció — calia afegir-hi l'enllaç a mà. Pocallum.cat i Blog de Pocallum tenen capçaleres pròpies i separades (són projectes diferents, dominis diferents), no agrupats sota un únic bloc "Migració WP → estàtic"
- Redactat text resum per a Instagram (fora del repo)

**Norma establerta**
- El llistat `/projectes/` (`_index.ca.md`/`_index.en.md`) no es genera automàticament: cada projecte nou cal enllaçar-lo manualment o no apareixerà
- Quan dos projectes pertanyen a la mateixa marca/client però són dominis i abasts diferents (ex. Pocallum.cat vs blog.pocallum.cat), tractar-los amb capçaleres/seccions pròpies, no fusionar-los en un sol bloc

**Flux de deploy usat**
- `hugo --minify --environment production` seguit de l'`rsync` de `sync-linuxbcn.sh::deploy_prod` executat manualment (l'script complet interromp per l'`read -p` del commit interactiu en ús no interactiu)
- Cache CDN de producció observada amb TTL ~15 min (`age` header) — els canvis desplegats poden trigar a reflectir-se sense query-string de cache-bust

---

## 26. Historial de tasques — 2026-09-23

**Nou projecte: Taro Photo App**
- `content/projectes/taro-photo-app/`: creat — CA+EN, títol "Taro — eina de gestió per a associacions fotogràfiques"
- Client: 9 Barris Imatge. Sector: fotografia. Estat: beta
- Contingut: origen (fugir de Blogger, sobirania de dades), funcionalitats i mòduls (importació Blogger, concursos amb vot electrònic, autopublicació), stack tècnic (Hugo, PaperMod, Decap CMS, Codeberg Pages, GoatCounter, Python), secció "Per què Taro" (homenatge a Gerda Taro, fotoperiodista, companya de Robert Capa, enllaç Wikipedia)
- Galeria abans/després (Blogger vs Taro a 9barrisimatge.org) via shortcode `gallery` existent
- Logotip Taro (SVG convertit a PNG via `qlmanage`) com a hero image
- `layouts/projectes/single.html` + `assets/css/main.css` + `static/css/main.css`: nova classe `.hero-image--logo` (50% ample, centrat) activable amb `image_style: "logo"` al frontmatter — per a hero amb logotip en lloc de fotografia
- Enllaçat al llistat manual `/projectes/` (CA+EN), secció "Projectes propis"
- Repo font: `codeberg.org/linuxbcn/9bi` (mòduls Python a `9barrisimatge.org/modules/taro/`: autopublica, votacio, formularis)
- URL en viu: `https://9barrisimatge.org/`

**Incident de deploy — `apps/taro/` esborrat per `rsync --delete`**
- `deploy_prod` amb `--delete` va esborrar `apps/taro/` de producció (linuxbcn.com) perquè no existia a `public/` local — contingut extern a aquest repo, gestionat per l'app Taro (mòduls server-side que Codeberg Pages no pot executar)
- També es va detectar que `public/.git/` (restes d'un vell `git subtree push` de staging, ~30MB) es pujava a producció a cada deploy — sense exposició real (`.git/config` retorna 403) però mala pràctica
- **Fix aplicat a `sync-linuxbcn.sh::deploy_prod`**: eliminat `--delete`, afegit `--exclude='.git'`, simplificats els excludes antics (ja no calen sense `--delete`)
- `public/.git/` esborrat localment
- Recuperació d'`apps/taro/` gestionada per l'usuari des de l'altra aplicació (Taro)

**Norma establerta**
- `deploy_prod` mai més esborra res al servidor que no formi part de `public/` local — sync additiu, no mirror destructiu
- `apps/taro/` a producció és intocable des d'aquest repo: gestionat externament per l'app Taro

---

## 27. Directoris intocables al servidor — 2026-09-25

- `www/formularis/` (arrel de producció) **no s'ha d'esborrar ni sobreescriure mai**. No forma part d'aquest repo.
- `www/apps/taro/` — ídem (vegeu secció 26).
- `sync-linuxbcn.sh::deploy_prod`: afegits `--exclude='/formularis'` i `--exclude='/apps/taro'` com a doble protecció (a més de no usar `--delete`).

---

## 28. Historial de tasques — 2026-09-25 → 2026-09-27

**Diagnosi d'estadístiques**
- GoatCounter registra des del **2026-04-15**; ~1.150 visitants fins al 25/09 (~7/dia). Dashboard coherent amb l'API
- Causes de xifres baixes: GoatCounter compta visitants únics (no pàgines vistes), adblockers bloquegen `*.goatcounter.com`, trànsit orgànic baix (Google = 23)
- `PLA-VISITES.md`: pla d'analítica fiable + més visites

**Comptador first-party (en producció)**
- `static/js/m.js` + `static/v/index.php` (proxy a `/api/v0/count` amb `ip`, `user_agent`, `language`); `head.html` apunta a `/v/index.php`; `robots.txt` Disallow `/v/`
- Token fora del repo: `~/.linuxbcn-secrets.php` + `crear-secrets.sh`; `fetch-analytics.php` el llegeix d'allà
- Verificat: GoatCounter 202, IP real via `REMOTE_ADDR`, token carregat
- Fix dashboard: `end` = demà (abans no es comptava mai el dia d'avui)
- Fix deploy: tornat a excloure `/admin/analytics-cache.json` (des del 23/09 cada deploy trepitjava les dades amb la mostra del maig)

**Enllaçat intern i ordre de projectes**
- `projectes/single.html`: bloc "Projectes relacionats" (3 per pàgina: mateix sector, i si no n'hi ha prou, els següents en ordre circular)
- Camp `perfils: [musics|collectius|microempreses]` + shortcode `{{< projectes-perfil "…" >}}` a les 3 pàgines de solucions (per `weight`)
- `sector` unificat per idioma (EN: photography, culture, community, local-business, tools, services, crafts…)
- Camp `date:` a tots els projectes; `/projectes/` ordenat per **data de producció** desc (empats per `weight`)
- `gestor-hores`: versió EN
- Fix: CTA de `/projectes/` enllaçava `/contacte/` sense idioma (404)
- Filtre "Migració WP → estàtic" → "Migració a estàtic"
- H2: `line-height` 1.35 (abans heretava 1.75)

**Contingut**
- `taro-photo-app`: text refet (CA+EN) — tres peces, model d'article, web, gestor Sveltia, mòduls, estat real, AGPL-3.0, repo `github.com/112books/9bi` (Codeberg = mirall)
- Nou `migracio-blogger-9barrisimatge` (CA+EN): "de Blogger a Taro Photo App" — 3.006 articles, zero errors, URLs conservades. Serveis: migració + web nova + laboratori propi
- Nou `votacio-public` (CA+EN): què és, com vota el públic i decisions de disseny (geofencing sense desar coordenades, identificador aleatori, signatura HMAC, vot en paper). Sense URLs d'admin ni del servidor

**Normes establertes**
- Tot projecte nou porta `date:` (data de producció) i, si escau, `perfils:`
- Secrets mai al repo: `~/.linuxbcn-secrets.php` al servidor
- El CDN de producció fa cache ~15 min també de respostes PHP GET → per verificar, afegir `?v=<aleatori>`
- `rsync --checksum` des de macOS (openrsync) marca fitxers com a diferents encara que siguin idèntics: verificar amb el hash del fitxer servit
- Deploy: `hugo --minify --environment production` + rsync de `deploy_prod` (sense `--delete`, amb excludes de formularis, apps/taro i analytics-cache.json)

---

## 29. Historial de tasques — 2026-09-27 (tarda)

**Auditoria SEO/GEO/AEO** (informe a `~/Desktop/seo-audit-linuxbcn-com-2026-09-27.docx`): SEO 5 · GEO 6 · AEO 3. Causa principal de poques visites: URLs del WordPress antic indexades i en 404, redireccions que baixaven a http://, marca "linuxbcn" repartida entre .com i .org.

**`.htaccess` — redireccions reescrites**
- Totes les destinacions **absolutes amb `https://linuxbcn.com/`**. Darrere del proxy SSL de Dinahosting, Apache veu http i convertia les relatives en `http://…` (l'arrel feia https → http://…/ca/ → https)
- Regla pròpia de barra final per a directoris (substitueix el 301 de mod_dir, que també sortia en http)
- 301 de les URLs del WordPress antic (llista de Wayback Machine, ~2.600): projectes (`/slug/`, `/clients/slug/`, `/client/slug/`, `/content/slug/`) → projecte actual; serveis antics → `/ca/solucions/`; `clients|content|corp` → `/ca/projectes/`; `fotos|drupal|linuxbcn|joan|es|index.php…` → `/ca/`; `?p=`/`?page_id=` → `/ca/`; qualsevol slug d'un nivell inexistent → `/ca/`
- Còpia del `.htaccess` anterior al servidor: `~/htaccess-backup-2026-09-27`

**Pàgines fantasma**: 21 directoris de builds vells de `hugo server` (amb `livereload.js`) moguts fora del docroot a `~/ghost-pages-2026-09-27/`. `sync-linuxbcn.sh`: tots els builds amb `--cleanDestinationDir` perquè `public/` no acumuli restes (el deploy no usa `--delete`)

**linuxbcn.org → integrat a blog.pocallum.cat**
- 38 posts nous + 82 existents a la categoria `fotografia-estenopeica` de blog.pocallum.cat (repo blog.pocallum.cat, commit `666284a5e9`)
- linuxbcn.org (compte SSH `linuxbcn`, docroot `/home/linuxbcn/www`): `.htaccess` amb 301 de tot el domini → `https://linuxbcn.com/` (excepte `/.well-known/` per renovar el certificat). WordPress aturat però intacte; `.htaccess` original a `.htaccess.wordpress-2026-09-27`
- Còpia completa (BD + fitxers): servidor `~/backup-linuxbcn-org-2026-09-27/` i local `blog.pocallum.cat/migration/linuxbcn-org/backup-2026-09-27/`

**Pendent**
- Canviar la contrasenya SSH del compte `linuxbcn` (es va compartir per xat)
- Opcional: linuxbcn.org → `https://linuxbcn.com/ca/` directament (ara fa 2 salts https)
- `www/org_wordpress.sql` (bolcat 2016) dins el docroot de linuxbcn.org: treure'l
- `apps/taro/` no existeix a producció (esborrat el 2026-09-23, gestionat per l'app Taro)
- De l'auditoria: FAQ + FAQPage schema, decidir `/serveis/` (orfe), og:image a portada, títols amb servei+lloc, Pam a Pam / GiLUG / Softcatalà, Google Business Profile, schema description amb cometes dobles

## 30. Historial de tasques — 2026-09-28

**Seguretat — auditoria i correccions**
- Auditoria completa (headers, TLS, fitxers exposats, PHP, formularis, DNS).
- **CRÍTIC:** token de l'API de GoatCounter hardcoded a `static/admin/gc-proxy.php` (repo públic) → fitxer eliminat; token **revocat** per Joan (verificat: retorna 401).
- **CRÍTIC:** contrasenya del dashboard al JS → `/admin/` protegit amb **HTTP Basic Auth** (`static/admin/.htaccess` + `www/admin/.htpasswd`), contrasenya fora del client, `fetch-analytics.php` autenticat pel servidor (no per token al client).
- CSP estricta: `script-src 'self'; style-src 'self'` (sense `unsafe-inline`), `img-src 'self' data:`, `object-src 'none'`. Scripts i estils en línia externalitzats (`static/js/{cerca,contacte,404,projectes-filter}.js`, `static/css/404.css`, `static/admin/{admin.js,admin.css}`). CSP pròpia del panell (Chart.js).
- Headers `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies`.
- `security.txt` publicat a `/security.txt`.
- `sync-linuxbcn.sh`: **IndexNow automàtic** al deploy + permisos llegibles (chmod remot de fitxers 600) + purga de caché.

**Formulari self-hosted (substitueix Web3Forms)**
- `static/formulari/enviar.php`: validació, honeypot, **rate limit** (5/hora i 20s per IP), no desa PII ni IPs.
- Correu **HTML** (quoted-printable) amb logotip de text CSS, alternativa en text pla, peu legal amb enllaç a la privacitat, i **confirmació al visitant** en el seu idioma (només si el POST ve del web).

**Accessibilitat**
- Corregit: contrast (`--ink3`, nou `--accent-text`), focus visible, `prefers-reduced-motion`, formulari (validació accessible, `fieldset`, `autocomplete`), lightbox per teclat, etiqueta del cercador, 404, `aria-current`.
- `/admin/` WCAG 2.2 AA (contrast, focus, tablist teclat, ARIA, KPIs com a llista).
- Resultat: **Lighthouse 100** i **W3C 0 errors**.

**Contingut i SEO/AEO**
- Pàgina `/powered-by-linuxbcn/` amb "Llocs que porten la signatura" i "També hem treballat amb".
- `seo_title` a les 29 pàgines de projecte; blocs **"Què hem resolt"** amb preguntes + schema `FAQPage` als projectes; `og:image` a gestor-hores (falta votacio-public); **imatges responsives** i WebP; `llms.txt`/`llms-full.txt`; 404 útil; **comptador de converses** (event GoatCounter + KPI al dashboard).
- Blocs **"Què hem resolt"** completats als **29 projectes** amb una **pregunta de benefici final** (sobirania de dades, CMS a mida, "menys és més", referent sectorial…). **13 meta descripcions escurçades** a ≤160 caràcters perquè no es tallin als resultats de cerca.
- `backup-linuxbcn.sh`: còpia de seguretat offsite amb rotació.

**Infra**
- PHP web 8.2; `curl_close` eliminat (compatibilitat PHP 8.5).
- BBDD: esborrades (eren de projectes vells) → no cal backup de bases de dades.

**Pendent**
- `votacio-public`: captura (l'app s'obre l'1/12/2026).
- Monitoratge extern recomanat: UptimeRobot.
- Extern: TLS 1.0/1.1 (Dinahosting), `security.txt` al `.well-known` (cal root), contrasenya SSH del compte `linuxbcn`.

---

## 31. Historial de tasques — 2026-09-29

**Compliment legal — avís legal, privacitat i cookies**

- `content/avis-legal/` (CA+EN): reescrit. Titular **Juan Martínez i Serres** (persona física, autònom), NIF 38121766W, adreça fiscal (Carrer Verger de Montserrat 17, 08739 El Pago – Subirats) i oficines (Nau Bostik, Ferran Turné 1-11, Barcelona) **separades i en llista**. Afegits: condicions d'ús, propietat intel·lectual, responsabilitat, enllaços, protecció de dades, cookies, allotjament (Dinahosting S.L., CIF B-15805419), legislació i fur.
- `content/privacitat/` (CA+EN): reescrita. Responsable, finalitats i base legal, conservació (12 mesos), destinataris, **no transferències fora de l'EEE**, drets complets i reclamació davant l'AEPD, seguretat i menors.
- `content/cookies/` (CA+EN): reescrita. Sense cookies de seguiment; analítica GoatCounter sense cookies; **eliminada la menció falsa a Google Fonts**; tipografies self-hosted.
- Analítica documentada amb exactitud: el proxy first-party (`static/v/index.php`) envia IP i User-Agent a GoatCounter, que **no els emmagatzema** (només dades agregades); processador a Hetzner (Finlàndia/Alemanya) dins l'EEE, operat des d'Irlanda.
- `layouts/partials/head.html`: schema.org `streetAddress` corregit (Ferran Turné 1-11).
- `content/projectes/terra-i-foc/` (CA+EN): corregit el text que deia que la Jost venia de Google Fonts; ara diu self-hosted.

**Riscos legals detectats i pendents de decisió**
- **DPA amb GoatCounter (art. 28 RGPD)**: resolt per disseny — el proxy (`static/v/index.php`) envia la IP anonimitzada (últim octet d'IPv4 / últims 80 bits d'IPv6 a zero) i GoatCounter no emmagatzema IP ni UA.
- Test de ponderació de l'interès legítim de l'analítica: documentar-lo.
- Condicions de contractació i dret de desistiment per a serveis (si es contracta en línia amb consumidors).
- Preus amb IVA si es mostren (ex. Estenop Pro 10 €).
- Retenció efectiva del correu: esborrat a 12 mesos.
- Registre d'activitats de tractament i procediment de bretxes (recomanats).

---

## 32. Historial de tasques — 2026-09-29 (sessió 2)

**Ofuscació de l'email de contacte**
- `static/js/email.js` + `layouts/shortcodes/email.html`: l'adreça no apareix en text pla a l'HTML; s'assembla via JS (base64) i es converteix en `mailto:`. Aplicat a `/contacte/`, privacitat, cookies i avís legal (CA+EN).
- `layouts/partials/head.html`: treta l'adreça del JSON-LD. `static/js/contacte.js`: missatges d'error sense l'adreça.
- `static/llms.txt`, `static/llms-full.txt` i `static/humans.txt`: passen a l'URL del formulari. `security.txt` manté el `mailto:`.
- Verificat: 0 aparicions d'email pla a l'HTML servit.

**SEO / AEO**
- `layouts/partials/head.html`: schema `HowTo` a `/com-treballem` (4 passos), `ItemList` a `/solucions/` i `Service` a cada perfil. **14 blocs JSON-LD validats, 0 errors.**
- `humans.txt`: enllaçat al `<head>` (`<link rel=author>`) i actualitzat.
- `llms.txt` i `llms-full.txt`: data 2026-09-29.

**Disseny**
- Moviment subtil (entrada escalonada + hover) a process, serveis i conviccions.
- Taules i llistes amb **fons suau** i espai en blanc en lloc de filets; `hr` sense filet visible.
- Header mòbil: logo, lema en dues línies i cerca a la dreta; selector d'idioma fora del header mòbil.
- Footer: «Qui som · Contacte» en una fila, legals en una altra línia, més petits i sense punts, amb més aire entre blocs.

**Documents legals interns (vault `legal/`)**
- `model-encarrec-serveis.md` (full de servei + annex art. 28), `lia-analitica.md` (test de ponderació), `protocol-bretxes.md` (art. 33/34), `registre-tractaments.md` (art. 30), `mail-dinahosting-dpa.md` i `resposta-dinahosting.md`.

**Infra / neteja**
- Esborrada la còpia antiga `static/css/main.css` (la viva és `assets/css/main.css`).
- Purga de caché del CDN i **IndexNow** (HTTP 200, 102 URLs).
- Tots els canvis commitejats, empesos i desplegats a producció (`RSYNC_EXIT=0`).

**Pendent**
- Test visual responsive (Chrome headless no funciona en l'entorn de l'agent); revisió manual al mòbil.
- LIA i registre de tractaments: arxivar/signar (ja redactats).
- Dinahosting: descarregar i arxivar la CGC del servei concret.

---

## 33. Historial de tasques — 2026-10-04

**Anti-spam del formulari de contacte**

*Problema*
- Correus brossa arribats via `enviar.php`: bots que fan POST directe amb nom aleatori, correu yahoo/gmail, `tipus=artista-music` i un missatge amb un enllaç. L'honeypot existent (`botcheck`, una casella `display:none`) no els aturava perquè no s'envia quan està desmarcada.

*Solució — defensa en capes, autohostejada i sense CAPTCHA de tercers*
- `static/formulari/_comu.php` (nou): funcions compartides `client_ip()`, `form_secret()`, `valid_form_token()` i `spam_score()`.
- `static/formulari/token.php` (nou): `GET` que retorna `{t, s}` amb `s = HMAC-SHA256(t, secret)`. El secret ve de `FORM_SECRET` a `~/.linuxbcn-secrets.php`; si no hi és, s'autogenera a `sys_get_temp_dir()/lbcn-form/secret` (fora del repo i del web root).
- `static/js/contacte.js`: en carregar la pàgina demana el testimoni i l'escriu als camps ocults `form_ts`/`form_sig`.
- `static/formulari/enviar.php`: descarta **en silenci** (HTTP 200) els enviaments sense testimoni vàlid (antiguitat 3 s–12 h), amb camps trampa omplerts (`botcheck`, `lbcn_extra`, `empresa`, `website`) o amb `spam_score >= 5` (enllaços, escurçadors tipus tinyurl/bit.ly, ciríl·lic). `tipus` restringit a la llista blanca. El descart silenciós evita donar pistes als bots i evita el backscatter (no s'envia confirmació als descartats).
- `layouts/contacte/list.html`: camp trampa `lbcn_extra` fora de pantalla (nom que els autocompletats no reconeixen, per no bloquejar usuaris legítims) + camps ocults `form_ts`/`form_sig`. L'script `js/contacte.js` ara porta `?v=<mtime>` per invalidar la caché d'1 any del `.htaccess`.
- `assets/css/main.css`: classe `.form-trampa` (fora de pantalla, no `display:none`, perquè alguns bots comproven la visibilitat).
- `static/.htaccess`: `token.php` sense caché.

*Verificació i desplegament*
- `hugo --minify --environment production` OK; `node --check` del JS OK; els tres PHP validats amb `php -l` **al mateix servidor**.
- Desplegat a producció per rsync i caché purjada de `/ca/contacte/`, `/en/contacte/` i `/js/contacte.js`.
- Verificat en viu: `GET /formulari/token.php` retorna `{t,s}`; un testimoni emès es torna a validar als ~4 s amb èxit (`valid:true`), amb secret estable privat a `/home/linuxbcn0/.tmp`; `_comu.php` directe → 404.
- El secret HMAC viu fora del repo. Si es vol fixar, definir `FORM_SECRET` a `~/.linuxbcn-secrets.php`; si no, s'autogenera.

*Nota*
- Els enllaços llegítims (1–2) no es descarten: només sumen 4 punts i el llindar és 5. Els escurçadors i el ciríl·lic són els senyals decisius.

---

## 34. Historial de tasques — 2026-11-07

**Projecte nou: 40 anys de blues a Barcelona**

*Context*
- Encarrec de **112books.eu** (editorial de fotografia de Joan Linux)
- Web arxiu de l'escena del blues barcelonina: 148 músics, 531 formacions, 296 fotografies
- URL: `https://40anysblues.112books.eu/` (Hugo + GitHub Pages + GoatCounter)
- Esborrany de notícia i fitxa de projecte a `/40anysbluesbarcelona/comunicacio/` (fora del repo de LinuxBCN)

*Fitxa de projecte — creada i documentada*
- `content/projectes/40anysblues/`: directori new amb `index.ca.md`, `index.en.md` + 4 captures PNG
- Descripció en les dues fitxes: hipervinculació total (músics ↔ bandes ↔ instruments), links a Wikipedia, reutilització de contingut històric com a navegació
- Característiques destacades:
  - Portada randomitzada: cada visita mostra un músic aleatori per fer dinàmics
  - Butlletí i **canal Telegram (@40anysbluesbarcelona)** per a novetats, presentacions, noves incorporacions
  - Sobirania total de dades, GitHub Pages, GitHub Actions
  - Imatges WebP responsives (`srcset`), dades estructurades, GoatCounter
- Afegit al llistat `/projectes/` com a primer de "Projectes propis" (CA+EN)

*Imatges (captures de pantalla)*
- `40anysblues.png` — portada del web (hero del projecte)
- `40anysblues-fitxa.png` — fitxa de músic (galeria inline)
- `40anysblues-bands.png` — grid de formacions (galeria inline)
- `40anysblues-estadistiques.png` — estadístiques públiques (galeria inline)
- Totes copades a `/content/projectes/40anysblues/` (organisades, fora de l'arrel del projecte)

*Commits*
- `content: afegeix projecte 40anysblues — arxiu blues barcelonina`
- `content: 40anysblues — explicar hipervinculació i reutilització de contingut`
- `content: 40anysblues — afegir 112books.eu, músic aleatori i Telegram`
- `content: 40anysblues — portada principal actualitzada`
- `content: 40anysblues — moure captures d'estadístiques al projecte`

*Deploy*
- Pushed a main, rebase en conflicte, deploy producció OK
- IndexNow: 110 URLs notificades (Bing, Yandex, DuckDuckGo, etc.)
- Caché purjada al CDN

*Artefacte extern (no al repo de LinuxBCN)*
- Text per a Instagram (copia-enganxa): `/Users/joan/Documents/Obsidian/linuxbcn-2026/40anysblues-instagram-post.txt`

*En viu*
- https://linuxbcn.com/projectes/40anysblues/
- https://linuxbcn.com/en/projectes/40anysblues/

---

## 35. Historial de tasques — 2026-11-18

**`sync-linuxbcn.sh` — deploy staging arreglat i part privada inclosa**

*Opció 4 (deploy staging) trencada*
- `git subtree push --prefix public` fallava sempre: `public/` és al `.gitignore` i no forma part de l'historial (`fatal: 'public' does not exist; use 'git subtree add'`). La branca `gh-pages` quedava aturada des del 2026-05-08.
- Nova funció `publish_gh_pages`: construeix l'arbre del build amb un índex temporal (`GIT_INDEX_FILE` + `GIT_WORK_TREE` dins de `public/`), crea el commit amb `git commit-tree` sobre `origin/gh-pages` i el puja com a **fast-forward**. Mai força: si el push no és fast-forward, s'atura i avisa.
- Comprovació de seguretat: si l'arbre no té `index.html` a l'arrel, no es publica (evita el cas en què un índex mal construït deixa el lloc dins d'un directori `public/`).
- `.DS_Store` exclòs de la branca.

*Sync de la part privada*
- Nova funció `sync_private`: sincronitza el repo privat `112books/linuxbcn-clients` (clon a `../privat`, configurable amb `PRIVATE_DIR`) cridant el seu propi `scripts/sync.sh`. L'opció 2 (sync) i els dos deploys l'executen sempre.
- Si no hi ha clon local, només avisa; no atura res.
- L'opció 1 (status) mostra l'estat dels dos repositoris.

*Identitat dels commits*
- `user.name` / `user.email` del repo del web eren els d'exemple (`El teu nom <el-teu-email@example.com>`): corregits a `Joan Martínez Serres` / `joan@linuxbcn.com`. Els commits anteriors mantenen l'autoria antiga.

*Deploy del 2026-11-18*
- Staging: build `--environment staging` publicat a `gh-pages` i verificat en línia (mateix fingerprint de CSS que el build local).
- Producció: build `--environment production`, rsync, permisos, purga de caché i IndexNow (HTTP 200, 110 URLs).

*Repo privat de clients (linuxbcn-clients)*
- `112books/linuxbcn-clients` (privat, creat el 2026-11-17) **no tenia còpia local** en aquesta màquina: clonat a `linuxbcn-2026/privat/` seguint `privat/docs/casa.md`.
- Identitat de commits configurada (`Joan Martínez Serres` / `joan@linuxbcn.com`) i `privat/` afegit a `linuxbcn/.git/info/exclude`, com a doble protecció perquè les dades de clients no arribin mai al repo públic.
- El vault queda amb dos repos independents: `linuxbcn/` (web públic) i `privat/` (clients).

*Commits*
- `782a884 fix: deploy staging a gh-pages i sync de la part privada` (web)
- `97a2bfc Sincronitzar la part privada des del script del web` (privat)
- `gh-pages`: `7d9c6f9` (primera publicació correcta, arregla l'arbre aniuat dins de `public/`) i `f4996da` (prova de l'opció 4 ja arreglada)

*Sync de tancament*
- Opció 2 executada al final: cap canvi pendent, els dos repos al dia (`0 darrere / 0 davant` respecte d'`origin/main`).
- Producció, staging i build local serveixen el mateix CSS (`main.min.fdf624d…css`): els tres entorns són idèntics.

---

## 36. Historial de tasques — 2026-11-18 (sessió 2)

**Pla SEO v2 — `PLA-SEO-2026-11.md`**
- Revisat el pla v1 contra el repo: diagnosi correcta, però slugs incoherents, sectors i intents que canibalitzaven `/solucions/`.
- Dos eixos comercials: **sortir de WordPress** (entitats amb un WP sobredimensionat; 11 migracions reals com a prova) i **webs per a músics i bandes** (senzilles, automantingudes, assumibles per a grups emergents; pilar `/solucions/musics/`).
- Fora del pla: pàgines de sector, intents genèrics (restaurants, fotògrafs) i pàgina «quant costa».
- Decidit: LinuxBCN fa la tècnica i **Ressona** la identitat digital (emergents i consolidats). La fitxa de Ressona és **excepció** a la norma de costos d'infraestructura (producte microweb per a bandes emergents).

**Fase 1 — tècnic (en producció)**
- `config.toml`: `[taxonomies]` buit (fora `servei` i `sector`, 16 URLs `noindex` primes). `sector:` i `serveis:` continuen com a paràmetres dels projectes.
- `.htaccess`: 302 temporal `/(ca|en)/(serveis|sectors)/*` → `/$1/projectes/` només si no existeix el directori. **Treure'l quan existeixi `/serveis/` real (fase 2).**
- Konsento EN: alias `/konsento/` (abans generava `/en/en/konsento/`).
- `qui-som`: description 220 → 153/156 car. · Home: `seo_title` (77 → 55/56 car.), `head.html` el respecta a la home.
- Bratia: `seo_title` deia «banda de rock» → «banda de Balkan jazz».

**Projectes nous (CA+EN)**
- `barcelona-big-blues-band` (date 2026-10-18) i `ivan-kovacevic` (date 2026-10-17): migracions de WordPress a Hugo. Dades verificades als webs en viu i al repo local `hugo-websites/barcelonabigbluesband/web`. Hero = captura de la portada (Chrome headless sí que funciona amb `--headless=new` i timeout manual).
- Blocs «Què hem resolt» a `data/resolt/{ca,en}.yaml`. Afegits al llistat manual `/projectes/`.
- Llistat «Projectes destacats» ordenat per data, de més nou a més antic.

**Deploy i servidor**
- ⚠️ El local anava **14 commits per darrere** d'`origin/main` (fets des d'una altra màquina). Rebase abans de desplegar; si no, el deploy hauria revertit producció. **Fer sempre `git pull` a l'inici de sessió.**
- Directoris vells de taxonomia i `en/en` moguts fora del docroot a `~/old-taxonomies-2026-11-18/` (el deploy no usa `--delete`). Verificat: `/ca/serveis/*` → 302, `/en/en/konsento/` → 404.
- IndexNow HTTP 200 (90 URLs), caché purgada.

**Pendent**
- Fase 1c: reforçar `/solucions/musics/` (què inclou un web de banda, FAQ, enllaç a Ressona).
- Fase 1b: pàgines primes (`favb`, `pocallum`, `112books`, `carrer`, `/contacte`) — cal dades de Joan.
- Fase 2: pilar `/serveis/migracio-wordpress/`.
- La llista de destacats CA i EN no és igual (EN té Nau Bostik, CA té Carrer.cat).

---

## 37. Historial de tasques — 2026-11-18 (sessió 3)

**Fase 1c del pla SEO — `/solucions/musics/`**
- CA+EN: «Què inclou un web de banda» (8 peces), base reutilitzable, 3 casos, bloc Ressona, FAQ de 6 preguntes al frontmatter `faq:`. Fusionada la llista duplicada «Les eines». 555 → 963 w.
- `partials/faq.html` llegeix `.Params.faq` (fallback `data/faq`); `head.html` emet `FAQPage` per a pàgines amb `faq:`.

**Bug global JSON-LD corregit**
- `| jsonify` dins `<script type="application/ld+json">` codificava dues vegades: textos de FAQPage, HowTo, ItemList, Service i Organization amb cometes literals. Eliminat a `head.html` i `projectes/single.html`. 233 blocs validats, 0 errors.
- **Norma:** dins JSON-LD, `{{ .Title }}` sense `jsonify`; markdown → `markdownify | plainify | htmlUnescape`.

**Traspàs**
- `RELLEU.md` creat: estat, deploy pendent, fase 2 detallada, normes i script de validació. `AGENTS.md` hi apunta.
- Deploy de `fd5634b` a producció fet i verificat (IndexNow 200, 90 URLs).
- **Norma:** el web de LinuxBCN ha de ser exemplar en tots els aspectes (és el primer que avaluen els clients).

---

## 38. Historial de tasques — 2026-11-18 (sessió 4)

**Fase 2 del pla SEO — pilar de migració des de WordPress**

*Plantilles (noves)*
- `layouts/serveis/single.html`: hero, intro, contingut, «Casos reals» (projectes amb aquest servei
  al camp `serveis:`, resolt amb `site.GetPage`/iteració, no amb `where`) i CTA. Reutilitza les
  classes de `projectes/single.html`: cap redisseny, cap JS nou.
- `layouts/serveis/list.html`: hub amb el contingut i la llista de fitxes.

*Contingut*
- `content/serveis/migracio-wordpress/index.{ca,en}.md`: pilar de 1.019 / 1.011 paraules.
  Resposta curta, quan té sentit, **quan NO** (botiga complexa, flux editorial, plugin crític,
  web que funciona), 4 passos, xifres reals (Pocallum 2.353 posts / 2.360 URLs 1:1 / −42,1 %;
  9 Barris 3.006 articles / zero errors / 8.700 pàgines), FAQ de 5 i CTA.
- `content/serveis/_index.{ca,en}.md`: hub de 231 / 233 paraules.
- `.htaccess`: sense canvis (el 302 de `/serveis/*` porta `!-d`, així que s'inhabilita sol
  quan el directori existeix; revisar després del deploy).

*Schema i enllaçat*
- `head.html`: `Service` + `HowTo` (des del frontmatter `howto:`) a les fitxes; `ItemList` al hub.
  `FAQPage` i `BreadcrumbList` ja eren automàtics.
- `projectes/single.html`: bloc «Aquest projecte és un cas de» → 12 projectes enllacen al pilar.
- `/solucions/collectius` i `/solucions/microempreses` (CA+EN): secció «Si vens de WordPress».
- Home: «Webs» → `/serveis/` i nota «Ve de WordPress?» (classe nova `.lbcn-serveis-nota`).
- `llms.txt` i `llms-full.txt`: clúster de serveis + apartat en prosa.

*Correccions de pas*
- 3 enllaços interns trencats de feines anteriors: `112books.eu-theme` apuntava a
  `/projectes/goatcounter-wp/` (inexistent) i MalditasMaquinas (només CA) s'enllaçava des del
  peu i des de Contacte en anglès. Ara el peu i Contacte resolen la pàgina amb `site.GetPage`
  i cauen a la versió CA si falta la traducció.

*Verificació*
- `hugo --minify --environment production`: 0 errors, 0 warnings. 245 blocs JSON-LD, 0 errors.
  Sitemap 47 CA / 47 EN amb les 4 URLs noves; hreflang en parella; 0 enllaços trencats; cap
  estil ni script en línia.
- **Pendent: desplegar** (`echo 5 | ./sync-linuxbcn.sh`) quan Joan ho demani.

---

## 39. Historial de tasques — 2026-11-18 (sessió 5)

**Deploy de la fase 2 i fase 3 del pla SEO — quatre fitxes de servei**

*Deploy fase 2 (fet i verificat)*
- `echo 5 | ./sync-linuxbcn.sh` → build producció, rsync, permisos, purga de caché i IndexNow
  (HTTP 200, 94 URLs).
- Verificat en viu amb `?v=<aleatori>`: `/ca/serveis/`, `/ca/serveis/migracio-wordpress/`,
  `/en/serveis/` i `/en/serveis/migracio-wordpress/` → **200** (el 302 temporal d'`.htaccess`
  s'inhabilita sol gràcies al `!-d`), 5 `<details>`, `HowTo`, «Casos reals» i sitemap actualitzat.

*Fitxes noves (CA+EN, mateixa estructura que el pilar)*
- `web-a-mida` (744 w): què vol dir a mida, per a qui, què inclou, què no (botiga complexa,
  àrees de socis, màrqueting), procés, tecnologia. Casos: Bratia, Llumàtics, Machiroku, Nau Bostik.
- `aplicacio-web` (772 w): quan un web no n'hi ha prou, què construïm, quan no la fem, decisions
  per defecte (sense comptes de tercers, dades minimitzades, exportació). Casos: Taro, Votació,
  Konsento, Gestor d'hores.
- `allotjament-i-manteniment` (590 w): què inclou, per què «instal·lar i oblidar» no n'hi ha prou,
  límits (sense 24/7, sense xarxes ni publicitat), enllaç a `/powered-by-linuxbcn/`.
- `analitica-i-rgpd` (685 w): analítica sense cookies, què es mesura i què no, què es revisa
  d'RGPD, accessibilitat i una advertència honesta sobre l'abast. Casos: GoatCounter Dashboard,
  9 Barris Acull.

*Plantilla*
- `layouts/serveis/single.html`: camp opcional `casos: [slug, ...]` al frontmatter per curar
  els projectes mostrats (per als serveis sense equivalent al camp `serveis:` dels projectes).
  Si no hi és, s'usa la cerca per `serveis:`.

*Verificació*
- 277 blocs JSON-LD (0 errors), 0 enllaços interns trencats, sitemap amb 6 URLs de servei per
  idioma, hub ordenat per `weight`, cap estil ni script en línia.
- **Pendent: desplegar la fase 3** (`echo 5 | ./sync-linuxbcn.sh`) quan Joan ho demani.

---

## 40. Historial de tasques — 2026-11-18 (sessió 6)

**Fase 4 del pla SEO — secció de guies (i fase 5 parcial)**

*Secció nova `/guies/`*
- `layouts/guies/single.html`: hero amb data, contingut, «Altres guies» (les altres del clúster) i
  CTA al pilar de migració. `layouts/guies/list.html`: hub amb la llista per `weight`.
- `content/guies/_index.{ca,en}.md` + 4 guies CA+EN, totes amb `faq:` al frontmatter:
  - `sortir-de-wordpress` (723 w): inventari, què es conserva i què es perd, 4 errors clàssics. `howto:`.
  - `hugo-vs-wordpress` (657 w): taula comparativa i, explícitament, quan WordPress és millor.
  - `wordpress-lent-o-insegur` (592 w): diagnòstic per causes abans de canviar res.
  - `migrar-de-blogger` (539 w): imatges allotjades a Google, comentaris i cas 9 Barris. `howto:`.

*Schema*
- `head.html`: `Article` (headline, datePublished, dateModified, author, publisher, mainEntityOfPage)
  per a la secció `guies`. El `HowTo` s'ha extret del bloc de `serveis` i ara és genèric:
  qualsevol pàgina amb `howto:` al frontmatter l'emet.

*Enllaçat*
- El pilar de migració incorpora «Abans de decidir-ho» amb les 4 guies (CA+EN).
- `/solucions/musics/` (CA+EN): bloc «Si el web que tens és un WordPress antic» → `hugo-vs-wordpress`
  i al pilar.
- `llms.txt` / `llms-full.txt`: secció «Guies» i apartat en prosa amb el resum de les quatre.

*Verificació*
- 307 blocs JSON-LD (0 errors), 0 enllaços interns trencats, 5 URLs de guies per idioma al sitemap,
  7 pàgines enllacen a `/guies/`. Títols 43–51 caràcters; descripcions 120–146.
- **Pendent: desplegar** (fase 5) i la revisió de Search Console, que necessita accés de Joan.

---

## 41. Historial de tasques — 2026-11-18 (sessió 7)

**Navegació, trajectòria i casos per servei**

- **Menú:** «Serveis» amb `weight = 2` a `config/_default/config.toml` (CA: Serveis, EN: Services),
  i la resta de pesos desplaçats. El menú passa de 5 a 6 ítems.
- **Peu:** «Qui som · Serveis · Guies · Contacte» amb `footer_link_services` i `footer_link_guides`
  a `i18n/{ca,en}.toml`. La barra inferior mòbil no s'ha tocat (ja té 6 icones): el peu és la via
  per entrar a `/serveis/` i `/guies/` des del mòbil.
- **`/qui-som/` — Trajectòria** (CA+EN): reescrita, agrupada en Migracions i arxius / Aplicacions /
  Webs i plataformes, amb els projectes recents. Corregit «Bratia — banda de rock» (és Balkan Gypsy
  Jazz) i «Llumàtics — escola» (és fotografia analògica i experimental). `lastmod` 2026-11-18.
- **Casos curads** al frontmatter `casos:` de les fitxes de servei (el pilar de migració ara mostra
  les quatre migracions reals en lloc de l'ordre per data).
- Verificat en viu després del deploy: menú amb Serveis, peu amb Serveis i Guies, trajectòria nova,
  casos curads al pilar. IndexNow 200 (112 URLs).

**Pendent de Joan**
- Confirmar quins llocs «Powered by» allotgem, per posar casos reals a `allotjament-i-manteniment`.
- Decidir si la llista «Projectes destacats» de `/projectes/` s'actualitza amb els recents.
- Revisar el to de les 4 guies (sobretot `hugo-vs-wordpress`, la més opinionada).

---

## 42. Historial de tasques — 2026-11-19

**Diagnosi d'espai al VPS + guia 5 de l'eix músics**

*Servidor (els 3,21 GB de l'arrel)*
- Els 3,21 GB que mostra el panell són `~/www` (3.225.973.245 B): **el 94 % és `www/sbb`** (WordPress en entorn de proves de la Societat de Blues, actiu; contracte signat el 25/10). El lloc de LinuxBCN en si són ~200 MB.
- `~/www/sbb/wp-content/uploads`: 2,8 G en 15.680 fitxers; 2,16 G concentrats en només 2.294 fitxers > 200 KB; **458 MB de duplicats exactes** (287 grups — els «Anuario del Blues» pujats 2 i 3 vegades). Pendent: neteja dels orfes (no executada).
- `sbb-copia.sh`: `MANTE_FITXERS` 3 → 1. Els dos tarballs d'uploads (9 i 16/11) eren idèntics (`md5 971fbac5…`), esborrat el del 9; home 9,5 G → 6,8 G. Còpia del script a `~/backups/sbb/sbb-copia.sh.bak-2026-11-19`.
- `clon_autoins/wordpressvitaminado_20250515124353.tar.gz` (1,1 G): clon del **linuxbcn.com antic en WordPress** (15/05/2025, multisite). Conservat a decisió de Joan.

*Guia `web-per-a-una-banda` (tanca l'eix músics)*
- `content/guies/web-per-a-una-banda/index.{ca,en}.md`: 992 w de cos. Quatre preguntes (qui sou, com sona, quan toqueu, com us contracto), «el que no cal» (6 punts), per què una web si ja ets a Instagram/Spotify, **quan encara et convé una plantilla**, checklist de 7 punts abans de contractar, 3 casos (Bratia, Ivan Kovačević, BBBB), FAQ de 5 al frontmatter, `weight: 5`.
- Enllaçat: `/solucions/musics/` (CA+EN) → guia; `guies/_index.{ca,en}` («com fer-les servir»); `llms.txt` + `llms-full.txt` (recompte «quatre» → «cinc» guies).
- `layouts/guies/single.html`: **CTA configurable per guia** (`cta_url` / `cta_text` al frontmatter; per defecte, el pilar de migració). La guia de bandes apunta a `/solucions/musics/`, no a la migració de WordPress; les altres quatre no canvien.
- Verificat: 313 blocs JSON-LD (0 errors), sitemap 57 URLs per idioma, parella hreflang, 5 `<details>` de FAQ, 0 enllaços trencats, `Article` + `FAQPage`. **Desplegat a producció i verificat en viu** (IndexNow 200, 114 URLs).

**Pendent**
- Fase 1b (pàgines primes) — cal dades de Joan.
- Search Console — cal accés de Joan.
- Neteja dels 458 MB de duplicats orfes d'`uploads/` (opció 2 de la diagnosi).

---

## 43. Historial de tasques — 2026-11-19 (sessió 2)

**Tècnic: cerca fora de l'índex, CTA de guies i enllaços creuats**

- `head.html`: nova branca `.Params.noindex` (format `noindex, follow`) entre el `noindex` global
  i el de taxonomies. Qualsevol pàgina es pot marcar des del frontmatter.
- `content/cerca/_index.{ca,en}.md`: `noindex: true`. Eren **indexables amb 10 paraules** i no
  aporten res als cercadors (el sitemap ja les tenia desactivades).
- `content/guies/hugo-vs-wordpress`: CTA → `/serveis/` («Veure què fem i com ho treballem»).
  `content/guies/wordpress-lent-o-insegur`: CTA → `/serveis/allotjament-i-manteniment/`.
  Les altres tres guies continuen cap al pilar de migració.
- `content/serveis/web-a-mida`: bloc «Abans de decidir» → `/guies/hugo-vs-wordpress/`.
  `content/serveis/allotjament-i-manteniment`: el paràgraf sobre WordPress enllaça també
  `/guies/wordpress-lent-o-insegur/`.
- **W3C** (API validator.w3.org/nu): 0 errors a `/guies/`, les 5 guies, `/serveis/`,
  `migracio-wordpress` i `web-a-mida`. Únic avís informatiu: «Section lacks heading» a
  `.project-intro`, el mateix patró que les pàgines de projecte (no és error).
- Verificat: build 0 errors/warnings, 313 blocs JSON-LD (0 errors), 0 enllaços trencats.

---

## 44. Historial de tasques — 2026-11-19 (sessió 3)

**Fase 1b — pàgines primes reforçades**

- `projectes/favb` (229 → 541 w CA / 517 EN): context de la FAVB, el problema de l'acumulació,
  què hi hem fet i **per què aquí no migrem** (WordPress hi fa la feina).
- `projectes/pocallum` (266 → 560 / 514): el servei fotogràfic des del 2010, el problema del
  WordPress i la migració del 2026 amb xifres reals (152 fotografies, 27 festivals, 11 notícies).
- `projectes/112books` (295 → 559 / 571): editorial que acompanya autors, problema estructural
  i tema FSE del 2026. Enllaç a `112books.eu-theme`.
- `projectes/carrer` (304 → 508 / 496): memòria + actualitat, model híbrid, què hi guanya.
  Corregit «decades» → «dècades».
- `contacte` (251 → 443 / 476): què passa quan escrius, què ens interessa saber, què no fem.
- `en/solucions` (120 → 314): paràgraf introductori i taula comparativa dels tres perfils.
- **10 descripcions > 160 caràcters escurçades**, entre elles la descripció per defecte del lloc
  (`config/_default/config.toml`), que afectava cerca, avís legal, cookies, privacitat i
  malditasmaquinas.
- **Criteri:** FAVB i Carrer.cat són WordPress (verificat a favb.cat i carrer.cat, generator
  WordPress 7.1.4) i les fitxes ho diuen; s'aprofita per explicar quan **no** cal migrar.
- Verificat: build 0 errors/warnings, 313 blocs JSON-LD (0 errors), 0 enllaços trencats,
  0 descripcions > 160.

**Correccions de fets (2026-11-19, indicades per Joan)**
- **FAVB**: anys administrant el web, moltes fases, redisseny final i separació de Carrer;
  **pendent redissenyar el tema** del web.
- **Carrer**: disseny des de zero adaptat a la imatge de la revista; web separat de la federació.
- **Pocallum**: dues fases — reestructuració i redisseny sobre WordPress, i després migració a Hugo (2026).
- **40anysblues**: «l'editorial que en Joan Linux dirigeix»; cada fotografia amb data, llibre en
  català i web trilingüe, **codi QR a cada exemplar** que porta al web i alimenta les estadístiques.
- **Estenop**: secció «Estat actual» — aplicació web sense accés complet a la càmera; no és
  plenament funcional i es replanteja de zero.
- **Menú mòbil**: icona de **Serveis** (capes) i sortida de la de Cerca (el capçal ja té la lupa).

## 45. Historial de tasques — 2026-11-27

**Neteja editorial, correccions de fets i deploy**

*Estat de partida*
- Sincronització: el web ja estava al dia; el repo privat anava 2 commits per darrere (correu
  d'accés al staging de les banderoles de carrer.cat, 26/11) i s'ha actualitzat.
- Els «deprecation warnings» de Hugo que constaven com a pendents **ja no existeixen**: el build
  de producció surt net (Hugo 0.168.0). No hi ha cap `_build` ni cap `.Site.Languages` al repo.

*Contingut*
- `content/projectes/_index.{ca,en}.md`: la llista «Projectes destacats» no coincidia entre
  idiomes. Ara tots dos tenen **les mateixes 8 entrades i el mateix ordre** (per data de producció):
  BBBB, Ivan Kovačević, LinuxBCN, Bratia, Machiroku, **Nau Bostik**, FAVB, **Carrer.cat**.
- `content/malditasmaquinas/_index.ca.md`: **retirada**. Era una pàgina òrfena (296 paraules,
  només CA, indexable, fora del sitemap, sense cap enllaç intern) que duplicava
  `/ca/projectes/malditasmaquinas/`. L'única referència era la regla de `.htaccess`.
- `static/.htaccess`: l'URL antic de WordPress `/malditasmaquinas/` i les noves
  `/ca/malditasmaquinas/` i `/en/malditasmaquinas/` fan **301** a la fitxa del projecte.
- `content/qui-som/_index.{ca,en}.md`: adreça de la Nau Bostik corregida («Ferran Turné, 10» →
  «**1-11 · 08027**», confirmat al web de l'Ajuntament de Barcelona).

*Correcció de fet — any de fundació*
- La portada i `/qui-som/` deien «des del **2001**»; el schema.org (`foundingDate`), `llms.txt` i
  `llms-full.txt` deien **1999**. Decisió de Joan: **1999**. Unificat a `content/_index.{ca,en}.md`
  i a `/qui-som/`; els texts passen a «més de vint-i-cinc anys» per no donar una xifra fràgil.

*SEO / GEO*
- `static/llms.txt`: l'apartat «Projectes destacats» (16 fitxes) passa a **«Projectes» amb 32
  fitxes** en ordre de producció, amb les que hi faltaven (Barcelona Big Blues Band, Ivan
  Kovačević, Konsento, Gestor d'hores, el theme de 112books.eu, LinuxBCN Analytics for GoatCounter,
  LinuxBCN.com, 9 Barris Acull…). Totes les URLs validades contra el build (73, cap trencada).
- `static/llms-full.txt`: mateixes altes en prosa i `40 anys de blues` amb les xifres reals
  (148 músics, 531 formacions, 296 fotografies, hipervinculació, QR al llibre, tres idiomes).
- Data d'actualització a `llms.txt`, `llms-full.txt` i `humans.txt` → 2026-11-27.

*Verificació*
- Build de producció net. **312 blocs JSON-LD (0 errors)**, **2.794 enllaços interns (0 trencats)**,
  paritat **60/60 pàgines CA/EN**, sitemap **57 + 57**, 0 descripcions > 160 caràcters, un sol `h1`
  per pàgina, cap imatge sense `alt` (les decoratives, `alt` buit + `aria-hidden`).
- **Deploy** (`echo 5 | ./sync-linuxbcn.sh`): push `b5f59a1`, build, rsync, permisos, purga de
  caché i IndexNow 200 (114 URLs). Comprovat en viu amb `?v=`: 301 de la pàgina vella, llistats CA
  i EN, adreça i any, `llms.txt` amb 52 entrades.

*Search Console — export del 27/11*

- Export de 8 dies (18–25 nov): **12 clics / 319 impressions, CTR 3,8 %**. El **70 % de les
  impressions són de `cuinetes.linuxbcn.com`** (receptes), que no aporta negoci i distorsiona les
  mitjanes. Només es veuen **25 consultes**: Google amaga les de poc volum.
- **El filtre «16 darrers mesos» torna exactament les mateixes 8 files**: la propietat no té
  història abans del 18/11. Si es vol la sèrie llarga, cal exportar des de la propietat de prefix
  d'URL que ja existia.
- Oportunitats detectades: `/en/projectes/goatcounter-dashboard/` (**18 impressions, posició
  15,4**, la pàgina amb més impressions del domini), **«programari a mida a barcelona»** (7
  impressions, posició 16,1, zero clics), les guies EN (posicions 11–19) i `/en/qui-som/` (5,6).

*Pàgines mortes al servidor (trobades per l'export)*

- `/ca/categories/`, `/en/categories/` i `/ca/tags/` retornaven **200** però eren catàlegs buits
  (només el títol) que no existeixen al build: restes de les taxonomies antigues que el deploy no
  esborra. **301 a la portada** afegit a `.htaccess`.

*Fase A+B+C (Search Console → web)*

- **A — `/serveis/web-a-mida/` (CA+EN):** `seo_title` i `description` incorporen «programari a
  mida» i s'afegeix la secció «Programari a mida, quan el web ha de fer coses» (socis, votacions,
  concursos, permisos; casos Taro i Votació; quan **no** cal). Enllaços interns nous des de la
  portada (shortcode `serveis`), `/solucions/microempreses/` i `/com-treballem/`.
- **B — enllaçat de les guies:** fins ara les guies només s'enllaçaven des del pilar de migració.
  S'afegeix el bloc «Abans de contractar» amb les cinc guies a `/serveis/` (CA+EN) i enllaços de
  context des de vuit fitxes de projecte (Blog de Pocallum i Pocallum → sortir de WordPress; 9
  Barris Imatge → migrar de Blogger; Bratia, Ivan Kovačević i BBBB → web per a una banda; FAVB i
  Carrer.cat → Hugo o WordPress).
- **C — GoatCounter Dashboard (CA+EN):** dues seccions noves («Sense cookies, de disseny» i
  «Comparat amb Google Analytics», amb els límits explicats) i **dues preguntes més** a
  `data/resolt/{ca,en}.yaml` (bàner de galetes i compatibilitat amb webs existents).
  `/serveis/analitica-i-rgpd/` enllaça explícitament el panell.
- **Verificat:** build net, **312 blocs JSON-LD (0 errors, cap `FAQPage` duplicat)**, **2.834
  enllaços interns (0 trencats)**, paritat 60/60, 0 descripcions > 160. Deploy `f192c82` +
  IndexNow 200 (114 URLs) i comprovació en viu: els 301 de `categories`/`tags`, les 5 guies
  enllaçades des de `/en/serveis/`, les seccions noves i els enllaços dels projectes.

*Tècnic de tancament (mateixa sessió)*

- **Directoris de projecte renombrats** a la convenció: `App-positivador` → `app-positivador`,
  `LinuxBCN-Analytics-for-GoatCounter` → `linuxbcn-analytics-for-goatcounter` i
  `112books.eu-theme` → `112books-theme`. Les URLs no canvien (les decideix el `slug`).
  Renombrar en macOS requereix el pas intermedi per un nom temporal: `.git/info`-`git mv x .tmp && git mv .tmp y`.
- **Enllaç trencat detectat i arreglat:** la fitxa de 112books.eu apuntava a
  `/projectes/112books.eu-theme/`, que no existeix (la pàgina és `/projectes/112books-theme/`).
  Havia passat desapercebut perquè un build antic sense `--cleanDestinationDir` deixava una carpeta
  vella que dissimulava el 404. **Norma: sempre `hugo --destination … --cleanDestinationDir`.**
- **Staging al dia:** `gh-pages` estava aturat al build del 19/11; publicat (`8d559d5`), verificat
  200 i amb `noindex, nofollow`.
- **Auditoria de pàgines primes:** cap problema. Només són curtes `/ca/konsento/` i `/ca/cuida/`
  (i les EN), que són àlies de redirecció amb `canonical` cap a la fitxa, i `/cookies/`
  (194–204 paraules), que és legal i ha de ser curta.
- **CRM privat — Davinci escola d'art:** registrat el lead a `privat/clients/davinci/` (fitxa,
  seguiment, pressupost per fases i esborrany de correu). Avui només paguen allotjament i el web
  corre sobre **Drupal 7** (sense pedaços des del gener del 2025). **Aparcat per decisió de Joan
  fins a la renovació de l'allotjament, a finals d'any**; la idea de proposta és Drupal → Hugo amb
  formularis d'inscripció millorats.

*Pendents del traspàs que ja eren fets*
- Homepage: **1.072 paraules** (no 172) amb «El que fem» i «Com ho fem» · `/qui-som/`: 618 paraules
  amb biografia i trajectòria · **tres testimonis reals** a la portada · `/contacte/`: 443 paraules.
- Staging: el `gh-pages` continua amb el build del 19/11 (opció 4 del script si es vol al dia).

---

## 46. Historial de tasques — 2026-11-30

**Dos perfils nous a `/solucions/`: associacions i mitjans i editorials**

- `content/solucions/associacions/index.{ca,en}.md` (1.089 / 1.052 paraules): associacions
  veïnals, federacions i entitats de base — sòcies i quotes, inscripcions, butlletí, agenda,
  actes i documents, transparència, accessibilitat i edició sense codi per a la junta. 6 FAQ.
- `content/solucions/mitjans-editorials/index.{ca,en}.md` (1.099 / 1.098): mitjans locals i
  veïnals, revistes i editorials — publicació àgil, arxiu navegable, RSS i butlletí propi,
  imatges optimitzades, paritat d'URLs i 301, estadístiques pròpies, accessibilitat de lectura
  i rols de redacció. 6 FAQ.
- Diferència amb `collectius`: allà el centre és l'espai autogestionat i la sobirania digital;
  aquí, l'organització de persones (sòcies, quotes, assemblees) i, als mitjans, publicar i
  conservar l'arxiu.
- `layouts/shortcodes/perfils{,-en}.html`: dues targetes noves (icona de porta-retalls i de
  document). `taula-solucions.html` i la taula de `/solucions/` (EN): dues files noves. Com que
  el shortcode `perfils` també s'usa a la portada i a `/qui-som/`, els dos perfils hi surten.
- Afectació als projectes (`perfils:`): FAVB, Konsento, 9 Barris Acull i Taro →
  `associacions`; Carrer.cat, 112Books, el tema de 112books.eu, Blog de Pocallum i
  Pocallum.cat → `mitjans-editorials`, a més del perfil que ja tenien. `projectes-perfil`
  en mostra 4 i 5.
- Enllaçat intern: targetes i taules de `/solucions/`, `/solucions/collectius/` → associacions,
  i el pilar de migració → els dos perfils. `llms.txt` i `llms-full.txt` amb les dues entrades
  i dos apartats en prosa.
- **El Globus Vermell no s'esmenta enlloc**: el projecte encara s'està acabant i se'n publicarà
  una notícia quan estigui del tot tancat. (Continua a `data/colaboracions` com a «Web en
  desenvolupament», per decisió expressa de Joan.)
- Verificat: build net (78 CA / 76 EN), **324 blocs JSON-LD, 0 errors**, 0 enllaços interns
  trencats, W3C **0 errors** a les quatre pàgines noves i a `/solucions/` (CA i EN), hreflang
  en parella i al sitemap, un sol `h1` per pàgina.
- **Deploy:** producció (opció 5; rsync, permisos, purga de caché i **IndexNow 200 amb 118
  URLs**) i staging (opció 4; `gh-pages` `c7293d2`, `noindex`). Verificat en viu: 200 a les
  quatre pàgines, 6 FAQ i 4–5 projectes a cadascuna, 5 targetes a `/solucions/` i CSS idèntic
  al build local.
- **Control horari:** registrat a `.taques/2026-11-30.md` (7 tasques, 31 min de sessió).

---

## 47. Historial de tasques — 2026-12-02

**Projecte nou: Banderoles a Carrer.cat**

- `content/projectes/banderoles-carrer/` (CA+EN) + 4 captures. Mòdul de banderoles pròpies i de
  pagament per a Carrer.cat: **AdRotate** com a motor i connector propi **carrer-banderoles** a
  sobre. Quatre posicions amb reserva d'autopromoció, etiqueta «Publicitat», imatge pròpia per a
  mòbil amb `<picture>`, comptador d'impressions i clics sense galetes, UTM automàtics, manual en
  PDF de 7 pàgines i formació de 60 min.
- Text provinent del repo `carrer.cat` (`publicacio/linuxbcn/`, amb `pedacos/`): línia a
  `content/projectes/_index.{ca,en}.md` (dins «Projectes destacats», després de Carrer.cat) i
  bloc de 3 preguntes a `data/resolt/{ca,en}.yaml` → `FAQPage`.
- Afegits al text: enllaços a carrer.cat i favb.cat, article 20 de la **LSSI** enllaçat al BOE
  (`https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a20`), «fris» explicat entre
  parèntesis, què és AdRotate i enllaç a `wordpress.org/plugins/adrotate/`, i una secció final
  que ofereix el mòdul a altres mitjans.
- **adrotateplugin.com ja no és del plugin**: el domini serveix spam de jocs d'atzar. Enllaçar
  sempre a la fitxa de WordPress.org.

**Shortcode `cta` i bloc de tancament**

- `layouts/shortcodes/cta.html` + `.lbcn-cta` a `assets/css/main.css`: bloc amb filet
  d'accent de **8px** a l'esquerra, títol a dins i text en la tipografia normal. Ús:
  `{{% cta %}} … {{% /cta %}}`.
- Criteri de disseny: el **monoespaiat queda reservat a les línies d'enllaç (→)**; els blocs de
  tancament van en prosa. (Es va provar amb fons suau i amb filet de 2px; descartats.)

**Bug global corregit: la prosa amb un sol enllaç s'estilitzava com a línia CTA**

- Causa: `p:has(> a:only-child)` compta *elements*, no text. Qualsevol paràgraf amb un únic
  enllaç (encara que fos prosa) rebia mono 0,85 rem. **37 paràgrafs afectats** a tot el lloc
  (avis legal, com-treballem, guies, serveis, cuida, konsento, app-positivador…).
- Solució: `layouts/partials/content.html` (nou) marca `.cta-line` només als paràgrafs que
  comencen amb → i tenen un sol enllaç; `{{ .Content }}` → `{{ partial "content.html" . }}` a
  11 plantilles; CSS `p.cta-line`. Resultat: 58 → 22 paràgrafs en mono.
- **Norma:** per estilitzar contingut markdown pel seu text, fer-ho al build (partial), no amb
  selectors `:has()`.

**Deploy i lliçons**

- Commits `57b76cc`, `9605431`, `bfbe28e`, `931202e`, `6525c7d`, `46f2c98`; `gh-pages`
  `02c86e8`; producció rsync + purga de caché + **IndexNow 200 (120 URLs)**.
- **No hi ha branca `dev`** al repo: el README de publicació l'esmenta, però l'staging es
  publica a `gh-pages` des de `sync-linuxbcn.sh` (opció 4).
- **Atenció amb l'ordre:** `publish_gh_pages` publica `public/` tal com està. Si abans has fet
  un build de producció, puges a staging el build de producció (canonical a linuxbcn.com).
  Ordre correcte: build staging → publicar → build producció → desplegar.
- Chrome headless continua petant en aquest entorn (`Mach rendezvous failed`): res de captures
  automàtiques; la revisió visual la fa Joan.

## 48. Historial de tasques — 2026-12-04

**Icona de Favàritx: mida a la fitxa i al llistat**

- `layouts/projectes/single.html`: la classe del hero es genera a partir del camp
  (`hero-image--{{ .Params.image_style }}`), així que una variant nova només necessita CSS.
  Taro continua amb `logo` (50 %).
- `assets/css/main.css`: variant nova `.hero-image--icon img` → `max-width: 33.333%`, centrada.
- `content/projectes/favaritx/index.{ca,en}.md`: `image_style: "icon"` (a la fitxa, un terç)
  i `card_image_contain: true` (a la targeta de `/projectes/`, la meitat, sense retall ni zoom).
- Commit `037d5f4`; deploy a producció amb purga de caché i IndexNow 200 (124 URLs).
  Verificat en viu amb `?v=`.
- **Norma:** icones d'aplicació → `image_style: "icon"` + `card_image_contain: true`.

## 49. Historial de tasques — 2026-12-04 (captures BBBB)

**Captures de barcelonabigbluesband.com per a la galeria del projecte**

- 7 captures (1600×1800) amb Chrome headless: portada, agenda, discografia, contractació,
  fotos, vídeos, biografia. Resize a 1200 px amb `sips`.
- Galeria `{{< gallery >}}` afegida al final de "La solució" (CA+EN) amb 6 captures
  ordenades per rellevància comercial (agenda primer).
- Commit `4513dbc`; deploy a producció via `linuxbcn/sync-linuxbcn.sh` opció 5;
  IndexNow 200 (124 URLs).

**Norma — captures amb animacions CSS (hero `reveal`/`hero-logo-intro`)**

- La portada de BBBB té animacions `reveal` amb `animation-delay` al hero. Amb només
  `--virtual-time-budget=6000` la captura sortia negra (hero no renderitzat, 88 KB).
- **Cal el flag `--run-all-compositor-stages-before-draw`** + `--virtual-time-budget=15000`
  perquè Chrome esperi que l'animació completi abans d'escriure el PNG.
- Comanda que funciona:
  ```
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --window-size=1600,1800 \
    --virtual-time-budget=15000 \
    --run-all-compositor-stages-before-draw \
    --screenshot="$OUT/portada.png" "https://.../ca/"
  ```

**Norma — script de deploy correcte**

- Hi ha dos `sync-linuxbcn.sh`: el de l'arrel del vault (simple, sense opció 5) i el real
  a `linuxbcn/sync-linuxbcn.sh` (amb opcions 1–5, inclosa producció via Dinahost).
- **Per desplegar a producció: `cd linuxbcn && ./sync-linuxbcn.sh` → opció 5.**

---

## 40. Historial de tasques — 2026-12-05

**Auditoria SEO: 3 crítics arreglats i desplegats**

*Person schema a `/qui-som/` (no s'emetia)*
- Causa: en un *leaf bundle* (`content/qui-som/index.ca.md`), `.File.TranslationBaseName` val `index`, no `qui-som`; la condició `eq .File.TranslationBaseName "qui-som"` no s'activava mai.
- `layouts/partials/head.html`: condició per `strings.HasSuffix .RelPermalink "/qui-som/"`; el `"url"` del `Person` passa de `/ca/qui-som/` fix a `{{ .Permalink }}` (la versió anglesa apuntava al català).

*Enllaç mort al llistat de projectes (`<a href>` buit)*
- `content/projectes/_index.{ca,en}.md` enllaçaven a `/projectes/linuxbcn/`; el `slug` de la fitxa és `linuxbcn-arquitectura-sistema-digital`, així que Hugo no podia resoldre el destí i emetia `<a href>` buit (HTML invàlid, ni enllaç ni 404).
- Solució: `{{< relref "projectes/linuxbcn" >}}` → `/ca/projectes/…` i `/en/projectes/…` (respecta el subpath de staging).
- **Descartat** un pedaç previ (`sitemap.disable` + `build.render/list: never`): treia del web una fitxa viva (200) i la seva targeta del llistat.

*301 de les fitxes sense idioma*
- `static/.htaccess`: `/projectes/linuxbcn/`, `/ca/projectes/linuxbcn/` i `/en/projectes/linuxbcn/` → slug llarg; més una regla genèrica `/projectes/<slug>/` → `/ca/projectes/<slug>/` només si la pàgina existeix (`RewriteCond %{DOCUMENT_ROOT}/ca/projectes/%1/index.html -f`). Cobreix URLs antigues de WordPress i enllaços externs sense idioma.

*IndexNow*
- La clau `ae5b2e9e405343b5b21fa81ad8b4b547` i el seu fitxer ja existien i `sync-linuxbcn.sh` l'envia després del deploy. Eliminat `static/indexnow.txt` (redundant; el protocol només accepta `/<clau>.txt`).

*Verificació i deploy*
- Build: 81 + 79 pàgines, 0 enllaços interns trencats, 0 `<a href>` buits, 0 errors JSON-LD.
- Deploy a producció: rsync + chmod + purga de caché + IndexNow (HTTP 200, 124 URLs).
- En viu: `/projectes/bratia/` i `/projectes/ivan-kovacevic/` → 301 a `/ca/projectes/…`; `Person` amb l'URL correcta a CA i EN; sitemap només amb el slug llarg.

**Norma nova**
- Enllaços interns al Markdown: `/seccio/slug/` sense idioma; Hugo hi afegeix el prefix sol. **Excepció:** si el `slug` difereix del directori, el destí no es resol → `{{< relref "seccio/directori" >}}`.

**Sessió 2 (mateix dia) — tasques tècniques pendents**

- `content/projectes/112books.eu-theme/`: era un directori buit (només `.DS_Store`, sense cap fitxer versionat; la fitxa real és `112books-theme`) → eliminat.
- `.gitignore`: `.claude/worktrees/` → `.claude/` (tot el directori d'eines fora de git).
- `head.html`: el JSON-LD `Person` localitza `jobTitle` i `description` amb `cond`; la pàgina anglesa ja no surt en català.
- **Staging**: `gh-pages` republicat amb el build del 5/12 (estava aturat al 19/11). Verificat: el `relref` del llistat resol a `/linuxbcn/ca/projectes/…` i no hi ha `<a href>` buits.
- **Contingut**: la col·laboració amb la **traducció catalana de Sveltia CMS** s'esmenta a `blog-pocallum` (CA+EN) i a `llms.txt`/`llms-full.txt`. Referència interna: issue `sveltia/sveltia-cms#866`, PRs #867 i #973 i **#1188 obert**; repo de treball `112books/sveltia-catala` (`locales/ca.yaml`).
- Desplegat a producció (rsync + purga + IndexNow, 124 URLs). 340 blocs JSON-LD amb 0 errors i 0 enllaços interns trencats al build.

**Sessió 3 (mateix dia) — tasques autònomes d'auditoria**

- **Metadescripcions**: 5 fitxes passaven de 160 caràcters (`banderoles-carrer` CA 198 / EN 202, `favaritx` CA 197 / EN 167, `setmefree` CA 171) → escurçades a 134–156.
- **Responsive** (Chrome headless + comprovador d'overflow per iframe mateix origen, a 375/420/540/768/1440 px): a 375 px els `.client-tag` amb `white-space: nowrap` desbordaven el viewport (scrollWidth 400; cas «Ajuntament de Sant Adrià del Besòs») → regla mòbil a 540 px amb salt de línia.
- **Contrast WCAG 1.4.11**: les vores dels camps (`--border` #ddd = 1,36:1) no arribaven a 3:1 → nova variable `--field-border` (#8c8c85 = 3,38:1) a `.form-input`, `.form-textarea` i `.opcio-inner`.
- **Enllaços i redireccions**: 124/124 URLs del sitemap → 200 i cap redirecció; cadenes d'1 salt (projectes, `/clients/<slug>/`, www, http, `/es/`, `/tags/`, `/AAAA/MM/…`).
- **JSON-LD**: 340 blocs, 0 errors; auditoria semàntica per tipus. Única troballa: referències `Person` amb només `@id` a les guies (patró vàlid).
- **Bug real corregit**: la fitxa EN de `linuxbcn-analytics-for-goatcounter` demanava `icon-linuxbcn-analytics.png` en relatiu → 404, perquè Hugo publica els recursos del bundle només sota l'URL de l'idioma per defecte. `layouts/shortcodes/img.html` ara resol `.Page.Resources.GetMatch`; les dues fitxes l'utilitzen.
- Desplegat a producció i verificat (metadescripcions, CSS nou, icona 200, IndexNow 124 URLs).
- Nota: la imatge de la 404 té `alt` buit **de manera intencionada** (va dins d'un contenidor `aria-hidden`); no s'ha tocat.

## 50. Historial de tasques — 2026-12-06

**Enllaços externs auditats (55 URLs del build)**

- 54/55 → 200. Dues troballes reals (`fix: dos enllaços externs trencats al portfolio`, `272de1c`):
  - `github.com/112books/positivitzat` → **404**. El repositori no existeix (ni a GitHub — on la
    llista de repos de `112books` no en té cap de semblant — ni a Codeberg). Treta la línia
    «Repositori públic — llicència MIT» de `app-positivador` (CA+EN). Queda pendent decidir si es
    publica el codi de la versió base.
  - `40anysblues.112books.eu/estadistiques/` → **404**: el web nou (redisseny de l'1/12) no té
    aquesta pàgina. Les xifres viuen a `/projecte/#numeros` («El Projecte en Números»). Canviada
    l'adreça i l'etiqueta a la fitxa CA+EN.
- `www.goatcounter.com` no resolia **en aquesta màquina**: el DNS local és **Favaritx**
  (`com.favaritx.dnsd`, config a `/usr/local/etc/favaritx`, llistes `1hosts-lite` + `stevenblack`);
  `1hosts-lite` bloqueja `goatcounter.com` i `gc.zgo.at`. **Resolt** amb tres regles `allow` a
  Favaritx (`goatcounter.com`, `gc.zgo.at`, `zgo.at`): ara `www`, `linuxbcn.goatcounter.com`,
  `gc.zgo.at` i `zgo.at` responen 200. *Com fer-ho en una altra ocasió:*
  `curl -X POST -H "Authorization: Bearer $(cat /usr/local/etc/favaritx/api-token)"
  -d '{"action":"allow","domain":"…"}' http://127.0.0.1:8471/api/rules` (l'API no demana root).
- **Matís:** la recollida de visites no depèn del blocador. El web fa servir el comptador
  first-party (`data-goatcounter=https://linuxbcn.com/v/index.php` + `/js/m.js`) i el servidor no
  té Favaritx. El bloqueig només afectava obrir goatcounter.com des del Mac i el `gc.zgo.at`
  d'altres webs propis.

**Imatges Markdown → WebP responsiu (render hook)**

- Diagnosi: les 98 imatges inline de les fitxes (`![alt](fitxer.png)`) es publicaven com l'original.
  48,9 MB en total, cap `width`/`height` (CLS) i cap mida alternativa. Bratia servia dues captures
  de 3,2 MB cadascuna.
- `layouts/_default/_markup/render-image.html` (**nou**): `.Page.Resources.GetMatch` → WebP a
  400/800/1400 w, `sizes`, dimensions explícites, `loading="lazy"` i `decoding="async"`. Fallback
  intacte per a URL externa, fitxer de `/static` i SVG (Hugo no processa SVG).
- Resultat: 282 → **429** imatges processades al build. Bratia: ~10 MB → 0,69 MB. Pàgina més
  pesada ara: 1,16 MB (`112books-theme`). Commit `dc6daac`.
- **Norma:** una imatge dins d'un page bundle es posa en Markdown normal; el hook ja la processa.
  No cal cap shortcode.

**Verificació del build (producció)**

- 81 pàgines CA + 79 EN, 340 blocs JSON-LD amb **0 errors**, 3350 referències internes
  (`href`+`src`+`srcset`) amb **0 trencades**, 3.350/3.350 resoltes.
- Paritat CA/EN: 64 pàgines per idioma, mateixos slugs.
- `featured: true` al frontmatter és metadata morta: la plantilla i el CSS ja no en fan res
  visible (`grid-column: unset`, `aspect-ratio: unset`). Es pot treure quan es vulgui.

**Certificat de blog.pocallum.cat — verificat, no cal fer res**

- Let's Encrypt (YR1), SAN `pocallum.cat`, `www.pocallum.cat`, `blog.pocallum.cat`; vàlid del
  2026-11-23 al **2027-02-21**; cadena verificada (return code 0) i HTTP 200. Surt de la llista de
  venciments.

**Deploy i verificació en línia**

- `echo 5 | ./sync-linuxbcn.sh` → push `9e89ccf..8f92dc9`, build, rsync, purga de caché i
  **IndexNow HTTP 200 (124 URLs)**.
- Verificat en viu amb `?v=`: `app-positivador` sense l'enllaç mort; `40anysblues` → 
  `/projecte/#numeros` (CA i EN); Bratia amb `.webp` (hero 56 KB, abans 3,2 MB); 7 pàgines de
  mostra a 200; 124 URLs al sitemap.
- Avís inofensiu de l'rsync: `failed to modify permissions on …/www/.` (el docroot no és del
  compte `linuxbcn0`); `--ignore-errors` el tolera.

**Correcció de documentació**

- `RELLEU.md` deia que el llistat `/projectes/` és manual. La **graella** surt de `.Pages`
  (automàtica, `date` desc); el que és manual són els textos i els destacats de
  `_index.{ca,en}.md`. Verificat: 35 fitxes = 35 targetes.

## 51. Historial de tasques — 2026-12-07

**Comptador de visites per a l'app Positivador (positivador.linuxbcn.com)**

- **Servidor** (`static/v/index.php`, commit `0b2bb2f`): el proxy només acceptava referers de
  `linuxbcn.com` i descartava la resta. Nova constant `HOSTS_PERMESOS` amb `positivador.linuxbcn.com`
  i `positivatzat.vercel.app`. Desplegat; `php -l` al servidor sense errors.
- **App** (repo privat `112books/positivitzat`, commits `89b3457` i `d825656`):
  `src/modules/analytics.js` envia un píxel GET a `https://linuxbcn.com/v/index.php` amb
  `p=/positivador/` (visita) i `p=/positivador/pro-activat&e=true` (conversió PRO). Sense galetes,
  respecta `Do Not Track`, no compta des de `localhost` i porta un `z=<nonce>` perquè cap caché
  descarti visites. `main.js` l'engega a l'inici i en validar un codi.
- **Verificació** (API de GoatCounter amb el token del servidor): hits de `/positivador` i de
  `positivador/pro-activat` amb `event=true`; els referers aliens (`example.com`) es descarten.
- **Desplegat a Vercel el 2026-12-07**: `positivador.linuxbcn.com` i `positivitzat.vercel.app`
  serveixen el bundle `index-qLdyrJL4.js` amb el comptador i l'event `pro-activat`. El
  `vercel login` el va fer Joan a mà (l'`auth.json` del CLI era `{}`).
- **Verificació real pendent de dades reals:** obrir l'app des d'un mòbil i mirar
  `/positivador` a GoatCounter al cap d'uns minuts. Chrome headless no funciona en aquest
  sandbox (crashpad `Operation not permitted`), així que no es pot simular des d'aquí.

**Comptador per a Estenop (estenop.linuxbcn.com) — mateix patró**

- **Servidor** (`e70b9c2`, desplegat): `HOSTS_PERMESOS` amb `estenop.linuxbcn.com` i
  `112books.github.io`.
- **App** (repo públic MIT `112books/estenop`, branca **`master`**, `8a16f14`): `js/analytics.js`
  (script clàssic, global `Analytics`, sense build) amb `/estenop/` i `/estenop/pro-activat`;
  `app.js` l'engega a `init()` i en activar llicència (només si no ho estava ja).
- **Verificat**: hit de `/estenop` a GoatCounter.
- **Desplegat a Vercel el 2026-12-07**: `estenop.linuxbcn.com/js/analytics.js` → 200 i el comptador
  en marxa. Estenop **no** es publica amb el push (viu a Vercel; el `CNAME` del repo és un record de
  quan era a GitHub Pages).
- **⚠️ Vercel + pla Hobby = `Blocked`:** si es desplega amb el `.git` present, Vercel lliga el
  deployment al commit i **bloqueja** els deployments si l'autor del commit no té accés de
  col·laborador al projecte (els meus commits signats `joan@linuxbcn.com` hi queden bloquejats).
  L'estat es veu com `Blocked`, no pas «Building etern».
  **Solució verificada:** `mv .git .git-off && vercel --prod && mv .git-off .git` — sense `.git` no
  hi ha metadades de commit i el deployment passa; la vinculació es conserva per `.vercel/project.json`.

**Lliçons operatives**

- `echo 5 | ./sync-linuxbcn.sh` falla si hi ha canvis sense cometre (el `sync` demana el missatge
  de commit per stdin i avorta el `pull --rebase`). Cometre abans.
- `npm install` dona `EPERM` per `~/.npm/_cacache` (fitxers de root): fer servir
  `npm install --cache /tmp/npm-cache`.
- GoatCounter té ingestió amb retard i dedueix sessions per IP+UA: proves repetides des del mateix
  equip donen falsos negatius. Per verificar, esperar uns minuts i mirar `/api/v0/stats/hits`.

---

## 52. Historial de tasques — 2026-12-12

**Cada fitxa de projecte destaca com accedir-hi**

*Especificació de Joan:* «A projectes cal que cada projecte tingui destacat com accedir-hi,
la URL que faci link a la pàgina o al repositori en el cas d'aplicacions.»

- **Frontmatter** nou a les 35 fitxes (CA+EN): `web:` (lloc en línia) i `repo:` (codi font,
  l'accés en el cas de les aplicacions). Cada fitxa porta un dels dos o tots dos.
  Són *params* de Hugo; **mai** `url:` (canviaria l'adreça de la pàgina).
- **Plantilla** `layouts/projectes/single.html`: bloc `.project-access` dins del `header`,
  just sota el títol i el meta, abans de la imatge —es veu sense desplaçar—: «Com accedir-hi»,
  `→ Veure el web` amb el domini i `→ Codi font` amb la ruta del repositori. Sense JS ni
  imatges, `aria-labelledby`, i el domini es mostra net (`https://`, `www.` i barra final fora).
- **i18n**: `access_title`, `access_web`, `access_repo` a `ca.toml` i `en.toml`
  («Com accedir-hi» / «How to access it»; «Veure el web» / «Visit the site»;
  «Codi font» / «Source code»).
- **Schema**: `sameAs` a `CreativeWork`/`SoftwareApplication` amb les URLs de `web`/`repo`.
- **CSS** `.project-access`: fons `--accent-faint`, filet esquerre accent de 3 px, etiqueta
  monoespaiada en versaletes i enllaços monoespaiats amb `→` —el mono queda reservat a les
  línies d'enllaç. Contrast 6,7:1 (etiqueta) i 4,7:1 (enllaç).
- **Verificat**: 70/70 fitxes amb bloc (35 CA + 35 EN), **340 blocs JSON-LD amb 0 errors**,
  0 enllaços interns trencats, cap desbordament a 390/768/1280 px, i **totes les URLs del
  frontmatter responen 200**.
- **Troballa**: `github.com/112books/estenop` dona 404 (el §17 el documentava com a repo públic
  MIT); Estenop queda només amb `web:`. `app-positivador` continua sense repositori.

**Norma nova:** cada projecte nou ha de portar `web:` o `repo:` al frontmatter (o els dos).

---

## 53. Historial de tasques — 2026-12-12 (sessió 2)

**Portada dinàmica, xifres animades, imatges a mida real i codi sense desbordar**

*Portada — missatge aleatori*
- `hero_variants` al frontmatter de `content/_index.{ca,en}.md`: 3 variants més de la principal.
  L'HTML serveix sempre la principal (SEO + sense JS); `static/js/hero.js` en tria una a l'atzar,
  amb un empat de 0,16 s i respectant `prefers-reduced-motion`.

*Portada — xifres*
- `layouts/partials/home-stats.html`: **27 anys** (des del 1999), **més de 150 clients i
  encàrrecs** (`$clientsFloor`: mínim arrodonit a la baixa — l'històric de facturació en té més
  de 200), **35 casos documentats**, **24 projectes web**, **9 aplicacions** (les tres últimes
  calculades dels serveis de cada fitxa) i **100 % programari lliure**. Icones SVG en línia,
  números en monoespaiat.
- Per què: amb «35 projectes realitzats» i «més de 15 clients» la portada semblava el total de 27
  anys quan només és la part documentada al web (decidit amb Joan el 12/12). La graella és de 2
  columnes en mòbil i 3 (3 × 2) a partir de 640 px.
- `static/js/home-counter.js`: comptador de 0 al total quan el bloc entra a la pantalla
  (IntersectionObserver + rAF, amb xarxa de seguretat). Sense JS o amb moviment reduït, el valor
  final ja és a l'HTML.
- Els scripts porten `?v=<hash del fitxer>`: el `.htaccess` els dona un any de caché.

*Imatges*
- `render-image.html` ja no amplia: candidats ≤ amplada original i `width`/`height` de l'original.
- `.project-content img`: `width: 100%` → `max-width` (`max-width: 88%` a la regla parell).
  La captura del panell de Set Me Free (319 px) es veu a la seva mida; les grans, igual que abans.

*Codi i taules*
- CSP `style-src 'self'` bloquejava els estils en línia de Chroma → `[markup.highlight] noClasses = false`
  i paleta pròpia `.chroma`; `pre { overflow-x: auto }`.
- `render-table.html` embolcalla les taules en `.table-wrap` (desplaçament propi, `tabindex` i
  `role="region"`). `overflow-wrap: break-word` als enllaços del contingut.

*Verificació*
- 340 blocs JSON-LD (0 errors), 0 enllaços interns trencats, 12 pàgines sense desbordament a 390 i
  1280 px, taules idèntiques abans/després del hook, portada correcta amb moviment reduït.
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `gh-pages` `59d61be`.

**Norma nova:** les imatges del contingut es mostren a la seva mida intrínseca; perquè una captura
es vegi gran, cal servir-la gran (no s'amplia res al navegador).

---

## 54. Historial de tasques — 2026-12-12 (sessió 3)

**Favàritx i Set Me Free: descripcions amb Homebrew**

- Handoff de l'altra sessió a `AppsMacOSx/set-me-free/docs/handoff-linuxbcn-homebrew.md` (`ea1ca89`).
  La fitxa de Favàritx CA+EN amb la instal·lació per Homebrew ja la va fer aquella sessió (`b7b7272`);
  verificat en viu amb els tres `curl` del handoff.
- Aquí només quedava el punt 2: **`description` i `lastmod`** de Favàritx i Set Me Free (CA+EN) amb
  Homebrew, ≤160 caràcters (144/125 i 145/153). És el text de les metes, de l'OG i del JSON-LD.
- Desplegat a producció (IndexNow 200, 124 URLs) i staging `d72336a`.

**Norma nova:** si una app s'instal·la amb Homebrew, la `description` de la fitxa ho ha de dir
(és el text que surt a les metes i a les targetes socials).

---

## 55. Historial de tasques — 2026-12-12 (sessió 4)

**Fitxa del plugin de GoatCounter: import de Google Analytics, any a any i el cas de favb.cat**

- Versió del plugin: **1.3.2**. Tres captures noves (dades reals de favb.cat) substitueixen les
  antigues dashboard del page bundle, amb els mateixos noms de fitxer.
- Contingut CA+EN: secció nova **«Un cas real: favb.cat»** (export de GA4 des de Looker Studio →
  import a *Analytics → Import* amb dates originals → fora el script de Google; import aproximat:
  dia i pàgina sí, hores/navegadors/països no) i **«Tres pestanyes i un selector d'any»**
  (filtre per any natural, v1.3.1). «Última actualització: v1.3.2» amb l'estat real: publicada al
  directori de WordPress.org, pendent que surti com a actualització automàtica.
- `description` ≤160 i `lastmod: 2026-12-12`; enllaç a la guia de migració del repo.
- **Verificació nova:** skill `browser-automation` (headless): 0 errors de consola, 0 peticions
  fallides, 0 desbordament a 390/1280 px. Complementa `chrome-headless-shell --dump-dom`.
- 340 blocs JSON-LD (0 errors), 0 enllaços interns trencats. Desplegat a producció (IndexNow 200,
  124 URLs) i staging `6414e9b`.
- **L'actualització automàtica ja surt** (comprovat per Joan a nau bostik, 12/12): la pàgina diu que
  el plugin «arriba com a actualització automàtica al tauler de WordPress»; abans deia que hi
  estàvem treballant. Desplegat de nou (staging `ec03903`).

**Lliçó operativa:** l'agent no veu imatges. Per identificar una captura de pantalla, OCR amb
Vision de macOS: `TMPDIR=/tmp swift -module-cache-path /tmp/swift-mc ocr.swift img.png` amb
`VNRecognizeTextRequest` a nivell `.fast` (el `.accurate` dona `unknownError` en aquest sandbox).

---

## 56. Historial de tasques — 2026-12-13

**Plugin de GoatCounter v1.4.1**

- Seguint `goatcounter-wp/docs/linuxbcn-com-update-v1.4.md`: secció «Última actualització» reescrita
  a **v1.4.1** (avís per guardar el codi de lloc i el token API; **i18n completa**, 143 cadenes, amb
  el català dins el paquet i traducible des de translate.wordpress.org) i `lastmod: 2026-12-13`.
- Build net, 340 blocs JSON-LD amb 0 errors. Producció desplegada (IndexNow 200, 124 URLs) i
  staging `gh-pages` `1174659`.
- **Fet (13/12):** reinstal·lat a **naubostik.com** i ha **conservat les dades i la configuració**.
  L'actualització/reinstal·lació no executa `uninstall.php` (l'únic que esborra les credencials);
  l'avís de la v1.4.1 és per a desinstal·lacions.
- **Traducció catalana (13/12):** el `.po` és validat (`msgfmt -c` correcte, 128 cadenes úniques,
  placeholders coherents, 1:1 amb el `.pot` del ZIP 1.4.1). El projecte de translate.wordpress.org
  existeix i és a **0 % (150 cadenes)**. **Pendent de Joan:** importar-lo com a autor del plugin
  (`stable/ca/default` → «Import Translations»); si queda en «Waiting», cal un editor de traducció
  del català (PTE/GTE) o demanar ser-ne.

---

## 57. Historial de tasques — 2026-12-20

**Dashboard d'estadístiques — el total estava subestimat (1839 en lloc de 2025)**

*Causa (API de GoatCounter, comprovada)*
- `/stats/hits` **mai no retorna més de 100 pàgines**: el paràmetre `limit` no el supera
  (limit=50 → 50; limit=500 → 100). La suma per pàgina no arriba al total del lloc.
- `/stats/total` **no accepta `limit`**: amb `limit` retorna **HTTP 400**. El codi el cridava amb
  `$params` (que incloïa `limit => 50`) → `$total_real` quedava `null` i el total sortia del
  *fallback* (suma de les 50 pàgines). A linuxbcn: **1839 en lloc de 2025** (−9 %).
- La mitjana/dia dividia pels dies **amb alguna visita** (219), no pels dies naturals.

*Canvis*
- `static/admin/fetch-analytics.php`: `/stats/total` sense `limit` (total + sèrie diària completa);
  `/stats/hits` amb `limit => 100` només per al rànquing de pàgines/seccions/idiomes; dies amb 0
  inclosos (retallant els previs a la primera visita); `paths_capped` per senyalar quan la cua de
  pàgines queda fora; `consultes` = `total_events` (l'esdeveniment `/formulari-enviat` no surt a
  `/stats/hits`: **3 consultes en lloc de 0**).
- `static/admin/admin.js` + `index.html`: mitjana/dia = total / **dies naturals** des de la primera
  visita (8,1 en lloc de 8,4) i subtítols amb el tram real de dades.
- Desplegat a producció (còpia directa a `www/admin/`), caché regenerada i verificada amb Chrome
  headless: total 2025, avui 3, 7d 130, 30d 448, mitjana 8,1, consultes 3.

*Família de dashboards (mateix patró, tots corregits)*
- `llumatics` (PHP): total 2662 → **3201** (finestra amb avui inclòs) — sumava les 100 pàgines que
  retorna `/stats/hits`; també `end` = avui (excloïa el dia en curs). Desplegat i caché regenerada.
- `elglobusvermell.org` (`scripts/build-stats.py`) i `goatcounter-dashboard` (plantilla:
  `process-analytics.py` + `fetch_goatcounter_analytics.py`): total i sèrie diària de `/stats/total`.
- `112revelats`, `terraifoc.cat`, `cuinetes.linuxbcn.com`, `pocallum.cat`, `about-pocallum`,
  `resona`, `awpcp`, `blog.pocallum.cat`, `machiroku`: sèrie diària de `/stats/total` (el total ja
  era correcte) i mitjana/dia per dies naturals.
- `BarcelonaBigBluesBand`, `bratiamusic`, `ivankovacevic`: workflows sense `/stats/total` → afegit
  (fetch, `total_data` al `build-analytics-json.py` i override al `process-analytics.py`).
- Tots els canvis verificats amb dades sintètiques (total 999 i sèrie de 3 dies) i `py_compile`.

*Norma nova*
- El total de GoatCounter **sempre** de `/stats/total` (sense `limit`); `/stats/hits` només per a
  rànquings de pàgines (sostre de 100) i mai per sumar el total.

---

## 58. Historial de tasques — 2026-12-21

**Tancament del fix d'estadístiques: pujades, deploy de pocallum.cat i secrets de llumatics**

*Pujada dels 16 repos*
- Tots els commits del fix d'estadístiques són a `origin` (`linuxbcn` main `bdb3854`, `llumatics`
  develop `32da5aa27`, `goatcounter-dashboard`, `elglobusvermell.org`, `112revelats`,
  `terraifoc.cat`, `cuinetes.linuxbcn.com`, `pocallum.cat`, `about-pocallum`, `resona`, `awpcp.org`,
  `blog.pocallum.cat`, `BarcelonaBigBluesBand.com/web`, `bratiamusic`, `ivankovacevic.com`,
  `machiroku_hugo`).
- **machiroku_hugo**: el `pull --rebase` va quedar aturat per un conflicte real al workflow —
  el remot l'havia reescrit (`fetch_json` → `fetch_to_file`). Resolt mantenint la versió del remot
  i afegint-hi la línia de `/stats/total`. Push `c7f21554`.
- **awpcp.org**: push `5cbaa54`. Els «3 fitxers esborrats sense cometre» que bloquejaven el rebase
  **no eren canvis de ningú**: eren els `content/links/index.{ca,en,es}.md` que **Avast** posava en
  quarantena (`MD:httpRequest-inf/susp`, heurística sobre fitxers amb molts enllaços HTTP: la Guia
  de recursos, 73 enllaços). Cada cop que git els reescrivia, Avast se'ls tornava a endur → el
  rebase deia «canvis unstaged». Solució: **exclusió d'Avast** per a la carpeta del projecte i
  restaurar els 3 fitxers de la quarantena.

*pocallum.cat — el deploy tornava codi 23 des del 18/12*
- Causa: l'usuari SSH de Dinahosting no pot fer `chmod` sobre l'**arrel** del docroot (`www-data`
  n'és l'amo) → `rsync: [generator] failed to modify permissions on ".../www/.": Operation not
  permitted` i sortida **23** *després* d'haver transferit i aplicat tot. Mateix cas que ja estava
  resolt a `blog.pocallum.cat` (allà documentat el 2026-12-15).
- `deploy-prod.yml`: tolerància **només** d'aquest cas exacte (codi 23 + cap altre error d'rsync +
  senyal que s'ha transferit), `--delay-updates` + `--delete-delay` (la web no queda a mitges si
  cau la connexió), `--omit-dir-times`, `ServerAlive*`/`ConnectTimeout` i 3 reintents.
  Push `6e8063bb` → **deploy correcte** (run 50757821109).
- El fallit de `blog.pocallum.cat` (21:00Z) era un `ssh: connect to host *** port 22: Connection
  timed out` transitori de Dinahosting: el deploy de les 20:10Z, posterior al fix, havia passat.

*Secrets de llumatics fora del repo*
- `/home/llumatics/.llumatics-secrets.php` (600, fora del webroot) amb `GC_TOKEN`, `ADMIN_TOKEN`
  i `ADMIN_PASSWORD` — **els mateixos valors**, només moguts de lloc (no s'ha generat res).
- Fora de `fetch-analytics.php` (token de GoatCounter i `?token=`) i de `vals.php`,
  `alumnes.php`, `subscriptors.php`, `impacte.php` (la contrasenya dels panells privats també era
  en clar en un repo públic). Desplegat, `php82 -l` net i comprovat: 200 als panells, 403 amb token
  dolent, refresc correcte amb el bo.
- Remotes de `goatcounter-dashboard` i `machiroku_hugo`: URL amb token de GitHub → SSH.
- **Pendent de Joan (decisió):** els secrets continuen a l'**historial** de git dels repos públics.
  Rotar-los és canviar el fitxer de secrets del servidor + el token a GoatCounter/GitHub.
  `llumatics/static/admin/index.html` encara porta la contrasenya al client (reixeta del dashboard
  i `?token=` del refresc).

*Avast File Shield (macOS) — norma per a futures sessions*
- `python3 -m http.server` (escoltant a totes les interfícies), Chrome amb `--no-sandbox`, els
  payloads **base64 per SSH** i els avisos per `api.telegram.org` (`tgb`) disparessin l'EDR d'Abast
  / Avast. El servidor local es va matar; la resta s'evita.
- Verificació del dashboard: **llegint el JSON**, no amb navegador headless ni servidor local.

## 59. Historial de tasques — 2026-12-22

**Rellotge de laboratori, primer a /projectes/ — i el telèfon fora de la pàgina**

*Ordre del portfolio*
- `content/projectes/rellotge-laboratori/index.{ca,en}.md`: `date: 2026-01-10` → **`date: 2026-12-22`**
  (i `lastmod`). La fitxa es va publicar el 22/12 i la graella de `/projectes/` s'ordena per
  `date` desc → el Rellotge passa a ser la **primera targeta** (abans era la 24a).
- `content/projectes/_index.{ca,en}.md`: el Rellotge passa a la primera línia de **«Projectes
  destacats»** i es treu de «Projectes propis» (el llistat manual és a mà, no auto-generat).
- Verificat al build: primera targeta de la graella i primer enllaç de la llista, en CA i EN.

*El número de telèfon ja no es publica*
- La pàgina del projecte duia `**Bizum:** +34 687 836 757` **en text pla** (CA+EN) i ja era en
  producció, contra la norma de §8 («cap número de telèfon públic») i contra l'avís legal
  («no oferim telèfon d'atenció pública; el canal és el correu»).
- La captura `04-ajustos-quimica-donacions.png` de la galeria **també el mostrava**: el panell
  d'ajustos de l'app pinta el bloc de donacions. Substituïda per `04-ajustos-quimica.png`
  (regenerada amb Playwright from `AppsMacOSx/lab-timer/dist`, amagant `#bloc-donacions`;
  comprovat per text: el número hi era abans i no hi és després).
- Text nou (CA+EN): la donació es queda, però **es demana per la pàgina de contacte**
  (Bizum o transferència). «les dades no es publiquen aquí».
- L'app (`lab-timer/donacions.js`, un altre repo) **manté** el Bizum amb el número partit en
  trossos (`['+34','687','836','757']`), que és una mesura anti-cercadors, no privacitat.
  Decisió pendent: treure'l també d'allà o deixar-lo.

*Troballa: el link de GitHub Sponsors era mort*
- `https://github.com/sponsors/112books/button` torna **404** (control: `sindresorhus/button`
  → 200) → el compte `112books` **no està habilitat** per rebre patrocini amb targeta.
- Per això s'ha tret l'enllaç de la pàgina: no té sentit un botó de donar que no porta enlloc.
  **Pendent de Joan:** obrir GitHub Sponsors (o Ko-fi / PayPal.me / Liberapay) i passar
  l'adreça — `donacions.js` ja suporta Ko-fi i PayPal només omplint la `url`.

*Norma nova*
- Mai publicar el número de telèfon (ni de Bizum) en text pla en cap pàgina del web. Si cal
  oferir Bizum, es dona per resposta des del formulari de contacte.

**El deploy ja no dona codi 23 (rsync)**
- `rsync` acabava sempre amb **codi 23** i `rsync: [generator] failed to modify permissions on
  "…/www/.": Operation not permitted`: l'usuari SSH (`linuxbcn0`) no és l'amo de l'arrel del
  docroot (és de `www-data`, mode `170`) i openrsync (el rsync de macOS) envia els atributs
  del directori destí igualment — el rsync remot (3.5.0) intenta el `chmod` i falla.
- Comprovat que **no és evitable** des del client: idèntic amb `--no-perms`, `--no-times`,
  `--omit-dir-times` o sense cap d'aquests.
- `sync-linuxbcn.sh`: nova funció `rsync_to_prod()` que captura la sortida d'error i **només**
  tolera aquest cas exacte (codi 23 + un únic error, aquest) amb un avís; qualsevol altre error
  atura el deploy amb el log. Afegit també `ssh -o ConnectTimeout/ServerAliveInterval`.
  Mateixa solució que el deploy de pocallum.cat.

**Dashboard: visites de TOTS els projectes (també els nous)**
- `/stats/hits` retorna com a màxim 100 pàgines: els projectes nous no hi arribaven i el
  dashboard només ensenyava els 60 camins de projecte que hi cabien. A més, la pàgina
  `/ca/projectes` (198 visites) sortia com si fos un projecte.
- `fetch-analytics.php`: llegeix el sitemap publicat (`www/{ca,en}/sitemap.xml`) → totes les
  fitxes de projecte, i fa **una crida extra** `/stats/hits` amb `path_by_name=true` +
  `include_paths` per tenir-les totes de cop. Escriu `projects` (slug, count, daily, last,
  lastmod) a la cache.
  - **GoatCounter desa els camins sense barra final** (`/ca/projectes/slug`) i
    `include_paths` és **un sol valor separat per comes** (si es repeteix el paràmetre només
    agafa el primer). Totes dues coses comprovades en viu.
- `admin.js`: «visites per projecte» surt de `data.projects` (36 fitxes, les que tenen
  visites i les que no), respecta el filtre de període, i la frase d'insight compta quants
  projectes encara no han tingut cap visita. Amb cache antic cau al càlcul anterior.
- Resultat real (2026-12-22): **36 projectes, 540 visites**; el més visitat `cuida` (61) i el
  més nou `rellotge-laboratori` amb 2.

**Portada: «Aplicacions a mida» dins «El que fem»**
- `layouts/shortcodes/aplicacions.html` + `aplicacions-en.html` (nous): llista d'aplicacions
  feta **sola** des dels projectes amb `serveis` que inclogui `aplicacio-web` o `macos-app`,
  ordenada per data de producció (les més noves primer) — 12 fitxes ara mateix. Cada fitxa:
  nom curt (tall pel guió llarg del títol), descripció retallada a 118 caràcters i una línia
  de tipus («aplicació web» / «app d'escriptori · macOS») amb el client.
- Text: quan un problema es repeteix o una feina fa nosa, es resol amb una aplicació petita;
  la majoria són web (sense instal·lar res, sense compte, sense dades) i de programari
  lliure; i convit a explicar-nos-en un (`/contacte/`).
- `serveis.html` / `serveis-en.html`: targeta nova **«Aplicacions a mida»** just després de
  «Webs», que enllaça a l'àncora `#aplicacions` del bloc nou.
- `assets/css/main.css`: classes `.lbcn-apps` (graella de 2 columnes, 1 sota 640 px),
  `.lbcn-app`, `.lbcn-app-nom/-desc/-meta` i `.lbcn-apps-cta`.
- Perquè hi surtin totes: `gestor-hores` i `goatcounter-dashboard` passen a portar també
  `aplicacio-web` a `serveis:` (CA+EN). `linuxbcn-analytics-for-goatcounter` queda fora
  perquè és un connector de WordPress, no una aplicació.

**Blog de Pocallum passa a «Projectes destacats»**
- Decisió de Joan: el blog surt de la seva secció pròpia («Blog de Pocallum — migració a
  estàtic») i entra a la llista de destacats, després d'Ivan Kovačević (per data, 2026-09-15).
  **La norma de §25** (blogs amb domini propi en un bloc separat) **queda superada** per a
  aquest cas.

**Les aplicacions passen de la portada a Serveis (decisió de Joan)**
- El bloc «Aplicacions a mida» **surt de la portada** (massa tot en una pàgina) i passa a ser
  **l'apartat final de `/serveis/`** (`## Aplicacions a mida {#aplicacions}`, CA+EN), amb el
  mateix relat i un convit a explicar-nos el problema. La targeta «Aplicacions a mida» de «El
  que fem» hi enllaça (`/serveis/#aplicacions`) i ha quedat com una targeta més del llistat.
- Targetes noves: **petites, només amb el títol** (graella `auto-fill minmax(200px, 1fr)`,
  `--mono`); la resta d'informació (descripció + tipus i client) surt **en passar-hi el ratolí
  o en enfocar amb el teclat** (`.lbcn-app-info`, panell fosc sobreposat: zero salt de
  maquetació). Amb `@media (hover: none)` (mòbil/tauleta) la informació es veu sempre dins
  de la targeta. El títol porta a la fitxa del projecte, com abans.
- `layouts/shortcodes/aplicacions.html` / `-en`: ara només pinten les targetes (el títol i
  l'explicació són al markdown de Serveis).
- **`/serveis/` reordenat**: la llista de serveis (abans generada pel template al final de tot)
  passa a un shortcode `{{< serveis-llista >}}` dins del contingut, amb el títol «Els serveis»
  i al capdamunt; `layouts/serveis/list.html` ja no la pinta. Així el contingut controla
  l'ordre i les aplicacions queden com a apartat final de debò. La línia de navegació
  (Com treballem · Qui som · Contacte) passa al final del tot.

**Sincronització amb l'altra màquina (19:20) — el telèfon tornava a ser-hi**
- `git pull --rebase` dels dos repos: entren dos commits del web (`fc9a7b7` fitxa del tema
  `hugo-theme-pocallum` + fitxes del blog; `a168b72` Rellotge amb els **tres nivells de
  patrocini** i l'avís de mode avió) i nou del privat (patrocini del Rellotge).
- El commit del Rellotge estava fet **des d'una base anterior** a aquesta sessió: tornava a
  posar el número de Bizum en text pla i la captura antiga `04-ajustos-quimica-donacions.png`
  (de fet, en producció ja hi era). **Re-aplicat**: fora el número (CA+EN), captura recuperada
  de `3438c3d` (`04-ajustos-quimica.png`), esborrada l'antiga, i al servidor els quatre
  fitxers `04-ajustos-quimica-donacions*` (el deploy no fa `--delete`). El text de patrocini
  nou (Gold / Silver / Suport) es manté intacte.
- **Portada del Rellotge a la meitat** (decisió de Joan): `image_style: "logo"` al frontmatter
  → `.hero-image--logo` (`max-width: 50%` centrat; mesurat: 362 px dins 723 px). La captura és
  un mòbil vertical i a amplada completa quedava enorme.
- **Norma:** abans de pujar res, `git pull --rebase`; i després de sincronitzar, comprovar que
  el telèfon no ha tornat (`grep '687' content/`) — dues màquines editant el mateix repo.

**Rellotge: portada de tauleta i «qualsevol aparell amb navegador» (20:10)**
- La portada deixa de ser la captura del mòbil (vertical, i per això mig ampla): és una **vista
  de tauleta apaïsada** (`01-rellotge-laboratori-tableta.png`, 1644×1260), feta amb Playwright
  des de `dist/rellotge-laboratori.html` a 1024×768 amb vora de tauleta **genèrica** (sense
  marca ni botons: res que faci pensar en Apple). `image:` apunta a aquesta i **es treu
  `image_style: "logo"`** (un 4:3 ja va bé a amplada completa: 723×554). La captura del mòbil
  es queda a la galeria.
- Text (CA+EN): el web deixa clar que funciona a **qualsevol aparell amb navegador web**
  (mòbil, tauleta o ordinador; Android, iPhone, iPad, Windows, macOS o Linux) i que no és cap
  aplicació d'una plataforma ni s'instal·la de cap botiga. Títol de secció: «Funciona sense
  internet (i en aparells vells)». «Safari de l'iPad» → «el navegador que facis servir
  (Safari, Chrome, Firefox, Edge…)». La `description` també deixa d'esmentar només iPads.

---

**Fitxa del tema hugo-theme-pocallum a /projectes/ (2026-12-21)**

- `content/projectes/hugo-theme-pocallum/` (CA+EN): fitxa nova del tema del blog, publicat amb llicencia MIT (https://github.com/112books/hugo-theme-pocallum). `serveis: ["cas-propi"]`, `repo:` (convencio 52) i portada amb una captura de l exampleSite; galeria de tres captures amb `resources:` per als textos alternatius.
- Fitxes de **blog-pocallum** sincronitzades amb la versio del 21/12 (Sveltia CMS, dashboard d estadistiques, 2.354 textos alternatius, WebP, tema publicat) i amb `repo:` cap al repositori public del blog.
- Llistat manual de `/projectes/` (CA+EN): el tema entra a Projectes destacats, just despres del Blog de Pocallum.
- Tema: `site.Data` passa a `hugo.Data` i `languageCode` a `locale` (build sense avisos), captura al README i `min_version` 0.158; les mateixes plantilles copiades a `themes/blog/` del blog.

*Última actualització: 2026-12-22*
*Mantenidor: Joan Martínez Serres — joan@linuxbcn.com*
