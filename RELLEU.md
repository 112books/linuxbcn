# RELLEU — on som i què toca ara

> Fitxer curt de traspàs entre sessions i agents. **Màxim 120 línies.**
> Última actualització: **2027-01-02**.
>
> **En acabar una sessió:** actualitza aquí l'estat i els pendents (esborra els que estiguin fets) i escriu el relat al final de [`HISTORIAL.md`](HISTORIAL.md).

## 1. Abans de començar

1. `git pull --rebase`: es treballa des de més d'una màquina.
2. Llegeix `AGENTS.md` (to i comportament) i `CLAUDE.md` (normes, deploy i servidor).
3. Si la feina és de SEO, `PLA-SEO-2026-11.md` (§3: principis innegociables). Per a una feina passada, busca-la a `HISTORIAL.md`.

## 2. Estat actual

| Què | Estat |
|---|---|
| Producció | Desplegada el 2027-01-02: cara nova (tornar enrere: `HISTORIAL.md`) |
| Staging | `gh-pages` al dia (2027-01-02) |
| Contingut | 42 fitxes de projecte, `/webs/`, `/programari/`, `/wordpress/`, `/principis/` i 6 guies (CA + EN) |
| Pla SEO | Fases 0–4 fetes. Fase 5: falta la revisió de Search Console |

## 3. Pendents

### Només Joan
- **Contacte guiat (02/01):** fer un enviament real i comprovar que arriben els dos correus, amb «Fa servir ara» i «Termini».
- **Prototip `positivitzat`** sense desar a `.claude/worktrees/relaxed-chatterjee-f88246/PROJECTS/`: decidir on va.
- **Textos nous de `/webs/`, `/wordpress/`, `/programari/`** (redactats per l'agent, publicats el 02/01): revisar-los.
- **Taronja nou `#ff7a00`:** decidir si s'aplica a imatges per compartir, icones i logotips fora del web (encara poden dur `#d4600a`).
- **Cara nova:** revisar els textos en anglès nous; decidir si «LinuxBCN soc jo» (firma) es manté amb el discurs d’equip.
- **Captures:** substituir logotips i cartells per captures homogènies als projectes.
- **Test i far (01/01):** provar «Demana l'auditoria completa» amb un enviament real; revisió legal dels textos nous de privacitat i galetes.
- **Test:** el motor és al servidor (`~/far-servei`), del repo privat `far`; vegeu el seu `RELLEU.md`.
- **Instagram:** publicar l'anunci de les Guies de Barcelona (text i captures a Telegram).
- **Search Console:** exportar des de la propietat de prefix d'URL i revisar les consultes en posició 5–20 (els canvis són del 27/11).
- **Google Business Profile:** crear la fitxa (el pas amb més impacte en SEO local).
- **Enllaços entrants:** webs dels clients (Bratia, 112Books, Nau Bostik, Machiroku, FAVB, Carrer.cat), Softcatalà, Pam a Pam, GiLUG.
- **Credencials per rotar:** detall a `HISTORIAL.md` §29 i §58.
- **Donacions del Rellotge:** triar via pública (GitHub Sponsors, Ko-fi, Liberapay…) i decidir si el Bizum surt també de l'app.
- **Traducció catalana del plugin de GoatCounter:** importar el `.po` a translate.wordpress.org (`HISTORIAL.md` §56).
- **Dates reals** (`date:`) dels projectes anteriors al 2026.
- **Allotjament:** confirmar quins llocs «Powered by» allotgem, per posar casos reals a `allotjament-i-manteniment`.
- **Legal:** signar i arxivar la LIA i el registre de tractaments; arxivar la CGC de Dinahosting.
- Revisar el to de les guies, sobretot `hugo-vs-wordpress`.

- **Etiquetes de projectes, a revisar:** `terraifoc.cat` (repositori públic i enllaçat, hauria de ser privat?), `goatcounter-dashboard` sense `LICENSE`, Gestor d'hores sense etiqueta, Nau Bostik passarà de WordPress a HugoServer.
- **Cuida:** la plantilla de codi és privada fins que es refaci amb dades d’exemple; fins llavors l’enllaç al repositori de la fitxa no funciona.
- **Presentar els projectes** (gener a abril): pla i textos a `privat/docs/pla-presentacio-2027.md`.
- **Guies a la portada:** en surten les tres més recents; comprovar-ho en publicar-ne de noves.

### Tècnics
- `votacio-public`: captura per a `image:` (l'app és oberta des de l'1/12).
- **Certificat de `blog.pocallum.cat`:** vàlid fins al **2027-02-21**; comprovar-ne la renovació abans.
- `app-positivador` i `estenop`: sense `repo:` perquè els repositoris no són públics; afegir-lo si es publiquen.
- linuxbcn.org: treure `org_wordpress.sql` del docroot.

### Opcionals
- ~~Treure `featured: true` del frontmatter~~ — **ja no aplica** (29/12): `featured: true` fixa el projecte al capdamunt de `/projectes/`, ordenat per `weight`; la resta va per `date` desc.
- 458 MB de duplicats a `www/sbb` (`HISTORIAL.md` §42).
- Treure els dominis de GoatCounter de la CSP; monitoratge extern (UptimeRobot).
- La purga de caché de l'script torna 405: la caché expira sola en ~15 min.

## 4. Validació

Build de prova i JSON-LD (abans de cada commit que toqui el web):

```bash
hugo --minify --environment production --cleanDestinationDir --destination /tmp/lbcn-build
```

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

Esperat (2027-01-02): `blocs 394 errors 0`.

- Pàgines noves: 200, sense `noindex`, parella hreflang i al sitemap.
- Cap enllaç intern trencat ni `<a href>` buit.
- Després d'un deploy, comprovar en viu amb `?v=$RANDOM` i passar una URL per https://validator.schema.org/.
