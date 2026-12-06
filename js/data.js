/* ============================================================================
   1. PARTIE PROJETS — BASE DE DONNÉES (MODIFIER / AJOUTER UN PROJET ICI)
   ============================================================================ */
const MY_PROJECTS = [
    // ------------------------------------------------------------------------
    // PROJET 1
    // ------------------------------------------------------------------------
    {
        id: 1,
        title: "Portfolio Web Interactif",
        category: "Développement Logiciel & Web", // Sert uniquement au bouton de filtre
        badgeText: "Web / SPA",                    // Texte affiché sur le badge de l'image
        badgeColor: "bg-indigo-600/90",
        image: "assets/projet1.jpg",
        shortDesc: "Single Page Application personnalisée double thème (Nuit & Crème) avec navigation JavaScript fluide et design responsive.",
        fullDesc: "Conception et développement d'un portfolio web responsive en Single Page Application (SPA). L'objectif est de présenter mon profil d'élève-ingénieur CESI, mes compétences et mon parcours de manière claire et moderne aux recruteurs.",
        context: "Projet Personnel & Valorisation Professionnelle (2026)",
        features: [
            "Architecture SPA sans rechargement de page avec gestion de l'historique navigateur",
            "Double thème interactif (Indigo Nuit & Crème) avec sauvegarde des préférences",
            "Système de modales pour agrandissement d'images et fiches détaillées",
            "Ergonomie responsive adaptée aux mobiles, tablettes et écrans desktop"
        ],
        tech: ["HTML5", "Tailwind CSS", "JavaScript ES6", "FontAwesome"],
        githubUrl: "https://github.com/Christ-CHOUMELE/Portfolio",
        githubAvailable: true
    },

    // ------------------------------------------------------------------------
    // PROJET 2
    // ------------------------------------------------------------------------
    {
        id: 2,
        title: "Qualité air Clair Data",
        category: "Data & IA",                    // Sert uniquement au bouton de filtre
        badgeText: "Database",                     // Texte affiché sur le badge de l'image
        badgeColor: "bg-purple-600/90",
        image: "assets/projet2.jpg",
        shortDesc: "Conception et réalisation d'une base de données relationnelle sous MySQL pour centraliser et exploiter les données de qualité de l'air en France.",
        fullDesc: "Projet académique réalisé en groupe à CESI. L'objectif était de concevoir une solution de gestion centralisée des données environnementales issues de capteurs répartis sur le territoire français. Le projet couvre l'analyse des besoins, la modélisation des données, l'implémentation sous MySQL, le peuplement de la base et le développement de requêtes SQL. J'ai principalement pris en charge la modélisation, le développement des requêtes et le peuplement de la base de données.",
        context: "Projet Académique / CPI A1 (2025 - 2026)",
        features: [
            "Analyse du cahier des charges et conception des modèles MCD, MLD et MPD",
            "Conception d'une base de données relationnelle normalisée en troisième forme normale (3FN)",
            "Création et peuplement de 14 tables relationnelles sous MySQL",
            "Développement de requêtes SQL avec jointures, agrégations et sous-requêtes",
            "Gestion des utilisateurs, des permissions et des contraintes d'intégrité"
        ],
        tech: ["SQL", "MySQL", "MySQL Workbench", "Looping MCD"],
        githubUrl: "https://github.com/Christ-CHOUMELE/Qualite-air-cleardata",
        githubAvailable: true
    },

    // ------------------------------------------------------------------------
    // PROJET 3
    // ------------------------------------------------------------------------
    {
        id: 3,
        title: "Modélisation Réseau & Subnetting",
        category: "Systèmes, Réseaux & Sécurité", // Sert uniquement au bouton de filtre
        badgeText: "Réseau / IPv4",                // Texte affiché sur le badge de l'image
        badgeColor: "bg-emerald-600/90",
        image: "assets/projet3.jpg",
        shortDesc: "Architecture d'entreprise avec routage dynamique, création de VLANs sécurisés et plan d'adressage IP.",
        fullDesc: "Conception et simulation de l'infrastructure réseau d'une entreprise multi-sites sur Cisco Packet Tracer. Calcul et découpage d'adressage IP (VLSM) et mise en place d'une politique de sécurité par VLANs.",
        context: "Projet d'Infrastructure Réseau — Stage polyvalent SI : Développement & Infrastructure (Juin 2025)",
        features: [
            "Découpage et plan d'adressage IPv4 optimisé (Subnetting / VLSM)",
            "Configuration des commutateurs (VLANs, Trunking 802.1Q)",
            "Routage inter-VLAN et tests de connectivité sous Packet Tracer"
        ],
        tech: ["Packet Tracer", "VLAN", "IPv4 / Subnetting"],
        githubUrl: null,
        githubAvailable: false
    }
];

