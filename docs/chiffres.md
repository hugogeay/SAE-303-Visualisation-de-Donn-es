# Chiffres vérifiés

Source unique : `data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv` (5 268 lignes, une ligne = un accident).
Calculs faits avec Python 3 (module `csv` uniquement), selon les mêmes règles que les graphiques :

- morts = `Fatalities` (à bord) + `Ground` (au sol) ; une case vide compte pour 0 (comme `Number(x) || 0` en JS) ;
- la carte exclut `Ocean / Sea` et `Unknown` ;
- les courbes et les barres vont de 1908 à 2008 : 2009 est incomplète (dernier accident le 8 juin 2009) ;
- les totaux du hero (crashs, morts, morts au sol) portent sur **tout le fichier, 2009 comprise**.

Tout chiffre cité dans `docs/recit.md` figure dans ce fichier.

## Synthèse

### Totaux (fichier complet, 1908 à juin 2009)

| Indicateur | Valeur | Clé `data-count` |
|---|---|---|
| Accidents | 5 268 | `crashs` |
| Morts à bord + au sol | 111 169 | `morts` |
| Morts à bord | 105 479 | |
| Morts au sol | 5 690 | `mortsSol` |
| Personnes à bord | 144 551 | |
| Survivants à bord | 39 193, soit 27,1 % des personnes à bord | |
| Part des morts au sol dans le total | 5,1 % | |
| Morts par accident, en moyenne | 21,1 | |
| Accidents sans aucun survivant (Fatalities = Aboard > 0) | 3 512, soit 66,7 % | |
| Accidents sans aucun mort (bord + sol = 0) | 49 | |
| Accidents avec au moins 1 mort au sol | 218 | |
| Première année | 1908 (17 septembre 1908) | `premiereAnnee` |
| Dernière année du fichier | 2009 (8 juin 2009, 24 accidents en 2009) | `derniereAnnee` |
| Accidents militaires (opérateur « Military … ») | 764, soit 14,5 % | |

### Carte (01 Où)

| Indicateur | Valeur |
|---|---|
| Pays et territoires distincts sur la carte | 191 (`pays`) |
| Lignes placées sur la carte | 5 157 |
| Lignes « Ocean / Sea » (exclues) | 87 |
| Lignes « Unknown » (exclues) | 24 |
| Total exclu de la carte | 111 |
| Pays avec un seul accident | 27 |
| Pays avec au moins 100 accidents | 8 (États-Unis, Russie, Brésil, Canada, Colombie, Royaume-Uni, France, Inde) |
| Part des États-Unis dans les 5 268 accidents | 27,0 % (27,5 % des lignes de la carte) |
| Rapport États-Unis / Russie | 5,8 |
| Part des États-Unis dans les morts (bord + sol) | 17,2 % (19 157 morts) |

Top 10 des pays par nombre d'accidents :

| Rang | Pays | Accidents |
|---|---|---|
| 1 | États-Unis | 1 420 |
| 2 | Russie (ex-URSS incluse) | 243 |
| 3 | Brésil | 191 |
| 4 | Canada | 166 |
| 5 | Colombie | 150 |
| 6 | Royaume-Uni | 136 |
| 7 | France | 134 |
| 8 | Inde | 101 |
| 9 | Allemagne | 92 |
| 9 | Indonésie | 92 |

Top 5 des pays par nombre de morts (bord + sol) : États-Unis 19 157, Russie 9 757, Brésil 3 307, Colombie 3 036, Inde 2 879.

### Chronologie (02 Quand, 1908 à 2008)

