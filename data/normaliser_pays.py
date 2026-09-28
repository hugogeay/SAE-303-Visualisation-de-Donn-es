"""Normalise la colonne Location du CSV des crashs aériens en un nom de pays.

- Prend la partie après la dernière virgule de Location.
- La convertit en pays grâce à la table CORRESPONDANCE (États US, fautes, anciens noms...).
- Écrit la copie Airplane_Crashes_and_Fatalities_Since_1908_pays.csv
  et la table correspondance_pays.csv (valeur brute -> pays) pour vérification.

Usage : python3 normaliser_pays.py
"""
import csv
import collections
from pathlib import Path

DOSSIER = Path(__file__).parent
SOURCE = DOSSIER / "Airplane_Crashes_and_Fatalities_Since_1908.csv"
SORTIE = DOSSIER / "Airplane_Crashes_and_Fatalities_Since_1908_pays.csv"
TABLE = DOSSIER / "correspondance_pays.csv"

USA = "United States"
UK = "United Kingdom"
RDC = "Democratic Republic of the Congo"
MER = "Ocean / Sea"
INCONNU = "Unknown"

ETATS_US = [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
    "Delaware", "Florida", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas",
    "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
    "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
    "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
    "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas",
    "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
    # abréviations, fautes et variantes
    "AK", "CA", "GA", "HI", "IN", "NY", "WY", "D.C.", "Washington D.C.", "Washington DC",
    "Airzona", "Arazona", "Alaksa", "Alakska", "Cailifornia", "Calilfornia", "Coloado",
    "Deleware", "Ilinois", "Louisana", "Massachusett", "Massachutes", "Minnisota",
    "Oklohoma", "Tennesee", "South Dekota", "Virginia.", "Washingon", "Wisconson",
    "New York (Idlewild)", "Eugene Island", "Near Chicago Illinois", "Near Houma Louisiana",
    "Off the Alaska coast", "Off the Florida coast", "Off the Oregon coast",
    "Off the coast of Maryland", "United States", "Wake Island", "Off Wake Island",
    "Midway Island Naval Air Station",
]