/* ============================================================================
   2. PARTIE COMPÉTENCES — BASE DE DONNÉES (MODIFIER / AJOUTER ICI)
   ============================================================================ */
const SKILLS_DATA = [
    // ------------------------------------------------------------------------
    // CATÉGORIE 1 : LANGAGES & DÉVELOPPEMENT
    // ------------------------------------------------------------------------
    {
        title: "Langages & Développement",
        subtitle: "Programmation logicielle, système & Web",
        icon: "fa-code",
        color: "indigo",
        skills: [
            { name: "HTML5 / CSS3 / Tailwind CSS", level: "85%", tag: "Avancé" },
            { name: "JavaScript (ES6+)", level: "75%", tag: "Intermédiaire" },
            { name: "Python", level: "70%", tag: "Intermédiaire" },
            { name: "Java (POO)", level: "70%", tag: "Intermédiaire" },
            { name: "SQL", level: "75%", tag: "Intermédiaire" },
            { name: "C / C++", level: "55%", tag: "Bases" }
        ]
    },

    // ------------------------------------------------------------------------
    // CATÉGORIE 2 : RÉSEAUX & SYSTÈMES
    // ------------------------------------------------------------------------
    {
        title: "Réseaux & Systèmes",
        subtitle: "Infrastructures, Routage & Linux",
        icon: "fa-network-wired",
        color: "purple",
        skills: [
            { name: "Adressage IPv4 / Subnetting (VLSM)", level: "85%", tag: "Avancé" },
            { name: "VLANs & Routage Inter-VLAN", level: "75%", tag: "Intermédiaire" },
            { name: "Administration Linux", level: "70%", tag: "Intermédiaire" },
            { name: "Architecture & Déploiement Réseau", level: "70%", tag: "Intermédiaire" }
        ]
    },

    // ------------------------------------------------------------------------
    // CATÉGORIE 3 : BASES DE DONNÉES
    // ------------------------------------------------------------------------
    {
        title: "Bases de données",
        subtitle: "SGBD & Modélisation Data",
        icon: "fa-database",
        color: "teal",
        skills: [
            { name: "MySQL (SGBD)", level: "75%", tag: "Intermédiaire" },
            { name: "Modélisation (MCD / MLD / MPD)", level: "75%", tag: "Intermédiaire" },
            { name: "phpMyAdmin", level: "45%", tag: "Débutant" }
        ]
    },

    // ------------------------------------------------------------------------
    // CATÉGORIE 4 : OUTILS & ENVIRONNEMENTS
    // ------------------------------------------------------------------------
    {
        title: "Outils & Environnements",
        subtitle: "Dev, Virtualisation, Réseau & CAO",
        icon: "fa-toolbox",
        color: "emerald",
        skills: [
            { name: "VS Code / Visual Studio", level: "85%", tag: "Avancé" },
            { name: "NetBeans IDE (Java)", level: "75%", tag: "Intermédiaire" },
            { name: "Git / GitHub", level: "75%", tag: "Intermédiaire" },
            { name: "Cisco Packet Tracer", level: "75%", tag: "Intermédiaire" },
            { name: "VirtualBox / VMware", level: "70%", tag: "Intermédiaire" },
            { name: "Fusion 360 (CAO 3D)", level: "55%", tag: "Bases" }
        ]
    }
];