| Indicateur | Valeur |
|---|---|
| Pic d'accidents | 1972, 104 accidents (`picAnnee`, `picCrashs`) |
| Années suivantes du classement | 1968 (96), 1989 (95), 1967 (91), 1973 (89) |
| Pic de morts avec le sol | 2001, 4 289 morts |
| Pic de morts sans le sol (à bord) | 1972, 2 937 morts à bord (2 967 avec les 30 morts au sol) |
| Années suivantes (morts à bord) | 1985 (2 670), 1973 (2 485), 1996 (2 386), 1974 (2 318) |
| Années sans accident | 1909, 1910, 1911, 1914 |
| 2008 | 62 accidents, 880 morts |
| Baisse 1972 à 2008 (accidents) | 40 % |
| Moyenne des morts par an, 2000 à 2008 | 1 527,6 (arrondi 1 528) |

Moyenne d'accidents par décennie :

| Décennie | Années prises | Accidents | Par an | Morts (bord + sol) |
|---|---|---|---|---|
| 1900 | 1908-1909 | 1 | 0,5 | 1 |
| 1910 | 1910-1919 | 27 | 2,7 | 392 |
| 1920 | 1920-1929 | 178 | 17,8 | 639 |
| 1930 | 1930-1939 | 323 | 32,3 | 1 938 |
| 1940 | 1940-1949 | 510 | 51,0 | 8 296 |
| 1950 | 1950-1959 | 596 | 59,6 | 11 237 |
| 1960 | 1960-1969 | 721 | 72,1 | 17 139 |
| 1970 | 1970-1979 | 837 | 83,7 | 21 404 |
| 1980 | 1980-1989 | 717 | 71,7 | 18 318 |
| 1990 | 1990-1999 | 775 | 77,5 | 17 473 |
| 2000 | 2000-2008 (9 ans) | 559 | 62,1 | 13 748 |

Tendance depuis le pic : 83,7 accidents par an dans les années 1970, 71,7 dans les années 1980,
77,5 dans les années 1990, 62,1 de 2000 à 2008 ; 62 accidents en 2008 contre 104 en 1972 (moins 40 %).

### Morts à bord et au sol (03 Qui)

| Indicateur | Valeur |
|---|---|
| 2001 | 70 accidents, 1 398 morts à bord, 2 891 morts au sol, 4 289 au total |
| 2001 sans les morts au sol du 11 septembre | 1 414 morts |
| 11 septembre 2001 (4 lignes) | 265 morts à bord, 2 875 morts au sol |
| Détail des 4 vols | AA 11 : 92 à bord, 2 750 au sol ; AA 77 : 64 à bord, 125 au sol ; UA 175 : 65 à bord, 0 au sol ; UA 93 : 44 à bord, 0 au sol |
| Part du 11 septembre dans tous les morts au sol | 50,5 % |
| Part de l'année 2001 dans tous les morts au sol | 50,8 % |
| Seule année où morts au sol > morts à bord | 2001 |
| Années avec plus de 100 morts au sol | 1943 (120), 1966 (141), 1969 (116), 1976 (143), 1996 (284), 2001 (2 891), 2002 (167) |
| 2000 / 2002 | 76 accidents et 1 452 morts / 75 accidents et 1 604 morts |

Accidents les plus meurtriers (morts à bord + au sol) :

| Date | Opérateur | Lieu (colonne Location) | Morts à bord | Morts au sol |
|---|---|---|---|---|
| 11 septembre 2001 | American Airlines (vol 11) | United States | 92 | 2 750 (total 2 842) |
| 27 mars 1977 | Pan American World Airways / KLM | Spain | 583 (644 à bord) | 0 |
| 12 août 1985 | Japan Air Lines | Japan | 520 (524 à bord) | 0 |
| 12 novembre 1996 | Saudi Arabian Airlines / Kazastan Airlines | India | 349 | 0 |
| 3 mars 1974 | Turkish Airlines (THY) | France | 346 | 0 |

Sans compter le sol, le 5e est remplacé par : 23 juin 1985, Air India, Ireland, 329 morts ; et le 1er devient
le 27 mars 1977 (583 morts à bord).

