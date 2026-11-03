---
version: alpha
name: dossier-crashs-aeriens
description: "Un rapport d'enquête aéronautique imprimé puis numérisé : papier légèrement chaud, encre charbon, un seul rouge tampon réservé aux morts et aux repères. Typographie IBM Plex en trois voix : Sans légère pour les titres (héritage Carbon), Serif pour le texte d'analyse, Mono pour les chiffres, les légendes et les références de dossier. Angles droits, filets fins, sections numérotées, tampons et notes en marge. Adapté du DESIGN.md d'IBM (docs/reference-ibm-DESIGN.md)."

colors:
  paper: "#f3efe6"
  paper-2: "#ebe5d8"
  paper-3: "#ded6c6"
  ink: "#1d1b18"
  ink-muted: "#4f4a42"
  ink-subtle: "#6b645a"
  ink-faint: "#8f877b"
  rule: "#c9c0b0"
  rule-strong: "#1d1b18"
  accent: "#a3262a"
  accent-strong: "#7d1c20"
  accent-deep: "#4f1114"
  accent-wash: "#f1d8d6"
  on-accent: "#f3efe6"
  data-onboard: "#a3262a"
  data-ground: "#1d1b18"
  data-crashes: "#1d1b18"
  data-deaths: "#a3262a"
  data-empty: "#ebe5d8"
  seq-0: "#e6cbbe"
  seq-1: "#d9a098"
  seq-2: "#c9776f"
  seq-3: "#b64c4a"
  seq-4: "#a3262a"
  seq-5: "#7d1c20"
  seq-6: "#4f1114"

typography:
  display-xl:
    fontFamily: IBM Plex Sans
    fontSize: clamp(40px, 76px)
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  display-lg:
    fontFamily: IBM Plex Sans
    fontSize: clamp(34px, 60px)
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -0.01em
  display-md:
    fontFamily: IBM Plex Sans
    fontSize: clamp(28px, 42px)
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: 0
  headline:
    fontFamily: IBM Plex Sans
    fontSize: clamp(24px, 32px)
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  title:
    fontFamily: IBM Plex Sans
    fontSize: clamp(20px, 24px)
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  lead:
    fontFamily: IBM Plex Serif
    fontSize: clamp(18px, 21px)
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body:
    fontFamily: IBM Plex Serif
    fontSize: clamp(17px, 19px)
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.01em
  body-emphasis:
    fontFamily: IBM Plex Serif
    fontSize: clamp(17px, 19px)
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0.01em
  small:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.01em
  label:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  caption:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  stamp:
    fontFamily: IBM Plex Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.08em
  stat:
    fontFamily: IBM Plex Mono
    fontSize: clamp(44px, 88px)
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em

rounded:
  none: 0px
  xs: 2px
  sm: 4px

spacing:
  3xs: 4px
  2xs: 8px
  xs: 12px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 64px
  section: clamp(72px, 144px)
  measure: 65ch

components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  dossier-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.display-xl}"
    rounded: "{rounded.none}"
    padding: 48px 0
  section-number:
    textColor: "{colors.accent}"
    typography: "{typography.stamp}"
  chapter-title:
    textColor: "{colors.ink}"
    typography: "{typography.display-md}"
  body-text:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  margin-note:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.stamp}"
    rounded: "{rounded.xs}"
    padding: 4px 8px
  stat-block:
    textColor: "{colors.ink}"
    typography: "{typography.stat}"
  stat-block-highlight:
    textColor: "{colors.accent}"
    typography: "{typography.stat}"
  figure:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: 24px 0
  figure-caption:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
  chart-tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
  link:
    textColor: "{colors.accent}"
    typography: "{typography.body}"
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 12px 16px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 12px 16px
  skeleton:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.none}"
  error-note:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: 16px
  archive-photo:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: 6px
  archive-caption:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
  plan-watermark:
    textColor: "{colors.ink}"
  footer:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    padding: 64px 0
---

# Dossier crashs aériens 1908-2009 : système de design

Implémentation : `css/tokens.css` (variables et polices), `js/theme.js` (thème Plotly).
Tout ce qui suit est déjà traduit en variables CSS : ne jamais recopier un hex dans `main.css` ou dans un graphique, toujours passer par `var(--…)` ou `getTheme()`.

