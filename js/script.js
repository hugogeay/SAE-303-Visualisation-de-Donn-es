// les graphiques suivent la taille de leur bloc quand la fenêtre change
const config = { responsive: true };

const ENCRE = "#1d1b18";
const ROUGE = "#a3262a";

// Fond transparent : le graphique est posé sur la feuille du dossier
const baseLayout = {
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "rgba(0,0,0,0)",
  font: { family: "IBM Plex Mono, monospace", color: ENCRE, size: 12 },
};

function chargerCSV(chemin) {
  return new Promise((resolve, reject) => {
    Papa.parse(chemin, {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data),
      error: reject,
    });
  });
}

// Le fichier n'est chargé qu'une fois, au premier dossier ouvert
let donneesEnCache = null;
function chargerDonnees() {
  donneesEnCache ??= chargerCSV(
    "data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv",
  );
  return donneesEnCache;
}

function pourcent(part, total) {
  return Math.round((part / total) * 100);
}

function nombre(n) {
  return n.toLocaleString("fr-FR");
}

function compter(valeurs) {
  const compte = {};
  valeurs.forEach((v) => {
    compte[v] = (compte[v] || 0) + 1;
  });
  return compte;
}

// Les 10 plus grandes valeurs, à l'envers : Plotly dessine les barres de bas en haut
function top10(compte) {
  return Object.entries(compte)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .reverse();
}

function barresHorizontales(lignes, etiquette) {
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

// ---- Carte du nombre de crashs par pays ----
function carte(donnees) {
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

// Crashs et morts par année : toutes les années de la première à 2008
function parAnnee(donnees) {
  const parAn = {};
  const mortsParAn = {}; // morts à bord (Fatalities) + morts au sol (Ground)
  const mortsABordParAn = {};
  const mortsAuSolParAn = {};
  // Date est au format MM/JJ/AAAA : l'année = les 4 derniers caractères
  donnees.forEach((ligne) => {
    const annee = Number(String(ligne.Date).slice(-4));
    parAn[annee] = (parAn[annee] || 0) + 1;
    const aBord = Number(ligne.Fatalities) || 0;
    const auSol = Number(ligne.Ground) || 0;
    mortsABordParAn[annee] = (mortsABordParAn[annee] || 0) + aBord;
    mortsAuSolParAn[annee] = (mortsAuSolParAn[annee] || 0) + auSol;
    mortsParAn[annee] = (mortsParAn[annee] || 0) + aBord + auSol;
  });

  // 2009 est exclue : le fichier s'arrête en juin 2009, l'année est incomplète
  const anneesConnues = Object.keys(parAn).map(Number);
  const derniereAnnee = 2008;
  const annees = [];
  for (let a = Math.min(...anneesConnues); a <= derniereAnnee; a++) {
    annees.push(a);
  }
  return { parAn, mortsParAn, mortsABordParAn, mortsAuSolParAn, annees };
}

// ---- Évolution du nombre de crashs par an ----
function temps(donnees) {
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
      gridcolor: "#c9c0b0",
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

  const pic = annees.reduce((a, b) =>
    (parAn[b] || 0) > (parAn[a] || 0) ? b : a,
  );
  return {
    data,
    layout,
    texte: `Le nombre de crashs atteint son maximum en ${pic}, avec ${parAn[pic]} accidents. L'année 2009 est écartée car le fichier s'arrête en juin. Ces chiffres ne tiennent pas compte du nombre de vols, qui a beaucoup augmenté sur la période.`,
  };
}

// ---- Nombre de morts par an : à bord / au sol empilés sur la même barre ----
function morts(donnees) {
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
    yaxis: { title: { text: "Nombre de morts" }, gridcolor: "#c9c0b0" },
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
function avions(donnees) {
  const types = donnees
    .filter((l) => l.Type)
    .map((l) => familleAvion(String(l.Type)));
  const lignes = top10(compter(types));
  const premier = lignes[lignes.length - 1];

  return {
    data: barresHorizontales(lignes, "crashs"),
    layout: {
      ...baseLayout,
      title: { text: "Les 10 familles d'avions les plus présentes" },
      margin: { l: 170, r: 20, t: 60, b: 45 },
      showlegend: false,
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: "#c9c0b0" },
      yaxis: { automargin: true },
    },
    texte: `La famille ${premier[0]} regroupe ${nombre(premier[1])} crashs, loin devant les autres. Elle a volé en très grand nombre pendant des décennies : ce classement mesure sa présence dans le fichier, pas sa dangerosité. Les variantes ont été regroupées à la main pour les principaux modèles.`,
  };
}

// ---- Les opérateurs avec le plus de crashs ----
function operateurs(donnees) {
  // "Air Taxi" et "Private" désignent une activité, pas un opérateur précis
  const noms = donnees
    .filter(
      (l) =>
        l.Operator && l.Operator !== "Air Taxi" && l.Operator !== "Private",
    )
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
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: "#c9c0b0" },
      yaxis: { automargin: true },
    },
    texte: `${premier[0]} (${premier[1]}) et ${second[0]} (${second[1]}) se détachent nettement, devant ${troisieme[0]} (${troisieme[1]}). Ce sont aussi de très grandes flottes actives sur une longue période. Les variantes de noms du fichier n'ont pas été fusionnées.`,
  };
}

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
function vols(donnees) {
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
      xaxis: { title: { text: "Nombre de crashs" }, gridcolor: "#c9c0b0" },
      yaxis: { automargin: true },
    },
    texte: `${pourcent(trajets, routes.length)} % des crashs renseignés concernent un trajet d'un point à un autre. Attention : la route n'est connue que pour ${pourcent(routes.length, donnees.length)} % des crashs, le graphique ne porte donc que sur cette partie du fichier.`,
  };
}

