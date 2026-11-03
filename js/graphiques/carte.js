import { baseLayout, nombre, pourcent } from "./commun.js";

// ---- Carte du nombre de crashs par pays ----
export default function carte(donnees) {
  const pays = donnees.map((ligne) => ligne.Location);

  // Nombre d'accidents par pays (sans les mers/océans et lieux inconnus)
  const parPays = {};
  pays.forEach((p) => {
    if (p === "Ocean / Sea" || p === "Unknown") return;
    parPays[p] = (parPays[p] || 0) + 1;
  });

  // Plotly n'a pas d'échelle log pour les couleurs : on colore avec log10(nombre)
  // et on remet les vraies valeurs dans la légende et l'infobulle
  const nombres = Object.values(parPays);
  const graduations = [1, 10, 100, 1000];

  const data = [
    {
      type: "choropleth",
      locationmode: "country names",
      locations: Object.keys(parPays),
      z: nombres.map((n) => Math.log10(n)),
      customdata: nombres,
      hovertemplate: "%{location}<br>%{customdata} crashs<extra></extra>",
      colorscale: [
        [0, "#e6cbbe"],
        [0.5, "#c9776f"],
        [1, "#4f1114"],
      ],
      marker: { line: { color: "#8f877b", width: 0.5 } },
      zmin: 0,
      colorbar: {
        tickmode: "array",
        tickvals: graduations.map((n) => Math.log10(n)),
        ticktext: graduations,
        // légende horizontale sous la carte pour libérer la largeur
        orientation: "h",
        y: 0,
        yanchor: "top",
        thickness: 12,
        len: 0.9,
      },
    },
  ];

  const layout = {
    ...baseLayout,
    title: { text: "Nombre de crashs aériens par pays (1908-2009)" },
    margin: { l: 0, r: 0, t: 60, b: 50 }, // marges réduites (b : place pour la légende)
    geo: {
      bgcolor: "rgba(0,0,0,0)",
      showframe: false,
      showcoastlines: false,
      projection: { type: "natural earth" }, // plus large que mercator : remplit la largeur
      lataxis: { range: [-58, 84] }, // coupe l'Antarctique
      showland: true,
      landcolor: "#ebe5d8", // pays sans aucun crash
      showocean: false,
      showcountries: true,
      countrycolor: "#8f877b", // frontières de tous les pays
    },
  };

  const usa = parPays["United States"];
  return {
    data,
    layout,
    texte: `${nombre(usa)} des ${nombre(donnees.length)} crashs du fichier ont eu lieu aux États-Unis, soit ${pourcent(usa, donnees.length)} %. Le fichier compte les crashs et non les vols : ce chiffre ne dit pas que le ciel américain est plus dangereux.`,
  };
}