Accidents avec le plus de morts au sol : 11 septembre 2001, AA 11 (2 750) ; 8 janvier 1996, African Air, RD Congo
(225, Antonov AN-32B tombé sur un marché au décollage de Kinshasa, le résumé précise que les sources varient) ;
11 septembre 2001, AA 77 (125) ; 13 octobre 1976, Lloyd Aéreo Boliviano, Bolivie (113) ; 24 décembre 1966, Flying Tiger Line, Vietnam (107).

Opérateurs les plus représentés : Aeroflot (179), Military - U.S. Air Force (176), Air France (70), Deutsche Lufthansa (65).

## Contrôles qualité

| Contrôle | Résultat |
|---|---|
| Dates invalides (format MM/JJ/AAAA) | 0 |
| `Aboard` vide | 22 lignes |
| `Fatalities` vide | 12 lignes |
| `Ground` vide | 22 lignes |
| `Fatalities` > `Aboard` | 0 ligne |
| `Aboard` = 0 | 2 lignes : 22/09/1981, Military - Turkish Air Force, Turkey (0 à bord, 40 au sol) ; 27/03/1986, Military - French Air Force, Central African Republic (0 à bord, 35 au sol). Probablement équipage non renseigné. |
| 11 septembre 2001 | Les morts au sol des tours sont tous imputés au vol AA 11 (2 750), rien au vol UA 175. Le total du jour reste cohérent. |
| Coquille dans `Operator` | « Kazastan Airlines » (pour Kazakhstan Airlines), laissée telle quelle. |
| Lieux au statut particulier | Antarctica, Kosovo, French West Indies, Curaçao, Réunion, East Timor, etc. sont comptés dans les 191 « pays et territoires » ; certains peuvent ne pas être reconnus par Plotly (`locationmode: "country names"`) et donc ne pas apparaître en couleur. |

## Script

Lancer depuis la racine du projet : `python3 chiffres.py`.

