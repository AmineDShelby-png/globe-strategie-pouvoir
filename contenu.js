// Tout le texte du site se modifie ici. Les frontières viennent de frontieres.js.
// Années négatives = avant J.-C.

// Adresse de la page d'achat du livre sur le site (à créer).
window.LIEN_LIVRE = ""; // vide : pas de bouton. Plus tard, adresse de la page d'achat du site

// Dessins des empires (24 x 24, trait simple)
window.DESSINS = {
  soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  etoile: '<path d="M12 2l1.700 5.800 5.400-2.900-2.900 5.400L22 12l-5.800 1.700 2.900 5.400-5.400-2.900L12 22l-1.700-5.800-5.400 2.900 2.900-5.400L2 12l5.800-1.700-2.900-5.400 5.400 2.900z"/>',
  tanit: '<circle cx="12" cy="6" r="3"/><path d="M5 11h14M12 11l-6 10h12z"/>',
  colonne: '<path d="M5 4h14M6 7h12M8 7v11M12 7v11M16 7v11M6 18h12M4 21h16"/>',
  dome: '<path d="M4 21V13h16v8M3 21h18M6 13a6 6 0 0 1 12 0M12 7V3M10 21v-4a2 2 0 0 1 4 0v4"/>',
  palmier: '<path d="M12 21c0-5 .5-8 1-11M13 10c-2-4-6-4-9-2M13 10c1-4 5-5 8-3M13 10c-4 0-6 2-7 5M13 10c3 0 5 2 6 5M8 21h8"/>',
  coupole: '<path d="M4 21v-7h16v7M3 21h18M5 14l2-3h10l2 3M8 11a4 4 0 0 1 8 0M12 7V4"/>',
  arc: '<path d="M4 21V3h16v18M7 21v-8a5 5 0 1 1 10 0v8M7.500 9.500L5 7M16.500 9.500L19 7M12 8V4.500"/>',
  minaret: '<path d="M7 21V8h10v13M5 21h14M9.500 8V4h5v4M12 4V2M10 13h4M10 17h4M7 8l1-1.500M17 8l-1-1.500"/>',
  citadelle: '<path d="M3 21V8h3v2h3V8h2v2h2V8h2v2h3V8h3v13zM10 21v-5a2 2 0 0 1 4 0v5"/>',
  yourte: '<path d="M4 20v-7l8-7 8 7v7zM4 13h16M10 20v-4h4v4M12 6V4"/>',
  mosquee: '<path d="M4 21V11l2-5 2 5v3h2l2-9 2 9h2v-3l2-5 2 5v10zM11 21v-4h2v4M10.500 10h3"/>',
  pirogue: '<path d="M2 14c4 5 16 5 20 0-3 2-17 2-20 0zM8 14l4-10M4 20c2 1 4-1 6 0s4 1 6 0 3 0 4 0"/>',
  palais: '<path d="M4 21V9h16v12M3 21h18M4 9l8-6 8 6M8 21v-6a2 2 0 0 1 4 0v6M12 21v-6a2 2 0 0 1 4 0v6"/>',
  tulipe: '<path d="M12 21v-9M12 12c-5 0-6-4-5-9l5 4 5-4c1 5 0 9-5 9zM12 18c-3 0-5-1-6-4M12 18c3 0 5-1 6-4"/>',
  tabouret: '<path d="M3 5c4 4 14 4 18 0v3c-4 3-14 3-18 0zM8 10l1 8M16 10l-1 8M12 10.500V18M5 18h14v2H5z"/>',
  bicorne: '<path d="M2 17c2-8 6-12 10-12s8 4 10 12c-6-3-14-3-20 0zM12 8v5M9.500 10.500h5"/>',
  bouclier: '<path d="M12 3c5 4 5 14 0 18-5-4-5-14 0-18zM12 1v22M10 8h1M13 8h1M10 12h1M13 12h1M10 16h1M13 16h1"/>',
  montagne: '<path d="M2 20l7-13 4 7 3-5 6 11zM7 11l2 1.500 2-1.500"/>'
};

