// evolution.js : accidents par an (axe gauche) et morts à bord + au sol par an (axe droit), 1908 à 2008 (#plot-evolution).

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Données tronquées à la position `pos` (index fractionnaire) : la courbe se trace année après année
function tronquer(xs, ys, pos) {
  const k = Math.floor(pos);
  const x = xs.slice(0, k + 1);
  const y = ys.slice(0, k + 1);
  const f = pos - k;
  if (f > 0 && k + 1 < xs.length) {
    // point intermédiaire pour une progression continue entre deux années
    x.push(xs[k] + f * (xs[k + 1] - xs[k]));
    y.push(ys[k] + f * (ys[k + 1] - ys[k]));
  }
  return { x, y };
}

// Dessine le graphique. `depart` : 1 = état final, 0 = état initial avant animation.
// Renvoie un contrôleur { appliquer(p) } : p de 0 à 1 (temps linéaire) fixe l'état de l'animation.
export async function dessinerEvolution(conteneur, donnees, theme, { depart = 1 } = {}) {
  const t = theme;
  const { annees, crashsParAn, mortsParAn } = donnees;
  const n = annees.length;
  const i2001 = annees.indexOf(2001);

  // position (index fractionnaire) atteinte pour un temps p
  const position = (p) => easeInOutCubic(Math.min(Math.max(p, 0), 1)) * (n - 1);

  const pos0 = position(depart);
  const c0 = tronquer(annees, crashsParAn, pos0);
  const m0 = tronquer(annees, mortsParAn, pos0);

  const traces = [
    {
      type: 'scatter',
      mode: 'lines',
      x: c0.x,
      y: c0.y,
      name: 'Accidents par an',
      line: { color: t.colors.crashes, width: 2 },
      hovertemplate: '%{y:,} accidents<extra></extra>',
    },
    {
      // morts : échelle bien plus grande (milliers), donc sur un 2e axe Y à droite
      type: 'scatter',
      mode: 'lines',
      x: m0.x,
      y: m0.y,
      yaxis: 'y2',
      name: 'Morts par an (à bord et au sol)',
      line: { color: t.colors.deaths, width: 2 },
      hovertemplate: '%{y:,} morts<extra></extra>',
    },
  ];

  // plages fixes : les axes ne bougent pas pendant le tracé
  const maxCrashs = Math.max(...crashsParAn);
  const maxMorts = Math.max(...mortsParAn);

  const layout = {
    ...t.layoutBase,
    margin: { t: 8, r: 8, b: 40, l: 8, pad: 0 },
    showlegend: true,
    hovermode: 'x unified',
    xaxis: {
      ...t.layoutBase.xaxis,
      range: [annees[0] - 2, annees[n - 1] + 2],
      tick0: 1900,
      dtick: 20, // une graduation tous les 20 ans : lisible aussi sur mobile
      title: { ...t.axis.title, text: 'Année' },
    },
    yaxis: {
      ...t.layoutBase.yaxis,
      range: [0, maxCrashs * 1.08],
      separatethousands: true,
      tickfont: { ...t.axis.tickfont, color: t.colors.crashes },
      title: { ...t.axis.title, text: 'Accidents', font: { ...t.axis.title.font, color: t.colors.crashes } },
    },
    yaxis2: {
      ...t.axis,
      overlaying: 'y',
      side: 'right',
      showgrid: false,
      tickmode: 'auto', // pas de graduations synchronisées sur l'axe gauche (valeurs non rondes)
      range: [0, maxMorts * 1.08],
      separatethousands: true,
      tickfont: { ...t.axis.tickfont, color: t.colors.deaths },
      title: { ...t.axis.title, text: 'Morts', font: { ...t.axis.title.font, color: t.colors.deaths } },
    },
    annotations: [
      {
        // explique le pic de morts de 2001 (morts au sol du World Trade Center)
        ...t.annotation,
        text: '11 septembre 2001',
        x: 2001,
        y: mortsParAn[i2001],
        xref: 'x',
        yref: 'y2', // placée sur l'échelle des morts
        xanchor: 'right',
        ax: -24,
        ay: 0,
        visible: pos0 >= i2001,
      },
    ],
  };

  await Plotly.newPlot(conteneur, traces, layout, t.config);

  let derniere = pos0;
  let annotationVisible = pos0 >= i2001;
  return {
    duree: 2200,
    appliquer(p) {
      const pos = position(p);
      if (pos === derniere) return;
      derniere = pos;
      const c = tronquer(annees, crashsParAn, pos);
      const m = tronquer(annees, mortsParAn, pos);
      Plotly.restyle(conteneur, { x: [c.x, m.x], y: [c.y, m.y] });
      // l'annotation apparaît quand la courbe atteint 2001
      const visible = pos >= i2001;
      if (visible !== annotationVisible) {
        annotationVisible = visible;
        Plotly.relayout(conteneur, { 'annotations[0].visible': visible });
      }
    },
  };
}
