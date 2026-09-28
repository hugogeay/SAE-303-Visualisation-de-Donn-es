// data.js : chargement du CSV (PapaParse) et agrégations, calculées une seule fois.
// PapaParse est un script classique chargé avant les modules : on l'utilise via le global `Papa`.

export const CHEMIN_CSV = 'data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv';

// Les courbes et les barres s'arrêtent en 2008 : le fichier s'arrête en juin 2009, l'année est incomplète
export const DERNIERE_ANNEE_GRAPHIQUES = 2008;

// Lieux exclus de la carte (pas de pays)
const HORS_CARTE = new Set(['Ocean / Sea', 'Unknown']);

// Papa.parse avec téléchargement, enveloppé dans une Promise
function lireCSV(chemin) {
  return new Promise((resolve, reject) => {
    if (typeof Papa === 'undefined') {
      reject(new Error('PapaParse indisponible'));
      return;
    }
    Papa.parse(chemin, {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data),
      error: (err) => reject(err instanceof Error ? err : new Error(String(err))),
    });
  });
}

// Calcule toutes les agrégations à partir des lignes du CSV
export function agreger(lignes) {
  const parPays = {};
  const crashsParAnObj = {};
  const mortsABordObj = {};
  const mortsAuSolObj = {};
  let mortsABord = 0;
  let mortsSol = 0;

  lignes.forEach((ligne) => {
    // Nombre d'accidents par pays (sans les mers/océans et lieux inconnus)
    const lieu = ligne.Location;
    if (lieu && !HORS_CARTE.has(lieu)) parPays[lieu] = (parPays[lieu] || 0) + 1;

    // Date au format MM/JJ/AAAA : l'année = les 4 derniers caractères
    const annee = Number(String(ligne.Date).slice(-4));
    const aBord = Number(ligne.Fatalities) || 0;
    const auSol = Number(ligne.Ground) || 0;
    mortsABord += aBord;
    mortsSol += auSol;
    if (!Number.isFinite(annee)) return;
    crashsParAnObj[annee] = (crashsParAnObj[annee] || 0) + 1;
    mortsABordObj[annee] = (mortsABordObj[annee] || 0) + aBord;
    mortsAuSolObj[annee] = (mortsAuSolObj[annee] || 0) + auSol;
  });

  // Toutes les années de la première à 2008 (0 si aucun accident cette année-là)
  const anneesConnues = Object.keys(crashsParAnObj).map(Number);
  const premiereAnnee = Math.min(...anneesConnues);
  const derniereAnnee = Math.max(...anneesConnues);
  const annees = [];
  for (let a = premiereAnnee; a <= DERNIERE_ANNEE_GRAPHIQUES; a++) annees.push(a);

  const crashsParAn = annees.map((a) => crashsParAnObj[a] || 0);
  const mortsABordParAn = annees.map((a) => mortsABordObj[a] || 0);
  const mortsAuSolParAn = annees.map((a) => mortsAuSolObj[a] || 0);
  // morts = à bord (Fatalities) + au sol (Ground)
  const mortsParAn = annees.map((_, i) => mortsABordParAn[i] + mortsAuSolParAn[i]);

  // Année record (sur la période tracée)
  let iPic = 0;
  crashsParAn.forEach((n, i) => {
    if (n > crashsParAn[iPic]) iPic = i;
  });

  const paysListe = Object.keys(parPays);

  return {
    lignes: lignes.length,
    // carte
    pays: paysListe,
    crashsParPays: paysListe.map((p) => parPays[p]),
    // chronologie (tableaux alignés sur `annees`, 1908 à 2008)
    annees,
    crashsParAn,
    mortsABordParAn,
    mortsAuSolParAn,
    mortsParAn,
    // compteurs du contrat : tout le fichier, 2009 comprise
    compteurs: {
      crashs: lignes.length,
      morts: mortsABord + mortsSol,
      mortsSol,
      pays: paysListe.length,
      premiereAnnee,
      derniereAnnee,
      picAnnee: annees[iPic],
      picCrashs: crashsParAn[iPic],
    },
  };
}

// Charge le CSV puis renvoie les agrégations
export async function chargerDonnees(chemin = CHEMIN_CSV) {
  const lignes = await lireCSV(chemin);
  if (!lignes || lignes.length === 0) throw new Error('Fichier CSV vide');
  return agreger(lignes);
}
