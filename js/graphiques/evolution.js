import { baseLayout, ENCRE, GRILLE, ROUGE } from "./commun.js";
import { parAnnee } from "./donnees.js";

// ---- Évolution du nombre de crashs et de morts par an ----
export default function evolution(donnees) {
  const { parAn, mortsParAn, annees } = parAnnee(donnees);

  const data = [
    {
      type: "scatter",
      mode: "lines",
      x: annees,
      y: annees.map((a) => parAn[a] || 0),
      line: { color: ROUGE, width: 2 },
      fill: "tozeroy",
      fillcolor: "rgba(163, 38, 42, 0.14)",
      name: "Crashs",
      hovertemplate: "%{x} : %{y} crashs<extra></extra>",
    },
    {
      // morts : échelle bien plus grande (milliers), donc sur un 2e axe Y à droite
      type: "scatter",
      mode: "lines",
      x: annees,
      y: annees.map((a) => mortsParAn[a] || 0),
      yaxis: "y2",
      line: { color: ENCRE, width: 1.5 },
      name: "Morts",
      hovertemplate: "%{x} : %{y} morts<extra></extra>",
    },
  ];

  const layout = {
    ...baseLayout,
    title: { text: "Évolution des crashs aériens et des morts par an" },
    margin: { l: 55, r: 60, t: 80, b: 45 },
    showlegend: true,
    legend: { orientation: "h", x: 0, y: 1.02, yanchor: "bottom" }, // au-dessus du graphique
    xaxis: { title: { text: "Année" }, showgrid: false },
    yaxis: {
      title: { text: "Nombre de crashs", font: { color: ROUGE } },
      gridcolor: GRILLE,
      rangemode: "tozero",
    },
    yaxis2: {
      title: { text: "Nombre de morts" },
      overlaying: "y",
      side: "right",
      showgrid: false,
      rangemode: "tozero",
    },
    annotations: [
      {
        // explique le pic de morts de 2001 (morts au sol du World Trade Center)
        text: "11 septembre 2001",
        x: 2001,
        y: mortsParAn[2001],
        xref: "x",
        yref: "y2", // placée sur l'échelle des morts
        showarrow: true,
        arrowhead: 2,
        arrowsize: 0.8,
        arrowcolor: ENCRE,
        ax: -60, // décalage du texte vers la gauche (en px)
        ay: 5,
        font: { size: 11, color: ENCRE },
      },
    ],
  };

  const pic = annees.reduce((a, b) => ((parAn[b] || 0) > (parAn[a] || 0) ? b : a));
  return {
    data,
    layout,
    texte: `Le nombre de crashs atteint son maximum en ${pic}, avec ${parAn[pic]} accidents. L'année 2009 est écartée car le fichier s'arrête en juin. Ces chiffres ne tiennent pas compte du nombre de vols, qui a beaucoup augmenté sur la période.`,
  };
}