const MOTS_CAUSES = [
  [
    "Météo",
    /\b(weather|fog|storm|thunderstorms?|turbulence|icing|snow|winds?)\b/i,
  ],
  ["Pilote ou équipage", /\b(pilots?|crew)\b/i],
  ["Moteur", /\bengines?\b/i],
  ["Relief", /\b(mountains?|mountainside|hill|terrain)\b/i],
  ["Feu", /\bfire\b/i],
  ["Carburant", /\bfuel\b/i],
  ["Acte volontaire", /\b(shot down|bomb|hijack\w*)\b/i],
];

// ---- Mots-clés cités dans les résumés (une tendance, pas une vraie cause) ----
function causes(donnees) {
  const resumes = donnees
    .filter((l) => l.Summary)
    .map((l) => String(l.Summary));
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
      xaxis: { title: { text: "Nombre de résumés" }, gridcolor: "#c9c0b0" },
      yaxis: { automargin: true },
    },
    texte: `« ${premier[0]} » apparaît dans ${pourcent(premier[1], resumes.length)} % des résumés et « ${second[0]} » dans ${pourcent(second[1], resumes.length)} %. C'est une tendance et non une enquête : un résumé peut citer le mot sans que ce soit la cause, et un même résumé peut compter plusieurs fois.`,
  };
}

// Dans l'ordre du tiroir, du plus proche de la façade au plus éloigné
export const DOSSIERS = [
  {
    id: "morts",
    nom: "Morts et survivants",
    titre: "Les victimes se trouvent presque toutes à bord",
    graphique: morts,
  },
  {
    id: "avions",
    nom: "Avions",
    titre: "Une famille d'avions se détache",
    graphique: avions,
  },
  {
    id: "operateurs",
    nom: "Opérateurs",
    titre: "Deux très grandes flottes en tête",
    graphique: operateurs,
  },
  {
    id: "temps",
    nom: "Temps",
    titre: "Un pic en 1972, puis un lent reflux",
    graphique: temps,
  },
  {
    id: "lieux",
    nom: "Lieux",
    titre: "Les États-Unis concentrent plus d'un accident sur quatre",
    graphique: carte,
  },
  {
    id: "vols",
    nom: "Vols",
    titre: "Des trajets, bien plus que des vols d'essai",
    graphique: vols,
  },
  {
    id: "causes",
    nom: "Causes",
    titre: "Ce que disent les résumés d'accidents",
    graphique: causes,
  },
];

// Calcule le graphique et le texte du dossier, sans rien afficher
export async function preparerDossier(dossier) {
  return dossier.graphique(await chargerDonnees());
}

export function dessinerGraphique(bloc, { data, layout }) {
  return Plotly.newPlot(bloc, data, layout, config);
}

export function viderGraphique(bloc) {
  Plotly.purge(bloc);
}
