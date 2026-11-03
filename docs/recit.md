# Récit : textes finaux de la page

Textes prêts à intégrer par l’agent mise-en-page. Tous les chiffres viennent de `docs/chiffres.md`.
Les milliers sont séparés par une espace fine insécable (U+202F), déjà présente dans ce fichier : copier-coller tel quel.
Les éléments entre crochets `[ ]` sont des consignes, pas du texte à afficher.

Consignes de format pour `js/main.js` [à transmettre à l’agent graphiques] :
les clés `premiereAnnee`, `derniereAnnee` et `picAnnee` sont des années : les formater sans séparateur de milliers
(`new Intl.NumberFormat('fr-FR', { useGrouping: false })`), sinon 1972 s’affiche « 1 972 ».

---

## 0. En-tête de dossier (hero)

[4 éléments texte au maximum : référence, titre, sous-titre, rangée de compteurs.]

**Référence de dossier** [police mono, petites capitales ou majuscules, au-dessus du titre] :

```
DOSSIER SAE-303 / 1908-2009
```

**Ligne de métadonnées** [police mono, sous la référence, même bloc visuel] :

```
Période : 17 sept. 1908 au 8 juin 2009   Objet : accidents aériens recensés dans le monde   Pièces : 3
```

[Si la place manque en mobile, garder seulement « Période » et « Objet », une par ligne.]

**Titre principal (h1)** :

> Un siècle d’accidents aériens

**Sous-titre** (20 mots) :

> Où les avions tombent, quand les accidents culminent et combien de personnes y perdent la vie, de 1908 à 2009.

**Compteurs animés** [rangée de 4, chiffre en grand, libellé court dessous] :

| Clé `data-count` | Valeur attendue | Libellé court |
|---|---|---|
| `crashs` | 5 268 | accidents recensés |
| `morts` | 111 169 | morts, à bord et au sol |
| `pays` | 191 | pays et territoires touchés |
| `picCrashs` | 104 | accidents en <span data-count="picAnnee">1972</span>, année record |

[Le libellé du 4e compteur contient lui-même le compteur `picAnnee`.]
[`mortsSol` (5 690), `premiereAnnee` (1908) et `derniereAnnee` (2009) servent dans la section 03 et dans la ligne
de métadonnées si l’on veut la rendre dynamique : « Période : <span data-count="premiereAnnee">1908</span> à
<span data-count="derniereAnnee">2009</span> ».]

**Indication de défilement** [facultative, mono, discrète, avec icône Phosphor `ph-arrow-down`] :

> Lire le dossier

---

## 01. Où

**Numéro** : `01`
**Surtitre** [mono] : `PIÈCE 01 / OÙ`

**Titre de section (h2)** :

> Les États-Unis concentrent plus d’un accident sur quatre

**Chapô** :

> Sur 5 268 accidents, 5 157 peuvent être rattachés à un pays ou à un territoire. Ils se répartissent entre 191 pays et territoires, de façon très inégale.

**Analyse** :

1. Les États-Unis comptent 1 420 accidents, soit 27 % du total. Suivent la Russie (243, ex-URSS incluse), le Brésil (191), le Canada (166) et la Colombie (150). Seuls huit pays franchissent le seuil de 100 accidents.

2. Ce classement mesure autant l’intensité du trafic que la qualité de l’archivage. Un pays qui fait voler beaucoup d’avions, civils comme militaires, et qui publie ses enquêtes, remplit mécaniquement le registre. Un faible total ne signifie donc pas un ciel plus sûr.

3. À l’autre bout de l’échelle, 27 pays n’enregistrent qu’un seul accident. L’échelle de couleur logarithmique permet de lire ces deux extrêmes sur la même carte : chaque palier de couleur correspond à un facteur 10.

**Titre du graphique** :

> Accidents par pays, 1908-2009

**Légende de figure (figcaption)** :

> Fig. 1. La carte compte les accidents par pays sur une échelle logarithmique (1, 10, 100, 1 000). Elle écarte les mers et océans (87 accidents) et les lieux inconnus (24). Dix-neuf petits territoires (63 accidents), dont Malte, Singapour et Hong Kong, sont trop petits pour apparaître sur la carte. Source : planecrashinfo.com, via Kaggle.

**Annotation de marge** [style note d’enquêteur, mono ou manuscrit sobre] :

> Constat : 1 420 accidents aux États-Unis, 5,8 fois plus qu’en Russie, deuxième du classement.

**aria-label de `#plot-carte`** :

