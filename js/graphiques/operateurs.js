import { barresHorizontales, baseLayout, compter, GRILLE, top10 } from "./commun.js";

// ---- Les opérateurs avec le plus de crashs ----
export default function operateurs(donnees) {
  // "Air Taxi" et "Private" désignent une activité, pas un opérateur précis
  const noms = donnees
    .filter((l) => l.Operator && l.Operator !== "Air Taxi" && l.Operator !== "Private")
    .map((l) => String(l.Operator).replace("Military - ", "Armée : "));
  const lignes = top10(compter(noms));
  const premier = lignes[lignes.length - 1];
  const second = lignes[lignes.length - 2];
  const troisieme = lignes[lignes.length - 3];

  return {
    data: barresHorizontales(lignes, "crashs"),
    layout: {
      ...baseLayout,
      title: { text: "Les 10 opérateurs avec le plus de crashs" },
      margin: { l: 220, r: 20, t: 60, b: 45 },
      showlegend: false,
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: GRILLE },
      yaxis: { automargin: true },
    },
    texte: `${premier[0]} (${premier[1]}) et ${second[0]} (${second[1]}) se détachent nettement, devant ${troisieme[0]} (${troisieme[1]}). Ce sont aussi de très grandes flottes actives sur une longue période. Les variantes de noms du fichier n'ont pas été fusionnées.`,
  };
}
