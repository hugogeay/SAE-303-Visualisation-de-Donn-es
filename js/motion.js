// motion.js : mouvement de la page (révélations, signal des figures, trajectoire d'avion).
// Règles : IntersectionObserver uniquement (aucun écouteur de défilement), on n'anime que
// transform et opacity (voir css/main.css), et rien ne reste masqué si ce script échoue :
// la classe .js qui autorise le masquage n'est posée qu'ici.

const racine = document.documentElement;
const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');
const avecObservateur = 'IntersectionObserver' in window;

// Signale une figure aux graphiques (js/main.js écoute cet événement), une seule fois par figure.
// On garde aussi une trace sur la figure (data-visible) pour qui arriverait après l'événement.
const figuresSignalees = new Set();
function signalerFigure(plot) {
  if (!plot || figuresSignalees.has(plot.id)) return;
  figuresSignalees.add(plot.id);
  plot.closest('.fig')?.setAttribute('data-visible', 'true');
  document.dispatchEvent(new CustomEvent('figure:visible', { detail: { id: plot.id } }));
}

const plots = [...document.querySelectorAll('.fig__plot')];

if (!avecObservateur) {
  // Navigateur trop ancien : tout est visible (la classe .js n'est pas posée), graphiques tracés d'emblée.
  plots.forEach(signalerFigure);
} else {
  // Ce module s'exécute après Plotly (scripts différés). Si la page est déjà affichée depuis un
  // moment, on ne masque pas ce que le lecteur voit déjà : pas de clignotement du premier écran.
  if (performance.now() > 700) {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
    });
  }
  racine.classList.add('js');
  initialiserRevelations();
  initialiserFigures();
  initialiserTrajectoire();
}

// ---------------------------------------------------------------------------
// 1. Révélations en cascade
// Pourquoi : le dossier se lit pièce par pièce ; faire apparaître paragraphes, notes et
// figures au moment où on les atteint guide l'œil dans l'ordre de lecture, sans rien cacher
// de ce qui est déjà à l'écran. Le décalage (90 ms) ne s'applique qu'aux éléments qui
// entrent ensemble, pour que la cascade ne ralentisse jamais la lecture.
// ---------------------------------------------------------------------------
function initialiserRevelations() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (mouvementReduit.matches) {
    // Mouvement réduit : tout est visible tout de suite (le CSS ne masque rien non plus).
    elements.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entree, rang) => {
          const el = entree.target;
          el.style.setProperty('--delay', `${Math.min(rang, 6) * 90}ms`);
          el.classList.add('is-in');
          observateur.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
  );

  elements.forEach((el) => observateur.observe(el));
}

// ---------------------------------------------------------------------------
// 2. Signal « figure:visible »
// Pourquoi : un graphique qui se construit hors de l'écran est une animation perdue ;
// on attend qu'un bon tiers de la zone de tracé soit visible pour lancer sa construction.
// ---------------------------------------------------------------------------
function initialiserFigures() {
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (!entree.isIntersecting || entree.intersectionRatio < 0.35) return;
        observateur.unobserve(entree.target);
        signalerFigure(entree.target);
      });
    },
    { threshold: [0.35, 0.6] },
  );
  plots.forEach((plot) => observateur.observe(plot));
}

// ---------------------------------------------------------------------------
// 3. Trajectoire d'avion
// Pourquoi : la route en pointillés dans la marge droite donne la position dans le dossier
// (où l'on en est, ce qui reste à lire), comme un plan de vol ; les repères losanges
// s'allument à chaque pièce atteinte.
// - Tracé et avion : animation CSS pilotée par le défilement (animation-timeline: scroll())
//   quand elle existe ; sinon on règle --p (0 à 1) section par section, avec transition.
// - Repères : placés à la position de chaque section dans la page, allumés par observation.
// ---------------------------------------------------------------------------
function initialiserTrajectoire() {
  const vol = document.querySelector('.flight');
  if (!vol) return;

  const reperes = [...vol.querySelectorAll('.flight__mark')];
  const cibles = reperes.map((r) => document.getElementById(r.dataset.target));
  const hero = document.querySelector('.hero');
  const pied = document.querySelector('footer');
  const defilementCss = window.CSS && CSS.supports('animation-timeline: scroll()');

  // Part de la course de défilement à laquelle le haut d'un élément passe à 45 % de l'écran.
  // Même repère que la ligne d'observation plus bas, pour que l'avion et les repères concordent.
  const LIGNE = 0.45;
  function position(el) {
    const course = document.documentElement.scrollHeight - window.innerHeight;
    if (!el || course <= 0) return 0;
    const haut = el.getBoundingClientRect().top + window.scrollY;
    return Math.min(1, Math.max(0, (haut - window.innerHeight * LIGNE) / course));
  }

  const positions = new Map();
  function placerReperes() {
    [hero, ...cibles, pied].forEach((el) => el && positions.set(el, position(el)));
    positions.set(pied, 1);
    reperes.forEach((r, i) => r.style.setProperty('--at', positions.get(cibles[i]) ?? 0));
  }
  placerReperes();
  // La page change de hauteur quand les graphiques et les polices arrivent : on recalcule.
  // (ResizeObserver sur le contenu, pas d'écouteur de défilement.)
  if ('ResizeObserver' in window) {
    let attente = 0;
    new ResizeObserver(() => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(placerReperes);
    }).observe(document.body);
  }

  // Section « courante » : celle qui traverse la ligne à 45 % de la hauteur d'écran.
  const suivies = [hero, ...cibles, pied].filter(Boolean);
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (!entree.isIntersecting) return;
        const courante = entree.target;
        const rang = cibles.indexOf(courante);
        const fin = courante === pied;
        reperes.forEach((r, i) => r.classList.toggle('is-reached', fin || (rang >= 0 && i <= rang)));
        // Repli sans animation-timeline : l'avion saute de pièce en pièce (avec transition).
        if (!defilementCss && !mouvementReduit.matches) {
          vol.style.setProperty('--p', positions.get(courante) ?? 0);
        }
      });
    },
    { rootMargin: `-${LIGNE * 100}% 0px -${(1 - LIGNE) * 100 - 0.5}% 0px`, threshold: 0 },
  );
  suivies.forEach((el) => observateur.observe(el));
}
