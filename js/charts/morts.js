// morts.js : morts à bord / morts au sol par an, empilés sur la même barre, 1908 à 2008 (#plot-morts).

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const DECALAGE = 0.55; // part du temps pendant laquelle les barres démarrent l'une après l'autre (1908 puis 2008)

// Dessine le graphique. `depart` : 1 = état final, 0 = état initial avant animation.
// Renvoie un contrôleur { appliquer(p) } : p de 0 à 1 (temps linéaire) fixe l'état de l'animation.
export async function dessinerMorts(conteneur, donnees, theme, { depart = 1 } = {}) {
  const t = theme;
  const { annees, mortsABordParAn, mortsAuSolParAn, mortsParAn } = donnees;
  const n = annees.length;

  // hauteur relative de chaque barre au temps p : les barres montent depuis 0, en vague chronologique
  const facteurs = (p) =>
    annees.map((_, i) => {
      if (p >= 1) return 1;
      const debut = (DECALAGE * i) / (n - 1);
      const local = Math.min(Math.max((p - debut) / (1 - DECALAGE), 0), 1);
      return easeOutCubic(local);
    });
  const valeurs = (p) => {
    const f = facteurs(p);
    return [mortsABordParAn.map((v, i) => v * f[i]), mortsAuSolParAn.map((v, i) => v * f[i])];
  };

  const [aBord0, auSol0] = valeurs(depart);
  // filet couleur papier entre les segments : l'accent et l'encre sont proches en luminance
  // (0,5 px si les barres sont fines, sur petit écran ; recalculé au redimensionnement)
  const largeurFilet = () => (conteneur.clientWidth >= 720 ? 1 : 0.5);
  let filetActuel = largeurFilet();
  const filet = { color: t.colors.paper, width: filetActuel };

  const traces = [
    {
      type: 'bar',
      x: annees,
      y: aBord0,
      customdata: mortsABordParAn,
      name: 'Morts à bord',
      marker: { color: t.colors.onboard, line: filet },
      hovertemplate: '%{customdata:,} à bord<extra></extra>',
    },
    {
      type: 'bar',
      x: annees,
      y: auSol0,
      customdata: mortsAuSolParAn,
      name: 'Morts au sol',
      marker: { color: t.colors.ground, line: filet },
      hovertemplate: '%{customdata:,} au sol<extra></extra>',
    },
  ];

  const layout = {
    ...t.layoutBase,
    margin: { t: 8, r: 8, b: 40, l: 8, pad: 0 },
    barmode: 'stack', // les deux valeurs d'une année sont empilées sur une seule barre
    bargap: 0.15,
    showlegend: true, // toujours affichée (accent et encre proches en luminance)
    hovermode: 'x unified',
    xaxis: {
      ...t.layoutBase.xaxis,
      range: [annees[0] - 1.5, annees[n - 1] + 1.5],
      tick0: 1900,
      dtick: 20, // une graduation tous les 20 ans : lisible aussi sur mobile
      title: { ...t.axis.title, text: 'Année' },
    },
    yaxis: {
      ...t.layoutBase.yaxis,
      range: [0, Math.max(...mortsParAn) * 1.05], // plage fixe : l'axe ne bouge pas pendant la montée
      separatethousands: true,
      title: { ...t.axis.title, text: 'Morts' },
    },
  };

  await Plotly.newPlot(conteneur, traces, layout, t.config);

  let derniere = depart;
  return {
    duree: 2000,
    // appelé par main.js après un redimensionnement
    redimensionner() {
      const l = largeurFilet();
      if (l === filetActuel) return;
      filetActuel = l;
      Plotly.restyle(conteneur, { 'marker.line.width': l });
    },
    appliquer(p) {
      if (p === derniere) return;
      derniere = p;
      const [aBord, auSol] = valeurs(p);
      Plotly.restyle(conteneur, { y: [aBord, auSol] });
    },
  };
}
