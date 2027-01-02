---
title: "Solucions per a mitjans i editorials"
seo_title: "Webs per a mitjans i editorials | LinuxBCN"
subtitle: "Publicar sovint i conservar el que es publica"
slug: "mitjans-editorials"
description: "Webs per a mitjans locals, revistes i editorials a Barcelona: publicació àgil, arxiu navegable i adreces que no es perden en migrar."
lastmod: "2026-11-30"
draft: false
faq:
  - q: "Podem publicar cada dia sense tenir ningú tècnic a l'equip?"
    a: "Sí. L'editor és un formulari: s'escriu, s'afegeixen imatges i es publica o es programa per a l'hora que toqui. Les plantilles ja existeixen, així que qui escriu no ha de decidir com es veurà la pàgina."
  - q: "Què passa amb l'arxiu antic? Es podrà consultar?"
    a: "És una de les primeres coses que ordenem. Cada número i cada article rep adreça pròpia, i els PDF dels números antics queden en una pàgina d'arxiu navegable per data, secció i autoria, amb cerca interna."
  - q: "Les imatges que pengem pesen moltíssim. Les hem de retocar a mà?"
    a: "No. En pujar la foto es converteix a WebP i es generen diverses mides per a portada, llistat i cos del text, amb l'original guardat. Al blog de Pocallum, el mateix arxiu va passar de 19.516 a 25.948 fitxers WebP amb un 42,1% menys de pes."
  - q: "Si migrem, perdem les adreces dels articles?"
    a: "No, si es fa amb inventari previ. Mantenim les adreces idèntiques i, quan alguna ha de canviar, hi posem una redirecció 301. Al blog de Pocallum vam verificar 2.360 adreces una a una abans de publicar."
  - q: "Encara té sentit WordPress per a un mitjà?"
    a: "De vegades sí: si hi ha un equip editorial amb flux de revisions, una botiga amb estocs i pagaments o complements crítics, WordPress continua sent una opció raonable. Llavors la feina és ordenar-lo, no canviar-lo."
  - q: "Podem saber quantes persones llegeixen sense posar rastrejadors de tercers?"
    a: "Sí. Les lectures es compten al vostre servidor amb dades agregades: què s'ha llegit i des d'on ha arribat la gent, sense galetes ni perfilat de lectors."
---

## La situació habitual

Publicar sovint amb un equip petit és el problema de fons: el mitjà funciona, però el sistema no va al mateix ritme.

La persona que escriu és també qui corregeix, qui tria les fotos i qui les puja. Cada article nou passa per tres pantalles i una trucada. Les imatges surten de la càmera amb vuit megues i s'enganxen tal com arriben: rebaixar-les és feina que ningú té temps de fer.

L'arxiu, mentrestant, creix any rere any. Els números antics són en paper, en un calaix o en un PDF solt que només troba qui ja sabia que existia. No hi ha manera de recórrer deu anys de publicació per tema ni per data, i el que no es pot trobar acaba comptant com si no s'hagués publicat mai.

A sota, dues dependències invisibles: la plataforma on es publica decideix quant arriba el que s'escriu, i el WordPress que s'hauria de mantenir cada setmana fa mesos que no s'actualitza.

No és falta de voluntat. És que ningú va dissenyar el sistema pensant en qui hi treballa cada dia.

---

## El que proposem

Aquí hi ha dues feines alhora: publicar i conservar. Volem un sistema on publicar sigui tan fàcil com escriure i on el que ja s'ha publicat continuï sent trobable d'aquí a deu anys.

No és el mateix que una web de col·lectiu, on el pes cau en la gestió interna, ni una de microempresa, on el centre és el catàleg i les reserves. Aquí el centre és la publicació periòdica i la memòria del que s'ha publicat.

Per això comencem per l'estructura de continguts: què és un número, què és un article, qui signa, a quina secció va i com s'enllaça amb la resta. Amb aquesta estructura clara, la resta és conseqüència: l'editor és senzill perquè el model ho és, i la cerca troba coses perquè les coses tenen nom.

Després hi ha la part que no es veu: les imatges es tracten en pujar-les, les adreces no canvien quan canvia el disseny i el web no demana manteniment setmanal.

---

## Què inclou

Inclou les peces per publicar cada setmana i per conservar l'arxiu.

**Publicació àgil i edició sense codi**
- Un editor on s'escriu, s'afegeixen imatges i es publica, sense tocar fitxers
- Plantilles diferents per a article, número, fitxa de llibre i pàgina d'autoria
- Esborranys, revisió prèvia i publicació programada
- Publicar des del mòbil amb la mateixa qualitat que des de l'ordinador