```python
import csv
from collections import Counter, defaultdict

CHEMIN = "data/Airplane_Crashes_and_Fatalities_Since_1908_pays.csv"
EXCLUS_CARTE = {"Ocean / Sea", "Unknown"}

def nombre(v):
    v = (v or "").strip()
    try:
        return float(v)
    except ValueError:
        return None

with open(CHEMIN, newline="", encoding="utf-8") as f:
    lignes = list(csv.DictReader(f))

print("Lignes :", len(lignes))

# Qualité des données
dates_invalides = [l["Date"] for l in lignes if len(l["Date"]) != 10 or not l["Date"][-4:].isdigit()]
print("Dates invalides :", dates_invalides)
for col in ("Aboard", "Fatalities", "Ground"):
    vides = sum(1 for l in lignes if nombre(l[col]) is None)
    print(f"{col} vides ou non numériques :", vides)
sup = [(l["Date"], l["Operator"], l["Aboard"], l["Fatalities"]) for l in lignes
       if nombre(l["Aboard"]) is not None and nombre(l["Fatalities"]) is not None
       and nombre(l["Fatalities"]) > nombre(l["Aboard"])]
print("Fatalities > Aboard :", sup)
zero_aboard = sum(1 for l in lignes if nombre(l["Aboard"]) == 0)
print("Aboard = 0 :", zero_aboard)
sans_mort = sum(1 for l in lignes if (nombre(l["Fatalities"]) or 0) == 0 and (nombre(l["Ground"]) or 0) == 0)
print("Crashs sans aucun mort (à bord + sol = 0) :", sans_mort)
tous_morts = sum(1 for l in lignes if nombre(l["Aboard"]) and nombre(l["Fatalities"]) == nombre(l["Aboard"]))
print("Crashs sans survivant (Fatalities == Aboard > 0) :", tous_morts)

# Totaux (comme script.js : valeur vide = 0)
fat = sum(nombre(l["Fatalities"]) or 0 for l in lignes)
gro = sum(nombre(l["Ground"]) or 0 for l in lignes)
abo = sum(nombre(l["Aboard"]) or 0 for l in lignes)
print("Morts à bord :", int(fat))
print("Morts au sol :", int(gro))
print("Morts total :", int(fat + gro))
print("Personnes à bord :", int(abo))
# Survie : seulement lignes où Aboard et Fatalities sont connus
ab2 = sum(nombre(l["Aboard"]) for l in lignes if nombre(l["Aboard"]) is not None and nombre(l["Fatalities"]) is not None)
fa2 = sum(nombre(l["Fatalities"]) for l in lignes if nombre(l["Aboard"]) is not None and nombre(l["Fatalities"]) is not None)
print(f"Survivants (lignes complètes) : {int(ab2 - fa2)} sur {int(ab2)} soit {100*(ab2-fa2)/ab2:.1f} %")
print(f"Part des morts au sol : {100*gro/(fat+gro):.1f} %")
print(f"Morts moyens par crash (à bord + sol) : {(fat+gro)/len(lignes):.1f}")

# Pays
loc = Counter(l["Location"] for l in lignes)
carte = {k: v for k, v in loc.items() if k not in EXCLUS_CARTE}
print("Pays distincts sur la carte :", len(carte))
print("Ocean / Sea :", loc["Ocean / Sea"], "| Unknown :", loc["Unknown"])
print("Lignes sur la carte :", sum(carte.values()))
top = sorted(carte.items(), key=lambda x: -x[1])
print("Top 10 pays :", top[:10])
print(f"Part des États-Unis (toutes lignes) : {100*loc['United States']/len(lignes):.1f} %")
print(f"Part des États-Unis (lignes carte) : {100*loc['United States']/sum(carte.values()):.1f} %")
print("Pays avec 1 seul crash :", sum(1 for v in carte.values() if v == 1))
print("Pays avec au moins 100 crashs :", [k for k, v in carte.items() if v >= 100])
mpays = defaultdict(float)
for l in lignes:
    mpays[l["Location"]] += (nombre(l["Fatalities"]) or 0) + (nombre(l["Ground"]) or 0)
print("Top 5 pays par morts (à bord + sol) :", [(k, int(v)) for k, v in sorted(mpays.items(), key=lambda x: -x[1])[:6]])

# Années
an = Counter(); mb = defaultdict(float); ms = defaultdict(float)
for l in lignes:
    a = int(l["Date"][-4:])
    an[a] += 1
    mb[a] += nombre(l["Fatalities"]) or 0
    ms[a] += nombre(l["Ground"]) or 0
print("Première année :", min(an), "| dernière année :", max(an), "| crashs en 2009 :", an[2009],
      "| dernière date :", max(lignes, key=lambda l: (l['Date'][-4:], l['Date'][:5]))["Date"])
courbe = [a for a in range(min(an), 2009)]
print("Années sans crash (1908-2008) :", [a for a in courbe if an[a] == 0])
pic = max(courbe, key=lambda a: an[a])
print("Pic de crashs :", pic, an[pic])
print("Top 5 années crashs :", sorted(((a, an[a]) for a in courbe), key=lambda x: -x[1])[:5])
picm = max(courbe, key=lambda a: mb[a] + ms[a])
picb = max(courbe, key=lambda a: mb[a])
print("Pic morts (bord + sol) :", picm, int(mb[picm] + ms[picm]))
print("Pic morts à bord :", picb, int(mb[picb]))
print("Top 5 années morts à bord :", sorted(((a, int(mb[a])) for a in courbe), key=lambda x: -x[1])[:5])
print("2001 : crashs", an[2001], "| à bord", int(mb[2001]), "| sol", int(ms[2001]), "| total", int(mb[2001] + ms[2001]))
print("2000 : crashs", an[2000], "| total morts", int(mb[2000] + ms[2000]))
print("2002 : crashs", an[2002], "| total morts", int(mb[2002] + ms[2002]))
print(f"2001 part sol : {100*ms[2001]/gro:.1f} % de tous les morts au sol")
print("Années avec morts au sol > 100 :", [(a, int(ms[a])) for a in courbe if ms[a] > 100])
print("2008 : crashs", an[2008], "| morts", int(mb[2008] + ms[2008]))
print(f"Baisse 1972 -> 2008 crashs : {100*(an[pic]-an[2008])/an[pic]:.0f} %")
print("1908-1918 crashs :", sum(an[a] for a in range(1908, 1919)))

# Décennies (1908-2008, années complètes)
print("Décennies :")
for d in range(1900, 2010, 10):
    ans = [a for a in range(max(d, 1908), min(d + 9, 2008) + 1)]
    c = sum(an[a] for a in ans); m = sum(mb[a] + ms[a] for a in ans)
    print(f"  {d}s ({ans[0]}-{ans[-1]}, {len(ans)} ans) : {c} crashs, {c/len(ans):.1f}/an, {int(m)} morts")
# moyennes par période
def moy(a, b): return sum(an[x] for x in range(a, b + 1)) / (b - a + 1)
print(f"Moyenne 1990-1999 : {moy(1990,1999):.1f} | 2000-2008 : {moy(2000,2008):.1f} | 1970-1979 : {moy(1970,1979):.1f}")

# Plus meurtriers
def tot(l): return (nombre(l["Fatalities"]) or 0) + (nombre(l["Ground"]) or 0)
print("Top 8 accidents (à bord + sol) :")
for l in sorted(lignes, key=tot, reverse=True)[:8]:
    print("  ", l["Date"], "|", l["Operator"], "|", l["Location"], "|", l["Type"], "| bord", l["Fatalities"], "| sol", l["Ground"], "| à bord", l["Aboard"])
print("Top 5 accidents (morts à bord) :")
for l in sorted(lignes, key=lambda l: nombre(l["Fatalities"]) or 0, reverse=True)[:5]:
    print("  ", l["Date"], "|", l["Operator"], "|", l["Location"], "| bord", l["Fatalities"], "| sol", l["Ground"])
print("Plus de morts au sol :")
for l in sorted(lignes, key=lambda l: nombre(l["Ground"]) or 0, reverse=True)[:6]:
    print("  ", l["Date"], "|", l["Operator"], "|", l["Location"], "| sol", l["Ground"])
# Opérateurs
op = Counter(l["Operator"] for l in lignes)
print("Top opérateurs :", op.most_common(6))
mil = sum(1 for l in lignes if l["Operator"].startswith("Military"))
print("Opérateurs militaires :", mil)

# Compléments pour le récit
print(f"Part des crashs sans survivant : {100*tous_morts/len(lignes):.1f} %")
print("Lignes Aboard = 0 :", [(l["Date"], l["Operator"], l["Location"], l["Fatalities"], l["Ground"]) for l in lignes if nombre(l["Aboard"]) == 0])
print("Crashs avec au moins 1 mort au sol :", sum(1 for l in lignes if (nombre(l["Ground"]) or 0) > 0))
print("1972 : morts à bord", int(mb[1972]), "| sol", int(ms[1972]), "| total", int(mb[1972] + ms[1972]))
onze = [l for l in lignes if l["Date"] == "09/11/2001"]
print("11/09/2001 :", [(l["Operator"], l["Flight #"], l["Aboard"], l["Fatalities"], l["Ground"]) for l in onze])
print("11/09/2001 total bord", int(sum(nombre(l["Fatalities"]) for l in onze)), "| sol", int(sum(nombre(l["Ground"]) or 0 for l in onze)))
print(f"Part du 11/09/2001 dans les morts au sol 1908-2009 : {100*sum(nombre(l['Ground']) or 0 for l in onze)/gro:.1f} %")
print(f"Part des États-Unis dans les morts (bord + sol) : {100*mpays['United States']/(fat+gro):.1f} %")
print(f"Part des opérateurs militaires : {100*mil/len(lignes):.1f} %")
print("Années où morts au sol > morts à bord :", [a for a in courbe if ms[a] > mb[a]])
print(f"Rapport États-Unis / Russie : {loc['United States']/loc['Russia']:.1f}")
m911 = sum(nombre(l["Ground"]) or 0 for l in onze)
print("2001 sans les morts au sol du 11/09 :", int(mb[2001] + ms[2001] - m911))
print(f"Moyenne morts par an 2000-2008 : {sum(mb[a]+ms[a] for a in range(2000,2009))/9:.1f}")
print("Lignes exclues de la carte :", loc["Ocean / Sea"] + loc["Unknown"])
```

