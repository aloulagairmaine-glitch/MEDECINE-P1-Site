// ========== LES 17 MATIÈRES AVEC LEURS COURS ET EXERCICES ==========
const matieres = [
    {
        id: 1,
        nom: "Éléments d'électrostatique et d'électrocinétique",
        cours: [
            { id: 1, titre: "Loi de Coulomb et champ électrique", contenu: "La force entre deux charges électriques est donnée par F = k × q1 × q2 / d². Cette force est attractive si les charges sont opposées, répulsive si elles sont de même signe. Le champ électrique E = F/q." },
            { id: 2, titre: "Circuits électriques et loi d'Ohm", contenu: "La loi d'Ohm : U = R × I. Dans un circuit série, l'intensité est la même partout. Dans un circuit parallèle, la tension est la même aux bornes de chaque branche." },
            { id: 3, titre: "Condensateurs et dipôles RC", contenu: "Un condensateur stocke de l'énergie électrique. Sa charge q = C × U. La constante de temps d'un circuit RC est τ = R × C." }
        ],
        exercices: [
            { id: 1, titre: "Calcul de force électrostatique", contenu: "Deux charges de 2µC et 3µC sont distantes de 5cm. Calculer la force qui s'exerce entre elles." },
            { id: 2, titre: "Loi des mailles", contenu: "Dans un circuit contenant une pile de 9V et deux résistances de 100Ω et 200Ω en série, calculer l'intensité du courant." }
        ]
    },
    {
        id: 2,
        nom: "Mathématiques - statistiques",
        cours: [
            { id: 1, titre: "Probabilités", contenu: "La probabilité d'un événement est un nombre entre 0 et 1. P(A) = nombre de cas favorables / nombre de cas possibles." },
            { id: 2, titre: "Statistiques descriptives", contenu: "La moyenne = somme des valeurs / effectif total. La médiane est la valeur qui partage la série en deux parties égales." }
        ],
        exercices: [
            { id: 1, titre: "Calcul de probabilités", contenu: "On lance un dé à 6 faces. Quelle est la probabilité d'obtenir un nombre pair ?" },
            { id: 2, titre: "Analyse statistique", contenu: "Série : 12, 15, 14, 13, 16. Calculer la moyenne et la médiane." }
        ]
    },
    {
        id: 3,
        nom: "Initiation au traitement de texte",
        cours: [
            { id: 1, titre: "Prise en main de Word", contenu: "Découverte de l'interface : ruban, barre d'outils, zone de saisie. Créer et enregistrer un document." },
            { id: 2, titre: "Mise en forme avancée", contenu: "Styles, tableaux, insertion d'images, en-têtes et pieds de page." }
        ],
        exercices: [
            { id: 1, titre: "TP 1 : Créer un CV", contenu: "Réalisez un CV formaté avec titres, puces et mise en page professionnelle." },
            { id: 2, titre: "TP 2 : Rapport avec tableau", contenu: "Créez un rapport contenant un tableau de données." }
        ]
    },
    {
        id: 4,
        nom: "Biophysique générale",
        cours: [
            { id: 1, titre: "Rayonnements", contenu: "La radioactivité : émission de particules alpha, beta, gamma. Demi-vie : temps pour que la moitié des noyaux se désintègrent." },
            { id: 2, titre: "Biomembranes", contenu: "Potentiel de membrane : différence de charge de part et d'autre de la membrane. Loi de Nernst." }
        ],
        exercices: [
            { id: 1, titre: "Décroissance radioactive", contenu: "Un échantillon a une demi-vie de 10 ans. Quelle fraction reste après 30 ans ?" },
            { id: 2, titre: "Potentiel de membrane", contenu: "Calculer le potentiel d'équilibre du potassium (K+) si [K+]int = 150mM et [K+]ext = 5mM." }
        ]
    },
    {
        id: 5,
        nom: "Chimie organique : structure et fonctions",
        cours: [
            { id: 1, titre: "Nomenclature", contenu: "Règles IUPAC : identifier la chaîne principale, numéroter, nommer les substituants." },
            { id: 2, titre: "Groupes fonctionnels", contenu: "Les alcools (-OH), aldéhydes (-CHO), acides carboxyliques (-COOH), amines (-NH2)." }
        ],
        exercices: [
            { id: 1, titre: "Nommer des molécules", contenu: "Donnez le nom des molécules : CH3-CH2-OH, CH3-CHO, CH3-COOH." },
            { id: 2, titre: "Identifier les fonctions", contenu: "Reconnaître les groupes fonctionnels dans les molécules données." }
        ]
    },
    {
        id: 6,
        nom: "Division cellulaire et reproduction",
        cours: [
            { id: 1, titre: "Mitose", contenu: "Division équationnelle : prophase, métaphase, anaphase, télophase. Une cellule mère donne 2 cellules filles identiques." },
            { id: 2, titre: "Méiose", contenu: "Division réductionnelle : 2 divisions successives. 1 cellule donne 4 cellules filles haploïdes." }
        ],
        exercices: [
            { id: 1, titre: "EXO 1 ", contenu:  " <p> <h3>QUESTIONS EN EMBRYOLOGIE</h3><h3>I. QCM</h3><h3>1. Dans la régulation du cycle cellulaire</h3><h3>a. La protéine du rétinoblastome (Rb) freine le cycle lorsqu'elle est activée</h3><h3>b. La protéine du rétinoblastome (Rb) freine le cycle lorsqu'elle est inactivée</h3><h3>c. La protéine du rétinoblastome (Rb) fait progresser le cycle lorsqu'elle est activée</h3><h3>d. Toutes les réponses sont justes</h3><h3>e. Toutes les réponses sont fausses</h3><h3>2. Les cellules qui participent à la formation de la villosité choriale sont</h3><h3>a. Le syncytiotrophoblaste</h3><h3>b. Le mésenchyme extraembryonnaire</h3><h3>c. Le cytotrophoblaste</h3><h3>d. L'embryoblaste</h3><h3>e. Toutes les réponses sont fausses</h3><h3>3. Parmi les positions suivantes concernant la ligne primitive, la/lesquelles est/sont exactes</h3><h3>a. Elle marque l'ébauche du système nerveux central</h3><h3>b. Elle se forme au niveau de l'épiblate</h3><h3>c. Elle se forme après l'ébauche du système nerveux</h3><h3>d. Elle se déroule au cours de la 3ème semaine de développement</h3><h3>e. Toutes les réponses sont fausses</h3><h3>4. Parmi les évènements suivants le/lesquels surviennent au cours de la 3ème semaine de développement</h3><h3>a. L'implantation de l'œuf fécondé</h3><h3>b. La gastrulation</h3><h3>c. L'apparition des îlots sanguins</h3><h3>d. L'apparition du diverticule allantoïdien</h3><h3>e. Toutes les réponses sont fausses</h3><h3>5. Le cœlome interne</h3><h3>a. Se forme durant la 2ème semaine de développement</h3><h3>b. Se forme durant la 1ère semaine de développement</h3><h3>c. Se forme durant la 3ème semaine de développement</h3><h3>d. Dérive du mésoblaste intermédiaire</h3><h3>e. Toutes les réponses sont fausses</h3><h3>6. Les somites dérivent de</h3><h3>a. Mésoblaste primitif</h3><h3>b. Mésoblaste intermédiaire</h3><h3>c. Mésoblaste latéral</h3><h3>d. Ectoblaste</h3><h3>e. Endoblaste</h3><h3>7. Malformations</h3><h3>a. Est une absence de fermeture du neuropore antérieur</h3><h3>b. Est une absence de fermeture du neuropore postérieur</h3><h3>c. Est une absence de fusion des plis neuraux</h3><h3>d. Absence de fermeture de la paroi abdominale</h3><h3>e. Toutes les réponses sont fausses</h3><h3>8. Le canal neurenterique</h3><h3>a. Apparait durant la 4ème semaine</h3><h3>b. Fait communiquer cavité amniotique et cavité du lécithocèle secondaire</h3><h3>c. Fait communiquer cavité amniotique et cavité du lécithocèle primaire</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>9. Le lécithocèle secondaire</h3><h3>a. Se forme durant la 1ère semaine</h3><h3>b. Se forme en même temps que la membrane de Heuser</h3><h3>c. Se forme durant la 4ème semaine</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>10. Parmi les évènements suivants le/lesquels surviennent au cours de la 2ème semaine de développement</h3><h3>a. La formation de l'embryon didermique</h3><h3>b. La circulation du sang maternel à l'intérieur des villosités</h3><h3>c. La différenciation du trophoblaste en deux couches</h3><h3>d. L'apparition des îlots sanguins</h3><h3>e. La gastrulation</h3><h3>11. Parmi les propositions relatives à la première semaine de développement, la/lesquelles est/sont exacte(s)</h3><h3>a. La fécondation a lieu dans le 1/3 externe de la trompe utérine</h3><h3>b. A J4-J5, le blastocyste est libre dans la cavité utérine</h3><h3>c. L'œuf fécondé est au stade de morula</h3><h3>d. Mise en place du 2ème feuillet : endoblaste</h3><h3>12. La grossesse mono-choriale mono-amniotique :</h3><h3>a. Provient d'une division au stade 2 blastomères</h3><h3>b. Peut donner de vrais jumeaux</h3><h3>c. Est monozygotique</h3><h3>d. Peut donner de faux jumeaux</h3><h3>e. Toutes les réponses sont fausses</h3><h3>13. La nidation</h3><h3>a. Se fait normalement dans l'utérus</h3><h3>b. Concerne le blastocyste</h3><h3>c. Requiert la formation du syncytiotrophoblaste</h3><h3>d. S'effectue à la 3ème semaine de développement</h3><h3>e. Toutes les réponses sont fausses</h3><h3>14. A propos du métabolisme de l'ADN</h3><h3>a. La transcription se déroule dans le cytoplasme</h3><h3>b. La traduction se déroule dans le nucléoplasme</h3><h3>c. Tout le génome humain est traduit</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>15. Du mésoblaste devient</h3><h3>a. Les somites</h3><h3>b. Les néphrotomes</h3><h3>c. Les placodes</h3><h3>d. Les lames splanchnopleure et somatopleure</h3><h3>16. La capacitation des spermatozoïdes consiste aux remaniements suivants de la membrane plasmique des spermatozoïdes :</h3><h3>a. Modifications des constituants lipoprotéiques et glucidiques</h3><h3>b. Diminution des charges négatives</h3><h3>c. Démasquage d'antigènes de surface impliqués dans la reconnaissance des gamètes</h3><h3>d. Toutes les réponses</h3><h3>17. La traversée de l'épididyme permet</h3><h3>a. Acquisition de la mobilité</h3><h3>b. L'aptitude de se fixer à la zone pellucide</h3><h3>c. La répression du pouvoir fécondant</h3><h3>d. La capacitation des spermatozoïdes</h3><h3>18. La 2ème semaine de développement embryonnaire est caractérisée par</h3><h3>a. L'implantation de l'œuf dans la muqueuse utérine ou nidation</h3><h3>b. La transformation du bouton embryonnaire en disque embryonnaire</h3><h3>c. Le début de la sécrétion des gonadotrophines par le trophoblaste</h3><h3>d. Toutes les propositions</h3><h3>19. La réaction de l'endomètre à la nidation fait apparaitre :</h3><h3>a. La caduque basilaire entre l'œuf et la paroi utérine</h3><h3>b. La caduque choriale site de la partie maternelle du placenta</h3><h3>c. La caduque ovulaire ou réfléchie entre l'œuf et la cavité utérine</h3><h3>d. La caduque périétale pour le reste de l'endomètre</h3><h3>20. Au cours de la 2ème semaine de développement</h3><h3>a. Le blastocyste se débarrasse de la zone pellucide</h3><h3>b. Le trophoblaste assure la nidation</h3><h3>c. La nidation se fait dans la zone fonctionnelle de l'endomètre</h3><h3>d. L'endomètre est le siège de la réaction déciduale et de réaction immunitaire</h3><h3>e. Le blastocèle devient le lécithocèle</h3><h3>21. A la 3ème semaine de développement embryonnaire</h3><h3>a. Le lécithocèle secondaire émet dans le pédicule embryonnaire, le diverticule allantoïdien</h3><h3>b. Les cellules germinales primordiales apparaissent dans le mésenchyme extra-embryonnaire</h3><h3>c. Le bouton embryonnaire donne l'embryon didermique</h3><h3>d. Des îlots de Wolff et Pander apparaissent dans le mésenchyme extra-embryonnaire</h3><h3>e. Des villosités choriales naissent de la sphère choriale</h3><h3>22. La zone pellucide assure la fonction suivante</h3><h3>a. La segmentation des blastomères</h3><h3>b. La formation du blastocyste</h3><h3>c. La migration de l'œuf fécondé</h3><h3>d. La protection contre la nidation dans la trompe utérine</h3><h3>e. La formation de la morula</h3><h3>23. La fécondation a pour conséquence :</h3><h3>a. La polyspermie</h3><h3>b. L'achèvement de la méiose II</h3><h3>c. La formation des deux pronucleus</h3><h3>d. La réaction corticale</h3><h3>e. L'activation du métabolisme de l'œuf</h3><h3>24. A propos des caractères congénitaux / héréditaires</h3><h3>a. Le caractère congénital est parfois absent à la naissance</h3><h3>b. Le caractère congénital est toujours visible à la naissance</h3><h3>c. Le caractère congénital est toujours héréditaire</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>25. A propos des annexes embryonnaires</h3><h3>a. Le cordon ombilical en est un exemple</h3><h3>b. Leur génome est le même que celui du fœtus</h3><h3>c. Ils dérivent du zygote</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>26. Le liquide amniotique</h3><h3>a. On y trouve des produits issus du métabolisme fœtal</h3><h3>b. Il possède une origine exclusivement maternelle</h3><h3>c. Joue une fonction protectrice de l'embryon</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>27. La division des cellules somatiques</h3><h3>a. Elle est encore appelée scissiparité</h3><h3>b. Elle se déroule durant tout le cycle cellulaire</h3><h3>c. Elle suit la phase G1</h3><h3>d. Toutes les réponses sont fausses</h3><h3>e. Toutes les réponses sont justes</h3><h3>28. La molécule ADNmt</h3><h3>a. Existe seulement sous une seule copie dans le génome</h3><h3>b. Est une molécule circulaire</h3><h3>c. Est dépourvue d'histones</h3><h3>d. Toutes les réponses sont justes</h3><h3>e. Toutes les réponses sont fausses</h3><h3>29. Le cumulus oophorus est une couche cellulaire entourant</h3><h3>a. Le follicule primordial</h3><h3>b. Le follicule de Graff</h3><h3>c. L'ovocyte II</h3><h3>d. Toutes les réponses sont justes</h3><h3>e. Toutes les réponses sont fausses</h3><h3>30. Le blastocyste comprend</h3><h3>a. La morula</h3><h3>b. Le trophoblaste</h3><h3>c. L'embryoblaste</h3><h3>d. Le blastocèle</h3><p> <p> <h3>RÉPONSES QCM</h3><h3>1	2	3	4	5	6	7	8	9	10</h3><h3>___	___	___	___	___	___	___	___	___	___</h3><h3>11	12	13	14	15	16	17	18	19	20</h3><h3>___	___	___	___	___	___	___	___	___	___</h3><h3>21	22	23	24	25	26	27	28	29	30</h3><h3>___	___	___	___	___	___	___	___	___	___</h3><p>" },
            { id: 2, titre: "Caryotype", contenu: "Un caryotype montre 47 chromosomes avec 21 en triple. Quel est le diagnostic ?" }
        ]
    },
    {
        id: 7,
        nom: "Biologie cellulaire : Structure de la cellule",
        cours: [
            { id: 1, titre: "Organites cellulaires", contenu:" chondries (énergie), ribosomes (synthèse protéique), appareil de Golgi (transport)." },
            { id: 2, titre: "Membrane plasmique", contenu: "Modèle de la mosaïque fluide : bicouche lipidique, protéines transmembranaires, transport actif/passif." }
        ],
        exercices: [
            { id: 1, titre: " EXO 1", contenu: "Dessiner une cellule eucaryote et légender ses principaux organites." },
            { id: 2, titre: "QCM sur les organites", contenu: "20 questions à choix multiples sur les fonctions des organites." }
        ]
    },
    {
        id: 8,
        nom: "Équilibres chimiques en solution",
        cours: [
            { id: 1, titre: "pH et acidité", contenu: "pH = -log[H+]. Acide fort : pH = -log(C). Acide faible : pH = 1/2(pKa - log C)." },
            { id: 2, titre: "Solutions tampons", contenu: "Un tampon maintient le pH stable. pH = pKa + log([base]/[acide])." }
        ],
        exercices: [
            { id: 1, titre: "Calcul de pH", contenu: "Calculer le pH d'une solution HCl à 0,01 mol/L." },
            { id: 2, titre: "Préparation de tampon", contenu: "Combien d'acide acétique et d'acétate de sodium pour un tampon pH 4,76 ? (pKa=4,76)" }
        ]
    },
    {
        id: 9,
        nom: "Éléments de thermodynamique chimique",
        cours: [
            { id: 1, titre: "Premier principe", contenu: "ΔU = Q + W. L'énergie se conserve. Enthalpie H = U + PV." },
            { id: 2, titre: "Second principe", contenu: "ΔS ≥ 0. L'entropie d'un système isolé ne peut que croître." }
        ],
        exercices: [
            { id: 1, titre: "Bilan énergétique", contenu: "Calculer ΔH pour une réaction à pression constante." },
            { id: 2, titre: "Entropie de réaction", contenu: "Déterminer le sens spontané d'une réaction à partir de ΔG = ΔH - TΔS." }
        ]
    },
    {
        id: 10,
        nom: "Physiologie générale",
        cours: [
            { id: 1, titre: "Homéostasie", contenu: "Maintien de l'équilibre interne : température, pH, glycémie. Boucles de rétrocontrôle." },
            { id: 2, titre: "Système nerveux", contenu: "Potentiel d'action : dépolarisation, repolarisation. Transmission synaptique." }
        ],
        exercices: [
            { id: 1, titre: "Boucle de régulation", contenu: "Schématiser le rétrocontrôle de la glycémie par l'insuline." },
            { id: 2, titre: "Neurophysiologie", contenu: "Citer les étapes du potentiel d'action." }
        ]
    },
    {
        id: 11,
        nom: "Génétique fondamentale et appliquée",
        cours: [
            { id: 1, titre: "Lois de Mendel", contenu: "Première loi (uniformité des hybrides), deuxième loi (ségrégation indépendante)." },
            { id: 2, titre: "ADN et réplication", contenu: "Structure double hélice, paires de bases A-T, C-G. Réplication semi-conservative." }
        ],
        exercices: [
            { id: 1, titre: "Échiquier de Punnett", contenu: "Croisement de deux hétérozygotes Aa × Aa. Quelles proportions génotypiques et phénotypiques ?" },
            { id: 2, titre: "Arbre généalogique", contenu: "Analyser la transmission d'un caractère dans un arbre généalogique." }
        ]
    },
    {
        id: 12,
        nom: "Parasitologie - Entomologie",
        cours: [
            { id: 1, titre: "Parasites sanguins", contenu: "Plasmodium (paludisme), trypanosome (maladie du sommeil). Cycles de vie." },
            { id: 2, titre: "Insectes vecteurs", contenu: "Moustiques, mouches tsé-tsé, tiques : rôles dans la transmission des maladies." }
        ],
        exercices: [
            { id: 1, titre: "Cycle du paludisme", contenu: "Décrire le cycle de Plasmodium chez l'homme et le moustique Anopheles." },
            { id: 2, titre: "Identification", contenu: "À partir de photos, identifier le parasite (Plasmodium, Trypanosoma, Leishmania)." }
        ]
    },
    {
        id: 13,
        nom: "Botanique",
        cours: [
            { id: 1, titre: "Anatomie végétale", contenu: "Tissus : parenchyme, collenchyme, sclérenchyme. Organes : racine, tige, feuille." },
            { id: 2, titre: "Plantes médicinales", contenu: "Principes actifs : alcaloïdes, flavonoïdes, tanins. Plantes usuelles en pharmacopée." }
        ],
        exercices: [
            { id: 1, titre: "Classification végétale", contenu: "Classer les plantes : algues, bryophytes, ptéridophytes, gymnospermes, angiospermes." },
            { id: 2, titre: "Reconnaître des plantes", contenu: "À partir de photos, identifier des plantes médicinales courantes." }
        ]
    },
    {
        id: 14,
        nom: "Anatomie : Système squelettique, articulaire, musculaire",
        cours: [
            { id: 1, titre: "Ostéologie", contenu: "Os du crâne, colonne vertébrale, membres supérieurs et inférieurs." },
            { id: 2, titre: "Arthrologie et myologie", contenu: "Types d'articulations : mobiles, semi-mobiles, fixes. Principaux muscles." }
        ],
        exercices: [
            { id: 1, titre: "Schéma à légender", contenu: "Légender un squelette humain avec les principaux os." },
            { id: 2, titre: "QCM anatomie", contenu: "Questions sur les articulations et les mouvements possibles." }
        ]
    },
    {
        id: 15,
        nom: "Biochimie métabolique",
        cours: [
            { id: 1, titre: "Glycolyse", contenu: "10 étapes, transformation du glucose en pyruvate. Production de 2 ATP et 2 NADH." },
            { id: 2, titre: "Cycle de Krebs", contenu: "Cycle dans la mitochondrie. Production de NADH, FADH2 et ATP." }
        ],
        exercices: [
            { id: 1, titre: "Bilan ATP d'une molécule de glucose", contenu: "Calculer le nombre total d'ATP produits (glycolyse + Krebs + chaîne respiratoire)." },
            { id: 2, titre: "Voies métaboliques", contenu: "Compléter un schéma de la glycolyse avec les enzymes clés." }
        ]
    },
    {
        id: 16,
        nom: "Biochimie structurale",
        cours: [
            { id: 1, titre: "cours ", contenu: " Biochimie Structurale.  Les macromolécules : Définition, rôle, classification, structure, propriétés, intérêt biologique et nutritionnel." },
        ],
        exercices: [
            { id: 1, titre: "Acides aminés", contenu: "Identifier les acides aminés polaires, apolaires, chargés." },
            { id: 2, titre: "Structure des protéines", contenu: "Reconnaître les différents niveaux de structure sur des schémas." }
        ]
    }
];