# Valeur brute (après la dernière virgule) -> pays
CORRESPONDANCE = {etat: USA for etat in ETATS_US}
CORRESPONDANCE.update({
    # Royaume-Uni
    "England": UK, "Scotland": UK, "Wales": UK, "Northern Ireland": UK, "UK": UK,
    "London": UK, "Islay Island": UK, "Jersey": UK, "Guernsey": UK, "Ile of Man": UK,
    # Canada
    "Canada2": "Canada", "British Columbia": "Canada", "British Columbia Canada": "Canada",
    "Labrador": "Canada", "Manitoba": "Canada", "Newfoundland": "Canada",
    "Saskatchewan": "Canada", "Yukon Territory": "Canada",
    # Russie / ex-URSS (USSR rattaché à la Russie, approximation)
    "USSR": "Russia", "Soviet Union": "Russia", "Russian": "Russia", "Chechnya": "Russia",
    "Near Moscow": "Russia", "Near Novgorod (Russia": "Russia",
    "Near Karkov": "Ukraine", "Kirghizia": "Kyrgyzstan",
    "Republiof Georgia": "Georgia",
    # Anciens noms / États disparus
    "Burma": "Myanmar", "Manmar": "Myanmar", "Zaire": RDC, "Zaïre": RDC,
    "Belgian Congo": RDC, "Belgian Congo (Zaire)": RDC, "Belgium Congo": RDC,
    "DR Congo": RDC, "DemocratiRepubliCogo": RDC, "DemocratiRepubliCongo": RDC,
    "DemocratiRepubliof Congo": RDC, "DemoctratiRepubliCongo": RDC,
    "Rhodesia": "Zimbabwe", "Rhodesia (Zimbabwe)": "Zimbabwe",
    "West Germany": "Germany", "East Germany": "Germany", "Off Northern Germany": "Germany",
    "Czechoslovakia": "Czech Republic", "Yugoslavia": "Serbia", "Yugosalvia": "Serbia",
    "South Vietnam": "Vietnam", "French Indo-China": "Vietnam",
    "Khmer Republic": "Cambodia", "Malaya": "Malaysia", "Off Malaya": "Malaysia",
    "Sarawak": "Malaysia", "Netherlands Indies": "Indonesia", "Borneo": "Indonesia",
    "Timor": "Indonesia", "Upper Volta": "Burkina Faso", "Tanganyika": "Tanzania",
    "Malagasy Republic": "Madagascar", "Dutch Guyana": "Suriname", "Surinam": "Suriname",
    "UAR": "Egypt", "South Yemen": "Yemen", "West Pakistan": "Pakistan",
    "Cameroons": "Cameroon", "French Cameroons": "Cameroon",
    "French Equatorial Africa": "Central African Republic",
    "French Equitorial Africa": "Central African Republic",
    "French West Africa": "Mali", "French Somaliland": "Djibouti",
    "Formosa Strait": "Taiwan", "Off  Taiwan": "Taiwan", "Off Taiwan": "Taiwan",
    "Bosnia": "Bosnia and Herzegovina", "Bosnia Herzegovina": "Bosnia and Herzegovina",
    "Bosnia-Herzegovina": "Bosnia and Herzegovina",
    "Macedonia": "North Macedonia", "UAE": "United Arab Emirates",
    "Ivory Coast": "Côte d'Ivoire",
    # Fautes de frappe
    "Afghanstan": "Afghanistan", "Northern Afghanistan": "Afghanistan",
    "Aregntina": "Argentina", "Buenos Aires": "Argentina",
    "Baangladesh": "Bangladesh", "Boliva": "Bolivia", "BO": "Bolivia",
    "Near Tipuani (Bolivia": "Bolivia", "Southeastern Bolivia": "Bolivia",
    "Bugaria": "Bulgaria", "Bulgeria": "Bulgaria", "Chili": "Chile", "Off Chili": "Chile",
    "Djbouti": "Djibouti", "Republiof Djibouti": "Djibouti",
    "Domincan Republic": "Dominican Republic", "Hati": "Haiti", "Hunary": "Hungary",
    "Indian": "India", "Northern India": "India", "Inodnesia": "Indonesia",
    "Jamacia": "Jamaica", "Mauretania": "Mauritania", "Mocambique": "Mozambique",
    "Central Mozambique": "Mozambique", "Morrocco": "Morocco", "Morroco": "Morocco",
    "Off Morocco": "Morocco", "Napal": "Nepal", "Philipines": "Philippines",
    "Phillipines": "Philippines", "Off Tabones Island  Philippines": "Philippines",
    "off the Philippine island of Elalat": "Philippines",
    "Romainia": "Romania", "Sierre Leone": "Sierra Leone", "Thiland": "Thailand",
    # Variantes de noms / villes / régions
    "Algiers": "Algeria", "Off Algiers": "Algeria", "Amsterdam": "Netherlands",
    "The Netherlands": "Netherlands", "Vienna": "Austria", "Crete": "Greece",
    "Mt. Helmos. Greece": "Greece", "Near Villia Greece": "Greece",
    "Near Ardinello di Amaseno": "Italy", "Havana. Cuba": "Cuba", "Santiago de Cuba": "Cuba",
    "Barquisimeto Venezuela": "Venezuela", "Near Bogota Colombia": "Colombia",
    "Near Recife Brazil": "Brazil", "Sao Gabriel de Cachoeria": "Brazil",
    "Qld. Australia": "Australia", "Queensland  Australia": "Australia",
    "Tasmania": "Australia", "off Australia": "Australia",
    "Milford Sound": "New Zealand", "New Guinea": "Papua New Guinea",
    "Okinawa": "Japan", "Azores": "Portugal", "Azores (Portugal)": "Portugal",
    "Canary Islands": "Spain", "Off Spain": "Spain", "Off the coast of France": "France",
    "Off western Denmark": "Denmark", "Off Irish coast": "Ireland",
    "110 miles West of Ireland": "Ireland", "Northern Iraq": "Iraq",
    "Northern Israel": "Israel", "Near Nag": "Iran", "Off Bahrain": "Bahrain",
    "Off Malta-Luqa": "Malta", "Off Gibraltar": "Gibraltar",
    "South of Gibraltar": "Gibraltar", "Near Hong Kong International Airport": "Hong Kong",
    "Off Hong Kong": "Hong Kong", "Off Northern Panama": "Panama",
    "Off the Panama coast": "Panama", "Off South Africa": "South Africa",
    "South Africa (Namibia)": "Namibia", "Africa": "Namibia", "off Angola": "Angola",
    "Great Inagua": "Bahamas", "Off  Bimini": "Bahamas",
    "Cape Verde Islands": "Cape Verde", "Comoro Islands": "Comoros",
    "Comoros Islands": "Comoros", "Sao Tomé": "São Tomé and Príncipe",
    "Sao Tomé & Principe": "São Tomé and Príncipe",
    "Off São Tomé Island": "São Tomé and Príncipe",
    "Saint Lucia Island": "Saint Lucia", "Sainte Lucia Island": "Saint Lucia",
    "Leeward Islands": "Saint Vincent and the Grenadines",
    "Grenadines Islands": "Saint Vincent and the Grenadines",
    "Antigua": "Antigua and Barbuda", "Trinidad": "Trinidad and Tobago", "Tahiti": "French Polynesia",
    "West Samoa": "Samoa", "Western Samoa": "Samoa", "U.S. Samoa": "American Samoa",
    "US Virgin Islands": "U.S. Virgin Islands", "Virgin Islands": "U.S. Virgin Islands",
    "Mariana Islands": "Guam", "Off Guam": "Guam", "Off Puerto Rico": "Puerto Rico",
    "Caribbean": "Turks and Caicos Islands", "Turks & Caicos Islands": "Turks and Caicos Islands",
    "Off Turks and Caicos Islands": "Turks and Caicos Islands",
    "Netherlands Antilles": "Curaçao", "off Bermuda": "Bermuda",
    "NE of Bermuda": "Bermuda", "Reunion": "Réunion",
    # Mers et océans (pas de pays)
    **{mer: MER for mer in [
        "AtlantiOcean", "AtlantiOcean between N.Y. and Bermuda", "AtlantiOcean off Florida",
        "North AtlantiOcean", "North Atlantic", "South AtlantiOcean", "Over the AtlantiOcean",
        "Over the North Atlantic", "PacifiOcean", "North PacifiOcean", "Over the PacifiOcean",
        "Over the North PacifiOcean", "PacifiOcean between Hong Kong and Macao",
        "PacifiOcean between Manila and Guam", "325 miles east of Wake Island",
        "Indian Ocean", "Over the Andaman Sea", "BaltiSea", "Black Sea", "English Channel",
        "Over the English Channel", "Gulf of Finland", "Over the Gulf of Finland",
        "Gulf of Mexico", "Gulf of Oman", "Gulf of Sirte", "Gulf of Thailand",
        "Gulf of Tonkin", "Mediterranean Sea", "Over the Mediterranean",
        "Over the Mediterranean Sea", "North Sea", "Over the North Sea", "Persian Gulf",
        "Philippine Sea", "Sea of Japan",
    ]},
    # Impossible à situer
    "": INCONNU, "Aviateca": INCONNU, "Himalayas": INCONNU, "West Indies": INCONNU,
    "En route from Argentina  to  California": INCONNU,
})

