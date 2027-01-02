---
llicencia: "MIT"
title: "hugo-theme-pocallum — el tema del blog de Pocallum, en obert"
seo_title: "hugo-theme-pocallum: tema Hugo per a blog fotogràfic (MIT) | LinuxBCN"
slug: "hugo-theme-pocallum"
weight: 4
year: 2026
date: 2026-12-21
client: "Pocallum / LinuxBCN"
sector: "programari lliure"
perfils: ["microempreses","mitjans-editorials"]
description: "hugo-theme-pocallum: el tema Hugo del blog de Pocallum, publicat amb llicència MIT. Mosaic cronològic, taxonomies de càmeres i òptiques, cerca Pagefind, SEO complet, llms.txt i marca parametritzada."
lastmod: "2026-12-21"
draft: false
serveis: ["cas-propi"]
etiquetes: ["HugoServer", "ProgramariLliure"]
repo: "https://github.com/112books/hugo-theme-pocallum"
image: "hugo-theme-pocallum-01.png"
resources:
  - src: "hugo-theme-pocallum-02.png"
    title: "Una entrada del blog amb la foto de capçalera i el lightbox"
  - src: "hugo-theme-pocallum-03.png"
    title: "L'arxiu del blog per anys i mesos"
  - src: "hugo-theme-pocallum-04.png"
    title: "La pàgina de càmeres i òptiques"
---

## Un tema que va néixer d'un blog amb setze anys

El [blog de Pocallum](/projectes/blog-pocallum/) publica fotografia de concerts, càmeres i vida de barri des del 2010. Quan el vam passar de WordPress a Hugo —2.353 posts, paritat total d'URLs— el tema que havíem de fer servir no existia: cap dels temes públics de Hugo resolia el que aquell arxiu necessitava.

Així que el vam escriure. I un cop escrit, el vam separar del blog: **hugo-theme-pocallum** és aquest tema, amb llicència MIT, sense cap contingut ni cap marca del blog original.

