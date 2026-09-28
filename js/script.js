const divMap = document.getElementById("div1");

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
}

main();
