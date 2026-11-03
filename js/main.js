// main.js : point d'entrée. Charge les données, dessine les 3 graphiques, remplit les compteurs.
// PapaParse et Plotly sont des scripts classiques (defer) chargés avant ce module.

import { chargerDonnees } from './data.js';
import { getTheme } from './theme.js';
import { dessinerCarte } from './charts/carte.js';
import { dessinerEvolution } from './charts/evolution.js';
import { dessinerMorts } from './charts/morts.js';

const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');

// Durées (ms) lues dans le thème (0 en mouvement réduit), avec valeurs de secours
function durees() {
  const d = getTheme().durations || {};
  return { count: d.count ?? 1200, chart: d.chart ?? 2000 };
}

// Élément entièrement au-dessus de l'écran : déjà dépassé, on pose l'état final sans animation
const auDessusEcran = (el) => el.getBoundingClientRect().bottom <= 0;
// Tout ce qui est au-dessus de l'écran compte comme atteint (saut par Fin, Tab, ancre, restauration)
const MARGE_DEPASSE = '100000px 0px 0px 0px';

// Graphiques du contrat HTML (docs/architecture.md), aria-label repris de docs/recit.md
const GRAPHIQUES = [
  {
    id: 'plot-carte',
    dessiner: dessinerCarte,
    label:
      'Carte du monde des accidents aériens par pays, de 1908 à 2009. Les États-Unis dominent avec 1 420 accidents, loin devant la Russie (243), le Brésil (191), le Canada (166) et la Colombie (150).',
  },
  {
    id: 'plot-evolution',
    dessiner: dessinerEvolution,
    label:
      "Courbes des accidents et des morts par an, de 1908 à 2008. Les accidents augmentent jusqu’au record de 104 en 1972, puis diminuent jusqu’à 62 en 2008 ; les morts culminent en 2001 (4 289) à cause des attentats du 11 septembre.",
  },
  {
    id: 'plot-morts',
    dessiner: dessinerMorts,
    label:
      "Barres empilées des morts par an, de 1908 à 2008. Les morts à bord forment l’essentiel de chaque barre et culminent en 1972 (2 937) ; la part au sol n’est nettement visible qu’en 2001, avec 2 891 morts au sol.",
  },
];

// Textes d'état (docs/recit.md, section 06)
const MESSAGES = {
  donnees: {
    titre: 'Données indisponibles',
    texte: [
      "Le fichier CSV n’a pas pu être lu. Ouvrez la page depuis un serveur local, par exemple avec ",
      { code: 'python3 -m http.server' },
      ' à la racine du projet, puis rechargez. Un double-clic sur index.html ne suffit pas.',
    ],
  },
  plotly: {
    texte: ["Le module de graphiques n’a pas pu être chargé. Vérifiez la connexion internet, puis rechargez la page."],
  },
  vide: {
    texte: ['Aucune donnée à afficher pour ce graphique. Vérifiez que le fichier CSV du dossier data est complet, puis rechargez la page.'],
  },
};

// ---------- États et accessibilité des conteneurs ----------

const conteneurs = GRAPHIQUES.map((g) => document.getElementById(g.id));

GRAPHIQUES.forEach((g, i) => {
  const el = conteneurs[i];
  if (!el) return;
  el.dataset.state = 'loading';
  el.setAttribute('aria-busy', 'true');
  if (!el.hasAttribute('role')) el.setAttribute('role', 'img');
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', g.label);
});

// Écrit le message d'erreur dans le conteneur (le style est géré par css/main.css)
function afficherErreur(el, message) {
  if (!el) return;
  el.dataset.state = 'error';
  el.removeAttribute('aria-busy');
  // le message doit être lu tel quel : on retire le rôle image et son libellé
  el.removeAttribute('role');
  el.removeAttribute('aria-label');
  el.replaceChildren();
  const bloc = document.createElement('div');
  bloc.className = 'fig__error';
  bloc.setAttribute('role', 'alert');
  if (message.titre) {
    const titre = document.createElement('p');
    titre.className = 'fig__error-title';
    titre.textContent = message.titre;
    bloc.append(titre);
  }
  const texte = document.createElement('p');
  texte.className = 'fig__error-text';
  message.texte.forEach((morceau) => {
    if (typeof morceau === 'string') texte.append(morceau);
    else {
      const code = document.createElement('code');
      code.textContent = morceau.code;
      code.setAttribute('translate', 'no');
      texte.append(code);
    }
  });
  bloc.append(texte);
  el.append(bloc);
}

// ---------- Visibilité des figures (événement `figure:visible` de js/motion.js) ----------

const figuresVues = new Set(); // ids déjà signalés visibles (même avant que le graphique soit prêt)
const animationsEnAttente = new Map(); // id -> fonction qui lance l'animation