## Résultats bruts

```text
Lignes : 5268
Dates invalides : []
Aboard vides ou non numériques : 22
Fatalities vides ou non numériques : 12
Ground vides ou non numériques : 22
Fatalities > Aboard : []
Aboard = 0 : 2
Crashs sans aucun mort (à bord + sol = 0) : 49
Crashs sans survivant (Fatalities == Aboard > 0) : 3512
Morts à bord : 105479
Morts au sol : 5690
Morts total : 111169
Personnes à bord : 144551
Survivants (lignes complètes) : 39193 sur 144551 soit 27.1 %
Part des morts au sol : 5.1 %
Morts moyens par crash (à bord + sol) : 21.1
Pays distincts sur la carte : 191
Ocean / Sea : 87 | Unknown : 24
Lignes sur la carte : 5157
Top 10 pays : [('United States', 1420), ('Russia', 243), ('Brazil', 191), ('Canada', 166), ('Colombia', 150), ('United Kingdom', 136), ('France', 134), ('India', 101), ('Germany', 92), ('Indonesia', 92)]
Part des États-Unis (toutes lignes) : 27.0 %
Part des États-Unis (lignes carte) : 27.5 %
Pays avec 1 seul crash : 27
Pays avec au moins 100 crashs : ['United States', 'Canada', 'United Kingdom', 'France', 'Russia', 'Colombia', 'Brazil', 'India']
Top 5 pays par morts (à bord + sol) : [('United States', 19157), ('Russia', 9757), ('Brazil', 3307), ('Colombia', 3036), ('India', 2879), ('France', 2785)]
Première année : 1908 | dernière année : 2009 | crashs en 2009 : 24 | dernière date : 06/08/2009
Années sans crash (1908-2008) : [1909, 1910, 1911, 1914]
Pic de crashs : 1972 104
Top 5 années crashs : [(1972, 104), (1968, 96), (1989, 95), (1967, 91), (1973, 89)]
Pic morts (bord + sol) : 2001 4289
Pic morts à bord : 1972 2937
Top 5 années morts à bord : [(1972, 2937), (1985, 2670), (1973, 2485), (1996, 2386), (1974, 2318)]
2001 : crashs 70 | à bord 1398 | sol 2891 | total 4289
2000 : crashs 76 | total morts 1452
2002 : crashs 75 | total morts 1604
2001 part sol : 50.8 % de tous les morts au sol
Années avec morts au sol > 100 : [(1943, 120), (1966, 141), (1969, 116), (1976, 143), (1996, 284), (2001, 2891), (2002, 167)]
2008 : crashs 62 | morts 880
Baisse 1972 -> 2008 crashs : 40 %
1908-1918 crashs : 22
Décennies :
  1900s (1908-1909, 2 ans) : 1 crashs, 0.5/an, 1 morts
  1910s (1910-1919, 10 ans) : 27 crashs, 2.7/an, 392 morts
  1920s (1920-1929, 10 ans) : 178 crashs, 17.8/an, 639 morts
  1930s (1930-1939, 10 ans) : 323 crashs, 32.3/an, 1938 morts
  1940s (1940-1949, 10 ans) : 510 crashs, 51.0/an, 8296 morts
  1950s (1950-1959, 10 ans) : 596 crashs, 59.6/an, 11237 morts
  1960s (1960-1969, 10 ans) : 721 crashs, 72.1/an, 17139 morts
  1970s (1970-1979, 10 ans) : 837 crashs, 83.7/an, 21404 morts
  1980s (1980-1989, 10 ans) : 717 crashs, 71.7/an, 18318 morts
  1990s (1990-1999, 10 ans) : 775 crashs, 77.5/an, 17473 morts
  2000s (2000-2008, 9 ans) : 559 crashs, 62.1/an, 13748 morts
Moyenne 1990-1999 : 77.5 | 2000-2008 : 62.1 | 1970-1979 : 83.7
Top 8 accidents (à bord + sol) :
   09/11/2001 | American Airlines | United States | Boeing 767-223ER | bord 92 | sol 2750 | à bord 92
   03/27/1977 | Pan American World Airways / KLM | Spain | Boeing B-747-121 / Boeing B-747-206B | bord 583 | sol 0 | à bord 644
   08/12/1985 | Japan Air Lines | Japan | Boeing B-747-SR46 | bord 520 | sol 0 | à bord 524
   11/12/1996 | Saudi Arabian Airlines / Kazastan Airlines | India | Boeing B-747-168B / Ilyushin IL-76TD | bord 349 | sol 0 | à bord 349
   03/03/1974 | Turkish Airlines (THY) | France | McDonnell Douglas DC-10-10 | bord 346 | sol 0 | à bord 346
   06/23/1985 | Air India | Ireland | Boeing B-747-237B | bord 329 | sol 0 | à bord 329
   08/19/1980 | Saudi Arabian Airlines | Saudi Arabia | Lockheed 1011-200 TriStar | bord 301 | sol 0 | à bord 301
   07/03/1988 | Iran Air | Iran | Airbus A300B2-203 | bord 290 | sol 0 | à bord 290
Top 5 accidents (morts à bord) :
   03/27/1977 | Pan American World Airways / KLM | Spain | bord 583 | sol 0
   08/12/1985 | Japan Air Lines | Japan | bord 520 | sol 0
   11/12/1996 | Saudi Arabian Airlines / Kazastan Airlines | India | bord 349 | sol 0
   03/03/1974 | Turkish Airlines (THY) | France | bord 346 | sol 0
   06/23/1985 | Air India | Ireland | bord 329 | sol 0
Plus de morts au sol :
   09/11/2001 | American Airlines | United States | sol 2750
   01/08/1996 | African Air | Democratic Republic of the Congo | sol 225
   09/11/2001 | American Airlines | United States | sol 125
   10/13/1976 | Lloyd Aéreo Boliviano | Bolivia | sol 113
   12/24/1966 | Flying Tiger Line | Vietnam | sol 107
   02/01/1963 | Middle East Airlines / Military - Turkish Air ForceC-47 | Turkey | sol 87
Top opérateurs : [('Aeroflot', 179), ('Military - U.S. Air Force', 176), ('Air France', 70), ('Deutsche Lufthansa', 65), ('China National Aviation Corporation', 44), ('United Air Lines', 44)]
Opérateurs militaires : 764
Part des crashs sans survivant : 66.7 %
Lignes Aboard = 0 : [('09/22/1981', 'Military - Turkish Air Force', 'Turkey', '0', '40'), ('03/27/1986', 'Military - French Air Force', 'Central African Republic', '0', '35')]
Crashs avec au moins 1 mort au sol : 218
1972 : morts à bord 2937 | sol 30 | total 2967
11/09/2001 : [('United Air Lines', '93', '44', '44', '0'), ('American Airlines', '77', '64', '64', '125'), ('American Airlines', '11', '92', '92', '2750'), ('United Air Lines', '175', '65', '65', '0')]
11/09/2001 total bord 265 | sol 2875
Part du 11/09/2001 dans les morts au sol 1908-2009 : 50.5 %
Part des États-Unis dans les morts (bord + sol) : 17.2 %
Part des opérateurs militaires : 14.5 %
Années où morts au sol > morts à bord : [2001]
Rapport États-Unis / Russie : 5.8
2001 sans les morts au sol du 11/09 : 1414
Moyenne morts par an 2000-2008 : 1527.6
Lignes exclues de la carte : 111
```