// ref : chapitre du Tome I. Sans ref : l'empire n'est pas raconté dans le livre.
window.EMPIRES = {
  perse:       { de: -550, a: -330, nom: "Empire perse achéménide", c: "#2f62a3", d: "soleil", ctr: [33, 55], texte: "Fondé par Cyrus, qui prend Babylone sans la détruire et laisse aux peuples leurs dieux et leurs coutumes.", ref: "Partie 2, chapitre 1" },
  alexandre:   { de: -336, a: -323, nom: "Empire d'Alexandre", c: "#4b9bc4", d: "etoile", ctr: [34, 46], texte: "Bâti en onze ans, de la Macédoine à l'Indus. Alexandre meurt sans successeur désigné, et ses généraux se partagent l'empire.", ref: "Partie 2, chapitre 2" },
  carthage:    { de: -814, a: -146, nom: "Carthage", c: "#d9772b", d: "tanit", ctr: [35.5, 4], texte: "Puissance maritime installée dans l'actuelle Tunisie, rivale de Rome pour la Méditerranée.", ref: "Partie 1, chapitre 2" },
  rome:        { de: -27, a: 476, nom: "Empire romain", c: "#7a3b94", d: "colonne", ctr: [42.5, 12], texte: "Il atteint sa plus grande étendue sous Trajan, en 117, un siècle après Auguste qui en a posé les institutions.", ref: "Partie 2, chapitre 3" },
  byzance:     { de: 395, a: 1453, nom: "Empire byzantin", c: "#a5589f", d: "dome", ctr: [43, 22], texte: "L'Empire romain d'Orient. Sa capitale, Constantinople, tient mille ans derrière ses murailles. La carte montre l'époque de Justinien.", ref: "Partie 1, chapitre 5" },
  rashidun:    { de: 632, a: 661, nom: "Califat bien guidé", c: "#12776d", d: "palmier", ctr: [28, 44], texte: "Les quatre premiers califes. En une trentaine d'années, l'État né à Médine s'étend de l'Afrique du Nord à la Perse.", ref: "Partie 7" },
  omeyyades:   { de: 661, a: 750, nom: "Califat omeyyade", c: "#5e8c3a", d: "coupole", ctr: [30, 25], texte: "Depuis Damas, il s'étend de l'Atlantique aux portes de l'Inde. C'est son armée qui passe en Ibérie avec Tariq ibn Ziyad.", ref: "Partie 1, chapitre 6" },
  cordoue:     { de: 929, a: 1031, nom: "Califat de Cordoue", c: "#b8582a", d: "arc", ctr: [40.4, -1.8], texte: "L'une des civilisations les plus brillantes de son temps. La guerre civile le brise en plus de vingt petits royaumes rivaux.", ref: "Partie 3, chapitre 1" },
  almoravides: { de: 1050, a: 1147, nom: "Maroc almoravide", c: "#b3241c", d: "minaret", ctr: [27, -8], texte: "Dynastie berbère née au Sahara. Depuis Marrakech, elle règne des abords du fleuve Sénégal jusqu'au milieu de l'Espagne. C'est la plus grande étendue du Maroc historique dans notre base.", ref: "Partie 3, chapitre 1" },
  ayyoubides:  { de: 1171, a: 1260, nom: "Sultanat ayyoubide", c: "#b98a10", d: "citadelle", ctr: [26, 34], texte: "L'œuvre de Salah ad-Din : l'Égypte et la Syrie réunies avant d'affronter les Croisés.", ref: "Partie 3, chapitre 3" },
  mongols:     { de: 1206, a: 1368, nom: "Empire mongol", c: "#4d5a73", d: "yourte", ctr: [50, 88], texte: "Le plus vaste empire d'un seul tenant de l'Histoire. À cette date, il est déjà partagé entre les descendants de Gengis Khan.", ref: "Partie 1, chapitre 3" },
  mali:        { de: 1235, a: 1610, nom: "Empire du Mali", c: "#23804a", d: "mosquee", ctr: [13.6, -8], texte: "De l'Atlantique au-delà de la boucle du Niger. Au nord, il touche le sud de l'actuelle Mauritanie, sans atteindre le Maroc. Les historiens placent souvent son sommet sous Mansa Musa, au XIVe siècle ; notre base donne sa plus grande surface un siècle plus tard.", ref: "Partie 2, chapitre 6" },
  songhai:     { de: 1464, a: 1591, nom: "Empire songhaï", c: "#8aa02c", d: "pirogue", ctr: [15.8, -2], texte: "Il succède au Mali sur le fleuve Niger et fait de Tombouctou un grand centre du savoir. L'armée saadienne venue du Maroc le renverse en 1591.", ref: "Partie 2, chapitre 6" },
  saadiens:    { de: 1549, a: 1659, nom: "Maroc saadien", c: "#d9534a", d: "palais", ctr: [30.5, -5], texte: "En 1591, le sultan Ahmad al-Mansur envoie une armée à travers le Sahara et prend Tombouctou. Pour un temps, le Maroc touche le fleuve Niger." },
  ottomans:    { de: 1299, a: 1922, nom: "Empire ottoman", c: "#0f6f8c", d: "tulipe", ctr: [37, 38], texte: "Six siècles de durée, grâce à un droit écrit et à une large autonomie laissée aux communautés.", ref: "Partie 2, chapitre 4" },
  ashanti:     { de: 1701, a: 1901, nom: "Royaume ashanti", c: "#c79a12", d: "tabouret", ctr: [8.1, -2.4], texte: "Grande puissance de l'or, au cœur du Ghana actuel. Son âme tient dans le Tabouret d'or.", ref: "Partie 9, chapitre 4" },
  france:      { de: 1804, a: 1815, nom: "Empire français de Napoléon", c: "#2a3f8f", d: "bicorne", ctr: [45.6, 2.6], texte: "Les territoires rattachés directement à la France en 1811. Les royaumes confiés à la famille de Napoléon ne sont pas colorés.", ref: "Partie 1, chapitre 4" },
  zoulous:     { de: 1816, a: 1897, nom: "Royaume zoulou", c: "#7b4320", d: "bouclier", ctr: [-27.6, 30.9], texte: "Un petit clan devenu, en une douzaine d'années, le royaume le plus puissant de sa région.", ref: "Partie 1, chapitre 7" },
  rif:         { de: 1921, a: 1926, nom: "République du Rif", c: "#8e1b3f", d: "montagne", ctr: [34.7, -5], texte: "Un État bâti en pleine guerre par Abdelkrim, avec sa justice, ses impôts et son administration.", ref: "Partie 1, chapitre 9" }
};