## 1. Visual Theme & Atmosphere

La page se lit comme un **rapport d'enquête technique** (BEA, NTSB) qu'on aurait sorti d'une chemise cartonnée : une feuille de papier légèrement chaude, une encre charbon, des filets fins tirés à la règle, des sections numérotées, des tampons administratifs et des annotations dans la marge. Le sujet est grave (plus d'un siècle d'accidents mortels) : le ton est **sobre, factuel, sans effet spectaculaire**. L'émotion vient des chiffres, pas de la décoration.

Héritage IBM / Carbon conservé : angles droits, titres en Plex Sans **poids 300**, un seul accent chromatique, hiérarchie portée par les filets et les changements de surface plutôt que par les ombres.

Ce qui change par rapport à IBM :
- Fond **papier** `#f3efe6` au lieu du blanc pur, encre `#1d1b18` au lieu du noir.
- L'accent bleu devient un **rouge tampon** `#a3262a` (teinte 358°, saturation 62 %), la couleur de l'encre des tampons administratifs et des mentions « URGENT ».
- Trois voix typographiques au lieu d'une : Sans (titres), Serif (analyse), Mono (chiffres et références).
- Un **grain de papier** très discret sur toute la page.

**Caractéristiques clés**
- Un seul accent, réservé à ce qui compte : les morts dans les données, les numéros de section, les repères d'annotation, les liens. Seule exception : le titre de couverture (h1) en `--accent-strong`.
- Chaque chapitre est une « pièce » du dossier : numéro en Mono (`§ 02`), titre léger, texte en Serif, figure, légende en Mono. Le concept dossier reste une ambiance, pas un déguisement : peu de tampons, peu de capitales.
- Les chiffres sont toujours en Mono avec `tabular-nums` : on les compare comme dans un tableau d'enquête.
- Aucune ombre décorative, aucun dégradé, aucun verre dépoli. La profondeur vient du papier et des filets.

Réglages Taste Skill : DESIGN_VARIANCE 7, MOTION_INTENSITY 8, VISUAL_DENSITY 4.

## 2. Color Palette & Roles

Toutes les couleurs sont des variables de `css/tokens.css`. Contrastes calculés sur `--paper` (WCAG 2.1).

### Papier (surfaces)
| Variable | Hex | Rôle |
|---|---|---|
| `--paper` | `#f3efe6` | Fond de page. Jamais `#ffffff`. |
| `--paper-2` | `#ebe5d8` | Encart, pied de page, squelette de chargement, pays sans donnée. |
| `--paper-3` | `#ded6c6` | Survol de ligne, lignes de grille des graphiques. |

### Encre et gris (une seule famille chaude, teinte ~37°)
| Variable | Hex | Contraste | Rôle |
|---|---|---|---|
| `--ink` | `#1d1b18` | 15,0:1 | Titres, texte courant, axes. Jamais `#000000`. |
| `--ink-muted` | `#4f4a42` | 7,6:1 | Texte secondaire, chapeaux, étiquettes de graduation. |
| `--ink-subtle` | `#6b645a` | 5,1:1 | Légendes de figure, notes en marge, méta. AA texte normal. |
| `--ink-faint` | `#8f877b` | 3,1:1 | Décor uniquement (filets forts, bordure de tampon inactif). Jamais de texte sous 18 px. |
| `--rule` | `#c9c0b0` | 1,6:1 | Filets 1 px, bordures, lignes d'axes. |

### Accent unique : rouge tampon
| Variable | Hex | Contraste | Rôle |
|---|---|---|---|
| `--accent` | `#a3262a` | 6,4:1 | Morts, numéros de section, tampons, liens, anneau de focus, annotation 2001. |
| `--accent-strong` | `#7d1c20` | 8,9:1 | Survol et état pressé des liens, texte d'erreur. |
| `--accent-deep` | `#4f1114` | 12,9:1 | Dernier stop de la carte uniquement. |
| `--accent-wash` | `#f1d8d6` | 1,18:1 | Fond de surlignage d'un chiffre clé, fond du message d'erreur. |
| `--on-accent` | `#f3efe6` | | Texte posé sur un aplat accent (favicon, rare). |

