// Style et petits outils partagés par tous les graphiques

export const ENCRE = "#1d1b18";
export const ROUGE = "#a3262a";
export const GRILLE = "#c9c0b0";

// Fond transparent : le graphique est posé sur la feuille du dossier
export const baseLayout = {
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "rgba(0,0,0,0)",
  font: { family: "IBM Plex Mono, monospace", color: ENCRE, size: 12 },
};

export function pourcent(part, total) {
  return Math.round((part / total) * 100);
}

export function nombre(n) {
  return n.toLocaleString("fr-FR");
}

export function compter(valeurs) {
  const compte = {};
  valeurs.forEach((v) => {
    compte[v] = (compte[v] || 0) + 1;
  });
  return compte;
}

// Les 10 plus grandes valeurs, à l'envers : Plotly dessine les barres de bas en haut
export function top10(compte) {
  return Object.entries(compte)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .reverse();
}

// lignes : tableau de [nom, valeur], la plus grande valeur en dernier
export function barresHorizontales(lignes, etiquette) {
  return [
    {
      type: "bar",
      orientation: "h",
      x: lignes.map((l) => l[1]),
      y: lignes.map((l) => l[0]),
      text: lignes.map((l) => nombre(l[1])),
      textposition: "outside",
      cliponaxis: false,
      // la première valeur (dernière ligne) ressort en rouge
      marker: {
        color: lignes.map((_, i) => (i === lignes.length - 1 ? ROUGE : ENCRE)),
      },
      hovertemplate: `%{y} : %{x} ${etiquette}<extra></extra>`,
    },
  ];
}
