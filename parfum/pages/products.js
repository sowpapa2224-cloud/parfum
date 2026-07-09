/* ==========================================================================
   LUMA — Données produits
   Remplace les champs "image" par tes vraies photos (voir img/README).
   Chaque produit a un "id" unique utilisé dans produit.html?id=...
   ========================================================================== */

const LUMA_IMG = [
    "IMAGES/liquidbrun.jpg",       // Index 0
    "IMAGES/sultan9.jpg",          // Index 1
    "IMAGES/ouldmalick.jpg",       // Index 2 (non utilisé — produit retiré)
    "IMAGES/super vanille.jpg",    // Index 3 (non utilisé — produit retiré)
    "IMAGES/boisintense.jpg",      // Index 4 (non utilisé — produit retiré)
    "IMAGES/oudenvoutant.jpg",     // Index 5
    "IMAGES/blubayahmad.jpg",      // Index 6
    "IMAGES/casanova.jpg",         // Index 7
    "IMAGES/musam2.jpg",           // Index 8
    "IMAGES/SUPREMME VANILLE.jpg", // Index 9
    "IMAGES/pousiers dors.jpeg",   // Index 10
    "IMAGES/scandal.jpg",          // Index 11
    "IMAGES/musk.jpeg",            // Index 12
    "IMAGES/bienco.jpg",           // Index 13
    "IMAGES/cacount1.jpg",         // Index 14
    "IMAGES/kim k.jpeg",           // Index 15
    "IMAGES/KAY ALI.jpg",          // Index 16
    "IMAGES/kayali25.jpg",         // Index 17
    "IMAGES/ange ou demon.jpg",    // Index 18
    "IMAGES/good girls.jpg",       // Index 19
    "IMAGES/block opieum.jpg",     // Index 20
    "IMAGES/linterdit.jpg",        // Index 21
    "IMAGES/hype1.jpg",            // Index 22
    "IMAGES/hibis.jpg",            // Index 23
    "IMAGES/oud m.jpg",            // Index 24
    "IMAGES/one1.jpg",             // Index 25
    "IMAGES/hibis.jpg",            // Index 26
];
function limg(i) { return LUMA_IMG[i % LUMA_IMG.length]; }