Pas de couleurs sémantiques supplémentaires : l'erreur utilise l'accent (`--accent-strong` sur `--accent-wash`), le succès n'a pas besoin de couleur.

### Couleurs de données (dérivées, pas de nouvelle teinte)
| Variable | Valeur | Série |
|---|---|---|
| `--data-onboard` | `--accent` | Morts à bord (barres empilées, bas de pile). |
| `--data-ground` | `--ink` | Morts au sol (barres empilées, haut de pile). |
| `--data-crashes` | `--ink` | Courbe « crashs par an » (axe gauche). |
| `--data-deaths` | `--accent` | Courbe « morts par an » (axe droit). |
| `--data-empty` | `--paper-2` | Pays sans donnée sur la carte. |

Logique : **l'accent désigne toujours les victimes**, l'encre désigne les événements et le contexte. Accent contre encre : contraste 2,35:1 entre elles. Les deux se distinguent nettement par la teinte (rouge contre quasi-noir), mais l'écart de luminance est faible pour un daltonien protanope : dans les barres empilées, séparer les deux segments par un filet papier (`marker.line.color: t.colors.paper`, `marker.line.width: 1`) et toujours afficher la légende.

### Échelle séquentielle de la carte (7 stops, papier vers accent profond)
| Stop | Variable | Hex | Position Plotly | Ratio sur papier |
|---|---|---|---|---|
| 0 | `--seq-0` | `#e6cbbe` | 0 | 1,34:1 |
| 1 | `--seq-1` | `#d9a098` | 0,167 | 1,94:1 |
| 2 | `--seq-2` | `#c9776f` | 0,333 | 2,88:1 |
| 3 | `--seq-3` | `#b64c4a` | 0,5 | 4,44:1 |
| 4 | `--seq-4` | `#a3262a` | 0,667 | 6,38:1 |
| 5 | `--seq-5` | `#7d1c20` | 0,833 | 8,89:1 |
| 6 | `--seq-6` | `#4f1114` | 1 | 12,86:1 |

Luminance strictement décroissante. Le stop 0 (`#e6cbbe`, 1,34:1 sur le papier, nettement rosé à côté de `--paper-2` beige) garantit qu'un pays à 1 accident ne se confond ni avec le fond ni avec un pays sans donnée. Appliquée à `log10(crashs)` (graduations 1 / 10 / 100 / 1000).

## 3. Typography Rules

Trois familles IBM Plex, fichiers locaux (`assets/fonts/`, sous-ensemble latin qui couvre é è à ç œ « » €).

| Famille | Graisses chargées | Usage |
|---|---|---|
| IBM Plex Sans | 300, 400, 500, 600, 700 | Titre de couverture h1 (700), titres de section (300), intertitres (500), libellés et boutons (600), petits textes d'interface (400). |
| IBM Plex Serif | 400, 400 italique, 600 | Tout le texte d'analyse. Italique pour les citations et titres d'ouvrages, 600 pour un mot clé. |
| IBM Plex Mono | 400, 500 | Chiffres, compteurs, légendes de figures, notes en marge, tampons, références de dossier, graduations d'axes. |

Pas d'Inter, pas de Google Sans, pas de police système en premier choix.

### Échelle (variables `--fs-*`, fluide avec `clamp`)
| Token | Variable | Taille | Famille / graisse | Usage |
|---|---|---|---|---|
| display-xl | `--fs-display-xl` | 40 à 76 px | Sans 700 (`--fw-bold`), `--accent-strong` | Titre de couverture h1 « Un siècle d'accidents aériens » (une seule fois). |
| display-lg | `--fs-display-lg` | 34 à 60 px | Sans 300 | Titre de chapitre fort, conclusion. |
| display-md | `--fs-display-md` | 28 à 42 px | Sans 300 | Titre de chaque section graphique. |
| headline | `--fs-headline` | 24 à 32 px | Sans 500 | Intertitre. |
| title | `--fs-title` | 20 à 24 px | Sans 500 | Titre de figure, titre d'encart. |
| lead | `--fs-lead` | 18 à 21 px | Serif 400 | Chapeau sous un titre. |
| body | `--fs-body` | 17 à 19 px | Serif 400 | Texte courant. |
| small | `--fs-small` | 14 px | Sans 400 | Navigation, interface. |
| caption | `--fs-caption` | 13 px | Mono 400 | Légende, source, note en marge. |
| stamp | `--fs-micro` | 11 px | Mono 500, capitales, `--ls-mono-caps` | Tampons, numéros de section, « DOSSIER N° ». |
| stat | `--fs-stat` | 44 à 88 px | Mono 400 | Compteurs animés. |

