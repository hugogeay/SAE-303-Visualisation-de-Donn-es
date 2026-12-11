// Le point d'entrée des graphiques : une page n'a besoin d'importer que ce fichier
import { chargerDonnees } from "./donnees.js";
import avions from "./avions.js";
import carte from "./carte.js";
import causes from "./causes.js";
import evolution from "./evolution.js";
import morts from "./morts.js";
import operateurs from "./operateurs.js";
import vols from "./vols.js";

// les graphiques suivent la taille de leur bloc quand la fenêtre change
const config = {
  responsive: true,
  displayModeBar: false,
};

// Un nouveau graphique s'ajoute ici, sous le nom que les pages utiliseront
const GRAPHIQUES = {
  avions,
  carte,
  causes,
  evolution,
  morts,
  operateurs,
  vols,
};

// Calcule le graphique et son texte d'analyse, sans rien afficher
export async function preparerGraphique(nom) {
  return GRAPHIQUES[nom](await chargerDonnees());
}

export function dessinerGraphique(bloc, { data, layout }) {
  return Plotly.newPlot(bloc, data, layout, config);
}

export function viderGraphique(bloc) {
  Plotly.purge(bloc);
}

// Le plus simple pour une page : tout faire d'un coup, et récupérer le texte d'analyse
export async function afficherGraphique(bloc, nom) {
  const contenu = await preparerGraphique(nom);
  await dessinerGraphique(bloc, contenu);
  return contenu.texte;
}