> Carte du monde des accidents aériens par pays, de 1908 à 2009. Les États-Unis dominent avec 1 420 accidents, loin devant la Russie (243), le Brésil (191), le Canada (166) et la Colombie (150).

---

## 02. Quand

**Numéro** : `02`
**Surtitre** [mono] : `PIÈCE 02 / QUAND`

**Titre de section (h2)** :

> Un pic en 1972, puis un lent reflux

**Chapô** :

> Le nombre d’accidents suit l’essor du transport aérien jusqu’aux années 1970, puis recule. La courbe des morts l’accompagne, à une exception près.

**Analyse** :

1. La moyenne passe de 2,7 accidents par an dans les années 1910 à 83,7 dans les années 1970, décennie la plus chargée avec 837 accidents. L’année 1972 détient le double record de la série : 104 accidents et 2 937 morts à bord.

2. La tendance s’inverse ensuite : 71,7 accidents par an dans les années 1980, 77,5 dans les années 1990, puis 62,1 entre 2000 et 2008. En 2008, le fichier recense 62 accidents, soit 40 % de moins qu’en 1972.

3. La courbe des morts présente un pic isolé en 2001 : 4 289 morts. Ce total inclut les 2 875 personnes tuées au sol lors des attentats du 11 septembre. Sans elles, l’année compterait 1 414 morts, sous la moyenne de la décennie (1 528 par an).

**Titre du graphique** :

> Accidents et morts par an, 1908-2008

**Légende de figure (figcaption)** :

> Fig. 2. La première courbe compte les accidents par an (axe de gauche), la seconde les morts à bord et au sol (axe de droite). Le tracé s’arrête en 2008, car l’année 2009 reste incomplète.

**Annotation de marge** :

> Constat : 104 accidents en 1972. Aucune autre année n’atteint ce niveau ; 1968 suit avec 96.

**Libellé de l’annotation Plotly** [inchangé] : `11 septembre 2001`

**aria-label de `#plot-evolution`** :

> Courbes des accidents et des morts par an, de 1908 à 2008. Les accidents augmentent jusqu’au record de 104 en 1972, puis diminuent jusqu’à 62 en 2008 ; les morts culminent en 2001 (4 289) à cause des attentats du 11 septembre.

---

## 03. Qui

**Numéro** : `03`
**Surtitre** [mono] : `PIÈCE 03 / QUI`

**Titre de section (h2)** :

> Les victimes se trouvent presque toutes à bord

**Chapô** :

> Sur 111 169 morts, 105 479 se trouvaient à bord des appareils. Les victimes au sol, <span data-count="mortsSol">5 690</span>, représentent 5,1 % du total.

**Analyse** :

1. À bord, les chances de survie restent faibles : sur 144 551 personnes embarquées, 27,1 % ont survécu. Deux accidents sur trois (66,7 %) ne laissent aucun survivant.

2. Les morts au sol concernent 218 accidents seulement. Hors 2001, ils ne dépassent jamais 284 par an. Le cas le plus lourd avant 2001 remonte au 8 janvier 1996 à Kinshasa : un Antonov tombé sur un marché au décollage fait 225 morts au sol.

3. Le 11 septembre 2001 pèse à lui seul 2 875 morts au sol, soit 50,5 % de toutes les victimes au sol depuis 1908. C’est la seule année où les morts au sol (2 891) dépassent les morts à bord (1 398).

**Titre du graphique** :

> Morts à bord et au sol par an, 1908-2008

**Légende de figure (figcaption)** :

> Fig. 3. Chaque barre empile les morts à bord et les morts au sol d’une année. Le tracé s’arrête en 2008, car l’année 2009 reste incomplète.

**Annotation de marge** :

> Constat : 2001 est la seule année où les morts au sol (2 891) dépassent les morts à bord (1 398).

**aria-label de `#plot-morts`** :

> Barres empilées des morts par an, de 1908 à 2008. Les morts à bord forment l’essentiel de chaque barre et culminent en 1972 (2 937) ; la part au sol n’est nettement visible qu’en 2001, avec 2 891 morts au sol.

**Encart facultatif : les accidents les plus meurtriers** [petit tableau en mono sous la figure 3, si la mise en page le permet ; sinon l’omettre] :

Titre de l’encart :

> Les cinq accidents les plus meurtriers du fichier