// Un lieu porte un ou plusieurs récits. « empires » : ceux qui s'allument avec le récit.
window.LIEUX = [
  { id: "mecque", nom: "La Mecque", lat: 21.42, lng: 39.83, recits: [
    { qui: "Sayyidunâ Ibrahim عليه السلام et Hajar", quand: "Date traditionnelle, vers le XIXe siècle av. J.-C.", de: -1900, a: -1800, an: -1850, titre: "Bâtir dans une vallée vide", texte: "Il laisse Hajar et leur fils Ismaïl dans une vallée sans eau ni culture, par obéissance. Elle court entre Safa et Marwa jusqu'à ce que l'eau jaillisse. Plus tard, le père et le fils y élèvent la Kaaba, pour des foules qu'ils ne verront jamais.", lecon: "Bâtir pour un horizon que les autres ne voient pas.", p: 54, ref: "Partie 5, chapitre 1", empires: [] },
    { qui: "Ummunâ Khadija رضي الله عنها", quand: "Vers 555-619", de: 555, a: 619, an: 600, titre: "La première à croire", texte: "Commerçante respectée, elle est la première à croire au message, quand la mission commence dans la solitude. Elle y met sa confiance, sa parole et ses biens.", lecon: "Derrière chaque mission, quelqu'un a cru le premier.", p: 67, ref: "Partie 6, chapitre 2", empires: [] },
    { qui: "Sayyidunâ Muhammad ﷺ", quand: "630, an 8 de l'Hégire", de: 610, a: 632, an: 630, titre: "Le retour sans vengeance", texte: "Huit ans après en avoir été chassé, il revient à La Mecque avec dix mille hommes. La puissance est telle que la ville s'ouvre presque sans combat. À ceux qui l'avaient persécuté, il accorde le pardon.", lecon: "La puissance rend le combat inutile, et le pardon couronne la victoire.", p: 75, ref: "Partie 6, chapitre 7", empires: [] } ] },
  { id: "medine", nom: "Médine", lat: 24.47, lng: 39.61, recits: [
    { qui: "Sayyidunâ Muhammad ﷺ", quand: "622, an 1 de l'Hégire", de: 622, a: 632, an: 622, titre: "Un pacte pour fonder une cité", texte: "À Médine, il bâtit d'abord la mosquée, puis il lie chaque émigré à un habitant de la ville. Il fait enfin rédiger un pacte qui fixe les droits et les devoirs de chacun, tribus juives comprises.", lecon: "Fonder par un pacte : des règles écrites donnent à chacun sa place.", p: 66, ref: "Partie 6, chapitre 1", empires: [] },
    { qui: "Sayyidunâ Omar رضي الله عنه", quand: "Calife de 634 à 644", de: 634, a: 644, an: 640, titre: "Le dirigeant qui rend des comptes", texte: "Il dirige un empire et vit comme les plus modestes. Registres, juges, calendrier : il bâtit une administration capable de lui survivre. Même sa succession, il la confie à un conseil.", lecon: "Bâtir l'administration qui survit à celui qui la crée.", p: 79, ref: "Partie 7, chapitre 2", empires: ["rashidun"] } ] },
  { id: "jerusalem", nom: "Jérusalem", lat: 31.78, lng: 35.23, recits: [
    { qui: "Sayyidunâ Sulayman عليه السلام", quand: "Xe siècle av. J.-C., selon la tradition", de: -1000, a: -900, an: -950, titre: "La lettre avant l'armée", texte: "Il a la plus puissante armée de son temps. Face au royaume de Saba, son premier geste est pourtant d'écrire. La reine consulte ses conseillers, vient à lui, et un royaume est gagné sans une épée.", lecon: "La parole d'abord, la force en dernier recours.", p: 59, ref: "Partie 5, chapitre 4", empires: [] },
    { qui: "Sayyidunâ Omar رضي الله عنه", quand: "638", de: 634, a: 644, an: 638, titre: "Le calife et son serviteur", texte: "La ville accepte de se rendre, mais au calife en personne. Omar vient de Médine, simplement vêtu, avec un seul serviteur. Il garantit aux habitants leur vie, leurs biens et leurs églises.", lecon: "Gouverner ce qu'on a pris plutôt que le détruire.", p: 13, ref: "Partie 7, chapitre 2", empires: ["rashidun", "byzance"] },
    { qui: "Salah ad-Din al-Ayyubi", quand: "2 octobre 1187", de: 1169, a: 1193, an: 1187, titre: "Vingt ans pour une journée", texte: "Avant de libérer Jérusalem, il passe près de vingt ans à réunir l'Égypte et la Syrie, sous les reproches des siens. Quand il se tourne enfin contre le royaume croisé, la partie est presque jouée.", lecon: "Unir pendant des années, vaincre en une journée.", p: 39, ref: "Partie 3, chapitre 3", empires: ["ayyoubides"] } ] },
  { id: "damas", nom: "Damas", lat: 33.51, lng: 36.29, recits: [
    { qui: "Salah ad-Din al-Ayyubi", quand: "1174-1193", de: 1169, a: 1193, an: 1180, titre: "L'homme qui a réuni avant de combattre", texte: "Il prend Damas en 1174, après la mort de son maître Nur ad-Din, dont il poursuit le projet : unir d'abord. Il meurt dans la ville en 1193. Son secrétaire rapporte qu'on ne trouva dans son trésor que quarante-sept dirhams et une pièce d'or.", lecon: "Les fruits d'une stratégie dépassent la vie de celui qui la lance.", p: 15, ref: "Partie 3, chapitre 3", empires: ["ayyoubides"] } ] },
  { id: "yarmouk", nom: "Yarmouk", lat: 32.72, lng: 35.95, recits: [
    { qui: "Khalid ibn al-Walid رضي الله عنه", quand: "Août 636", de: 634, a: 638, an: 636, titre: "Six jours pour décider", texte: "Il n'est plus le commandant en chef, mais Abu Ubayda lui confie la bataille. Pendant six jours, il lit le combat heure par heure et lance sa cavalerie là où la ligne va céder. L'armée d'Héraclius est détruite.", lecon: "Lire vite, agir avant que l'occasion ne disparaisse.", p: 2, ref: "Partie 1, chapitre 1", empires: ["rashidun", "byzance"] } ] },
  { id: "babylone", nom: "Babylone", lat: 32.54, lng: 44.42, recits: [
    { qui: "Cyrus II", quand: "539 av. J.-C.", de: -559, a: -530, an: -539, titre: "Entrer en libérateur", texte: "Il entre dans l'une des villes les plus puissantes du monde presque sans combat. Là où d'autres rasaient les temples et déportaient les peuples, il restaure et renvoie chez eux les exilés.", lecon: "Conquérir les cœurs avant les terres.", p: 22, ref: "Partie 2, chapitre 1", empires: ["perse"] },
    { qui: "Alexandre le Grand", quand: "323 av. J.-C.", de: -336, a: -323, an: -323, titre: "Un empire sans héritier", texte: "Il a appris les coutumes de ceux qu'il a vaincus et marié ses officiers en Perse. Mais il meurt à Babylone, à trente-deux ans, sans avoir préparé sa succession. L'empire éclate aussitôt.", lecon: "Préparer sa succession dès le premier jour.", p: 24, ref: "Partie 2, chapitre 2", empires: ["alexandre"] } ] },
  { id: "caire", nom: "Le Caire et le Nil", lat: 30.04, lng: 31.24, recits: [
    { qui: "L'Égypte des pharaons", quand: "À partir de 3100 av. J.-C.", de: -3100, a: -30, an: -1350, titre: "Le fleuve qui fonde une civilisation", texte: "La crue du Nil donne au paysan plus que ce qu'il mange. Ce surplus nourrit des scribes, des artisans et des architectes. Trois mille ans d'histoire tiennent à une bande de terre.", lecon: "La géographie crée la ressource, la ressource crée la puissance.", p: 44, ref: "Partie 4, chapitre 1", empires: [] },
    { qui: "Mansa Musa", quand: "1324", de: 1312, a: 1337, an: 1324, titre: "Le pèlerin qui fit baisser l'or", texte: "En route pour La Mecque, le souverain du Mali distribue tant d'or au Caire que son cours s'effondre. Douze ans plus tard, il n'était pas remonté. Le monde sait désormais que le Mali existe.", lecon: "Donner au bon moment, devant les bons témoins.", p: 30, ref: "Partie 2, chapitre 6", empires: ["mali"] } ] },
  { id: "tombouctou", nom: "Tombouctou", lat: 16.77, lng: -3.0, recits: [
    { qui: "Mansa Musa", quand: "Vers 1327", de: 1312, a: 1337, an: 1327, titre: "L'or changé en savoir", texte: "De retour de La Mecque, il fait construire la mosquée Djingareyber, toujours debout. Les savants et les livres suivent. La ville passera du Mali aux Songhaïs, puis au Maroc saadien : trois couleurs sur une même carte.", lecon: "La richesse qui dure est celle qui devient connaissance.", p: 31, ref: "Partie 2, chapitre 6", empires: ["mali", "songhai", "saadiens"] } ] },
  { id: "carthage", nom: "Carthage", lat: 36.85, lng: 10.32, recits: [
    { qui: "Hannibal Barca", quand: "247-183 av. J.-C.", de: -247, a: -183, an: -216, titre: "Par où personne ne l'attend", texte: "Rome attend une attaque par la mer. Il passe par les Alpes, avec trente-sept éléphants. À Cannes, il encercle une armée bien plus nombreuse que la sienne. Il gagne les batailles, mais pas la guerre.", lecon: "Il faut briser la volonté, pas seulement les armées.", p: 6, ref: "Partie 1, chapitre 2", empires: ["carthage"] } ] },
  { id: "aures", nom: "Les Aurès", lat: 35.3, lng: 6.6, recits: [
    { qui: "Dihya, dite la Kahina", quand: "Vers 695-702", de: 690, a: 702, an: 698, titre: "La reine et la terre brûlée", texte: "Cheffe berbère, elle bat l'armée omeyyade. Puis elle fait détruire les cultures pour décourager l'envahisseur, et perd l'appui de son peuple. Avant sa dernière bataille, elle envoie ses fils dans le camp adverse pour qu'ils vivent.", lecon: "Une stratégie qui détruit sa propre base finit par perdre.", p: 97, ref: "Partie 9, chapitre 1", empires: ["omeyyades"] } ] },
  { id: "gibraltar", nom: "Gibraltar", lat: 36.14, lng: -5.35, recits: [
    { qui: "Tariq ibn Ziyad", quand: "711", de: 710, a: 720, an: 711, titre: "La mer derrière, l'ennemi devant", texte: "Il traverse le détroit avec environ sept mille hommes, en majorité berbères. Le rocher porte encore son nom : Jabal Tariq. Les navires brûlés sont sans doute une légende, apparue des siècles plus tard.", lecon: "Supprimer la retraite pour libérer toute l'énergie vers l'avant.", p: 14, ref: "Partie 1, chapitre 6", empires: ["omeyyades"] } ] },
  { id: "cordoue", nom: "Cordoue", lat: 37.88, lng: -4.78, recits: [
    { qui: "Al-Andalus", quand: "929-1085", de: 929, a: 1085, an: 1000, titre: "La lumière, puis la division", texte: "Bibliothèques, médecins, philosophes : Cordoue brille sur l'Europe. En 1009, la guerre civile éclate. Plus de vingt royaumes rivaux paient leurs ennemis pour se battre entre eux. En 1085, Tolède tombe, et ils appellent le Maroc almoravide à l'aide.", lecon: "La division interne est la première arme de l'ennemi.", p: 34, ref: "Partie 3, chapitre 1", empires: ["cordoue", "almoravides"] } ] },
  { id: "rif", nom: "Le Rif", lat: 35.2, lng: -3.92, recits: [
    { qui: "Abdelkrim al-Khattabi", quand: "1921-1926", de: 1921, a: 1926, an: 1924, titre: "La montagne contre l'empire", texte: "À Anoual, quelques milliers de combattants font s'effondrer une armée espagnole de vingt mille hommes. Pendant la guerre, il construit déjà un État.", lecon: "Celui qui connaît sa montagne bat la technique supérieure.", p: 21, ref: "Partie 1, chapitre 9", empires: ["rif"] } ] },
  { id: "rome", nom: "Rome", lat: 41.9, lng: 12.5, recits: [
    { qui: "Auguste", quand: "27 av. J.-C.-14", de: -44, a: 14, an: 1, titre: "Tout changer sans rien supprimer", texte: "César est mort d'avoir trop montré son pouvoir. Son héritier garde le Sénat, les consuls et les élections, puis réunit chaque charge entre ses mains. La République a gardé son visage, et Rome a un empereur.", lecon: "Garder les formes pour changer le fond.", p: 25, ref: "Partie 2, chapitre 3", empires: ["rome"] } ] },
  { id: "istanbul", nom: "Istanbul", lat: 41.01, lng: 28.97, recits: [
    { qui: "Mehmed II", quand: "29 mai 1453", de: 1451, a: 1481, an: 1453, titre: "Des navires sur la terre", texte: "Une chaîne ferme le port de Constantinople. À vingt et un ans, il fait tirer sa flotte par-dessus les collines, sur des rondins graissés. La ville que personne n'avait forcée par ses murailles terrestres tombe après deux ans de préparation.", lecon: "La surprise naît d'une préparation que personne ne voit.", p: 12, ref: "Partie 1, chapitre 5", empires: ["ottomans", "byzance"] },
    { qui: "Soliman le Législateur", quand: "1520-1566", de: 1520, a: 1566, an: 1560, titre: "Le droit comme ciment", texte: "L'Europe l'appelle le Magnifique. Les siens l'appellent Kanuni, le Législateur. Les impôts sont écrits, les juges appliquent les mêmes règles, et chaque communauté garde ses écoles et ses tribunaux.", lecon: "Des règles claires et une place pour chacun.", p: 27, ref: "Partie 2, chapitre 4", empires: ["ottomans"] } ] },
  { id: "paris", nom: "Paris", lat: 48.86, lng: 2.35, recits: [
    { qui: "Napoléon Bonaparte", quand: "1799-1815", de: 1799, a: 1815, an: 1811, titre: "La vitesse, puis l'orgueil", texte: "Une armée découpée en corps autonomes, qui décide plus vite que toutes les autres. À Austerlitz, il feint la faiblesse et coupe l'ennemi en deux. Puis il va trop loin, jusqu'en Russie.", lecon: "Toute puissance qui dépasse ses limites se détruit elle-même.", p: 11, ref: "Partie 1, chapitre 4", empires: ["france"] } ] },
  { id: "mongolie", nom: "Steppe mongole", lat: 48.6, lng: 110.4, recits: [
    { qui: "Gengis Khan", quand: "1206", de: 1206, a: 1227, an: 1227, titre: "Unir ceux qui se haïssent", texte: "Abandonné par son clan à neuf ans, il réunit les tribus de la steppe autour d'une règle : la valeur compte plus que la naissance. Sa violence fut réelle et immense. Sa méthode d'unification mérite d'être comprise.", lecon: "Choisir selon la compétence, non selon l'appartenance.", p: 8, ref: "Partie 1, chapitre 3", empires: ["mongols"] } ] },
  { id: "gounib", nom: "Gounib, Daghestan", lat: 42.39, lng: 46.96, recits: [
    { qui: "L'imam Chamil", quand: "1834-1859", de: 1834, a: 1859, an: 1845, titre: "Vingt-cinq ans de résistance", texte: "Avars, Tchétchènes, Lezguines : il unit par la foi des peuples qui se combattaient, et tient tête à l'Empire russe. En 1859, encerclé, il se rend pour sauver ses derniers compagnons.", lecon: "L'unité se construit autour de ce qui dépasse les loyautés étroites.", p: 100, ref: "Partie 9, chapitre 3", empires: [] } ] },
  { id: "kumasi", nom: "Kumasi", lat: 6.69, lng: -1.62, recits: [
    { qui: "Yaa Asantewaa", quand: "1900", de: 1900, a: 1901, an: 1900, titre: "Le Tabouret d'or", texte: "Un gouverneur britannique exige de s'asseoir sur le Tabouret d'or, l'âme du peuple ashanti. Les chefs hésitent. La reine mère se lève et déclare que les femmes iront se battre si les hommes n'avancent pas.", lecon: "Défendre le symbole qui fait l'unité d'un peuple.", p: 101, ref: "Partie 9, chapitre 4", empires: ["ashanti"] } ] },
  { id: "zoulou", nom: "KwaZulu-Natal", lat: -28.3, lng: 31.4, recits: [
    { qui: "Shaka", quand: "1816-1828", de: 1816, a: 1828, an: 1825, titre: "Réinventer le combat", texte: "Enfant rejeté, il hérite d'un clan minuscule. Une lance courte, un bouclier devenu arme, une discipline nouvelle : en une douzaine d'années, tout le rapport de force régional a changé.", lecon: "Celui qui réinvente l'affrontement ne combat plus à armes égales.", p: 16, ref: "Partie 1, chapitre 7", empires: ["zoulous"] } ] },
  { id: "kinshasa", nom: "Kinshasa", lat: -4.32, lng: 15.31, recits: [
    { qui: "Patrice Lumumba", quand: "30 juin 1960", de: 1958, a: 1961, an: 1960, titre: "Le discours que personne n'attendait", texte: "Le jour de l'indépendance, devant le roi des Belges, il dit ce que fut la colonisation. Il est assassiné le 17 janvier 1961. En 2001, une commission du Parlement belge conclut à une responsabilité morale de membres du gouvernement de l'époque.", lecon: "Une parole juste survit à celui qui la prononce.", p: 104, ref: "Partie 9, chapitre 5", empires: [] } ] },
  { id: "ouaga", nom: "Ouagadougou", lat: 12.37, lng: -1.52, recits: [
    { qui: "Thomas Sankara", quand: "1983-1987", de: 1983, a: 1987, an: 1985, titre: "Le pays des hommes intègres", texte: "Il vend les voitures de luxe de l'État et fait vacciner environ deux millions et demi d'enfants en deux semaines. En juillet 1987, il appelle l'Afrique à refuser la dette. Il est assassiné trois mois plus tard.", lecon: "Compter sur ses propres forces.", p: 108, ref: "Partie 9, chapitre 7", empires: [] } ] },
  { id: "caracas", nom: "Caracas", lat: 10.48, lng: -66.9, recits: [
    { qui: "Simón Bolívar", quand: "1783-1830", de: 1810, a: 1830, an: 1824, titre: "Libérer, puis perdre l'unité", texte: "Deux républiques perdues, l'exil, l'aide d'Haïti, puis les Andes en plein hiver. Il libère un continent, mais la Grande Colombie qu'il rêvait unie se défait sous ses yeux.", lecon: "Sans unité après la victoire, l'œuvre se défait.", p: 99, ref: "Partie 9, chapitre 2", empires: [] } ] },
  { id: "dienbienphu", nom: "Diên Biên Phu", lat: 21.39, lng: 103.02, recits: [
    { qui: "Vo Nguyen Giap", quand: "1946-1975", de: 1946, a: 1975, an: 1954, titre: "Le professeur d'histoire", texte: "Il n'a jamais fréquenté d'école militaire. Il comprend que le plus faible ne gagne pas par les armes seules, mais en usant la volonté du plus fort. La France, puis les États-Unis, finissent par partir.", lecon: "Durer jusqu'à ce que la volonté de l'ennemi cède.", p: 18, ref: "Partie 1, chapitre 8", empires: [] } ] },
  { id: "singapour", nom: "Singapour", lat: 1.35, lng: 103.82, recits: [
    { qui: "Lee Kuan Yew", quand: "1965", de: 1959, a: 1990, an: 1965, titre: "Une île sans rien", texte: "Exclue de la Malaisie, sans ressources, sans armée, dépendante de son voisin pour l'eau. Il en tire une conclusion simple : la seule richesse du pays, ce sont ses habitants.", lecon: "Quand on n'a pas de ressources, les gens sont la ressource.", p: 32, ref: "Partie 2, chapitre 7", empires: [] } ] }
];

