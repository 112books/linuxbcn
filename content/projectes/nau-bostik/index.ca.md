---
title: "Nau Bostik"
seo_title: "Nau Bostik: web optimitzat i gestió d'esdeveniments | LinuxBCN"
slug: "nau-bostik"
weight: 2
featured: true
year: "2020-2027"
date: 2026-12-22
image: "naubostik-actual.png"
client: "espai cultural autogestionat"
sector: "cultura"
perfils: ["collectius"]
description: "Recuperació, optimització i eines pròpies de gestió d'esdeveniments per a Nau Bostik, espai sociocultural de La Sagrera, Barcelona."
lastmod: "2026-12-30"
draft: false
serveis: ["web-a-mida"]
etiquetes: ["WordPress", "Programari a mida", "Mòduls de WordPress", "ProgramariLliure"]
web: "https://naubostik.com/"
---

## Un projecte en tres fases

Nau Bostik és un espai sociocultural autogestionat al barri de La Sagrera, a Barcelona: molta activitat, moltes entitats i una agenda que no s'atura.

La nostra feina hi ha passat per la recuperació d'urgència del web, per una posada a punt a fons amb eines noves (desembre de 2026) i, més endavant, per la migració a una base estàtica.

---

## Fase 1: recuperació d'urgència

Quan el web antic va deixar de funcionar, calia resoldre-ho de seguida. Vam construir un lloc funcional, estable i net per mantenir la presència digital de l'espai mentre es preparava la solució de fons.

---

## Fase 2: posada a punt i eines pròpies (desembre de 2026)

El web seguirà en WordPress una temporada, així que el primer era que funcionés bé: més lleuger, més segur i més fàcil per a qui hi publica.

### Rendiment, seguretat, accessibilitat i SEO

- La portada ha passat de 6,35 MB a 2,35 MB.
- La biblioteca d'imatges, de gairebé 7 GB a menys d'1 GB.
- La base de dades, de 122 MB a 83 MB, i el full d'estils del tema, de 24 KB a 13 KB.
- De 43 extensions actives a 15: el que calia s'ha refet amb codi propi, petit i documentat.
- Auditories de seguretat, accessibilitat, SEO i protecció de dades, amb les correccions aplicades. Lletres servides des del mateix servidor i textos legals refets.
- Sense errors de contrast a les onze pàgines principals revisades.

### Capçalera i peu reestructurats

Capçalera que s'encongeix en desplaçar-se, menú pensat per al mòbil i un peu compacte, ordenat en blocs.

![Peu del web de Nau Bostik, amb la capçalera reduïda](naubostik-peu.png)

![Portada de Nau Bostik al mòbil](naubostik-mobil.png)

### Publicar activitats, més fàcil per a les entitats

Les entitats i residents tenen ara una pantalla amb només el que necessiten: les seves activitats, el formulari, l'espai, la imatge amb la mida recomanada i un repàs que avisa del que falta abans d'enviar. L'equip revisa i aprova.

![Formulari d'una activitat tal com el veu una entitat](naubostik-entitats.png)

### Traduccions que faltaven

L'extensió de SEO tenia més d'un terç de les frases en anglès. En vam traduir 862 al català, l'editor i l'anàlisi inclosos, amb un fitxer que les actualitzacions no esborren i que es pot aportar al projecte de traducció de WordPress.

### Documentació

Dues guies dins del mateix tauler, també en PDF: una per a l'equip i una altra, curta, per a les entitats.

---

### Contacte, cerca i moviment

El contacte és ara un sol formulari per a la informació general, la cessió d'espais, voler participar o avisar
d'una incidència, i cada missatge rep una confirmació per correu. El telèfon i el correu de l'espai es poden fer
servir amb un toc, però queden amagats als robots.

![Formulari de contacte amb les quatre opcions](naubostik-contacte.png)

La cerca ensenya els resultats mentre s'escriu.

![Cerca de Nau Bostik amb els resultats apareixent](naubostik-cerca.png)

A la portada, les notícies i els espais, les targetes apareixen amb un moviment suau, que es desactiva per a qui
ha demanat menys animacions.

---

## Mòduls propis

### Agenda d'esdeveniments

Substitueix The Events Calendar, l'extensió que fèiem servir: molt més gran que l'ús real, amb els seus propis afegitons i amb poques alternatives avui. L'agenda, el calendari i les fitxes són ara codi propi, i les activitats antigues s'han conservat sense migrar res.

### Gestió d'esdeveniments, de la proposta a la valoració

Una eina interna per acompanyar cada acte: proposta, decisió, producció, difusió, dia de l'acte i valoració, amb tasques i persona responsable a cada fase. Tasques per departament amb el seu cap, avisos opcionals per Telegram, ocupació de sales, fitxes tècniques, material de comunicació, un enllaç de mòbil per a l'equip i informes per període amb gràfics.

És una primera versió presentada a l'equip. Les captures fan servir dades d'exemple.

{{< carrusel "naubostik-gestio-tauler.jpg|Tauler amb l'ocupació de les sales i la previsió del temps" "naubostik-gestio-fitxa.jpg|Fitxa d'un acte, fase a fase" "naubostik-gestio-informes.jpg|Informe anual d'activitats amb gràfics" "naubostik-gestio-webapp.jpg|Vista de mòbil per a l'equip el dia de l'acte" >}}

### De Nau Bostik a la comunitat: Envelat

L'agenda i la gestió van néixer per cobrir una necessitat de Nau Bostik. Després se n'han independitzat i avui
són un projecte autònom, [Envelat](/projectes/envelat/), que altres entitats poden reaprofitar: gestions
culturals, centres cívics, casals de barri o casals de gent gran.

{{< modul "agenda" >}}**Agenda** (programari lliure): el calendari públic, amb repeticions, seus i espais, artistes i entrades.{{< /modul >}}
{{< modul "gestio" >}}**Gestió** (programari lliure): propostes, ocupació de sales, tasques de l'equip i el dia de l'acte al telèfon.{{< /modul >}}
{{< modul "memories" >}}**Memòries** (complement professional, de pagament): informes d'activitat i justificació de subvencions.{{< /modul >}}

Estat: Envelat està en desenvolupament. Nau Bostik té instal·lada la gestió com a eina interna, en prova, i el web
públic continua amb el seu calendari. L'agenda està enviada al directori de WordPress.org i pendent de revisió.

### El temps a la portada

Quan falta un esdeveniment per omplir la portada, el forat ensenya la previsió d'avui i dels cinc dies següents. En passar-hi el ratolí, el fons s'anima segons el cel: sol, núvols, boira, pluja, neu o tempesta. I com a detall, al peu de la portada hi ha sempre, hi hagi forat o no, una ratlla discreta amb el dia i els cinc següents.

![Portada amb la targeta del temps en un forat de l'agenda](naubostik-temps.png)

---

## Fase 3: replantejament estructural (pendent)

L'objectiu de fons és una eina digital a l'alçada de l'espai: agenda col·lectiva gestionada des de dins, recursos compartits entre col·lectius i una base estàtica, de programari lliure i allotjada a proveïdors europeus. La proposta està elaborada i ha rebut validació interna; falta l'aprovació final i el finançament.

![Proposta del nou projecte web de Nau Bostik](naubostik-nouprojecte.png)

---

→ [Solucions per a entitats i col·lectius](/solucions/collectius/)