### Règles
- **Display en poids 300** pour tous les titres de section (display-lg, display-md) : la gravité vient de la taille et du blanc. **Exception unique** : le h1 de couverture, en Plex Sans 700 couleur `--accent-strong`, comme le titre imprimé en rouge sur la chemise d'un dossier. Choix de l'utilisateur, à conserver. Aucun autre titre en gras.
- **Corps en Serif** limité à `max-width: var(--measure)` (65 caractères), interligne `--lh-body` (1,6), `text-wrap: pretty`.
- Titres : `text-wrap: balance`, interligne `--lh-display` (1,1).
- **Tous les chiffres** (compteurs, légendes, axes, tableaux) : `font-family: var(--font-mono); font-variant-numeric: tabular-nums;`. Séparateur de milliers : espace fine insécable via `Intl.NumberFormat('fr-FR')`.
- Mentions en capitales uniquement en Mono 11 px avec `letter-spacing: var(--ls-mono-caps)`. Jamais de capitales en Sans ou Serif. **Au plus un libellé Mono en capitales par bloc** (le numéro `§ 0n` compte pour un) : le reste des méta en Mono casse normale.
- Typographie française : guillemets « », espace insécable avant `: ; ? !` et dans « 11 septembre 2001 », apostrophe typographique ’ acceptée.
- **Zéro tiret cadratin ou demi-cadratin** dans les textes. Pour un intervalle : « 1908 à 2008 » ou « 1908-2008 » (trait d'union simple).

## 4. Component Stylings

### En-tête de dossier (`dossier-header`)
- Ligne du haut en Mono stamp : `DOSSIER N° SAE-303 / 1908-2009` à gauche, `CLASSEMENT : PUBLIC` à droite, séparés par un filet 1 px `--rule` pleine largeur.
- Titre `display-xl` Sans 700 couleur `--accent-strong` (seul titre en gras du site), chapeau `lead` Serif, puis un **double filet** (2 px `--ink` + 1 px `--ink` espacés de 3 px) qui ferme l'en-tête comme sur une couverture de rapport.
- Un tampon (voir plus bas) légèrement tourné (`rotate(-4deg)`) dans l'angle, par exemple `RAPPORT FINAL`.

### Numérotation de sections (`section-number`)
- Format : `§ 01`, `§ 02`, … en Mono 500 11 px capitales, couleur `--accent`, suivi d'un filet 1 px `--rule` qui court jusqu'au bord droit.
- Générée en CSS avec `counter-reset: section` sur `main` et `counter-increment: section` sur chaque `section`, `content: "§ " counter(section, decimal-leading-zero)`.

### Titre de chapitre (`chapter-title`)
- `display-md` Sans 300, `--ink`. Sous le titre, un chapeau `lead` en `--ink-muted`.

### Texte d'analyse (`body-text`)
- Serif 400, `--fs-body`, mesure 65ch. Paragraphes espacés de `--space-sm`. Les chiffres cités dans le texte passent en Mono (`<span class="num">`) avec `tabular-nums`.
- Un chiffre clé peut être surligné : fond `--accent-wash`, pas de bordure, padding horizontal 2 px.

### Note en marge (`margin-note`)
- Mono 13 px `--ink-subtle`, mesure `--measure-narrow`, précédée d'un appel numéroté en exposant (`¹`, `²`) dans le texte et du même numéro en `--accent` dans la marge.
- Sur écran large : colonne de droite dans la grille de la section, alignée sur le paragraphe appelant, filet vertical 1 px `--rule` à gauche. Sur mobile : sous le paragraphe, filet horizontal au-dessus.

### Tampon (`stamp`)
- Mono 500 11 px capitales, `letter-spacing: 0.08em`, couleur `--accent`, bordure 1,5 px `--accent`, rayon `--radius-1` (2 px), padding 4 px 8px, fond transparent, `opacity: 0.85`.
- Légère rotation (-6° à 4°) et `mix-blend-mode: multiply` pour l'effet encre sur papier.
- Exemples de libellés : `RAPPORT FINAL`, `PIÈCE N° 1`, `DONNÉES VÉRIFIÉES`, `ANNEXE`.
- Animation d'apparition : `scale(1.15) -> scale(1)` + `opacity 0 -> 0.85`, `--dur-base`, `--ease-stamp`.
- **Un seul tampon visible par écran**, et pas un tampon par section : trois ou quatre sur toute la page au maximum.

### Bloc chiffre (`stat-block`)
- Nombre en `--fs-stat` Mono 400 `tabular-nums`, libellé dessous en `caption` `--ink-muted`, filet 1 px `--rule` au-dessus.
- Le chiffre des morts utilise `stat-block-highlight` (couleur `--accent`) ; les autres restent en `--ink`.
- Rangée de 3 ou 4 blocs, séparés par des filets verticaux, pas de cartes.

### Figure (`figure` / `.fig`)
- Pas de carte, pas d'ombre, pas de rayon. Filet 1 px `--ink` au-dessus de la figure, étiquette Mono `FIG. 1` à gauche du titre de figure.
- `.fig__plot` : hauteur par `aspect-ratio` (16/9 bureau, 4/5 mobile pour la carte). Fond transparent, le papier transparaît.
- `figcaption` : `caption` Mono `--ink-subtle`, commence par `Source :`.
- **États** (`data-state` sur `.fig__plot`) :
  - `loading` : aplat `--paper-2` avec un balayage d'opacité (0,6 à 1) sur `--dur-slow`, libellé Mono `CHARGEMENT DES DONNÉES`.
  - `error` : `error-note`, fond `--accent-wash`, texte `--accent-strong`, icône `ph-warning`, phrase utile (« Les données n'ont pas pu être lues. Rechargez la page. »).
  - `ready` : rien d'ajouté.

### Info-bulle de graphique (`chart-tooltip`)
- Fond `--ink`, texte `--paper`, Mono 12 px, rayon 4 px, pas de bordure colorée. Réglée dans `getTheme().layoutBase.hoverlabel`.

### Liens et boutons
- Lien : `--accent`, soulignement 1 px `text-underline-offset: 0.2em`, survol `--accent-strong`.
- Bouton (rare) : aplat `--ink`, texte `--paper`, Sans 600 14 px, rayon 0. Fantôme : bordure 1 px `--ink`.
- Focus visible : `box-shadow: var(--focus-ring)` (anneau accent 2 px détaché du papier).

### Icônes
- Phosphor regular uniquement : `<i class="ph ph-airplane-tilt" aria-hidden="true"></i>`. CSS : `assets/vendor/phosphor/phosphor.css`.
- Taille alignée sur le texte (`1em` à `1.25em`), couleur héritée. Utiles : `ph-airplane-tilt`, `ph-airplane-takeoff`, `ph-warning`, `ph-file-text`, `ph-map-trifold`, `ph-chart-line`, `ph-chart-bar`, `ph-seal-warning`, `ph-stamp`, `ph-info`, `ph-arrow-down`.
- Jamais d'icône SVG dessinée à la main.

### Imagerie d'archive (`archive-photo`, `plan-watermark`)
Deux fichiers du domaine public, dans `assets/img/` :

| Fichier | Contenu | Source et licence | Rôle |
|---|---|---|---|
| `boeing-367-80-en-vol.jpg` | Prototype du 707 (367-80) en vol, 1140x760, couleurs d'origine jaune et brun | Photo Joe Parke / Boeing, CC BY 2.0, domaine public aux États-Unis | Pièce d'archive photographique. |
| `boeing-707-3-vues.svg` | Plan 3 vues du Boeing 707 | Wikimedia Commons, domaine public, auteur Farmer Jan | Planche technique en filigrane. |

**Photo en pièce d'archive**
- Jamais en couleurs d'origine : `filter: var(--photo-filter)` (niveaux de gris + léger virage sépia vers le papier) et `mix-blend-mode: var(--photo-blend)` pour qu'elle prenne la teinte du papier.
- Le grain papier global passe par-dessus (aucun traitement supplémentaire).
- Cadre fin : `border: var(--photo-frame)` avec une marge papier `padding: var(--photo-frame-padding)`, rayon 0, pas d'ombre (ou `--shadow-sheet` si elle est posée comme une feuille agrafée, un seul cas sur la page).
- Légende Mono 13 px `--ink-subtle` : `PIÈCE A / Boeing 367-80, prototype du 707, en vol` puis, sur une seconde ligne en casse normale, le crédit `Photo Joe Parke / Boeing, CC BY 2.0`. Le crédit est obligatoire.
- `alt` descriptif et sobre, sans tiret long.

**Plan 3 vues en filigrane**
- Planche technique d'arrière-plan : `opacity: var(--plan-opacity)` (10 %), `filter: var(--plan-filter)` (niveaux de gris : le trait reste noir, le petit repère rouge du fichier est neutralisé). Jamais recoloré en accent.
- Décoratif : `alt=""` et `aria-hidden="true"`, `pointer-events: none`, derrière le texte (`z-index: var(--z-base)`), jamais sous un graphique ni sous un paragraphe au point de gêner la lecture.
- Un seul emploi sur la page (en-tête ou annexe méthode). Crédit en pied de page : `Plan 3 vues du Boeing 707 : Farmer Jan, Wikimedia Commons, domaine public`.

**Interdits** : aucune image de catastrophe, d'épave ou de victime ; pas d'autre image que ces deux fichiers sans validation.

### Pied de page (`footer`)
- Fond `--paper-2`, Mono 13 px `--ink-muted`, filet double en haut. Contient sources, méthode, auteurs, mention `FIN DU DOSSIER`.

## 5. Layout Principles

- **Grille de base 4 px** (`--space-*`). Marge latérale `--gutter` (16 à 40 px), largeur max `--page-max` (1280 px).
- **Structure d'une section** (bureau) : grille 12 colonnes. Numéro de section sur toute la largeur, texte en colonnes 1 à 7 (mesure 65ch), notes en marge en colonnes 9 à 12, figure en pleine largeur (colonnes 1 à 12) sous le texte ou en `position: sticky` à côté du texte pour le scrollytelling.
- **Asymétrie assumée** (DESIGN_VARIANCE 7) : alterner figure à droite / figure pleine largeur / figure à gauche d'une section à l'autre ; ne pas centrer tous les blocs.
- **Alternance des pièces obligatoire** : deux pièces successives ou la pièce 03 et la pièce 01 ne partagent jamais la même mise en page. Exemple : 01 figure collante à droite du texte, 02 figure pleine largeur sous le texte, 03 figure à gauche avec notes en marge à droite (ou chiffres clés en colonne).
- **Densité modérée** (VISUAL_DENSITY 4) : espacement entre chapitres `--space-section` (72 à 144 px), blanc généreux autour des chiffres.
- Hauteur d'écran : `min-height: 100dvh`, jamais `100vh`.
- **Filets plutôt que boîtes** : les regroupements se font avec des filets 1 px `--rule` et des changements de surface `--paper` / `--paper-2`, jamais avec des cartes à ombre.

## 6. Depth & Elevation

| Niveau | Traitement | Usage |
|---|---|---|
| 0 plat | Rien | Texte, figures, blocs chiffres. |
| 1 filet | 1 px `--rule` ou 1 px `--ink` | Séparation de sections, haut de figure, colonnes de chiffres. |
| 2 surface | `--paper-2` sur `--paper` | Encart méthode, pied de page, squelette. |
| 3 feuille | `--shadow-sheet` | Exceptionnel : une « pièce jointe » posée sur le dossier. |
| 4 flottant | `--shadow-float` | Info-bulle, trajectoire d'avion si elle survole du contenu. |

Les ombres sont **teintées encre** (`rgb(29 27 24 / …)`), jamais noires pures.

### Grain papier
- Un pseudo-élément `body::before` (ou un `<div class="grain">`) en `position: fixed; inset: 0; pointer-events: none; z-index: var(--z-grain);` avec `background-image: var(--grain-image); opacity: var(--grain-opacity); mix-blend-mode: multiply;`.
- Statique (aucune animation), 6 % d'opacité maximum. Ne doit pas réduire le contraste du texte de façon perceptible.

### Plans (`--z-*`)
`--z-base` 0, `--z-raised` 10, `--z-sticky` 100, `--z-plane` 200, `--z-tooltip` 300, `--z-grain` 900.

## 7. Do's and Don'ts

### À faire
- Fond `--paper`, texte `--ink`, toujours via variables.
- Réserver `--accent` aux morts, aux numéros de section, aux tampons, aux liens et à l'annotation 2001 ; `--accent-strong` au h1 de couverture.
- Chiffres en Mono `tabular-nums`, formatés `fr-FR`.
- Titres de section en Sans 300, h1 de couverture en Sans 700, texte d'analyse en Serif limité à 65ch.
- Un tampon par écran au plus, un libellé Mono en capitales par bloc au plus.
- Photo d'archive toujours désaturée et créditée.
- Angles 0 px partout ; 2 px pour les tampons ; 4 px maximum (info-bulle).
- Filets fins pour structurer, numérotation `§ 01` pour guider.
- Animer uniquement `transform` et `opacity`, avec `--dur-*` et `--ease-*`. Tout couper sous `prefers-reduced-motion` (déjà fait dans `tokens.css`).
- Prévoir les états chargement, vide et erreur de chaque figure.

### À ne pas faire
- Pas de `#ffffff`, pas de `#000000`.
- Pas de seconde couleur d'accent, pas de bleu, pas de vert « succès ».
- Pas de dégradé, de glassmorphisme, de `backdrop-filter`, d'ombre portée décorative.
- Pas de rayon supérieur à 4 px, pas de pilule.
- Pas d'autre titre en gras que le h1 de couverture, pas de capitales en Sans ou Serif.
- Pas d'accumulation d'effets « dossier » : pas de tampon par section, pas de rangée de libellés en capitales.
- Pas de photo en couleurs d'origine, pas de plan 3 vues en accent.
- Pas d'Inter, pas de Google Sans, pas de police chargée depuis un CDN.
- Pas de tiret cadratin ni demi-cadratin, dans aucun texte visible, `alt` ou `aria-label`.
- Pas de clichés : « Plongez », « Découvrez », « Élever », points d'exclamation, emojis.
- Pas d'icône SVG faite à la main ; Phosphor uniquement.
- Pas de `window.addEventListener('scroll')` : IntersectionObserver.
- Pas de ton sensationnaliste : pas d'image de catastrophe, pas de rouge vif saturé (l'accent reste à 62 % de saturation).

## 8. Responsive Behavior

| Nom | Largeur | Changements |
|---|---|---|
| Mobile | < 640 px | Une colonne. Notes en marge sous le paragraphe. Blocs chiffres empilés (1 par ligne) ou 2 par ligne. Figure carte en `aspect-ratio: 4/5`. Légende Plotly horizontale au-dessus. |
| Tablette | 640 à 1023 px | Une colonne de texte plus large, notes en marge encore sous le texte, chiffres 2 par ligne. |
| Bureau | 1024 à 1439 px | Grille 12 colonnes, notes en marge à droite, figure collante possible. |
| Large | ≥ 1440 px | Même grille plafonnée à `--page-max`, marges qui s'élargissent. |

- La typographie est fluide (`clamp`) : aucun changement de taille par media query n'est nécessaire.
- Cibles tactiles : 44 px minimum.
- Graphiques : `config.responsive: true`, jamais de largeur ou hauteur en pixels dans `layout` ; la taille vient du conteneur CSS.
- Tampons et rotations : réduire la rotation à 0 à 2° sous 640 px pour éviter les débordements. Aucun défilement horizontal.

## 9. Agent Prompt Guide

### Pour l'agent mise-en-page (`index.html`, `css/main.css`, `js/motion.js`)
1. Charger dans `<head>`, dans cet ordre : `css/tokens.css`, `assets/vendor/phosphor/phosphor.css`, `css/main.css`. Favicon : `<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">`. Supprimer le lien Google Fonts.
2. Précharger les polices critiques : `<link rel="preload" href="assets/fonts/ibm-plex-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>` (h1) et idem pour `ibm-plex-serif-latin-400-normal.woff2` (texte).
3. `body { background: var(--paper); color: var(--ink); font: var(--fw-regular) var(--fs-body)/var(--lh-body) var(--font-serif); }`. Titres de section : `font-family: var(--font-sans); font-weight: var(--fw-light);`. h1 : `font-weight: var(--fw-bold); color: var(--accent-strong);`.
4. N'écrire aucune couleur en dur dans `main.css` : uniquement `var(--…)`. Si une valeur manque, la demander dans le rapport plutôt que l'inventer.
5. Construire les composants de la section 4 : en-tête de dossier, `§ 0n` par compteur CSS, tampons, notes en marge, blocs chiffres, figures avec leurs trois états, grain papier (section 6).
6. Animations : `transform` / `opacity` seulement, durées `--dur-reveal` / `--dur-base`, courbe `--ease-out`, décalage `--reveal-distance`. Les variables passent à 0 sous `prefers-reduced-motion`, mais couper aussi les animations JS (trajectoire d'avion) dans ce cas.
7. Trajectoire d'avion : icône Phosphor `ph-airplane-tilt` (ou `ph-airplane-takeoff`), couleur `--ink`, `z-index: var(--z-plane)`, jamais par-dessus un graphique en cours de lecture.
8. Imagerie : appliquer `--photo-filter`, `--photo-blend`, `--photo-frame`, `--photo-frame-padding` à la photo, `--plan-opacity` et `--plan-filter` au plan 3 vues (voir « Imagerie d'archive », section 4). Crédits obligatoires.
9. Allègement : un tampon par écran, un libellé en capitales par bloc, mise en page de la pièce 03 différente de la 01.

### Pour l'agent graphiques (`js/charts/*.js`, `js/main.js`)
1. `import { getTheme } from '../theme.js';` puis `const t = getTheme();` au moment de dessiner (après chargement du CSS).
2. Mise en page : `{ ...t.layoutBase, ...propre }`. Pour un axe : `xaxis: { ...t.layoutBase.xaxis, title: { ...t.axis.title, text: 'Année' } }`. Ne jamais fixer `width` / `height`.
3. Configuration : `Plotly.newPlot(el, data, layout, t.config)`.
4. Couleurs : carte `colorscale: t.sequentialScale`, `marker.line.color: t.colors.paper`, `marker.line.width: 0.5` ; pays sans donnée `t.colors.empty`. Courbes : crashs `t.colors.crashes` (trait 2 px), morts `t.colors.deaths` (trait 2 px, axe droit). Barres : à bord `t.colors.onboard`, au sol `t.colors.ground`, `bargap: 0.15`, filet de séparation `marker: { line: { color: t.colors.paper, width: 1 } }` sur les deux séries.
5. Annotation du 11 septembre 2001 : `{ ...t.annotation, x: 2001, y: …, text: '11 septembre 2001' }`.
6. Barre de couleur de la carte : graduations Mono via `colorbar.tickfont: t.axis.tickfont`, épaisseur 10, sans bordure (`outlinewidth: 0`).
7. Nombres dans les info-bulles : `hovertemplate` avec `%{y:,}` (les séparateurs fr viennent de `layoutBase.separators`), terminer par `<extra></extra>`.
8. Durées : `t.durations.count` (compteurs, 1400 ms), `t.durations.chart` (construction d'un graphique, 2000 ms), `t.durations.reveal` (900 ms), en millisecondes. Elles valent 0 sous `prefers-reduced-motion` : dans ce cas, dessiner directement l'état final sans `Plotly.animate`.

### Pour l'agent données-récit (`docs/recit.md`)
1. Ton : rapport d'enquête, phrases courtes, factuelles, respectueuses des victimes. Pas d'adjectif dramatique, pas de point d'exclamation.
2. Prévoir pour chaque section : un numéro, un titre court (display-md), un chapeau d'une phrase (lead), 2 ou 3 paragraphes (65ch), une ou deux notes en marge (sources, précisions de méthode), une légende de figure qui commence par « Source : ».
3. Fournir les libellés de tampons et de la ligne de dossier (ex. `DOSSIER N° SAE-303 / 1908-2009`).
4. Zéro tiret cadratin ou demi-cadratin ; intervalles en « 1908 à 2008 ».
