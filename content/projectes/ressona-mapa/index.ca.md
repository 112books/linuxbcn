---
title: "El mapa de Ressona — què sona a Catalunya"
seo_title: "El mapa de Ressona: música en viu a Catalunya | LinuxBCN"
slug: "ressona-mapa"
weight: 3
year: 2027
date: 2027-01-01
lastmod: "2027-01-01"
client: "projecte propi"
sector: "cultura"
perfils: ["musics", "collectius", "associacions"]
description: "Mapa dels concerts dels propers mesos a Catalunya fet amb dades obertes: per comarques, estils i dates, i s'actualitza sol cada matí."
draft: false
serveis: ["web-a-mida", "cas-propi"]
etiquetes: ["Python", "DadesObertes", "OpenStreetMap"]
web: "https://ressona.eu/el-mapa/"
image: "mapa-portada.png"
card_image: "mapa-card.png"
---

**Quins concerts hi ha aquest mes a la teva comarca?** El mapa de Ressona ho respon en un sol lloc: concerts i actuacions dels propers mesos a Catalunya, els espais on es pot programar, botigues de discos i fires.

Neix dins de [Ressona](/projectes/ressona/), el nostre projecte d'identitat digital per a artistes, i té entitat pròpia: és un servei obert a tothom, també a qui no és client.

## A qui serveix

- **A qui busca música:** saber què sona a prop, quin dia i on.
- **A qui programa:** veure què hi ha aquell dia a la zona abans de tancar una data, per no contraprogramar.
- **A sales, teatres, ateneus, centres cívics i entitats:** donar a conèixer la seva oferta al costat de la de tot el territori.
- **A músiques, músics, grups i segells:** fer visible on toquen.

## Què fa

- Filtres per **comarca, estil, mes i dia**, i un botó per veure què hi ha **a prop**.
- Cada concert **enllaça a la font**, i els filtres es poden **compartir amb una adreça**.
- Un **formulari** per sortir-hi, corregir una dada o demanar pressupost de patrocini.
- Adaptat a **mòbil i tauleta**.

![El mapa al mòbil](mapa-mobil.png)

## Com està fet

Les dades són **obertes**: Generalitat de Catalunya, Ajuntament de Barcelona i Diputació de Barcelona, i les botigues de discos surten d'OpenStreetMap. No copiem agendes d'altres webs sense permís.

El mapa és **una sola pàgina estàtica**, sense base de dades ni comptes d'usuari. Un programa en Python baixa les fonts cada matí, treu els duplicats entre agendes i la publica. Si una font falla o torna molts menys actes que el dia abans, no es publica res i arriba un avís.

- **Privadesa:** la ubicació no s'envia ni es desa; les visites es compten sense galetes.
- **Seguretat:** els textos de tercers s'escapen i la pàgina limita amb qui pot parlar el navegador.
- **Programari lliure:** Python, Leaflet i OpenStreetMap.

## Sense amagar res

Hi ha molta més programació de Barcelona que de la resta, i una bona part dels concerts encara no té l'estil identificat. Es completa amb les sales, entitats i grups que hi volen sortir: **és gratuït**. Els calendaris que publica [Envelat](/projectes/envelat/) s'hi poden connectar, amb permís.

{{< gallery "mapa-presentacio.png" "mapa-formulari.png" >}}

→ [Obre el mapa](https://ressona.eu/mapa/) · [Com sortir-hi](https://ressona.eu/el-mapa/)
