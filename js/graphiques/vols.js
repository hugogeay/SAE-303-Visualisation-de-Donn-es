import { barresHorizontales, baseLayout, compter, GRILLE, pourcent, top10 } from "./commun.js";

// La colonne Route mélange des trajets "A - B" et des types de vol
function typeDeVol(route) {
  const r = String(route);
  if (/training/i.test(r)) return "Entraînement";
  if (/^test|test flight/i.test(r)) return "Test";
  if (/sightseeing/i.test(r)) return "Tourisme";
  if (/demonstration|air show/i.test(r)) return "Démonstration";
  if (r.includes(" - ")) return "Trajet d'un point à un autre";
  return "Autre";
}

// ---- Types de vols (uniquement les lignes où Route est remplie) ----
export default function vols(donnees) {
  const routes = donnees.filter((l) => l.Route);
  const compte = compter(routes.map((l) => typeDeVol(l.Route)));
  const trajets = compte["Trajet d'un point à un autre"];
  // des barres plutôt qu'un donut : une part fait 94 %, les autres y seraient illisibles
  const lignes = top10(compte);

  return {
    data: barresHorizontales(lignes, "crashs"),
    layout: {
      ...baseLayout,
      title: { text: "Types de vols (route renseignée)" },
      margin: { l: 190, r: 50, t: 60, b: 45 },
      showlegend: false,
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: GRILLE },
      yaxis: { automargin: true },
    },
    texte: `${pourcent(trajets, routes.length)} % des crashs renseignés concernent un trajet d'un point à un autre. Attention : la route n'est connue que pour ${pourcent(routes.length, donnees.length)} % des crashs, le graphique ne porte donc que sur cette partie du fichier.`,
  };
}