# Cas ambigus : décidés d'après la ville (texte avant la virgule)
VILLES_GEORGIE_PAYS = ("Lata", "Ochamchire", "Svanetia", "Tbilisi", "Sukhumi")
VILLES_CONGO_BRAZZAVILLE = ("Brazzaville", "Etsouali", "Kinkala")


def pays_depuis_location(location):
    location = location or ""
    brut = location.rsplit(",", 1)[-1].strip()
    if brut == "Georgia":
        return "Georgia" if any(v in location for v in VILLES_GEORGIE_PAYS) else USA
    if brut == "Congo":
        return "Republic of the Congo" if any(v in location for v in VILLES_CONGO_BRAZZAVILLE) else RDC
    if brut == "West Indies" and "Guad" in location:
        return "Guadeloupe"
    return CORRESPONDANCE.get(brut, brut)


def main():
    table = collections.Counter()
    with open(SOURCE, newline="", encoding="utf-8") as f, \
         open(SORTIE, "w", newline="", encoding="utf-8") as g:
        lecteur = csv.DictReader(f)
        ecrivain = csv.DictWriter(g, fieldnames=lecteur.fieldnames)
        ecrivain.writeheader()
        for ligne in lecteur:
            brut = (ligne["Location"] or "").rsplit(",", 1)[-1].strip()
            pays = pays_depuis_location(ligne["Location"])
            table[(brut, pays)] += 1
            ligne["Location"] = pays
            ecrivain.writerow(ligne)

    with open(TABLE, "w", newline="", encoding="utf-8") as t:
        ecrivain = csv.writer(t)
        ecrivain.writerow(["valeur_brute", "pays", "occurrences"])
        for (brut, pays), n in sorted(table.items(), key=lambda x: (x[0][1], x[0][0])):
            ecrivain.writerow([brut, pays, n])

    pays = collections.Counter()
    for (_, p), n in table.items():
        pays[p] += n
    print(f"{len(pays)} pays distincts")
    print(pays.most_common(15))


if __name__ == "__main__":
    main()