**Arxiu navegable i cerca**
- Cada número i cada article amb adreça pròpia, enllaçable i citable
- Cerca interna per text i navegació per data, secció i autoria
- Els PDF dels números antics en una pàgina d'arxiu ordenada
- Enllaços creuats entre articles, números i les persones que hi publiquen

**RSS i butlletí**
- Canal RSS complet i llegible per qualsevol lector, sense intermediaris
- Butlletí allotjat al vostre servidor, amb la llista de subscriptors a les vostres mans
- Alta i baixa clares, i enviament automàtic dels articles nous

**Imatges optimitzades**
- Conversió a WebP i versions responsives en pujar la foto, amb l'original intacte
- Mides diferents per a portada, llistat i text: el mòbil no baixa el que no necessita
- Al blog de Pocallum, el mateix arxiu va passar de 19.516 a 25.948 fitxers WebP amb un 42,1% menys de pes
- Crèdits i peus de foto com a camps propis, no com a text solt al final

**Paritat d'URLs i redireccions 301**
- Inventari d'adreces abans de tocar res i mapa 1:1 entre l'antic i el nou
- Redirecció 301 només quan una adreça ha de canviar de debò
- Sitemap, adreça canonical i versions d'idioma ben declarades
- Prova amb crawler abans de publicar: cap 404 on abans hi havia un article

**Estadístiques pròpies, sense rastrejadors de tercers**
- Lectures comptades al vostre servidor, amb dades agregades
- Sense galetes, sense perfilat de lectors ni scripts que viatgen a tercers
- Què es llegeix, d'on arriba la gent i quins temes funcionen, en un panell privat

**Accessibilitat de lectura**
- WCAG 2.1 AA com a mínim: contrast, mida de text i jerarquia de títols
- Navegació per teclat i respecte per a qui demana menys moviment
- Text còmode en mòbil i imatges amb text alternatiu descriptiu

**Diversos redactors amb permisos**
- Rols separats: qui escriu, qui revisa i qui publica
- Historial de canvis per veure qui va tocar què i quan
- Ningú no pot trencar l'estructura del web escrivint un article

---

## Projectes d'exemple

Són publicacions que havien de publicar sovint i conservar el que publicaven.

- **[Carrer.cat](/projectes/carrer/)** — la revista del moviment veïnal de Barcelona, separada del web de la federació per tenir veu i imatge pròpies. Arxiu de tots els números en PDF i articles d'actualitat entre número i número.
- **[112Books](/projectes/112books/)** i el **[nou tema de 112books.eu](/projectes/112books-theme/)** — una editorial de fotollibres amb tres àmbits ben separats: acompanyament a autors i autores, catàleg de llibres i directori de qui hi ha publicat.
- **[Blog de Pocallum](/projectes/blog-pocallum/)** — 2.353 articles i 2.360 adreces verificades una a una, amb les imatges reoptimitzades i l'autoria recuperada.
- **[Pocallum.cat](/projectes/pocallum-estatic/)** — fotografia cultural en un web estàtic: ràpid, sense base de dades i sense res a mantenir cada setmana.

{{< projectes-perfil "mitjans-editorials" >}}

---

## Per a qui és això

És per a qui publica sovint i no vol perdre el que ha publicat. Concretament:

- mitjans locals i veïnals, revistes de barri i publicacions de districte
- butlletins i revistes independents, també les de periodicitat irregular
- editorials independents: llibres, fotollibres i catàlegs
- projectes editorials i arxius digitals que volen fer accessible el que tenen
- qui publica amb dues o tres persones i no pot sumar-hi una persona tècnica

No cal un equip gran: cal tenir clar què es publica i què es conserva.

---

## Si veniu de WordPress

De vegades WordPress és la resposta correcta, i ho diem. Un equip editorial amb flux de revisions, una botiga amb estocs i pagaments o unes funcionalitats que depenen de complements molt concrets: aquí WordPress continua tenint sentit, i la feina és ordenar-lo en lloc de canviar-lo. És el que vam fer a [Carrer.cat](/projectes/carrer/).

Quan el WordPress és un blog editorial que ja no pot mantenir ningú, el problema no és el disseny: és el manteniment. Llavors el camí és [passar el WordPress a una web estàtica](/serveis/migracio-wordpress/). Abans, val la pena llegir [com sortir de WordPress sense perdre res](/guies/sortir-de-wordpress/) i, si la publicació ve de més enrere, [com es migra un blog de Blogger](/guies/migrar-de-blogger/) conservant adreces, imatges i comentaris.

En tots dos casos la condició és la mateixa: cap adreça no es perd i ningú no troba un 404 on abans hi havia un article.

---

{{< faq >}}

---

## Parlem

Expliqueu-nos com publiqueu ara i què us fa perdre més temps. Si el problema és l'arxiu, mirarem l'arxiu; si és publicar, mirarem publicar.

→ [Contacte](/contacte/)