function marquerVisible(id) {
  if (!id || figuresVues.has(id)) return;
  figuresVues.add(id);
  const jouer = animationsEnAttente.get(id);
  if (jouer) {
    animationsEnAttente.delete(id);
    jouer();
  }
}

// écouté dès l'évaluation du module : aucun événement n'est perdu pendant le chargement du CSV
document.addEventListener('figure:visible', (e) => marquerVisible(e.detail && e.detail.id));

// Secours si js/motion.js n'émet rien : on observe aussi les figures nous-mêmes (une seule fois chacune)
const observateurSecours =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entrees) => {
          entrees.forEach((entree) => {
            if (!entree.isIntersecting) return;
            observateurSecours.unobserve(entree.target);
            const id = entree.target.id;
            // léger délai pour laisser la priorité à l'événement de motion.js
            setTimeout(() => marquerVisible(id), 400);
          });
        },
        { rootMargin: MARGE_DEPASSE, threshold: 0.3 },
      )
    : null;

// ---------- Animation des graphiques ----------

const animationsEnCours = new Set(); // fonctions d'arrêt

// Fait avancer le contrôleur d'un graphique de 0 à 1 en requestAnimationFrame
function lancerAnimation(controleur) {
  let debut = null;
  let raf = 0;
  const arreter = () => {
    cancelAnimationFrame(raf);
    animationsEnCours.delete(arreter);
    controleur.appliquer(1); // interrompue : on pose l'état final
  };
  const pas = (maintenant) => {
    if (debut === null) debut = maintenant;
    const p = Math.min((maintenant - debut) / controleur.duree, 1);
    controleur.appliquer(p);
    if (p < 1) raf = requestAnimationFrame(pas);
    else animationsEnCours.delete(arreter);
  };
  if (!(controleur.duree > 0) || document.visibilityState === 'hidden') {
    controleur.appliquer(1);
    return;
  }
  animationsEnCours.add(arreter);
  raf = requestAnimationFrame(pas);
}

// Si l'utilisateur active la réduction des animations en cours de route : état final tout de suite
mouvementReduit.addEventListener('change', (e) => {
  if (e.matches) [...animationsEnCours].forEach((arreter) => arreter());
});

// ---------- Redimensionnement ----------

// Le conteneur tire sa taille du CSS : on redimensionne Plotly quand il change (débouncé).
// Rattrape aussi un graphique dessiné alors que le conteneur mesurait 0 (onglet en arrière-plan).
const tailles = new WeakMap();
const redimensionnes = new WeakMap(); // conteneur -> réglage propre au graphique après redimensionnement
const minuteurs = new WeakMap();
const observateurTaille =
  'ResizeObserver' in window
    ? new ResizeObserver((entrees) => {
        entrees.forEach(({ target, contentRect }) => {
          const l = Math.round(contentRect.width);
          const h = Math.round(contentRect.height);
          const avant = tailles.get(target);
          if (l < 2 || h < 2 || (avant && avant.l === l && avant.h === h)) return;
          tailles.set(target, { l, h });
          clearTimeout(minuteurs.get(target));
          minuteurs.set(
            target,
            setTimeout(() => {
              if (target._fullLayout && target.dataset.state === 'ready') {
                Plotly.Plots.resize(target).then(() => redimensionnes.get(target)?.());
              }
            }, 120),
          );
        });
      })
    : null;

// ---------- Dessin ----------

async function dessinerGraphique(g, el, donnees, theme) {
  const animer = !mouvementReduit.matches;
  let controleur;
  try {
    controleur = await g.dessiner(el, donnees, theme, { depart: animer ? 0 : 1 });
    if (theme.durations && typeof theme.durations.chart === 'number') controleur.duree = theme.durations.chart;
  } catch (err) {
    console.error(`Graphique ${g.id} :`, err);
    afficherErreur(el, MESSAGES.plotly);
    return;
  }
  el.dataset.state = 'ready';
  el.removeAttribute('aria-busy');
  // le résumé est porté par l'aria-label du conteneur : le SVG interne est masqué aux lecteurs d'écran
  el.querySelectorAll('.plot-container').forEach((n) => n.setAttribute('aria-hidden', 'true'));
  if (controleur.redimensionner) redimensionnes.set(el, controleur.redimensionner);
  if (observateurTaille) observateurTaille.observe(el);
  // taille réelle du conteneur (au cas où il mesurait 0 au moment du dessin)
  if (el.clientWidth > 1 && el.clientHeight > 1) Plotly.Plots.resize(el);

  if (!animer) return;
  const jouer = () => {
    // figure déjà dépassée (défilement rapide) ou mouvement réduit : état final directement
    if (mouvementReduit.matches || auDessusEcran(el)) controleur.appliquer(1);
    else lancerAnimation(controleur);
  };
  if (figuresVues.has(g.id)) jouer();
  else {
    animationsEnAttente.set(g.id, jouer);
    if (observateurSecours) observateurSecours.observe(el);
  }
}

