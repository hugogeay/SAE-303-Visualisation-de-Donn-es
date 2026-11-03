import { barresHorizontales, baseLayout, compter, GRILLE, nombre, top10 } from "./commun.js";

// Type a beaucoup de variantes du même avion (C-47, C-47A...) : on les regroupe par famille
const FAMILLES_AVIONS = [
  [/Douglas (DC-3|C-47|C-53|R4D)|Dakota/i, "Douglas DC-3 / C-47"],
  [/DHC-6|Twin Otter/i, "DHC-6 Twin Otter"],
  [/C-46/i, "Curtiss C-46"],
  [/C-130|Hercules/i, "Lockheed C-130"],
  [/Douglas (DC-4|C-54)/i, "Douglas DC-4 / C-54"],
  [/DC-6|C-118/i, "Douglas DC-6"],
  [/DC-9/i, "Douglas DC-9"],
  [/F-27|FH-227/i, "Fokker F-27"],
  [/Yakovlev YAK-40/i, "Yakovlev Yak-40"],
  [/Antonov AN-26/i, "Antonov An-26"],
  [/Antonov AN-24/i, "Antonov An-24"],
  [/Antonov AN-12/i, "Antonov An-12"],
  [/JU-52/i, "Junkers Ju-52"],
  [/Tupolev TU-134/i, "Tupolev Tu-134"],
  [/Boeing 727/i, "Boeing 727"],
  [/Boeing 737/i, "Boeing 737"],
  [/Boeing 707/i, "Boeing 707"],
  [/Convair (CV-?)?(240|340|440|580)/i, "Convair 240 à 580"],
  [/Lockheed.*(18|Lodestar)/i, "Lockheed 18 Lodestar"],
  [/Cessna 208/i, "Cessna 208 Caravan"],
  [/PA-31/i, "Piper PA-31"],
  [/Islander|BN-2/i, "Britten-Norman Islander"],
];

function familleAvion(type) {
  const famille = FAMILLES_AVIONS.find(([motif]) => motif.test(type));
  return famille ? famille[1] : type;
}

// ---- Les modèles qui reviennent le plus ----
export default function avions(donnees) {
  const types = donnees.filter((l) => l.Type).map((l) => familleAvion(String(l.Type)));
  const lignes = top10(compter(types));
  const premier = lignes[lignes.length - 1];

  return {
    data: barresHorizontales(lignes, "crashs"),
    layout: {
      ...baseLayout,
      title: { text: "Les 10 familles d'avions les plus présentes" },
      margin: { l: 170, r: 20, t: 60, b: 45 },
      showlegend: false,
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: GRILLE },
      yaxis: { automargin: true },
    },
    texte: `La famille ${premier[0]} regroupe ${nombre(premier[1])} crashs, loin devant les autres. Elle a volé en très grand nombre pendant des décennies : ce classement mesure sa présence dans le fichier, pas sa dangerosité. Les variantes ont été regroupées à la main pour les principaux modèles.`,
  };
}
