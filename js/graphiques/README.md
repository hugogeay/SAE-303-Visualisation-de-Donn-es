# Graphiques

Un graphique = un fichier. Chacun reçoit les lignes du CSV et rend `{ data, layout, texte }` :
les données Plotly, la mise en page et le texte d'analyse.

- `index.js` : la liste des graphiques et les fonctions pour les afficher
- `commun.js` : couleurs, style Plotly et petits outils (`compter`, `top10`, `barresHorizontales`...)
- `donnees.js` : lecture du CSV et calculs partagés (`parAnnee`)

## Ajouter un graphique

1. Créer `js/graphiques/mon-graphique.js` :

   ```js
   import { baseLayout } from "./commun.js";

   export default function monGraphique(donnees) {
     return {
       data: [{ type: "bar", x: [], y: [] }],
       layout: { ...baseLayout, title: { text: "Mon titre" } },
       texte: "Ce que le graphique montre.",
     };
   }
   ```

2. L'ajouter dans `GRAPHIQUES`, dans `index.js`, avec un import.

## L'afficher

Dans une page, en donnant son nom et le bloc qui doit le contenir (ce bloc a besoin d'une hauteur) :

```js
import { afficherGraphique } from "./graphiques/index.js";

const texte = await afficherGraphique(document.getElementById("mon-bloc"), "carte");
```

La page doit charger PapaParse et Plotly avant ce script, comme `index.html`.

Pour le mettre dans un dossier du tiroir, renseigner son nom dans `js/dossiers.js`.