const LUMA_PRODUCTS = [
  {
    id: "liquid-brun",
    nom: "Liquid Brun",
    marque: "Lattafa",
    prix: 45000,
    categorie: "Homme",
    famille: "Boisé Ambré",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.5,
    avis: 128,
    image: limg(0),
    imageHover: limg(0),
    description: "Un sillage boisé et ambré, sublimé par des notes de tabac et de vanille tonka.",
    notesTete: "Bergamote, Poivre rose",
    notesCoeur: "Tabac, Cannelle",
    notesFond: "Ambre, Vanille tonka, Bois de santal",
    stock: true
  },
  {
    id: "sultanat-9",
    nom: "Sultanat 9",
    marque: "Collection Prestige Paris",
    prix: 52000,
    categorie: "Homme",
    famille: "Oriental Épicé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.7,
    avis: 94,
    image: limg(1),
    imageHover: limg(1),
    description: "Un hommage à la royauté orientale, porté par l'oud et le safran.",
    notesTete: "Safran, Cardamome",
    notesCoeur: "Rose de Damas, Oud",
    notesFond: "Musc blanc, Benjoin",
    stock: true
  },
  {
    id: "oud-envoutant",
    nom: "Oud Envoûtant",
    marque: "de Paris",
    prix: 47000,
    categorie: "Mixte",
    famille: "Oud Oriental",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.4,
    avis: 55,
    image: limg(5),
    imageHover: limg(5),
    description: "Un oud mystérieux et captivant, entre résines chaudes et épices rares.",
    notesTete: "Cannelle, Safran",
    notesCoeur: "Oud, Patchouli",
    notesFond: "Ambre, Musc",
    stock: true
  },
  {
    id: "blue-by-ahmed",
    nom: "Blue by Ahmed",
    marque: "Ahmed",
    prix: 36000,
    categorie: "Homme",
    famille: "Aquatique Boisé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.3,
    avis: 82,
    image: limg(6),
    imageHover: limg(6),
    description: "Une fraîcheur aquatique portée par un fond boisé discret, pour un usage quotidien.",
    notesTete: "Pamplemousse, Menthe marine",
    notesCoeur: "Lavande, Épices douces",
    notesFond: "Bois de cèdre, Musc",
    stock: true
  },
  {
    id: "casanova-oud-al-malick",
    nom: "Casanova",
    marque: "Collection Oud Al Malick",
    prix: 54000,
    categorie: "Homme",
    famille: "Chypré Boisé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.6,
    avis: 47,
    image: limg(7),
    imageHover: limg(7),
    description: "Un séducteur discret, entre chyprée et bois nobles, pour une présence assumée.",
    notesTete: "Bergamote, Poivre noir",
    notesCoeur: "Cuir, Patchouli",
    notesFond: "Bois de santal, Ambre",
    stock: true
  },
  {
    id: "musamam-lattafa",
    nom: "Musamam",
    marque: "Lattafa",
    prix: 39000,
    categorie: "Homme",
    famille: "Musqué Boisé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.4,
    avis: 103,
    image: limg(8),
    imageHover: limg(8),
    description: "Un musc profond et boisé, idéal pour une signature discrète et durable.",
    notesTete: "Bergamote, Safran",
    notesCoeur: "Bois de oud, Épices",
    notesFond: "Musc, Ambre",
    stock: true
  },
  {
    id: "supreme-vanille-convivium",
    nom: "Suprême Vanille",
    marque: "Convivium de Paris",
    prix: 15000,
    categorie: "Mixte",
    famille: "Gourmand Vanillé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.5,
    avis: 39,
    image: limg(9),
    imageHover: limg(9),
    description: "Un gourmand raffiné à la vanille suprême, doux et enveloppant.",
    notesTete: "Mandarine, Amande",
    notesCoeur: "Caramel, Fleur d'oranger",
    notesFond: "Vanille, Fève tonka",
    stock: true
  },
  {
    id: "poussiere-dor",
    nom: "Poussière d'Or",
    marque: "Collection Prestige",
    prix: 3000,
    categorie: "Femme",
    famille: "Floral Ambré",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.7,
    avis: 58,
    image: limg(10),
    imageHover: limg(10),
    description: "Un voile doré de fleurs et d'ambre, pour une élégance lumineuse.",
    notesTete: "Litchi, Mandarine",
    notesCoeur: "Jasmin, Fleur d'oranger",
    notesFond: "Ambre, Musc doré",
    stock: true
  },
  {
    id: "scandale-femme",
    nom: "Scandale Femme",
    marque: "Collection Prestige",
    prix: 3000,
    categorie: "Femme",
    famille: "Floral Fruité",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.5,
    avis: 71,
    image: limg(11),
    imageHover: limg(11),
    description: "Un floral fruité audacieux, pensé pour une femme qui aime se faire remarquer.",
    notesTete: "Fruits rouges, Poire",
    notesCoeur: "Rose, Freesia",
    notesFond: "Musc, Bois blanc",
    stock: true
  },
  {
    id: "musk-algazal",
    nom: "Musk Algazal",
    marque: "Al Gazal",
    prix: 3000,
    categorie: "Mixte",
    famille: "Musc Pur",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.3,
    avis: 66,
    image: limg(12),
    imageHover: limg(12),
    description: "Un musc blanc pur et propre, sillage doux pour un usage en toute occasion.",
    notesTete: "Musc blanc",
    notesCoeur: "Fleurs blanches",
    notesFond: "Musc, Bois clair",
    stock: true
  },
  {
    id: "bianco-latte",
    nom: "Bianco Latté",
    marque: "Collection Prestige",
    prix: 3000,
    categorie: "Mixte",
    famille: "Gourmand Lacté",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.2,
    avis: 44,
    image: limg(13),
    imageHover: limg(13),
    description: "Une note lactée douce et gourmande, réconfortante et enveloppante.",
    notesTete: "Amande douce, Coco",
    notesCoeur: "Lait, Vanille",
    notesFond: "Musc, Fève tonka",
    stock: true
  },
  {
    id: "coconut-passion",
    nom: "Coconut Passion",
    marque: "Collection Prestige",
    prix: 33000,
    categorie: "Femme",
    famille: "Fruité Gourmand",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.4,
    avis: 90,
    image: limg(14),
    imageHover: limg(14),
    description: "Une explosion de fruit de la passion et de noix de coco, fraîche et solaire.",
    notesTete: "Fruit de la passion, Ananas",
    notesCoeur: "Noix de coco, Fleur de tiaré",
    notesFond: "Musc, Vanille",
    stock: true
  },
  {
    id: "kim-k",
    nom: "Kim K",
    marque: "Collection Prestige",
    prix: 42000,
    categorie: "Femme",
    famille: "Oriental Gourmand",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.6,
    avis: 112,
    image: limg(15),
    imageHover: limg(15),
    description: "Un sillage glamour, oriental et sucré, pour une présence remarquée.",
    notesTete: "Poire, Bergamote",
    notesCoeur: "Fleur d'oranger, Jasmin",
    notesFond: "Vanille, Musc, Bois de santal",
    stock: true
  },
  {
    id: "kay-ali-21",
    nom: "Kay Ali 21",
    marque: "Collection Prestige",
    prix: 40000,
    categorie: "Homme",
    famille: "Aromatique Épicé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.3,
    avis: 35,
    image: limg(16),
    imageHover: limg(16),
    description: "Un aromatique épicé vif, taillé pour les journées actives.",
    notesTete: "Bergamote, Poivre noir",
    notesCoeur: "Sauge, Gingembre",
    notesFond: "Vétiver, Bois de cèdre",
    stock: true
  },
  {
    id: "kay-ali-25",
    nom: "Kay Ali 25",
    marque: "Collection Prestige",
    prix: 40000,
    categorie: "Homme",
    famille: "Boisé Épicé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.4,
    avis: 28,
    image: limg(17),
    imageHover: limg(17),
    description: "Un boisé épicé plus intense, pour les soirées et grandes occasions.",
    notesTete: "Cardamome, Safran",
    notesCoeur: "Cuir, Muscade",
    notesFond: "Bois de oud, Ambre",
    stock: true
  },
  {
    id: "ange-ou-demon",
    nom: "Ange ou Démon",
    marque: "Collection Prestige",
    prix: 48000,
    categorie: "Femme",
    famille: "Oriental Floral",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.7,
    avis: 84,
    image: limg(18),
    imageHover: limg(18),
    description: "Une dualité troublante entre douceur florale et profondeur épicée.",
    notesTete: "Litchi, Miel",
    notesCoeur: "Rose, Épices douces",
    notesFond: "Patchouli, Chocolat, Musc",
    stock: true
  },
  {
    id: "good-girl",
    nom: "Good Girl",
    marque: "Collection Prestige",
    prix: 50000,
    categorie: "Femme",
    famille: "Oriental Floral",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.8,
    avis: 156,
    image: limg(19),
    imageHover: limg(19),
    description: "Un contraste de fleurs blanches lumineuses et de fond ambré profond.",
    notesTete: "Café, Amande amère",
    notesCoeur: "Jasmin, Tubéreuse",
    notesFond: "Fève tonka, Cacao",
    stock: true
  },
  {
    id: "black-opium",
    nom: "Black Opium",
    marque: "Collection Prestige",
    prix: 50000,
    categorie: "Femme",
    famille: "Gourmand Oriental",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.8,
    avis: 149,
    image: limg(20),
    imageHover: limg(20),
    description: "Un accord café-vanille addictif, sombre et électrisant.",
    notesTete: "Café, Poire",
    notesCoeur: "Jasmin, Fleur d'oranger",
    notesFond: "Vanille, Patchouli, Musc",
    stock: true
  },
  {
    id: "linterdit",
    nom: "L'Interdit",
    marque: "Collection Prestige",
    prix: 47000,
    categorie: "Femme",
    famille: "Floral Boisé",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.6,
    avis: 68,
    image: limg(21),
    imageHover: limg(21),
    description: "Un floral audacieux et rebelle, entre tubéreuse et bois blancs.",
    notesTete: "Bergamote, Poivre rose",
    notesCoeur: "Tubéreuse, Jasmin",
    notesFond: "Vétiver, Bois blanc",
    stock: true
  },
  {
    id: "hypnotic-poison",
    nom: "Hypnotic Poison",
    marque: "Collection Prestige",
    prix: 46000,
    categorie: "Femme",
    famille: "Oriental Vanillé",
    contenance: "90ml",
    tailles: ["50ml", "90ml"],
    note: 4.7,
    avis: 77,
    image: limg(22),
    imageHover: limg(22),
    description: "Un sillage envoûtant à l'amande et à la vanille, mystérieux et sensuel.",
    notesTete: "Amande amère, Fruits rouges",
    notesCoeur: "Jasmin, Caraway",
    notesFond: "Vanille, Musc",
    stock: true
  },
  {
    id: "hibiscus-mahajad",
    nom: "Hibiscus Mahajad",
    marque: "Collection Prestige",
    prix: 3000,
    categorie: "Mixte",
    famille: "Floral Fruité",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.3,
    avis: 22,
    image: limg(23),
    imageHover: limg(23),
    description: "Une fleur d'hibiscus juteuse portée par un fond boisé chaleureux.",
    notesTete: "Hibiscus, Fruits rouges",
    notesCoeur: "Rose, Épices",
    notesFond: "Bois de oud, Ambre",
    stock: true
  },
  {
    id: "oud-maracuja",
    nom: "Oud Maracuja",
    marque: "Collection Prestige",
    prix: 45000,
    categorie: "Mixte",
    famille: "Oud Fruité",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.4,
    avis: 31,
    image: limg(24),
    imageHover: limg(24),
    description: "Un mariage inattendu entre l'oud profond et la fraîcheur du fruit de la passion.",
    notesTete: "Maracuja, Mandarine",
    notesCoeur: "Oud, Rose",
    notesFond: "Ambre, Musc",
    stock: true
  },
  {
    id: "one-million",
    nom: "One Million",
    marque: "Collection Prestige",
    prix: 44000,
    categorie: "Homme",
    famille: "Boisé Épicé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.8,
    avis: 201,
    image: limg(25),
    imageHover: limg(25),
    description: "Un sillage doré, épicé et boisé, signature d'une élégance conquérante.",
    notesTete: "Pamplemousse, Menthe",
    notesCoeur: "Cannelle, Rose",
    notesFond: "Cuir blanc, Bois de santal, Ambre",
    stock: true
  },
  {
    id: "scada-taj",
    nom: "Scada Taj",
    marque: "Collection Prestige",
    prix: 3000,
    categorie: "Homme",
    famille: "Oriental Boisé",
    contenance: "100ml",
    tailles: ["50ml", "100ml"],
    note: 4.5,
    avis: 40,
    image: limg(26),
    imageHover: limg(26),
    description: "Un oriental boisé royal, épicé en tête et chaleureux en fond.",
    notesTete: "Safran, Poivre rose",
    notesCoeur: "Cuir, Épices",
    notesFond: "Bois de oud, Ambre",
    stock: true
  }
];

/* Formatage prix en Francs CFA */
function lumaFormatPrix(prix) {
  return prix.toLocaleString("fr-FR") + " FCFA";
}

/* Génère les icônes étoiles (image) pour une note sur 5 */
function lumaEtoiles(note) {
  const pleine = Math.round(note);
  let html = "";
  for (let i = 0; i < 5; i++) {
    const icone = i < pleine
      ? "https://api.iconify.design/mdi:star.svg?color=%2317140F"
      : "https://api.iconify.design/mdi:star-outline.svg?color=%23D8D2C8";
    html += `<img src="${icone}" alt="" class="etoile-icone">`;
  }
  return html;
}