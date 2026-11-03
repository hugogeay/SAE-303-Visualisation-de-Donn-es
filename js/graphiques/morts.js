import { baseLayout, ENCRE, GRILLE, nombre, pourcent, ROUGE } from "./commun.js";
import { parAnnee } from "./donnees.js";

// ---- Nombre de morts par an : à bord / au sol empilés sur la même barre ----
export default function morts(donnees) {
  const { mortsABordParAn, mortsAuSolParAn, annees } = parAnnee(donnees);

  const data = [
    {
      type: "bar",
      x: annees,
      y: annees.map((a) => mortsABordParAn[a] || 0),
      name: "Morts à bord",
      marker: { color: ENCRE },
      hovertemplate: "%{x} : %{y} morts à bord<extra></extra>",
    },
    {
      type: "bar",
      x: annees,
      y: annees.map((a) => mortsAuSolParAn[a] || 0),
      name: "Morts au sol",
      marker: { color: ROUGE },
      hovertemplate: "%{x} : %{y} morts au sol<extra></extra>",
    },
  ];

  const layout = {
    ...baseLayout,
    title: { text: "Nombre de morts par an" },
    margin: { l: 55, r: 20, t: 80, b: 45 },
    barmode: "stack", // les deux valeurs d'une année sont empilées sur une seule barre
    bargap: 0.1,
    showlegend: true,
    legend: { orientation: "h", x: 0, y: 1.02, yanchor: "bottom" },
    xaxis: { title: { text: "Année" }, showgrid: false },
    yaxis: { title: { text: "Nombre de morts" }, gridcolor: GRILLE },
  };

  // Sur tout le fichier, 2009 comprise
  let aBord = 0;
  let auSol = 0;
  donnees.forEach((ligne) => {
    aBord += Number(ligne.Fatalities) || 0;
    auSol += Number(ligne.Ground) || 0;
  });
  return {
    data,
    layout,
    texte: `Le fichier recense ${nombre(aBord)} morts à bord et ${nombre(auSol)} au sol : ${pourcent(aBord, aBord + auSol)} % des victimes se trouvaient dans l'appareil. Le graphique s'arrête à 2008, l'année 2009 étant incomplète.`,
  };
}