**Repositori:** [github.com/112books/hugo-theme-pocallum](https://github.com/112books/hugo-theme-pocallum) (MIT)

---

## El que havíem de resoldre

Un blog de fotografia amb setze anys d'història no és un blog qualsevol:

- **Les entrades són cronologia, no un mur.** 2.353 posts demanen un arxiu navegable per anys i mesos, no una pàgina amb «entrades anteriors».
- **Cada foto té una càmera i una òptica.** Això són taxonomies útils, amb pàgina pròpia per a cada equip, no un núvol d'etiquetes.
- **Les imatges pesen.** Cal WebP, dimensions declarades, càrrega diferida i miniatures que no arrosseguin el mòbil.
- **La gent hi arriba des de cercadors i des de xarxes.** Cal Open Graph, JSON-LD, canonical, sitemap i `llms.txt` per als cercadors amb IA.
- **El tema no pot dependre de res extern.** Sense CDN, sense fonts de Google, sense cap servei que pugui tancar.

---

## Què fa el tema

- **Portada** amb mosaic cronològic de les vuit últimes entrades i comptadors animats (posts, paraules, càmeres, etiquetes).
- **Arxiu** «túnel del temps» per anys i mesos a `/arxiu/`.
- **Taxonomies de primera classe**: categories com a càmeres i òptiques (índex a `/categories/`, pàgina per equip a `/category/<slug>/`) i etiquetes a `/tags/`.
- **Cerca** amb [Pagefind](https://pagefind.app) a `/cerca/`: índex estàtic, sense servidor i sense serveis de tercers.
- **Entrada** amb foto de capçalera, tira de miniatures de les altres entrades, **lightbox**, enllaç a l'àlbum i vídeos de Vimeo o YouTube incrustats només enganxant la URL.
- **SEO centralitzat** en un sol parcial: títol, descripció, robots, canonical, Open Graph, Twitter Cards i JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`, `Organization`, `Person`, `CollectionPage`, `ItemList`).
- **`llms.txt` i `llms-full.txt`**, RSS a `/feed.xml`, `robots.txt` amb els agents d'IA declarats, `sitemap.xml` i pàgina **404** amb les tres últimes entrades.
- **Comentaris giscus** i **analítica GoatCounter** opcionals (buits = no surten), més les plantilles per a un dashboard d'estadístiques propi.
- **Accessibilitat**: skip-link, ARIA, focus visible, `prefers-reduced-motion`.

---

## Captures

{{< gallery "hugo-theme-pocallum-02.png" "hugo-theme-pocallum-03.png" "hugo-theme-pocallum-04.png" >}}
*Una entrada amb lightbox, l'arxiu per anys i mesos i la pàgina de càmeres i òptiques, amb el lloc d'exemple del tema.*

---

## La marca, fora de les plantilles

El tema surt de la casa, i això es nota en la feina: el nom del blog no està escrit en cap plantilla. Tot el que és marca és un paràmetre a `[params]`:

```toml
[params]
  brand        = "El meu blog"
  brandDomain  = "el-meu-blog.cat"
  tagline      = "Fotografia i viatges"
  heroEyebrow  = "Fotografia i viatges des del 2026"
  authorShort  = "Nom"
  contactEmail = "hola@el-meu-blog.cat"
```

Són una vintena: capçalera, peu, 404, portada, descripcions SEO, `llms.txt`, contacte, pàgina «sobre» i pàgines d'arxiu. La marca es toca en un parcial (`partials/brand.html`) i prou.

Per això el repositori porta un **lloc d'exemple** amb tres entrades, pàgines legals, imatges de mostra i una configuració completa: serveix per veure el tema funcionant abans de tocar-lo i per copiar-ne la configuració.

---

## Com es fa servir

```bash
# al teu lloc Hugo
git submodule add https://github.com/112books/hugo-theme-pocallum.git themes/hugo-theme-pocallum
```

```toml
theme  = "hugo-theme-pocallum"
locale = "ca"
```

I per veure el lloc d'exemple:

```bash
hugo server -D -s exampleSite --themesDir ../..
```

Per publicar amb cerca:

```bash
hugo --minify && npx --yes pagefind@1.5.2 --site public
```

Requisits: **Hugo extended ≥ 0.158** (provat amb 0.164 i 0.168) i Pagefind, que s'executa després del build.

---

## Què no hi és

Ho diem abans que ho trobeu:

- **Només en català.** Els textos de les plantilles són en català, i també els formats de data i de número; no hi ha catàleg d'idiomes.
- **Un sol idioma per lloc.** No està preparat per a un web bilingüe amb contingut duplicat.
- **Comentaris i analítica són de fora.** giscus i GoatCounter són serveis que s'activen si els voleu; el tema no n'inclou cap d'alternatiu.
- **No porta gestor de continguts.** El blog de Pocallum publica amb Sveltia CMS, però això és del blog, no del tema.
- **Sense mode fosc.** El disseny és d'una sola pell.

---

## Estat, sense maquillatge

**Fet:**

- Repositori públic amb **llicència MIT**, que GitHub reconeix; l'abast (què cobreix i què no) és a `NOTICE.md`.
- `exampleSite` amb tres entrades, imatges de mostra i totes les pàgines, que compila **sense cap avís** amb Hugo 0.168.
- **Tipografies autoallotjades** amb la seva llicència: Inter, Syne i IBM Plex Sans Condensed (SIL OFL 1.1) i ChicagoFLF (domini públic).
- **En producció** a [blog.pocallum.cat](https://blog.pocallum.cat): 2.353 posts, 5.702 URLs al sitemap, cap dependència externa.
- Marca parametritzada, sense cap rastre del blog original a les plantilles ni a les imatges del tema.

**Pendent:**

- El blog fa servir una còpia del tema a `themes/blog/` en lloc de fer-lo servir com a submòdul: les dues còpies s'han de mantenir sincronitzades a mà.
- Catàleg d'idiomes per traduir els textos de les plantilles.

---

## Amb què està fet

- **Hugo** (extended) 0.158 o superior
- **Pagefind** per a la cerca (`npx pagefind --site public`)
- **giscus** i **GoatCounter**, opcionals
- Sense JavaScript de tercers i sense CDN: el CSS, el JS i les fonts són al mateix tema

---

## El codi és vostre

Si teniu un blog de fotografia amb arxiu, us podeu estalviar la feina que vam fer nosaltres. El tema és vostre sota llicència MIT: podeu fer-lo servir, modificar-lo i publicar-lo, també comercialment, amb una sola condició: deixar-hi el text de la llicència.

I si voleu el tema però no voleu tocar-lo, o necessiteu un web com aquest per al vostre projecte, des de LinuxBCN ens n'encarreguem.
