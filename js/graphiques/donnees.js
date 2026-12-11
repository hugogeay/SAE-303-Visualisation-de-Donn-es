// Lecture du fichier de crashs et calculs utilisés par plusieurs graphiques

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

// Le fichier n'est chargé qu'une fois, quel que soit le nombre de graphiques
let donneesEnCache = null;
export function chargerDonnees() {
  donneesEnCache ??= chargerCSV(
    "data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv",
  );
  return donneesEnCache;
}

// Crashs et morts par année : toutes les années de la première à 2008
export function parAnnee(donnees) {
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
