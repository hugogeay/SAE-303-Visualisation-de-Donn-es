const divMap = document.getElementById("div1");
const divAnnees = document.getElementById("div2");
const divMorts = document.getElementById("div3");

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

async function main() {
  const donnees = await chargerCSV(
    "data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv",
  );
  // console.log(donnees);
  const pays = donnees.map((ligne) => ligne.Location);
  // console.log(pays);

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

  var data = [
    {
      type: "choropleth",
      locationmode: "country names",
      locations: Object.keys(parPays),
      z: nombres.map((n) => Math.log10(n)),
      customdata: nombres,
      hovertemplate: "%{location}<br>%{customdata} crashs<extra></extra>",
      colorscale: "YlOrRd",
      reversescale: true, // jaune = peu de crashs, rouge = beaucoup
      marker: {
        line: {
          color: "rgb(180,180,180)",
          width: 0.5,
        },
      },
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

  var layout = {
    title: { text: "Nombre de crashs aériens par pays (1908-2009)" },
    // taille de la case de la grille (sinon Plotly calcule une hauteur de ~48px)
    width: divMap.clientWidth,
    height: divMap.clientHeight,
    paper_bgcolor: "rgb(255, 255, 255)", // fond transparent autour de la carte
    margin: { l: 0, r: 0, t: 80, b: 50 }, // marges réduites (b : place pour la légende)
    geo: {
      showframe: false,
      showcoastlines: false,
      projection: { type: "mercator" },
      lataxis: { range: [-58, 84] }, // coupe l'Antarctique
      bgcolor: "rgb(255, 255, 255)", // fond de la carte (ici transparent)
      showland: true,
      landcolor: "#e5e5e5", // pays sans aucun crash
      showocean: true,
      oceancolor: "#dbe9f4", // mers et océans
      showcountries: true,
      countrycolor: "#999", // frontières de tous les pays
    },
  };

  Plotly.newPlot(divMap, data, layout);

  // ---- Évolution du nombre de crashs par an ----
  // Date est au format MM/JJ/AAAA : l'année = les 4 derniers caractères
  const parAn = {};
  const mortsParAn = {}; // morts à bord (Fatalities) + morts au sol (Ground)
  const mortsABordParAn = {};
  const mortsAuSolParAn = {};
  donnees.forEach((ligne) => {
    const annee = Number(String(ligne.Date).slice(-4));
    parAn[annee] = (parAn[annee] || 0) + 1;
    const aBord = Number(ligne.Fatalities) || 0;
    const auSol = Number(ligne.Ground) || 0;
    mortsABordParAn[annee] = (mortsABordParAn[annee] || 0) + aBord;
    mortsAuSolParAn[annee] = (mortsAuSolParAn[annee] || 0) + auSol;
    mortsParAn[annee] = (mortsParAn[annee] || 0) + aBord + auSol;
  });

  // toutes les années de la première à 2008 (0 si aucun crash cette année-là)
  // 2009 est exclue : le fichier s'arrête en juin 2009, l'année est incomplète
  const anneesConnues = Object.keys(parAn).map(Number);
  const derniereAnnee = 2008;
  const annees = [];
  for (let a = Math.min(...anneesConnues); a <= derniereAnnee; a++) {
    annees.push(a);
  }

  var dataAnnees = [
    {
      type: "scatter",
      mode: "lines",
      x: annees,
      y: annees.map((a) => parAn[a] || 0),
      line: { color: "rgb(189, 0, 38)", width: 2 }, // rouge de la palette YlOrRd
      fill: "tozeroy",
      fillcolor: "rgba(253, 141, 60, 0.2)", // orange clair de la palette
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
      line: { color: "rgb(60, 60, 60)", width: 1.5 },
      name: "Morts",
      hovertemplate: "%{x} : %{y} morts<extra></extra>",
    },
  ];

  var layoutAnnees = {
    title: { text: "Évolution des crashs aériens et des morts par an" },
    width: divAnnees.clientWidth,
    height: divAnnees.clientHeight,
    paper_bgcolor: "rgb(255, 255, 255)",
    plot_bgcolor: "rgb(255, 255, 255)",
    margin: { l: 50, r: 55, t: 60, b: 40 },
    showlegend: true,
    legend: { orientation: "h", x: 0, y: 1.02, yanchor: "bottom" }, // au-dessus du graphique
    xaxis: { title: { text: "Année" }, showgrid: false },
    yaxis: {
      title: { text: "Nombre de crashs", font: { color: "rgb(189, 0, 38)" } },
      gridcolor: "#eee",
      rangemode: "tozero",
    },
    yaxis2: {
      title: { text: "Nombre de morts", font: { color: "rgb(60, 60, 60)" } },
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
        arrowcolor: "rgb(60, 60, 60)",
        ax: -60, // décalage du texte vers la gauche (en px)
        ay: 5,
        font: { size: 10, color: "rgb(60, 60, 60)" },
        bgcolor: "rgba(255, 255, 255, 0.8)",
      },
    ],
  };

  Plotly.newPlot(divAnnees, dataAnnees, layoutAnnees);

  // ---- Nombre de morts par an : à bord / au sol empilés sur la même barre ----
  var dataMorts = [
    {
      type: "bar",
      x: annees,
      y: annees.map((a) => mortsABordParAn[a] || 0),
      name: "Morts à bord",
      marker: { color: "rgb(253, 141, 60)" }, // orange de la palette YlOrRd
      hovertemplate: "%{x} : %{y} morts à bord<extra></extra>",
    },
    {
      type: "bar",
      x: annees,
      y: annees.map((a) => mortsAuSolParAn[a] || 0),
      name: "Morts au sol",
      marker: { color: "rgb(128, 0, 38)" }, // rouge foncé de la palette
      hovertemplate: "%{x} : %{y} morts au sol<extra></extra>",
    },
  ];

  var layoutMorts = {
    title: { text: "Nombre de morts par an" },
    width: divMorts.clientWidth,
    height: divMorts.clientHeight,
    paper_bgcolor: "rgb(255, 255, 255)",
    plot_bgcolor: "rgb(255, 255, 255)",
    margin: { l: 50, r: 20, t: 60, b: 40 },
    barmode: "stack", // les deux valeurs d'une année sont empilées sur une seule barre
    bargap: 0.1,
    showlegend: true,
    legend: { orientation: "h", x: 0, y: 1.02, yanchor: "bottom" },
    xaxis: { title: { text: "Année" }, showgrid: false },
    yaxis: { title: { text: "Nombre de morts" }, gridcolor: "#eee" },
  };

  Plotly.newPlot(divMorts, dataMorts, layoutMorts);
}

main();
