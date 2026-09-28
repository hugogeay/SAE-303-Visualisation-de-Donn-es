# Refonte front : cadre commun

Document de coordination entre les agents. Chaque agent ne modifie QUE les fichiers
dont il est propriétaire. Toute question hors périmètre va dans son rapport final.

## Décisions validées par l'utilisateur

- Stack : HTML / CSS / JS pur, sans build, sans framework. Plotly 4.1.1 (CDN) et PapaParse (node_modules) restent.
- Forme : récit à défiler (scrollytelling). Une section par graphique, avec texte d'analyse.
- Ambiance : « rapport d'enquête » (dossier BEA / NTSB) : papier, typo de document officiel, annotations.
- Base de design : DESIGN.md d'IBM (awesome-design-md), copie dans `docs/reference-ibm-DESIGN.md`, à adapter.
- Thème clair uniquement (exception « print-emulating editorial » de Taste Skill).
- Textes rédigés par les agents à partir des vrais chiffres ; l'utilisateur relira.
- Animation marquée : graphiques qui se construisent au défilement, compteurs animés, trajectoire d'avion.
- Seulement les 3 graphiques existants (pas de nouveau graphique).
- Données : on garde `data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv` tel quel.
- Polices et icônes installées via npm : `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-serif`,
  `@fontsource/ibm-plex-mono`, `@phosphor-icons/web`. Rien d'autre ne doit être installé.

## Skills imposés (à respecter par tous)

1. Taste Skill (tasteskill.dev), variantes `taste-skill` v2 et `redesign-skill`.
   Dials retenus : DESIGN_VARIANCE 7, MOTION_INTENSITY 8, VISUAL_DENSITY 4.
   Règles clés : ZÉRO tiret cadratin ou demi-cadratin (— –) dans tout texte visible, alt, aria ;
   pas d'Inter ; un seul accent ; un seul système de rayons ; `min-height: 100dvh` jamais `100vh` ;
   pas de `window.addEventListener('scroll')` (IntersectionObserver uniquement) ;
   `prefers-reduced-motion` respecté ; animer seulement `transform` / `opacity` ;
   pas d'icônes SVG faites à la main (Phosphor) ; états chargement / vide / erreur ;
   pas de clichés de copie (« Élever », « Plongez », « Découvrez », points d'exclamation).
2. Vercel Web Interface Guidelines :
   https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
3. awesome-design-md : le résultat est un `DESIGN.md` à la racine au format Stitch (9 sections).

## Arborescence cible

```
index.html                 -> agent mise-en-page
DESIGN.md                  -> agent design-system
css/tokens.css             -> agent design-system (variables CSS uniquement, @font-face)
css/main.css               -> agent mise-en-page (tout le reste du CSS)
assets/fonts/*.woff2       -> agent design-system (copiés depuis node_modules, sous-ensemble latin)
assets/vendor/phosphor/    -> agent design-system (CSS + polices Phosphor « regular », copiés)
assets/favicon.svg         -> agent design-system
js/theme.js                -> agent design-system (thème Plotly partagé, lit les variables CSS)
js/data.js                 -> agent graphiques (chargement CSV + agrégations)
js/charts/carte.js         -> agent graphiques
js/charts/evolution.js     -> agent graphiques
js/charts/morts.js         -> agent graphiques
js/main.js                 -> agent graphiques (point d'entrée : charge les données, lance les graphiques et les compteurs)
js/motion.js               -> agent mise-en-page (révélations au défilement, trajectoire d'avion)
docs/recit.md              -> agent données-récit (textes finaux de la page)
docs/chiffres.md           -> agent données-récit (chiffres vérifiés + script de calcul)
```

À supprimer par l'agent mise-en-page : `css/base.css`, `media/img/ce767309-…png`, `js/script.js`
(une fois que `js/main.js` le remplace, vérifié par l'agent graphiques).

## Contrat HTML (identifiants fixes)

Chaque graphique vit dans une `<figure>` :

```html
<figure class="fig" id="fig-carte" data-chart="carte">
  <div class="fig__plot" id="plot-carte" role="img" aria-label="…"></div>
  <figcaption>…</figcaption>
</figure>
```

- `#plot-carte`     : carte choroplèthe des crashs par pays (échelle de couleur log, légende 1 / 10 / 100 / 1000).
- `#plot-evolution` : courbe crashs par an + courbe morts (à bord + au sol) sur 2e axe, 1908 à 2008, annotation 11 septembre 2001.
- `#plot-morts`     : barres empilées morts à bord / morts au sol par an, 1908 à 2008.

Compteurs animés : tout élément `[data-count="cle"]` est rempli par `js/main.js` avec la valeur calculée
(format `Intl.NumberFormat('fr-FR')`). Clés disponibles : `crashs`, `morts`, `mortsSol`, `premiereAnnee`,
`derniereAnnee`, `pays`, `picAnnee`, `picCrashs`.

États : chaque `.fig__plot` reçoit `data-state="loading" | "ready" | "error"` posé par les graphiques ;
le CSS (mise-en-page) affiche un squelette pour `loading` et un message pour `error`.

Événement : quand une figure entre dans l'écran, `js/motion.js` émet
`document.dispatchEvent(new CustomEvent('figure:visible', { detail: { id: 'plot-carte' } }))`
une seule fois par figure. Les graphiques écoutent cet événement pour jouer leur animation de construction.
Sous `prefers-reduced-motion: reduce`, les graphiques s'affichent directement dans leur état final.

Chargement des scripts : `<script type="module" src="js/main.js">` et `<script type="module" src="js/motion.js">`.
PapaParse et Plotly restent des scripts classiques `defer` chargés avant.

## Règles des graphiques (doivent persister)

Données et logique identiques à l'ancien `js/script.js` : exclusion de « Ocean / Sea » et « Unknown » sur la carte,
couleur en log10, courbes coupées en 2008 (2009 incomplète), morts = Fatalities + Ground, annotation 2001,
barres empilées. Seul le style change (couleurs issues de `css/tokens.css` via `js/theme.js`),
et la taille devient responsive (plus de largeur/hauteur figées au chargement).