// ---------- Compteurs ----------

const formatNombre = new Intl.NumberFormat('fr-FR');
const formatAnnee = new Intl.NumberFormat('fr-FR', { useGrouping: false });
const CLES_ANNEES = new Set(['premiereAnnee', 'derniereAnnee', 'picAnnee']);
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

// Texte réservé aux lecteurs d'écran (classe .sr-only de css/main.css)
function texteLecteur(texte) {
  const s = document.createElement('span');
  s.className = 'sr-only';
  s.textContent = texte;
  return s;
}

function animerCompteur(el, valeur, texteFinal) {
  const duree = durees().count;
  // onglet masqué : requestAnimationFrame est gelé, on pose la valeur finale
  if (!(duree > 0) || document.visibilityState === 'hidden') {
    el.textContent = texteFinal;
    return;
  }
  // visible : chiffres qui défilent, masqués aux lecteurs d'écran ; lu : la valeur finale seulement
  const visible = document.createElement('span');
  visible.setAttribute('aria-hidden', 'true');
  visible.textContent = formatNombre.format(0);
  el.setAttribute('aria-live', 'off');
  el.replaceChildren(visible, texteLecteur(texteFinal));

  let debut = null;
  const pas = (maintenant) => {
    if (debut === null) debut = maintenant;
    const p = Math.min((maintenant - debut) / duree, 1);
    visible.textContent = formatNombre.format(Math.round(valeur * easeOutQuart(p)));
    if (p < 1) requestAnimationFrame(pas);
    else el.textContent = texteFinal; // DOM final propre : un seul nœud texte
  };
  requestAnimationFrame(pas);
}

function remplirCompteurs(compteurs) {
  const aAnimer = new Map();
  document.querySelectorAll('[data-count]').forEach((el) => {
    const cle = el.dataset.count;
    const valeur = compteurs[cle];
    if (typeof valeur !== 'number') return;
    const annee = CLES_ANNEES.has(cle);
    const texte = (annee ? formatAnnee : formatNombre).format(valeur);
    // seuls les chiffres du hero (.stat__value) sont animés : ni les années (compter de 0 à 1972
    // n'a pas de sens), ni les nombres cités dans une phrase (on lirait « 0 » au milieu du texte)
    const animable = el.classList.contains('stat__value') && !annee;
    if (!animable || mouvementReduit.matches || !('IntersectionObserver' in window)) {
      el.textContent = texte;
      return;
    }
    // avant l'entrée à l'écran : la valeur finale reste lisible par les lecteurs d'écran
    const visible = document.createElement('span');
    visible.setAttribute('aria-hidden', 'true');
    visible.textContent = formatNombre.format(0);
    el.replaceChildren(visible, texteLecteur(texte));
    aAnimer.set(el, { valeur, texte });
  });
  if (aAnimer.size === 0) return;

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (!entree.isIntersecting) return;
        observateur.unobserve(entree.target);
        const { valeur, texte } = aAnimer.get(entree.target);
        aAnimer.delete(entree.target);
        // déjà dépassé (saut vers le bas) : valeur finale sans animation
        if (mouvementReduit.matches || entree.boundingClientRect.bottom <= 0) entree.target.textContent = texte;
        else animerCompteur(entree.target, valeur, texte);
        if (aAnimer.size === 0) observateur.disconnect(); // tous lancés : nettoyage
      });
    },
    { rootMargin: MARGE_DEPASSE, threshold: 0.6 },
  );
  aAnimer.forEach((_, el) => observateur.observe(el));
}

// ---------- Démarrage ----------

async function demarrer() {
  // chargement du CSV et des polices en parallèle
  const promesseDonnees = chargerDonnees();
  let donnees;
  try {
    donnees = await promesseDonnees;
  } catch (err) {
    console.error('Chargement des données :', err);
    conteneurs.forEach((el) => afficherErreur(el, MESSAGES.donnees));
    return;
  }

  remplirCompteurs(donnees.compteurs);

  if (typeof Plotly === 'undefined') {
    console.error('Plotly indisponible');
    conteneurs.forEach((el) => afficherErreur(el, MESSAGES.plotly));
    return;
  }
  if (donnees.annees.length === 0 || donnees.pays.length === 0) {
    conteneurs.forEach((el) => afficherErreur(el, MESSAGES.vide));
    return;
  }

  // le thème lit les polices et variables CSS : on attend les polices
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const theme = getTheme();

  await Promise.all(
    GRAPHIQUES.map((g, i) => (conteneurs[i] ? dessinerGraphique(g, conteneurs[i], donnees, theme) : null)),
  );
}

demarrer();
