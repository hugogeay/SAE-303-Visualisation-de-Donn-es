<!-- - Graphique représentant le nombre de crash par ans  (évolution) -->
<!-- - Graphique représentant le nombre de mort par ans (évolution) -->
<!-- - Carte du nombre de crashs par pays -->
<!-- - Morts à bord / morts au sol par an (barres empilées) -->

# Morts et survivants (Aboard, Fatalities, Ground)

- Part de mort et de survivants (donut, Aboard et Fatalities)
- Part de morts et de survivants par décennie (barres empilées à 100 %)
- Taux de survie par an (courbe)
- Crashs sans aucun survivant / avec survivants (donut, et évolution par décennie)
- Taille de l'avion et survie : personnes à bord vs morts, un point par crash (nuage de points)
- Répartition du nombre de morts par crash (histogramme)
- Nombre moyen de morts par crash, par an (courbe)
- Les 10 crashs les plus meurtriers (barres horizontales)

# Avions (Type)

- Les modèles qui se crashent le plus (barres horizontales, top 10)
- Les modèles les plus meurtriers en nombre de morts (barres horizontales, top 10)
- Les constructeurs qui reviennent le plus : Douglas, Boeing, Lockheed... (barres ou treemap)
- Évolution des constructeurs par décennie (aires empilées)
- Période d'activité des modèles principaux : premier et dernier crash (frise)

# Opérateurs (Operator)

- Les opérateurs avec le plus de crashs (barres horizontales, top 10)
- Les opérateurs avec le plus de morts (barres horizontales, top 10)
- Vols militaires / vols civils (donut)
- Vols militaires / civils par décennie (barres empilées) : pics autour des guerres ?
- Évolution de Aeroflot, U.S. Air Force, Air France... par décennie (courbes)

# Temps (Date, Time)

- Crashs par mois (barres ou graphique radial)
- Crashs par jour de la semaine (barres)
- Crashs par heure de la journée (histogramme ou horloge radiale)
- Calendrier mois x année ou mois x décennie (heatmap)
- Crashs et morts par décennie (barres)

# Lieux (Location)

- Les pays avec le plus de crashs (barres horizontales, top 10)
- Les pays avec le plus de morts (barres horizontales, top 10, ou carte)
- Morts moyens par crash selon le pays (carte)
- Évolution des crashs par pays principaux, par décennie (courbes ou heatmap)
- Carte animée des crashs par décennie (curseur sur la carte)
- Crashs en mer / sur terre (donut, à partir de "Ocean / Sea")

# Vols (Route)

- Types de vols : ligne, entraînement, test, tourisme (donut)
- Les routes les plus touchées (barres horizontales, à nettoyer)

# Causes (Summary, recherche de mots-clés)

- Causes citées dans les résumés : météo, moteur, feu, pilote, carburant... (barres horizontales)
- Évolution des causes par décennie (aires empilées ou heatmap)
- Phase du vol citée : décollage / approche (barres)
- Actes volontaires : abattu, bombe, détournement, par décennie (barres empilées)
- Mots les plus fréquents dans les résumés (nuage de mots)

# Limites à garder en tête

- Time est rempli à 58 % seulement, avec quelques formats à nettoyer (c:17:00, 12'20) : le préciser sur le graphique des heures
- Route est remplie à 68 %, avec beaucoup de routes uniques : les types de vols seront partiels
- Type a 2447 valeurs, avec des variantes du même avion (Douglas C-47 et C-47A) : regrouper avant de comparer
- Operator mélange les variantes de noms, à vérifier pour les tops
- Summary : les mots-clés donnent une tendance, pas une vraie cause (un résumé peut citer "fire" ou "pilot" sans que ce soit la cause), et 7 % des résumés sont vides
- Le fichier compte les crashs, pas le nombre de vols : on ne peut pas calculer de taux d'accident, donc pas dire qu'un modèle ou un pays est "plus dangereux"
- 2009 s'arrête en juin : l'exclure des évolutions par an
- Location a déjà perdu les villes (seul le pays reste), et il n'y a pas de coordonnées : pas de carte point par point
</content>
