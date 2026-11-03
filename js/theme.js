// theme.js : thème Plotly partagé, lu depuis les variables CSS de css/tokens.css.
// Renvoie { colors, fonts, sequentialScale, axis, annotation, layoutBase, config, durations }.
// Usage :
//   import { getTheme } from './theme.js';
//   const t = getTheme();
//   Plotly.newPlot(el, traces, { ...t.layoutBase, ...layoutPropre }, t.config);
// Appeler getTheme() après le chargement de css/tokens.css (les modules sont différés, c'est le cas).

// Lit une variable CSS sur :root, avec une valeur de secours si elle est absente.
function cssVar(styles, name, fallback) {
  const v = styles.getPropertyValue(name).trim();
  return v || fallback;
}

export function getTheme() {
  const s = getComputedStyle(document.documentElement);
  const v = (name, fallback) => cssVar(s, name, fallback);

  // Couleurs de base (hex), toutes issues de tokens.css
  const colors = {
    paper: v('--paper', '#f3efe6'),          // fond de page
    paper2: v('--paper-2', '#ebe5d8'),       // surfaces secondaires
    grid: v('--paper-3', '#ded6c6'),         // lignes de grille (plus discrètes que les axes)
    ink: v('--ink', '#1d1b18'),              // texte principal, titres d'axes
    inkMuted: v('--ink-muted', '#4f4a42'),   // étiquettes de graduation
    inkSubtle: v('--ink-subtle', '#6b645a'), // notes, sources
    rule: v('--rule', '#c9c0b0'),            // lignes d'axes et graduations
    accent: v('--accent', '#a3262a'),        // accent unique (annotations, surlignage)
    accentStrong: v('--accent-strong', '#7d1c20'),
    onboard: v('--data-onboard', '#a3262a'), // morts à bord
    ground: v('--data-ground', '#1d1b18'),   // morts au sol
    crashes: v('--data-crashes', '#1d1b18'), // courbe crashs
    deaths: v('--data-deaths', '#a3262a'),   // courbe morts
    empty: v('--data-empty', '#ebe5d8'),     // absence de donnée
  };

  // Familles typographiques (chaînes CSS complètes, avec secours)
  const fonts = {
    sans: v('--font-sans', '"IBM Plex Sans", Arial, sans-serif'),
    mono: v('--font-mono', '"IBM Plex Mono", Menlo, monospace'),
    serif: v('--font-serif', '"IBM Plex Serif", Georgia, serif'),
  };

  // Échelle séquentielle de la carte : 7 stops équidistants, papier vers accent profond.
  // Format Plotly colorscale : [[0, c0], [1/6, c1], ..., [1, c6]].
  const seqDefaults = ['#e6cbbe', '#d9a098', '#c9776f', '#b64c4a', '#a3262a', '#7d1c20', '#4f1114'];
  const seqColors = seqDefaults.map((d, i) => v(`--seq-${i}`, d));
  const sequentialScale = seqColors.map((c, i) => [i / (seqColors.length - 1), c]);

  // Axe commun : filet fin, graduations en Mono, pas de ligne zéro appuyée
  const axis = {
    color: colors.inkMuted,           // couleur des étiquettes et de la ligne d'axe
    linecolor: colors.rule,
    linewidth: 1,
    showline: true,
    gridcolor: colors.grid,
    gridwidth: 1,
    zeroline: false,
    ticks: 'outside',
    ticklen: 4,
    tickcolor: colors.rule,
    tickfont: { family: fonts.mono, size: 11, color: colors.inkMuted },
    // Titre d'axe en objet (titlefont est supprimé dans Plotly récent).
    // Dans un graphique : yaxis: { ...t.layoutBase.yaxis, title: { ...t.axis.title, text: 'Morts' } }
    title: { font: { family: fonts.sans, size: 12, color: colors.ink }, standoff: 8 },
    automargin: true,
  };

  // Mise en page de base, à fusionner avec la mise en page propre à chaque graphique
  const layoutBase = {
    paper_bgcolor: 'rgba(0,0,0,0)',   // transparent : le papier de la page transparaît (grain compris)
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: fonts.sans, size: 13, color: colors.ink },
    separators: ', ',                 // décimale « , » et milliers « espace » (format fr)
    margin: { t: 16, r: 16, b: 40, l: 48, pad: 0 },
    autosize: true,
    xaxis: { ...axis, showgrid: false },
    yaxis: { ...axis, showgrid: true },
    legend: {
      orientation: 'h',
      x: 0,
      xanchor: 'left',
      y: 1.02,
      yanchor: 'bottom',
      bgcolor: 'rgba(0,0,0,0)',
      font: { family: fonts.mono, size: 11, color: colors.inkMuted },
    },
    hoverlabel: {
      bgcolor: colors.ink,            // fiche sombre sur papier clair
      bordercolor: colors.ink,
      font: { family: fonts.mono, size: 12, color: colors.paper },
      align: 'left',
      namelength: -1,
    },
    hovermode: 'closest',
    dragmode: false,                  // pas de zoom au glisser (gêne le défilement)
  };

  // Style d'annotation à copier dans layout.annotations[i]
  const annotation = {
    font: { family: fonts.mono, size: 11, color: colors.accent },
    arrowcolor: colors.accent,
    arrowwidth: 1,
    arrowhead: 0,
    bgcolor: colors.paper,
    borderpad: 2,
    showarrow: true,
  };

  // Configuration Plotly : responsive, sans logo ni barre d'outils
  const config = {
    responsive: true,
    displaylogo: false,
    displayModeBar: false,
    scrollZoom: false,
  };

  // Durées d'animation en millisecondes (nombres), lues sur --dur-count, --dur-chart, --dur-reveal.
  // Toutes à 0 sous prefers-reduced-motion : afficher alors directement l'état final.
  const reduced = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ms = (name, fallback) => {
    if (reduced) return 0;
    const raw = v(name, '');
    const n = parseFloat(raw);
    if (Number.isNaN(n)) return fallback;
    return /ms$/.test(raw) ? n : (/s$/.test(raw) ? n * 1000 : n);
  };
  const durations = {
    count: ms('--dur-count', 1400),   // compteurs animés
    chart: ms('--dur-chart', 2000),   // construction d'un graphique
    reveal: ms('--dur-reveal', 900),  // révélation d'une section
  };

  return { colors, fonts, sequentialScale, axis, annotation, layoutBase, config, durations };
}