// ========== GESTION DE L'APPLICATION ==========
let currentState = {
    screen: "home", // home, matiere, dossiers, liste, detail
    selectedMatiere: null,
    selectedType: null, // 'cours' ou 'exercices'
    selectedElement: null
};

function render() {
    const main = document.getElementById('main-content');

    if (currentState.screen === "home") {
        renderHome(main);
    } else if (currentState.screen === "matiere") {
        renderMatiere(main);
    } else if (currentState.screen === "dossiers") {
        renderDossiers(main);
    } else if (currentState.screen === "liste") {
        renderListe(main);
    } else if (currentState.screen === "detail") {
        renderDetail(main);
    }
}

function renderHome(container) {
    container.innerHTML = `
        <div class="grid-matières">
            ${matieres.map(m => `
                <div class="matière-card" onclick="selectMatiere(${m.id})">
                    <div class="matière-header">
                        <div class="numéro-matière">${m.id}</div>
                    </div>
                    <div class="matière-nom">${m.nom}</div>
                    <div class="matière-stats">
                        <span>📖 ${m.cours.length} cours</span>
                        <span>✏️ ${m.exercices.length} exercices</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderMatiere(container) {
    const m = currentState.selectedMatiere;
    container.innerHTML = `
        <button class="btn-back" onclick="goBack()">← Retour à l'accueil</button>
        <div class="dossiers-container">
            <div class="dossier-card" onclick="goToDossiers('cours')">
                <div class="dossier-icone">📘</div>
                <div class="dossier-titre">Cours</div>
                <div class="dossier-nb">${m.cours.length} leçons</div>
            </div>
            <div class="dossier-card" onclick="goToDossiers('exercices')">
                <div class="dossier-icone">✏️</div>
                <div class="dossier-titre">Exercices</div>
                <div class="dossier-nb">${m.exercices.length} exercices</div>
            </div>
        </div>
    `;
}

function renderDossiers(container) {
    const m = currentState.selectedMatiere;
    const type = currentState.selectedType;
    const elements = type === 'cours' ? m.cours : m.exercices;
    const titre = type === 'cours' ? '📘 Cours' : '✏️ Exercices';

    container.innerHTML = `
        <button class="btn-back" onclick="goBack()">← Retour</button>
        <div class="liste-container">
            <div class="liste-titre">${titre} - ${m.nom.substring(0, 50)}...</div>
            ${elements.map((elem, idx) => `
                <div class="liste-item" onclick="goToDetail(${elem.id})">
                    <span class="item-numéro">${idx + 1}</span>
                    <span class="item-titre">${elem.titre}</span>
                    <span class="item-fleche">→</span>
                </div>
            `).join('')}
        </div>
    `;
}

function renderListe(container) {
    renderDossiers(container);
}

function renderDetail(container) {
    const m = currentState.selectedMatiere;
    const type = currentState.selectedType;
    const element = currentState.selectedElement;
    const typeTexte = type === 'cours' ? 'Cours' : 'Exercice';

    container.innerHTML = `
        <button class="btn-back" onclick="goBack()">← Retour à la liste</button>
        <div class="detail-container">
            <div class="detail-titre">${typeTexte} : ${element.titre}</div>
            <div class="detail-separateur"></div>
            <div class="detail-contenu">
                ${element.contenu}
            </div>
            <div class="detail-note">
                📌 Pour ajouter plus de contenu (images, PDF, schémas), vous pouvez remplacer ce texte par vos propres documents.
            </div>
        </div>
    `;
}

// ========== FONCTIONS DE NAVIGATION ==========
function selectMatiere(id) {
    currentState.selectedMatiere = matieres.find(m => m.id === id);
    currentState.screen = "matiere";
    render();
}

function goToDossiers(type) {
    currentState.selectedType = type;
    currentState.screen = "dossiers";
    render();
}

function goToDetail(elementId) {
    const m = currentState.selectedMatiere;
    const type = currentState.selectedType;
    const elements = type === 'cours' ? m.cours : m.exercices;
    currentState.selectedElement = elements.find(e => e.id === elementId);
    currentState.screen = "detail";
    render();
}

function goBack() {
    if (currentState.screen === "detail") {
        currentState.screen = "dossiers";
    } else if (currentState.screen === "dossiers") {
        currentState.screen = "matiere";
    } else if (currentState.screen === "matiere") {
        currentState.screen = "home";
        currentState.selectedMatiere = null;
        currentState.selectedType = null;
    }
    render();
}

// ========== DÉMARRAGE ==========
render();