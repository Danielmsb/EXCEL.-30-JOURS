window.EXCEL_PREVIEWS = {
  1: {
    file: "Jour01_MonClasseur.xlsx", sheet: "Jour01", ribbon: "Accueil ▸ Presse-papiers · Police · Alignement",
    active: "A1", status: "Somme : 2 300  |  Nb : 3",
    rows: [
      [{v:"Bonjour Excel",f:"Bonjour Excel",cls:"xl-bold"},{v:"Prix (FC)",f:"Prix (FC)",cls:"xl-bold"},{v:"Qté",f:"Qté",cls:"xl-bold"}],
      [{v:"Stylo",f:"Stylo"},{v:"500",f:"500",cls:"xl-num"},{v:"4",f:"4",cls:"xl-num"}],
      [{v:"Cahier",f:"Cahier"},{v:"1 500",f:"1500",cls:"xl-num"},{v:"3",f:"3",cls:"xl-num"}],
      [{v:"Règle",f:"Règle"},{v:"300",f:"300",cls:"xl-num"},{v:"5",f:"5",cls:"xl-num"}]
    ],
    note: "Clique sur n'importe quelle cellule pour voir son adresse dans la Zone Nom et son contenu réel dans la Barre de formule (fx)."
  },
  2: {
    file: "Jour02_Saisie_Collage.xlsx", sheet: "Contacts", ribbon: "Accueil ▸ Coller (Valeurs / Transposé) · Ctrl+H",
    active: "C2", status: "Collage spécial : Valeurs uniquement",
    rows: [
      [{v:"Produit",cls:"xl-hdr"},{v:"Prix brut",cls:"xl-hdr"},{v:"Prix figé (Valeurs)",cls:"xl-hdr"}],
      [{v:"Clavier",cls:"xl-txt"},{v:"25 000",f:"=20000*1.25",cls:"xl-num"},{v:"25 000",f:"25000",cls:"xl-num xl-ok"}],
      [{v:"Souris",cls:"xl-txt"},{v:"12 500",f:"=10000*1.25",cls:"xl-num"},{v:"12 500",f:"12500",cls:"xl-num xl-ok"}],
      [{v:"Note : texte à gauche, nombres à droite",cls:"xl-muted"},{v:"",cls:""},{v:"",cls:""}]
    ],
    note: "En B2, la barre fx montre la formule (=20000*1.25). En C2 (Collage spécial → Valeurs), seule la valeur figée 25000 est conservée."
  },
  3: {
    file: "Jour03_MiseEnForme.xlsx", sheet: "Budget", ribbon: "Accueil ▸ Gras (Ctrl+G) · Bordures · Renvoyer à la ligne",
    active: "A1", status: "Mise en forme structurée sans fusion dans les données",
    rows: [
      [{v:"Catégorie de dépense",cls:"xl-hdr xl-wrap-cell"},{v:"Prévu",cls:"xl-hdr"},{v:"Réel",cls:"xl-hdr"}],
      [{v:"Fournitures de bureau et papeterie",cls:"xl-wrap-cell"},{v:"45 000",cls:"xl-num"},{v:"42 000",cls:"xl-num"}],
      [{v:"Connexion Internet & téléphonie",cls:"xl-wrap-cell"},{v:"60 000",cls:"xl-num"},{v:"60 000",cls:"xl-num"}],
      [{v:"Total",cls:"xl-bold"},{v:"105 000",f:"=SOMME(B2:B3)",cls:"xl-num xl-bold"},{v:"102 000",f:"=SOMME(C2:C3)",cls:"xl-num xl-bold"}]
    ],
    note: "En-têtes contrastés, texte renvoyé à la ligne en colonne A sans élargir excessivement, et zéro cellule fusionnée dans le tableau."
  },
  4: {
    file: "Jour04_Formats_Nombres.xlsx", sheet: "Tarifs_TVA", ribbon: "Accueil ▸ Nombre : Monétaire · Pourcentage (%) · Ctrl+1",
    active: "C2", status: "Valeur stockée en C2 : 0,16 (affichée 16 %)",
    rows: [
      [{v:"Article",cls:"xl-hdr"},{v:"Prix HT",cls:"xl-hdr"},{v:"TVA (%)",cls:"xl-hdr"},{v:"Prix TTC",cls:"xl-hdr"}],
      [{v:"Cahier A4"},{v:"1 500 FC",f:"1500",cls:"xl-num"},{v:"16 %",f:"0.16",cls:"xl-num"},{v:"1 740 FC",f:"=B2*(1+C2)",cls:"xl-num xl-bold"}],
      [{v:"Ramette",},{v:"12 000 FC",f:"12000",cls:"xl-num"},{v:"16 %",f:"0.16",cls:"xl-num"},{v:"13 920 FC",f:"=B3*(1+C3)",cls:"xl-num xl-bold"}],
      [{v:"Date facture"},{v:"15/12/2026",f:"46371",cls:"xl-num"},{v:"(jj/mm/aaaa)",cls:"xl-muted"},{v:"",cls:""}]
    ],
    note: "Clique sur B2 ou C2 : la valeur brute est un nombre pur (1500 ou 0.16), l'unité FC et % viennent uniquement du format."
  },
  5: {
    file: "Jour05_Volets_AutoFit.xlsx", sheet: "Inventaire", ribbon: "Affichage ▸ Figer les volets (Ligne supérieure) · AutoFit",
    active: "B1", status: "Ligne 1 figée · Double-clic bord colonne = AutoFit",
    rows: [
      [{v:"Code ❄",cls:"xl-hdr"},{v:"Désignation ❄",cls:"xl-hdr"},{v:"Stock ❄",cls:"xl-hdr"},{v:"Observation ❄",cls:"xl-hdr"}],
      [{v:"A-001"},{v:"Écran LED 24 pouces"},{v:"18",cls:"xl-num"},{v:"En rayon"}],
      [{v:"A-002"},{v:"Clavier mécanique"},{v:"###",f:"1250000",cls:"xl-num xl-warn"},{v:"Colonne trop étroite !"}],
      [{v:"A-003"},{v:"Souris sans fil"},{v:"42",cls:"xl-num"},{v:"Disponible"}]
    ],
    note: "La ligne 1 (❄) reste figée au défilement. En C3, ### signale une colonne trop étroite (un double-clic entre C et D la corrige)."
  },
  6: {
    file: "Jour06_Facture_Formules.xlsx", sheet: "Facture", ribbon: "Formules ▸ SOMME · MOYENNE · MIN · MAX · Touche F4 ($)",
    active: "D2", status: "Somme : 8 000  |  Moyenne : 2 666,67  |  Nb : 3",
    rows: [
      [{v:"Article",cls:"xl-hdr"},{v:"Prix",cls:"xl-hdr"},{v:"Qté",cls:"xl-hdr"},{v:"Sous-total",cls:"xl-hdr"},{v:"TVA 16 % ($F$1)",cls:"xl-hdr"}],
      [{v:"Stylo"},{v:"500",cls:"xl-num"},{v:"4",cls:"xl-num"},{v:"2 000",f:"=B2*C2",cls:"xl-num"},{v:"320",f:"=D2*$F$1",cls:"xl-num"}],
      [{v:"Cahier"},{v:"1 500",cls:"xl-num"},{v:"3",cls:"xl-num"},{v:"4 500",f:"=B3*C3",cls:"xl-num"},{v:"720",f:"=D3*$F$1",cls:"xl-num"}],
      [{v:"TOTAL",cls:"xl-bold"},{v:"Max : 1 500",f:"=MAX(B2:B3)",cls:"xl-num"},{v:"Nb : 2",f:"=NB(C2:C3)",cls:"xl-num"},{v:"6 500",f:"=SOMME(D2:D3)",cls:"xl-num xl-bold"},{v:"1 040",f:"=SOMME(E2:E3)",cls:"xl-num xl-bold"}]
    ],
    note: "Observe le signe $ dans =D2*$F$1 : il bloque la cellule du taux lors de la recopie vers le bas."
  },
  7: {
    file: "Jour07_Logique_SI.xlsx", sheet: "Bulletin", ribbon: "Formules ▸ Logique : SI · ET · OU · SOMME.SI · NB.SI",
    active: "D2", status: "Nb Admis : 3  |  Somme Kinshasa : 28",
    rows: [
      [{v:"Élève",cls:"xl-hdr"},{v:"Note",cls:"xl-hdr"},{v:"Ville",cls:"xl-hdr"},{v:"Résultat (SI)",cls:"xl-hdr"}],
      [{v:"Alice"},{v:"16",cls:"xl-num"},{v:"Kinshasa"},{v:"Admis",f:"=SI(B2>=10;\"Admis\";\"Ajourné\")",cls:"xl-ok"}],
      [{v:"Bob"},{v:"8",cls:"xl-num"},{v:"Lubumbashi"},{v:"Ajourné",f:"=SI(B3>=10;\"Admis\";\"Ajourné\")",cls:"xl-bad"}],
      [{v:"Charlie"},{v:"12",cls:"xl-num"},{v:"Kinshasa"},{v:"Admis",f:"=SI(ET(B4>=10;C4=\"Kinshasa\");\"Admis\";\"Autre\")",cls:"xl-ok"}]
    ],
    note: "Clique sur D2, D3 et D4 pour comparer SI simple et SI + ET combinés."
  },
  8: {
    file: "Jour08_Textes.xlsx", sheet: "Nettoyage", ribbon: "Formules ▸ Texte : SUPPRESPACE · NOMPROPRE · GAUCHE · STXT",
    active: "C2", status: "Normalisation automatique des noms et codes",
    rows: [
      [{v:"Code",cls:"xl-hdr"},{v:"Nom brut",cls:"xl-hdr"},{v:"Nom nettoyé",cls:"xl-hdr"},{v:"Année (STXT)",cls:"xl-hdr"}],
      [{v:"PY-2026-01"},{v:"  aLiCe  kAbAnGa "},{v:"Alice Kabanga",f:"=NOMPROPRE(SUPPRESPACE(B2))",cls:"xl-ok"},{v:"2026",f:"=STXT(A2;4;4)",cls:"xl-num"}],
      [{v:"XL-2026-02"},{v:"  BOB   mUbEnGa  "},{v:"Bob Mubenga",f:"=NOMPROPRE(SUPPRESPACE(B3))",cls:"xl-ok"},{v:"2026",f:"=STXT(A3;4;4)",cls:"xl-num"}],
      [{v:"Préfixe"},{v:"XL",f:"=GAUCHE(A3;2)",cls:"xl-bold"},{v:"Longueur : 10",f:"=NBCAR(A2)",cls:"xl-num"},{v:"",cls:""}]
    ],
    note: "NOMPROPRE(SUPPRESPACE(B2)) élimine les espaces parasites et corrige la casse en une seule formule."
  },
  9: {
    file: "Jour09_Dates_Durees.xlsx", sheet: "RH_Contrats", ribbon: "Formules ▸ Date & Heure : AUJOURDHUI · MOIS.DECALER · DATEDIF",
    active: "D2", status: "Calcul d'échéances et d'ancienneté",
    rows: [
      [{v:"Employé",cls:"xl-hdr"},{v:"Entrée",cls:"xl-hdr"},{v:"Fin essai (+3m)",cls:"xl-hdr"},{v:"Ancienneté",cls:"xl-hdr"}],
      [{v:"Aline"},{v:"2020-03-15",f:"=DATE(2020;3;15)",cls:"xl-num"},{v:"2020-06-15",f:"=MOIS.DECALER(B2;3)",cls:"xl-num"},{v:"6 ans",f:"=DATEDIF(B2;AUJOURDHUI();\"Y\")",cls:"xl-num xl-bold"}],
      [{v:"Paul"},{v:"2024-01-10",f:"=DATE(2024;1;10)",cls:"xl-num"},{v:"2024-04-10",f:"=MOIS.DECALER(B3;3)",cls:"xl-num"},{v:"2 ans",f:"=DATEDIF(B3;AUJOURDHUI();\"Y\")",cls:"xl-num xl-bold"}],
      [{v:"Clôture mois"},{v:"2026-12-31",f:"=FIN.MOIS(AUJOURDHUI();0)",cls:"xl-num"},{v:"",cls:""},{v:"",cls:""}]
    ],
    note: "MOIS.DECALER calcule les échéances exactes ; FIN.MOIS(...,0) trouve le dernier jour du mois."
  },
  10: {
    file: "Jour10_Tri_Filtres.xlsx", sheet: "Catalogue", ribbon: "Données ▸ Trier (Multi-niveaux) · Filtrer (Ctrl+Maj+L)",
    active: "A1", status: "3 sur 4 enregistrements trouvés · Tri : Ville ▲, Note ▼",
    rows: [
      [{v:"Élève ▾",cls:"xl-hdr"},{v:"Ville ▾",cls:"xl-hdr"},{v:"Note ▼",cls:"xl-hdr"},{v:"Statut ▾",cls:"xl-hdr"}],
      [{v:"Diana"},{v:"Goma"},{v:"18",cls:"xl-num"},{v:"Validé",cls:"xl-ok"}],
      [{v:"Alice"},{v:"Kinshasa"},{v:"16",cls:"xl-num"},{v:"Validé",cls:"xl-ok"}],
      [{v:"Charlie"},{v:"Kinshasa"},{v:"12",cls:"xl-num"},{v:"Validé",cls:"xl-ok"}]
    ],
    note: "Les flèches (▾) indiquent un filtre actif (Ctrl+Maj+L). Le tri multi-niveaux garde chaque ligne alignée."
  },
  11: {
    file: "Jour11_MiseEnForme_Cond.xlsx", sheet: "Stocks_Alertes", ribbon: "Accueil ▸ Mise en forme conditionnelle · Barres · Doublons",
    active: "C4", status: "2 règles actives : Doublons + Stock < 10",
    rows: [
      [{v:"Code",cls:"xl-hdr"},{v:"Produit",cls:"xl-hdr"},{v:"Stock",cls:"xl-hdr"},{v:"Volume (Barres)",cls:"xl-hdr"}],
      [{v:"P01"},{v:"Clavier"},{v:"12",cls:"xl-num"},{v:"12",bar:40,cls:"xl-num"}],
      [{v:"P02"},{v:"Souris"},{v:"30",cls:"xl-num xl-ok"},{v:"30",bar:100,cls:"xl-num"}],
      [{v:"P03 ⚠",cls:"xl-bad"},{v:"Écran"},{v:"5 (Critique)",cls:"xl-num xl-bad"},{v:"5",bar:17,cls:"xl-num"}]
    ],
    note: "Les cellules sous le seuil (<10) passent automatiquement en rouge et la colonne D affiche des barres de données proportionnelles."
  },
  12: {
    file: "Jour12_Validation.xlsx", sheet: "Formulaire", ribbon: "Données ▸ Validation des données · Liste · Alerte Arrêt",
    active: "B2", status: "Liste déroulante active : Payé ; En attente ; Annulé",
    rows: [
      [{v:"Client",cls:"xl-hdr"},{v:"Statut (Liste ▾)",cls:"xl-hdr"},{v:"Note (0–20)",cls:"xl-hdr"}],
      [{v:"Entreprise Alpha"},{v:"Payé ▾",f:"Liste: Payé;En attente;Annulé",cls:"xl-ok"},{v:"18",f:"Entier entre 0 et 20",cls:"xl-num"}],
      [{v:"Studio Kivu"},{v:"En attente ▾",cls:"xl-warn"},{v:"14",cls:"xl-num"}],
      [{v:"Menu déroulant"},{v:"Bloque toute faute de frappe !",cls:"xl-muted"},{v:"Alerte : Arrêt ⛔",cls:"xl-bad"}]
    ],
    note: "La liste déroulante en B2 force un choix propre et la colonne C bloque toute note hors [0 ; 20]."
  },
  13: {
    file: "Jour13_Tableau_CtrlT.xlsx", sheet: "Ventes_Tab", ribbon: "Création de tableau (Ctrl+T) ▸ Nom : Ventes · Ligne des totaux",
    active: "C5", status: "Tableau structuré « Ventes » · Extension automatique",
    rows: [
      [{v:"Produit ▾",cls:"xl-hdr"},{v:"Qté ▾",cls:"xl-hdr"},{v:"Montant ▾",cls:"xl-hdr"}],
      [{v:"Clavier"},{v:"4",cls:"xl-num"},{v:"100 $",cls:"xl-num"}],
      [{v:"Souris"},{v:"10",cls:"xl-num"},{v:"150 $",cls:"xl-num"}],
      [{v:"Total (SOUS.TOTAL)",cls:"xl-bold"},{v:"14",f:"=SOUS.TOTAL(109;Ventes[Qté])",cls:"xl-num xl-bold"},{v:"250 $",f:"=SOUS.TOTAL(109;Ventes[Montant])",cls:"xl-num xl-bold"}]
    ],
    note: "Dans un Tableau (Ctrl+T), la Ligne des totaux utilise SOUS.TOTAL(109;...) pour ignorer les lignes masquées par les filtres."
  },
  14: {
    file: "Jour14_RECHERCHEV.xlsx", sheet: "Tarifs", ribbon: "Formules ▸ RECHERCHEV (VLOOKUP) · SIERREUR",
    active: "B6", status: "Correspondance exacte (FAUX / 0)",
    rows: [
      [{v:"Code",cls:"xl-hdr"},{v:"Produit",cls:"xl-hdr"},{v:"Prix",cls:"xl-hdr"}],
      [{v:"P01"},{v:"Clavier"},{v:"25",cls:"xl-num"}],
      [{v:"P02"},{v:"Souris"},{v:"15",cls:"xl-num xl-ok"}],
      [{v:"Code cherché : P02"},{v:"Souris",f:"=RECHERCHEV(\"P02\";A2:C3;2;FAUX)",cls:"xl-bold xl-ok"},{v:"15",f:"=SIERREUR(RECHERCHEV(\"P02\";A2:C3;3;FAUX);0)",cls:"xl-num xl-bold"}]
    ],
    note: "RECHERCHEV cherche la clé dans la 1ère colonne (A) et renvoie la valeur de la colonne demandée (2 ou 3)."
  },
  15: {
    file: "Jour15_RECHERCHEX_INDEX.xlsx", sheet: "Recherche_Gauche", ribbon: "Formules ▸ RECHERCHEX (XLOOKUP) · INDEX + EQUIV",
    active: "B5", status: "Recherche bidirectionnelle (y compris vers la gauche)",
    rows: [
      [{v:"Code",cls:"xl-hdr"},{v:"Produit",cls:"xl-hdr"},{v:"Prix",cls:"xl-hdr"}],
      [{v:"P01"},{v:"Clavier"},{v:"25",cls:"xl-num"}],
      [{v:"P03"},{v:"Écran"},{v:"180",cls:"xl-num"}],
      [{v:"Produit : Écran →"},{v:"P03",f:"=RECHERCHEX(\"Écran\";B2:B3;A2:A3;\"Absent\")",cls:"xl-ok xl-bold"},{v:"P03 (INDEX+EQUIV)",f:"=INDEX(A2:A3;EQUIV(\"Écran\";B2:B3;0))",cls:"xl-ok"}]
    ],
    note: "RECHERCHEX et INDEX+EQUIV retrouvent le Code (col A) à partir du Produit (col B) — impossible avec RECHERCHEV !"
  },
  16: {
    file: "Jour16_TCD_Bases.xlsx", sheet: "TCD_Ventes", ribbon: "Insertion ▸ Tableau croisé dynamique · Alt+F5 Actualiser",
    active: "B3", status: "Lignes : Région  |  Colonnes : Trimestre  |  Valeurs : Somme",
    rows: [
      [{v:"Somme de CA",cls:"xl-hdr"},{v:"T1",cls:"xl-hdr"},{v:"T2",cls:"xl-hdr"},{v:"Total général",cls:"xl-hdr"}],
      [{v:"Kinshasa",cls:"xl-bold"},{v:"14 500",cls:"xl-num"},{v:"18 200",cls:"xl-num"},{v:"32 700",cls:"xl-num xl-bold"}],
      [{v:"Lubumbashi",cls:"xl-bold"},{v:"9 800",cls:"xl-num"},{v:"11 400",cls:"xl-num"},{v:"21 200",cls:"xl-num xl-bold"}],
      [{v:"Total général",cls:"xl-bold"},{v:"24 300",cls:"xl-num xl-bold"},{v:"29 600",cls:"xl-num xl-bold"},{v:"53 900",cls:"xl-num xl-bold"}]
    ],
    note: "Un TCD synthétise des milliers de lignes en un instant sans aucune formule manuelle."
  },
  17: {
    file: "Jour17_TCD_Avance.xlsx", sheet: "TCD_Analyse", ribbon: "Analyse du TCD ▸ Grouper dates · % du total · Segments",
    active: "C2", status: "Segment actif : Année 2026  |  Affichage : % du total général",
    rows: [
      [{v:"Mois (Groupé)",cls:"xl-hdr"},{v:"CA (FC)",cls:"xl-hdr"},{v:"% du Total",cls:"xl-hdr"},{v:"Segment : Région",cls:"xl-hdr"}],
      [{v:"Janvier"},{v:"15 000",cls:"xl-num"},{v:"30,0 %",cls:"xl-num xl-ok"},{v:"[✓ Kinshasa]"}],
      [{v:"Février"},{v:"20 000",cls:"xl-num"},{v:"40,0 %",cls:"xl-num xl-ok"},{v:"[  Goma]"}],
      [{v:"Mars"},{v:"15 000",cls:"xl-num"},{v:"30,0 %",cls:"xl-num xl-ok"},{v:"[  Lubumbashi]"}]
    ],
    note: "Le regroupement de dates + % du total général + Segments rendent l'analyse temporelle instantanée."
  },
  18: {
    file: "Jour18_Graphiques.xlsx", sheet: "Graphiques", ribbon: "Insertion ▸ Histogramme (Comparaison) · Courbe (Temps)",
    active: "A1", status: "Titre explicite · Zéro effet 3D · Axes lisibles",
    rows: [
      [{v:"Mois",cls:"xl-hdr"},{v:"Ventes",cls:"xl-hdr"},{v:"Barre visuelle",cls:"xl-hdr"}],
      [{v:"Jan"},{v:"120",cls:"xl-num"},{v:"120",bar:48,cls:"xl-num"}],
      [{v:"Fév"},{v:"185",cls:"xl-num"},{v:"185",bar:74,cls:"xl-num"}],
      [{v:"Mar"},{v:"250",cls:"xl-num"},{v:"250",bar:100,cls:"xl-num xl-ok"}]
    ],
    visual: `<svg viewBox="0 0 280 76" style="width:100%;max-width:340px;height:76px;display:block;margin-top:8px"><rect x="20" y="38" width="38" height="30" rx="4" fill="#107c41"/><rect x="80" y="22" width="38" height="46" rx="4" fill="#189c54"/><rect x="140" y="6" width="38" height="62" rx="4" fill="#34d399"/><polyline points="205,52 232,34 260,12" fill="none" stroke="#ffc024" stroke-width="3"/><circle cx="205" cy="52" r="4" fill="#ffc024"/><circle cx="232" cy="34" r="4" fill="#ffc024"/><circle cx="260" cy="12" r="4" fill="#ffc024"/><text x="27" y="75" fill="currentColor" font-size="9">Jan</text><text x="87" y="75" fill="currentColor" font-size="9">Fév</text><text x="147" y="75" fill="currentColor" font-size="9">Mar</text><text x="202" y="75" fill="currentColor" font-size="9">Tendance</text></svg>`,
    note: "Histogramme pour comparer des catégories, courbe pour suivre une évolution dans le temps."
  },
  19: {
    file: "Jour19_Graphique_Combine.xlsx", sheet: "CA_vs_Marge", ribbon: "Création de graphique ▸ Graphique combiné · Axe secondaire",
    active: "C2", status: "Série 1 : CA (Colonnes)  |  Série 2 : Marge % (Axe secondaire)",
    rows: [
      [{v:"Trimestre",cls:"xl-hdr"},{v:"CA (Axe G)",cls:"xl-hdr"},{v:"Marge % (Axe D)",cls:"xl-hdr"}],
      [{v:"T1"},{v:"45 000",cls:"xl-num"},{v:"22 %",cls:"xl-num xl-ok"}],
      [{v:"T2"},{v:"62 000",cls:"xl-num"},{v:"28 %",cls:"xl-num xl-ok"}],
      [{v:"T3"},{v:"58 000",cls:"xl-num"},{v:"25 %",cls:"xl-num"}]
    ],
    visual: `<svg viewBox="0 0 280 76" style="width:100%;max-width:340px;height:76px;display:block;margin-top:8px"><rect x="30" y="26" width="36" height="42" rx="4" fill="#107c41"/><rect x="115" y="10" width="36" height="58" rx="4" fill="#107c41"/><rect x="200" y="16" width="36" height="52" rx="4" fill="#107c41"/><polyline points="48,32 133,14 218,22" fill="none" stroke="#ffc024" stroke-width="3"/><circle cx="48" cy="32" r="4" fill="#ffc024"/><circle cx="133" cy="14" r="4" fill="#ffc024"/><circle cx="218" cy="22" r="4" fill="#ffc024"/></svg>`,
    note: "L'axe secondaire à droite permet de lire les % clairement au-dessus des barres en milliers."
  },
  20: {
    file: "Jour20_Sparklines.xlsx", sheet: "Suivi_Mensuel", ribbon: "Insertion ▸ Graphiques Sparkline · Point haut / Point bas",
    active: "E2", status: "Échelle Min/Max uniformisée sur tout le groupe",
    rows: [
      [{v:"Produit",cls:"xl-hdr"},{v:"T1",cls:"xl-hdr"},{v:"T2",cls:"xl-hdr"},{v:"T3",cls:"xl-hdr"},{v:"Sparkline",cls:"xl-hdr"}],
      [{v:"Clavier"},{v:"12",cls:"xl-num"},{v:"25",cls:"xl-num"},{v:"31",cls:"xl-num"},{v:"📈 ↗",cls:"xl-ok xl-bold"}],
      [{v:"Souris"},{v:"40",cls:"xl-num"},{v:"22",cls:"xl-num"},{v:"15",cls:"xl-num"},{v:"📉 ↘",cls:"xl-bad xl-bold"}],
      [{v:"Écran"},{v:"8",cls:"xl-num"},{v:"14",cls:"xl-num"},{v:"14",cls:"xl-num"},{v:"📊 →",cls:"xl-bold"}]
    ],
    note: "Chaque ligne intègre son mini-graphique Sparkline directement dans la colonne E."
  },
  21: {
    file: "Jour21_WhatIf_Simulation.xlsx", sheet: "Rentabilite", ribbon: "Données ▸ Analyse scénarios ▸ Valeur cible (Goal Seek)",
    active: "B4", status: "Cible : Bénéfice = 5 000  →  Prix calculé = 250",
    rows: [
      [{v:"Paramètre",cls:"xl-hdr"},{v:"Scénario Réaliste",cls:"xl-hdr"},{v:"Scénario Optimiste",cls:"xl-hdr"}],
      [{v:"Prix unitaire (variable)",cls:"xl-bold"},{v:"250",cls:"xl-num xl-ok"},{v:"300",cls:"xl-num"}],
      [{v:"Quantité vendue"},{v:"40",cls:"xl-num"},{v:"50",cls:"xl-num"}],
      [{v:"Bénéfice (Formule)",cls:"xl-bold"},{v:"5 000",f:"=(B2-125)*B3",cls:"xl-num xl-bold xl-ok"},{v:"8 750",f:"=(C2-125)*C3",cls:"xl-num xl-bold"}]
    ],
    note: "Valeur cible ajuste B2 automatiquement pour que la formule en B4 atteigne exactement 5 000."
  },
  22: {
    file: "Jour22_Protection.xlsx", sheet: "Saisie_Securisee", ribbon: "Révision ▸ Protéger la feuille · Ctrl+1 (Déverrouiller)",
    active: "B2", status: "🔒 Feuille protégée · Seules les cases vertes sont saisissables",
    rows: [
      [{v:"Champ",cls:"xl-hdr"},{v:"Zone de saisie",cls:"xl-hdr"},{v:"État Protection",cls:"xl-hdr"}],
      [{v:"Quantité commandée"},{v:"15",f:"Déverrouillée (saisie libre)",cls:"xl-num xl-ok"},{v:"🔓 Modifiable",cls:"xl-ok"}],
      [{v:"Prix unitaire"},{v:"500",f:"Verrouillée",cls:"xl-num"},{v:"🔒 Protégé",cls:"xl-muted"}],
      [{v:"Total à payer"},{v:"7 500",f:"=B2*B3",cls:"xl-num xl-bold"},{v:"🔒 Formule protégée",cls:"xl-muted"}]
    ],
    note: "Déverrouille B2 via Ctrl+1 avant d'activer Révision → Protéger la feuille pour bloquer uniquement les formules."
  },
  23: {
    file: "Jour23_Import_Export.xlsx", sheet: "Import_CSV", ribbon: "Données ▸ Texte/CSV (UTF-8) · Mise en page ▸ Export PDF",
    active: "A1", status: "Encodage UTF-8 · Paysage · Ajuster à 1 page en largeur",
    rows: [
      [{v:"ID",cls:"xl-hdr"},{v:"Nom (UTF-8 OK)",cls:"xl-hdr"},{v:"Ville",cls:"xl-hdr"},{v:"Montant",cls:"xl-hdr"}],
      [{v:"101"},{v:"Élodie M."},{v:"Kinshasa"},{v:"45 000",cls:"xl-num"}],
      [{v:"102"},{v:"Cédric K."},{v:"Goma"},{v:"32 500",cls:"xl-num"}],
      [{v:"Zone d'impression"},{v:"A1:D3",cls:"xl-muted"},{v:"PDF : Paysage",cls:"xl-ok"},{v:"1 page large",cls:"xl-ok"}]
    ],
    note: "Passer par Données → Texte/CSV (UTF-8) préserve les accents (Élodie, Cédric) et sépare proprement les colonnes."
  },
  24: {
    file: "Jour24_PowerQuery.xlsx", sheet: "Table_Propre", ribbon: "Données ▸ Power Query · Supprimer doublons · Fusionner",
    active: "B2", status: "Requête actualisée · 4 étapes enregistrées",
    rows: [
      [{v:"Étape Power Query",cls:"xl-hdr"},{v:"Avant",cls:"xl-hdr"},{v:"Après (Automatisé)",cls:"xl-hdr"}],
      [{v:"1. Supprimer espaces"},{v:"\"  alice  \""},{v:"\"alice\"",cls:"xl-ok"}],
      [{v:"2. Supprimer doublons"},{v:"124 lignes"},{v:"98 lignes uniques",cls:"xl-ok"}],
      [{v:"3. Fusionner Tarifs"},{v:"Code seul"},{v:"Code + Prix joint",cls:"xl-ok"}]
    ],
    note: "Un clic sur Données → Actualiser tout rejoue l'intégralité du pipeline de nettoyage Power Query."
  },
  25: {
    file: "Jour25_Dashboard_Design.xlsx", sheet: "Dashboard", ribbon: "Tableau de bord ▸ Hiérarchie 5 secondes · 3 KPI max",
    active: "A1", status: "Contrôle cohérence : Écart Source = 0 ✅",
    rows: [
      [{v:"KPI 1 · CA TOTAL",cls:"xl-hdr"},{v:"KPI 2 · MARGE",cls:"xl-hdr"},{v:"KPI 3 · OBJECTIF",cls:"xl-hdr"}],
      [{v:"148 500 $",cls:"xl-num xl-bold xl-ok"},{v:"26,4 %",cls:"xl-num xl-bold xl-ok"},{v:"✅ Atteint (+12 %)",cls:"xl-ok xl-bold"}],
      [{v:"Tendance mensuelle"},{v:"Jan ↗ Fév ↗ Mar",cls:"xl-muted"},{v:"Contrôle : = 0",f:"=148500-148500",cls:"xl-ok"}]
    ],
    note: "KPI en haut, graphiques au centre, palette sobre de 2–3 couleurs et cellule de contrôle = 0."
  },
  26: {
    file: "Jour26_Dashboard_Interactif.xlsx", sheet: "Pilotage", ribbon: "Segment ▸ Connexions de rapport (2 TCD liés)",
    active: "B2", status: "Filtre actif : Kinshasa · Tous les graphiques synchronisés",
    rows: [
      [{v:"Segment : Ville",cls:"xl-hdr"},{v:"CA Filtré",cls:"xl-hdr"},{v:"Statut Seuil",cls:"xl-hdr"}],
      [{v:"[✓ Kinshasa]",cls:"xl-ok xl-bold"},{v:"82 400 $",cls:"xl-num xl-bold"},{v:"✅ Objectif",f:"=SI(82400>=50000;\"✅ Objectif\";\"⚠️ Alerte\")",cls:"xl-ok"}],
      [{v:"[  Goma]",cls:"xl-muted"},{v:"(Lié au même TCD)",cls:"xl-muted"},{v:"Connexions : 2/2",cls:"xl-ok"}]
    ],
    note: "Un clic sur le Segment met à jour tous les KPI et graphiques connectés simultanément."
  },
  27: {
    file: "Jour27_Macros_Intro.xlsm", sheet: "Automatisation", ribbon: "Développeur ▸ Enregistrer une macro · Alt+F11 (VBA) · .xlsm",
    active: "A1", status: "Format obligatoire : .xlsm (Macro activée)",
    rows: [
      [{v:"En-tête formaté par Macro",cls:"xl-hdr"},{v:"Code VBA généré (Alt+F11)",cls:"xl-hdr"}],
      [{v:"Sub FormaterTitre()",cls:"xl-bold"},{v:"Selection.Font.Bold = True",cls:"xl-muted"}],
      [{v:"  Selection.Interior...",cls:"xl-muted"},{v:"Sauvegarde : .xlsm",cls:"xl-ok xl-bold"}]
    ],
    note: "L'enregistreur écrit le code VBA pour toi ; sauvegarde toujours en .xlsm pour ne pas perdre la macro."
  },
  28: {
    file: "Jour28_Macros_Bouton.xlsm", sheet: "Bouton_Action", ribbon: "Développeur ▸ Références relatives · Affecter une macro",
    active: "B2", status: "Bouton lié à FormaterLigne() en mode relatif",
    rows: [
      [{v:"Ligne sélectionnée",cls:"xl-hdr"},{v:"Action Bouton",cls:"xl-hdr"},{v:"Résultat",cls:"xl-hdr"}],
      [{v:"Ligne 2 (Active)"},{v:"[ ▶ Formater ]",cls:"xl-ok xl-bold"},{v:"Appliqué autour du curseur",cls:"xl-ok"}],
      [{v:"Mode : Relatif",cls:"xl-muted"},{v:"Pas de boucle en enregistreur",cls:"xl-muted"},{v:"VBA : For Each / If",cls:"xl-muted"}]
    ],
    note: "Active « Utiliser les références relatives » pour que ton bouton formate n'importe quelle ligne sélectionnée."
  },
  29: {
    file: "Jour29_Productivite.xlsx", sheet: "Raccourcis", ribbon: "F5 (Atteindre spécial) · Ctrl+F3 (Gestionnaire de noms)",
    active: "B3", status: "Nom défini : Taux_TVA = 0,16",
    rows: [
      [{v:"Raccourci",cls:"xl-hdr"},{v:"Action rapide",cls:"xl-hdr"},{v:"Formule avec Nom",cls:"xl-hdr"}],
      [{v:"Ctrl + Maj + ↓"},{v:"Sélection jusqu'au bord"},{v:"=Prix*Taux_TVA",f:"=500*0.16",cls:"xl-num xl-ok"}],
      [{v:"F5 → Cellules…"},{v:"Isoler vides / erreurs"},{v:"Ctrl+; → 15/12/2026",cls:"xl-muted"}]
    ],
    note: "F5 → Cellules → Erreurs repère instantanément tous les #N/A ou #DIV/0! d'un grand classeur."
  },
  30: {
    file: "Jour30_Projet_Final.xlsx", sheet: "04_Dashboard", ribbon: "Architecture 4 couches : Brutes → Calculs → TCD → Dashboard",
    active: "C2", status: "Projet complet vérifié · Contrôle = 0 ✅",
    rows: [
      [{v:"Onglet",cls:"xl-hdr"},{v:"Rôle",cls:"xl-hdr"},{v:"Outils mobilisés",cls:"xl-hdr"}],
      [{v:"01_Donnees_Brutes"},{v:"Source intacte"},{v:"Power Query / UTF-8"}],
      [{v:"02_Calculs"},{v:"Nettoyage & formules"},{v:"Ctrl+T · SI · RECHERCHEX · INDEX+EQUIV"}],
      [{v:"03_TCD & 04_Dashboard"},{v:"Synthèse & Pilotage"},{v:"TCD · Graphique combiné · Segments · Protection"}]
    ],
    note: "Félicitations ! Ton classeur final sépare clairement les 4 couches et vérifie la cohérence des totaux."
  }
};