// Personnages, dans l'ordre du temps. qui : même nom que dans les récits.
// img : portrait (outils/portraits.py). motif : dessin à la place du portrait, pour les prophètes, leurs familles et les Compagnons.
window.MOTIFS = {
  kaaba: '<path d="M5 7l7-3 7 3v11l-7 3-7-3zM5 7l7 3 7-3M12 10v11M5 11l7 3 7-3"/>',
  lettre: '<path d="M3 6h18v12H3zM3 6l9 7 9-7"/>',
  caravane: '<path d="M12 21c0-5 .5-8 1-11M13 10c-2-4-6-4-9-2M13 10c1-4 5-5 8-3M13 10c-4 0-6 2-7 5M13 10c3 0 5 2 6 5M8 21h8"/>',
  coupole: '<path d="M4 21v-7h16v7M3 21h18M6 14c0-5 3-7 6-9 3 2 6 4 6 9M12 5V2"/>',
  registre: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14M7 9h2M7 12h2M15 9h2M15 12h2"/>',
  sabre: '<path d="M5 3c9 2 14 7 15 15-5-7-9-10-15-15zM15 18l5-3M19 18l2 3"/>'
};
window.PERSONNAGES = [
  { qui: "Sayyidunâ Ibrahim عليه السلام et Hajar", vie: "Date traditionnelle", motif: "kaaba" },
  { qui: "Sayyidunâ Sulayman عليه السلام", vie: "Vers le Xe siècle av. J.-C., selon la tradition", motif: "lettre" },
  { qui: "Cyrus II", vie: "Vers 600-530 av. J.-C.", img: "cyrus", w: "Cyrus le Grand", vu: "Relief de Pasargades, en Iran, souvent associé à Cyrus sans certitude", par: "Photo Surenae, CC BY-SA 4.0" },
  { qui: "Alexandre le Grand", vie: "356-323 av. J.-C.", img: "alexandre", w: "Alexandre le Grand", vu: "Tête sculptée à Alexandrie, IIIe siècle av. J.-C.", par: "Photo Richard Mortel, CC BY 2.0" },
  { qui: "Hannibal Barca", vie: "247-183 av. J.-C.", img: "hannibal", w: "Hannibal Barca", vu: "Buste trouvé à Capoue, attribué à Hannibal sans certitude", par: "Photo Alinari, domaine public" },
  { qui: "Auguste", vie: "63 av. J.-C.-14", img: "auguste", w: "Auguste", vu: "Buste avec la couronne civique, Glyptothèque de Munich", par: "Photo Dan Mihai Pitea, CC BY-SA 4.0" },
  { qui: "Ummunâ Khadija رضي الله عنها", vie: "Vers 555-619", motif: "caravane" },
  { qui: "Sayyidunâ Muhammad ﷺ", vie: "Vers 570-632", motif: "coupole" },
  { qui: "Sayyidunâ Omar رضي الله عنه", vie: "Vers 584-644", motif: "registre" },
  { qui: "Khalid ibn al-Walid رضي الله عنه", vie: "Mort en 642", motif: "sabre" },
  { qui: "Dihya, dite la Kahina", vie: "Morte vers 700", img: "kahina", w: "Dihya", vu: "Statue moderne à Khenchela, en Algérie. Aucun portrait d'époque n'est connu", par: "CC0" },
  { qui: "Tariq ibn Ziyad", vie: "Mort vers 720", img: "tariq", w: "Tariq ibn Ziyad", vu: "Dessin imaginé au XIXe siècle. Aucun portrait d'époque n'est connu", par: "Theodor Hosemann, domaine public" },
  { qui: "Salah ad-Din al-Ayyubi", vie: "Vers 1138-1193", img: "saladin", w: "Saladin", vu: "Monnaie de cuivre frappée à son nom", par: "Photo CNG Coins, CC BY-SA 2.5" },
  { qui: "Gengis Khan", vie: "Vers 1162-1227", img: "gengis", w: "Gengis Khan", vu: "Album impérial de la dynastie Yuan, XIVe siècle", par: "Domaine public" },
  { qui: "Mansa Musa", vie: "Mort vers 1337", img: "musa", w: "Mansa Moussa", vu: "Atlas catalan, 1375, une génération après sa mort", par: "Atelier d'Abraham Cresques, domaine public" },
  { qui: "Mehmed II", vie: "1432-1481", img: "mehmed", w: "Mehmed II", vu: "Peint de son vivant, en 1480", par: "Gentile Bellini, domaine public" },
  { qui: "Soliman le Législateur", vie: "1494-1566", img: "soliman", w: "Soliman le Magnifique", vu: "Miniature du Süleymannâme, 1558", par: "Domaine public" },
  { qui: "Napoléon Bonaparte", vie: "1769-1821", img: "napoleon", w: "Napoléon Ier", vu: "Dans son bureau des Tuileries, 1812", par: "Jacques-Louis David, domaine public" },
  { qui: "Simón Bolívar", vie: "1783-1830", img: "bolivar", w: "Simón Bolívar", vu: "Peint en 1895, bien après sa mort", par: "Arturo Michelena, domaine public" },
  { qui: "Shaka", vie: "Vers 1787-1828", img: "shaka", w: "Chaka (roi zoulou)", vu: "Dessin attribué à James King, un marchand qui l'a rencontré vers 1825", par: "Domaine public" },
  { qui: "L'imam Chamil", vie: "1797-1871", img: "chamil", w: "Chamil", vu: "Photographié en 1859, l'année de sa reddition", par: "Andreï Denier, domaine public" },
  { qui: "Yaa Asantewaa", vie: "Vers 1840-1921", img: "yaa", w: "Yaa Asantewaa", vu: "Buste moderne à son musée d'Ejisu, au Ghana", par: "Photo Noahalorwu, CC BY-SA 4.0" },
  { qui: "Abdelkrim al-Khattabi", vie: "Vers 1882-1963", img: "abdelkrim", w: "Abdelkrim el-Khattabi", vu: "Photographié pendant une interview, années 1920", par: "José María Díaz Casariego, domaine public" },
  { qui: "Vo Nguyen Giap", vie: "1911-2013", img: "giap", w: "Võ Nguyên Giáp", vu: "Photo de 1957", par: "Domaine public" },
  { qui: "Lee Kuan Yew", vie: "1923-2015", img: "lee", w: "Lee Kuan Yew", vu: "À la Maison-Blanche, 1975", par: "White House Photographic Office, domaine public" },
  { qui: "Patrice Lumumba", vie: "1925-1961", img: "lumumba", w: "Patrice Lumumba", vu: "À Bruxelles, janvier 1960, pendant la Table ronde", par: "Harry Pot, Anefo, CC BY-SA 3.0 NL" },
  { qui: "Thomas Sankara", vie: "1949-1987", img: "sankara", w: "Thomas Sankara", vu: "Discours à Harlem, 1984", par: "Ernest Harsch, The Militant, domaine public" }
];
