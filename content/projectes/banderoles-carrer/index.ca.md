---
title: "Banderoles a Carrer.cat"
seo_title: "Banderoles: publicitat autogestionada a Carrer.cat | LinuxBCN"
slug: "banderoles-carrer"
weight: 16
year: 2026
date: 2026-12-01
client: "revista veïnal"
sector: "comunicació"
perfils: ["collectius"]
featured: false
description: "Mòdul de banderoles per a Carrer.cat: la redacció publica i atura publicitat des del web, sense codi, amb etiqueta «Publicitat» i comptador sense galetes."
lastmod: "2026-12-02"
draft: false
serveis: ["aplicacio-web", "plataforma-editorial"]
etiquetes: ["WordPress"]
web: "https://carrer.cat/"
image: "banderoles-portada.png"
---

## La revista ven publicitat; qui la publica no hauria d'escriure codi

**[Carrer](https://carrer.cat)** és la revista de la **[FAVB](https://favb.cat)**, la Federació
d'Associacions de Veïns i Veïnes de Barcelona. Viu en paper i a la web, i com qualsevol mitjà ven
espai publicitari: el fris de la portada (la franja d'anuncis que va a dalt de tot de la portada),
la franja damunt de la notícia, un requadre entre paràgrafs, el peu de la portada.

Fins fa poc, penjar-hi una banderola volia dir entrar a les plantilles del tema, enganxar una
etiqueta HTML amb la imatge i l'enllaç, i recordar-se de treure-la quan s'acabava la campanya.
Ho sabia fer una persona; la resta, quan calia canviar un anunci, havia de demanar-ho i esperar.

## El problema

Tres coses alhora:

1. **Codi on no toca.** L'anunci era dins de la plantilla, barrejat amb el disseny. Una coma
   equivocada podia trencar la portada.
2. **Forats.** Si no hi havia anunci de pagament, la franja quedava buida o amb les peces
   antigues descol·locades.
3. **Cap dada.** L'anunciant preguntava quants el veien i no hi havia resposta: ni comptador, ni
   enllaç amb paràmetres de campanya.

## La solució

Un motor d'anuncis estàndard i una capa pròpia a sobre. El motor és **AdRotate**
([un connector de WordPress per gestionar anuncis](https://wordpress.org/plugins/adrotate/), amb
llicència GPL): porta els calendaris, els grups i les dates. A sobre hi ha un connector propi,
**carrer-banderoles**, que fa tres feines: decidir què surt a cada posició, parlar en català i no
ensenyar mai codi a qui publica.

![El formulari de nova banderola: imatge, enllaç, posició i dates](banderoles-formulari.png)

### Quatre posicions i una reserva

El fris de la portada, damunt del titular, després del primer paràgraf i al final del text. A cada
posició, si hi ha un anunci de pagament actiu i dins de les dates, surt aquest. Si no n'hi ha cap,
hi surten les peces d'**autopromoció** de la mateixa revista —les que ja hi havia—, i si tampoc no
n'hi ha, l'espai desapareix i no deixa cap forat.

![La banderola damunt del titular, en una franja pròpia](banderoles-noticia.png)

### Diverses banderoles al mateix fris

El fris fa 754 píxels i hi caben tres mòduls de 250. El formulari pregunta quants mòduls ocupa
l'anunci —un, dos o tres— i els mòduls que queden lliures els omple sols l'autopromoció. Així hi
poden conviure un anunci de dos mòduls i un d'un, o tres d'un, sense que la franja quedi trencada.

### L'etiqueta «Publicitat»

Cada anunci de pagament porta la marca **«Publicitat»** dins de la peça, no a la franja: si al
fris n'hi ha tres, les tres la porten. No és només una qüestió de disseny. L'article 20 de la
[LSSI —Llei 34/2002, d'11 de juliol, de serveis de la societat de la informació i de comerç
electrònic](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a20)— obliga que les
comunicacions comercials per via electrònica siguin clarament identificables com a tals, i la
deontologia periodística demana separar informació i publicitat, sobretot quan l'anunci va entre
paràgrafs.

### Una imatge pensada per al mòbil

Al mòbil les banderoles es veuen molt més estretes. El formulari permet una segona imatge, més
quadrada, que només es fa servir per sota de 781 píxels. Tècnicament és un element HTML de
tipus `<picture>`: decideix el navegador, no el servidor, i per tant funciona igual amb memòria cau
pel mig.

### Comptador de visites i clics, sense galetes

A la pantalla de banderoles hi ha una columna **Vista / clics**, amb el total i els últims 30 dies:
és el número que es passa a l'anunciant quan pregunta com ha anat. No es fa servir cap galeta ni
es desa res al navegador: els usuaris amb sessió iniciada no es compten, la IP només serveix per no
comptar dues vegades el mateix visitant i s'esborra sola. A més, l'enllaç dels anuncis de pagament
porta els paràmetres de campanya (UTM) posats automàticament, de manera que l'anunciant ho pot
veure a la seva pròpia analítica.

![El llistat de banderoles, amb la imatge, les dates i el comptador](banderoles-llistat.png)

### En català i amb AdRotate fora de la vista

El menú que veu la redacció és un de sol: **Banderoles**, amb el resum, el formulari, el llistat i
una pantalla d'ajuda. AdRotate no té traducció al català, així que el connector tradueix les cadenes
que es fan servir i amaga la resta. Els permisos són els que toquen: el rol d'editor pot crear i
editar anuncis; els grups i els calendaris queden per a administració.

## Tecnologia

WordPress amb tema fill de blocs (FSE), AdRotate com a motor d'anuncis i el connector propi en PHP.
La lògica no viu al tema: és un plugin a part, de manera que una actualització del disseny no toca
la publicitat. Desplegament amb entorn de proves previ, còpies de seguretat i control de versions.
La memòria cau es buida sola en desar una banderola, i un cron nocturn la purga igualment.

Tot plegat es va documentar en un **manual en PDF de set pàgines** —amb captures i les mides de
cada posició— accessible també des del mateix web, i es va tancar amb una **formació de 60 minuts**
per a les persones que hi publiquen.

## Què hi guanya la revista

La redacció publica, atura i canvia anuncis sense dependre de ningú i sense tocar codi. L'anunciant
té xifres reals d'impressions i clics en lloc d'una estimació. I la publicitat queda identificada
com a tal, que és el que demana la llei i el que demana la feina ben feta.

{{% cta %}}
## Ho fem per a qui ho necessiti

El mòdul no és exclusiu de Carrer.cat. Si publiques contingut i l'espai publicitari se't gestiona a
mà —una altra revista de barri, un diari digital, el web d'una entitat o d'un col·lectiu—, te'l
podem instal·lar tal com és o adaptar-lo a les teves posicions, les teves mides i la teva manera de
treballar. Amb el mateix criteri de sempre: cap anunci dins de la plantilla, cada peça identificada
com a publicitat i xifres reals per a qui paga. Si tens un projecte així, [parlem-ne](/ca/contacte/).
{{% /cta %}}

→ [carrer.cat](https://carrer.cat) · [Carrer.cat al portfolio](/projectes/carrer/) · [Aplicacions web a mida](/serveis/aplicacio-web/)
