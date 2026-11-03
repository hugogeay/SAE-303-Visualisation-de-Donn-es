// carte.js : choroplèthe du nombre d'accidents par pays (#plot-carte).
// Plotly n'a pas d'échelle log pour les couleurs : on colore avec log10(nombre)
// et on remet les vraies valeurs dans la légende et l'infobulle.

const GRADUATIONS = [1, 10, 100, 1000];
const ETAPES = 24; // la carte est lourde à redessiner : on limite le nombre d'étapes

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Dessine la carte. `depart` : 1 = état final, 0 = état initial avant animation.
// Renvoie un contrôleur { appliquer(p) } : p de 0 à 1 (temps linéaire) fixe l'état de l'animation.
export async function dessinerCarte(conteneur, donnees, theme, { depart = 1 } = {}) {
  const t = theme;
  const nombres = donnees.crashsParPays;
  const zFinal = nombres.map((n) => Math.log10(n));
  const zMax = Math.max(...zFinal);
  // les couleurs montent ensemble vers leur valeur finale
  const zPour = (p) => {
    const e = easeOutCubic(p);
    return zFinal.map((z) => z * e);
  };

  const trace = {
    type: 'choropleth',
    locationmode: 'country names',
    locations: donnees.pays,
    z: zPour(depart),
    customdata: nombres,
    hovertemplate: '%{location}<br>%{customdata:,} accidents<extra></extra>',
    colorscale: t.sequentialScale,
    zauto: false,
    zmin: 0,
    zmax: zMax,
    marker: { line: { color: t.colors.paper, width: 0.5 } },
    colorbar: {
      tickmode: 'array',
      tickvals: GRADUATIONS.map((n) => Math.log10(n)),
      ticktext: GRADUATIONS.map((n) => n.toLocaleString('fr-FR')),
      tickfont: t.axis.tickfont,
      ticks: 'outside',
      ticklen: 4,
      tickcolor: t.colors.rule,
      title: {
        text: 'Accidents par pays (échelle log)',
        side: 'top',
        font: { family: t.fonts.mono, size: 11, color: t.colors.inkMuted },
      },
      // légende horizontale sous la carte pour libérer la largeur
      orientation: 'h',
      x: 0.5,
      xanchor: 'center',
      y: 0,
      yanchor: 'top',
      thickness: 10,
      len: 0.6,
      outlinewidth: 0,
    },
  };

  const layout = {
    ...t.layoutBase,
    margin: { t: 0, r: 0, b: 8, l: 0, pad: 0 },
    geo: {
      bgcolor: 'rgba(0,0,0,0)', // le papier de la page sert d'océan
      showframe: false,
      showcoastlines: false,
      showocean: false,
      showlakes: false,
      showland: true,
      landcolor: t.colors.paper, // pays sans aucun accident : papier cerné, distinct du premier palier
      showcountries: true,
      countrycolor: t.colors.rule,
      countrywidth: 0.5,
      projection: { type: 'natural earth' },
      lataxis: { range: [-57, 84] }, // coupe l'Antarctique
      lonaxis: { range: [-169, 191] },
    },
  };

  await Plotly.newPlot(conteneur, [trace], layout, t.config);

  let derniere = depart;
  return {
    duree: 1800,
    appliquer(p) {
      // quantifié à ETAPES paliers pour ne pas redessiner la carte à chaque image
      const q = p >= 1 ? 1 : Math.round(p * ETAPES) / ETAPES;
      if (q === derniere) return;
      derniere = q;
      Plotly.restyle(conteneur, { z: [zPour(q)] });
    },
  };
}
