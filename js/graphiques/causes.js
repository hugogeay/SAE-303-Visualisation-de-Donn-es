import { barresHorizontales, baseLayout, GRILLE, pourcent } from "./commun.js";

const MOTS_CAUSES = [
  ["Météo", /\b(weather|fog|storm|thunderstorms?|turbulence|icing|snow|winds?)\b/i],
  ["Pilote ou équipage", /\b(pilots?|crew)\b/i],
  ["Moteur", /\bengines?\b/i],
  ["Relief", /\b(mountains?|mountainside|hill|terrain)\b/i],
  ["Feu", /\bfire\b/i],
  ["Carburant", /\bfuel\b/i],
  ["Acte volontaire", /\b(shot down|bomb|hijack\w*)\b/i],
];

// ---- Mots-clés cités dans les résumés (une tendance, pas une vraie cause) ----
export default function causes(donnees) {
  const resumes = donnees.filter((l) => l.Summary).map((l) => String(l.Summary));
  const lignes = MOTS_CAUSES.map(([nom, motif]) => [
    nom,
    resumes.filter((r) => motif.test(r)).length,
  ]).sort((a, b) => a[1] - b[1]);
  const premier = lignes[lignes.length - 1];
  const second = lignes[lignes.length - 2];

  return {
    data: barresHorizontales(lignes, "résumés"),
    layout: {
      ...baseLayout,
      title: { text: "Mots-clés cités dans les résumés d'accidents" },
      margin: { l: 130, r: 20, t: 60, b: 45 },
      showlegend: false,
      xaxis: { title: { text: "Nombre de résumés" }, gridcolor: GRILLE },
      yaxis: { automargin: true },
    },
    texte: `« ${premier[0]} » apparaît dans ${pourcent(premier[1], resumes.length)} % des résumés et « ${second[0]} » dans ${pourcent(second[1], resumes.length)} %. C'est une tendance et non une enquête : un résumé peut citer le mot sans que ce soit la cause, et un même résumé peut compter plusieurs fois.`,
  };
}