| Date | Exploitant | Pays | Morts |
|---|---|---|---|
| 11 sept. 2001 | American Airlines, vol 11 | États-Unis | 2 842 (92 à bord, 2 750 au sol) |
| 27 mars 1977 | Pan Am et KLM | Espagne | 583 |
| 12 août 1985 | Japan Air Lines | Japon | 520 |
| 12 nov. 1996 | Saudi Arabian Airlines et Kazakhstan Airlines | Inde | 349 |
| 3 mars 1974 | Turkish Airlines | France | 346 |

Note sous l’encart :

> Le fichier impute au vol 11 l’ensemble des morts au sol des tours du World Trade Center.

---

## 04. Méthode et limites

**Surtitre** [mono] : `ANNEXE / MÉTHODE`

**Titre (h2)** :

> Méthode et limites

**Texte** [liste à puces ou paragraphes courts] :

- **Source.** Jeu de données « Airplane Crashes and Fatalities Since 1908 », publié par Open Data by Socrata et diffusé sur Kaggle, d’après les relevés du site planecrashinfo.com. Une ligne correspond à un accident : 5 268 lignes du 17 septembre 1908 au 8 juin 2009.
- **Pays.** La colonne d’origine indiquait « ville, pays ». Le traitement garde le texte situé après la dernière virgule, puis le normalise avec une table de correspondance : États américains vers United States, Angleterre, Écosse et pays de Galles vers United Kingdom, provinces vers Canada, anciens noms vers noms actuels (Burma devient Myanmar, Zaire devient RD Congo).
- **Approximations.** Certains États disparus sont rattachés à leur principal successeur : l’URSS à la Russie, la Yougoslavie à la Serbie, la Tchécoslovaquie à la République tchèque. Les chiffres de ces trois pays incluent donc des accidents survenus ailleurs sur l’ancien territoire.
- **Lignes hors carte.** Les accidents en mer sont regroupés sous « Ocean / Sea » (87) et les lieux vides ou impossibles à situer sous « Unknown » (24). Ces 111 accidents comptent dans les totaux mais n’apparaissent pas sur la carte.
- **Échelle de la carte.** Les couleurs suivent le logarithme du nombre d’accidents (1, 10, 100, 1 000). Sans cela, les États-Unis écraseraient toutes les autres nuances.
- **Morts.** Le nombre de morts additionne les morts à bord (colonne Fatalities) et les morts au sol (colonne Ground). Une valeur manquante compte pour zéro (12 lignes sans nombre de morts à bord, 22 sans nombre de morts au sol).
- **Année 2009.** Le fichier s’arrête en juin 2009. Cette année incomplète (24 accidents) figure dans les totaux mais pas dans les courbes et les barres, qui s’arrêtent en 2008.
- **Portée.** Le registre mêle vols commerciaux, militaires (764 accidents) et privés. Il dépend de ce que les sources ont archivé : les premières décennies et certains pays sont probablement sous-représentés.

---

## 05. Pied de page

> Projet SAE 303, visualisation de données. Graphiques : Plotly. Lecture du CSV : PapaParse. Polices : IBM Plex Sans, Serif et Mono. Icônes : Phosphor.

> Données : « Airplane Crashes and Fatalities Since 1908 », Open Data by Socrata, via Kaggle, d’après planecrashinfo.com.

---

## 05 bis. Crédits images

**Légende de la photo** [mono, style étiquette de pièce à conviction] :

> PIÈCE A / Boeing 367-80, prototype du 707

**Crédits** [sous le pied de page ou dans la section méthode, petit corps] :

> Photo « Boeing 367-80, prototype du 707, en vol » : Joe Parke / Boeing, licence CC BY 2.0 (domaine public aux États-Unis), via Wikimedia Commons.

> Plan trois vues du Boeing 707 : Wikimedia Commons, domaine public.

---

## 06. États de l’interface

**Chargement de la page** [pendant la lecture du CSV] :

> Chargement des données…

**Chargement d’un graphique** [texte du squelette, `data-state="loading"`] :

> Tracé du graphique…

**Compteurs avant chargement** [contenu initial des `[data-count]`] :

> …

**Erreur de chargement des données** [`data-state="error"`, titre puis texte] :

> Données indisponibles

> Le fichier CSV n’a pas pu être lu. Ouvrez la page depuis un serveur local, par exemple avec `python3 -m http.server` à la racine du projet, puis rechargez. Un double-clic sur index.html ne suffit pas.

**Graphique vide** [aucune valeur à tracer] :

> Aucune donnée à afficher pour ce graphique.

**Plotly indisponible** [si le script CDN ne se charge pas] :

> Le module de graphiques n’a pas pu être chargé. Vérifiez la connexion internet, puis rechargez la page.
