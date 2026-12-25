import type { Architecture } from "./types";

export const systemConfig = {
  status: "DISPONIBLE POUR PFE (FÉV 2027)",
  focus: "DevOps & Systèmes Backend",
  stack: "Spring Boot / FastAPI / GitLab CI/CD",
  location: "Rabat / Casablanca, MAROC",
  system: "v2.0.0_Stable",
  ref: "Portfolio_2026",
  email: "salah.khadir@outlook.com",
  github: "https://github.com/SalahKhadir",
  linkedin: "https://linkedin.com/in/salah-khadir",
  cvUrl: "/Salah_KHADIR_CV_fr.pdf",
};

export const profile = {
  name: "Salah",
  surname: "Khadir",
  titlePrimary: "INGÉNIEUR LOGICIEL",
  titleSecondary: "& DEVOPS",
  subtitle: "Architecte de systèmes backend résilients et de pipelines de sécurité CI/CD automatisés.",
  aboutParagraphs: [
    "Étudiant en dernière année d'ingénierie logicielle à l'EMSI Rabat, spécialisé en Développement Digital et Systèmes d'Information. Ma pratique de l'ingénierie se concentre sur la conception de *services backend modulaires et résilients* et l'automatisation de *pipelines de livraison cloud-native*.",
    "J'aborde l'ingénierie logicielle avec une double focalisation sur *l'architecture côté serveur* et *la sécurité opérationnelle*. Sur la couche application, je conçois des API structurées et des flux de traitement de données en utilisant *Spring Boot et FastAPI*, en priorisant l'intégrité relationnelle et la gestion asynchrone des événements. Sur la couche livraison, je déploie des *pipelines CI/CD automatisés* intégrant des *pratiques de sécurité shift-left*—intégrant des tests de sécurité applicative statique (SAST) et l'analyse des vulnérabilités des conteneurs pour garantir des déploiements prévisibles sans temps d'arrêt.",
    "Certifié en tant que *Développeur Oracle Java SE 17*, *Professionnel DevOps OCI* et *Professionnel Architecte OCI*, je trouve l'équilibre entre des modèles d'architecture propres et une infrastructure cloud reproductible.",
    "En décembre 2026, mon équipe a terminé *deuxième de la finale AXA HackShield*, après une huitième place aux qualifications.",
    "Actuellement à la recherche d'un stage de Projet de Fin d'Études (PFE) de 6 mois à partir de *Février 2027*."
  ]
};

export const architectures: Architecture[] = [
  {
    index: "01",
    category: "GESTION DES INCIDENTS INFORMATIQUES & CENTRE DE SERVICES",
    title: "TicketHub",
    client: "Monorepo Terminé",
    description: "TicketHub suit les incidents du support informatique, de la déclaration à la résolution. Une API Spring Boot et un frontend Next.js partagent un même monorepo, avec un espace dédié aux clients, aux techniciens et aux administrateurs. Les Server-Sent Events transmettent les mises à jour au navigateur via une seule connexion ouverte, sans polling. Les tickets critiques reçoivent une échéance SLA de deux heures, et une tâche planifiée repère chaque minute ceux qui risquent de la dépasser.",
    image: "/assets/projects/tickethub.webp",
    github: "https://github.com/SalahKhadir/tickethub-monorepo",
    stack: ["SPRING BOOT 4", "JAVA 17", "NEXT.JS 16", "MYSQL", "SPRING SECURITY", "SERVER-SENT EVENTS", "GITHUB ACTIONS"],
    coreFeatures: [
      "Notifications en temps réel par Server-Sent Events, avec un heartbeat pour maintenir les connexions",
      "Surveillance planifiée des SLA signalant les tickets à moins de 15 minutes de leur échéance",
      "Authentification JWT sans état et contrôle des rôles sur chaque endpoint protégé"
    ]
  },
  {
    index: "02",
    category: "GESTION LOCALE DE CABINET DENTAIRE",
    title: "Sijilmassa Dental",
    client: "Version Pilote",
    description: "Sijilmassa Dental gère un cabinet dentaire marocain sans envoyer les données des patients dans le cloud. Le poste du dentiste héberge l'application et la base de données, et l'accueil s'y connecte depuis un navigateur sur le réseau privé du cabinet. Le monolithe modulaire Spring Boot couvre les dossiers patients, l'agenda, les consultations, les ordonnances, la facturation et les formulaires CNSS/CNOPS. Il s'agit actuellement d'une version pilote testée sur des données fictives.",
    image: "/assets/projects/sijilmassa-dental.webp",
    github: "https://github.com/SalahKhadir/sijilmassa-dental",
    stack: ["SPRING BOOT 4", "JAVA 21", "POSTGRESQL", "FLYWAY", "NEXT.JS 16", "SPRING SECURITY", "DOCKER", "CADDY"],
    coreFeatures: [
      "Séparation côté serveur des accès dentiste et accueil, avec sessions et protection CSRF",
      "Registre des paiements en centimes entiers, factures et ordonnances en PDF A5",
      "Déploiement Windows 11 avec Docker, HTTPS via Caddy et sauvegardes chiffrées par GPG"
    ]
  },
  {
    index: "03",
    category: "ASSOCIATION MUSICALE & LABEL INDÉPENDANT",
    title: "Sounds of Morocco",
    client: "En Ligne / Déployé",
    description: "Le site officiel de Sounds of Morocco, une association marocaine à but non lucratif dédiée à la musique, à la culture et au développement artistique. Je l'ai entièrement reconstruit fin 2026 avec une nouvelle identité visuelle, en remplacement de la première version basée sur Strapi. Il présente l'équipe et les partenaires, publie le SOM Journal et permet aux artistes d'envoyer leurs démos directement au label.",
    image: "/assets/projects/soundsofmorocco-v2.webp",
    github: "https://github.com/SalahKhadir/som",
    live: "https://www.soundsofmorocco.com",
    stack: ["NEXT.JS 16", "REACT 19", "TYPESCRIPT", "TAILWIND CSS 4", "MOTION", "RESEND", "VERCEL"],
    coreFeatures: [
      "Envoi de démos validé côté serveur et transmis par e-mail via Resend, avec protection contre les doublons",
      "SOM Journal, avec des portraits d'artistes et la série SOM RADAR",
      "Narration au défilement, transitions de page animées et carrousel 3D de l'équipe"
    ]
  },
  {
    index: "04",
    category: "DEEP LEARNING & DÉTECTION DE DEEPFAKES",
    title: "MédiaTrace",
    client: "Projet Académique",
    description: "MédiaTrace recherche des signes de manipulation par deepfake dans les images et les courtes vidéos. Développée en binôme pour le module de Deep Learning à l'EMSI Rabat, l'application fonctionne entièrement sur CPU : un modèle GenD préentraîné évalue les images et un Vision Transformer analyse jusqu'à 12 images par vidéo. FastAPI valide et décode les médias, puis l'interface Next.js affiche les scores Real et Fake avec les instants analysés.",
    image: "/assets/projects/mediatrace.webp",
    github: "https://github.com/SalahKhadir/Deepfake-Detection",
    stack: ["PYTORCH", "TRANSFORMERS", "FASTAPI", "NEXT.JS 16", "FFMPEG", "DOCKER", "GITHUB ACTIONS"],
    coreFeatures: [
      "82 % d'exactitude sur un jeu de test réservé de 50 images de face-swap issues du dataset HiDF",
      "Fichiers de modèles identifiés par SHA-256 et vérifiés avant leur chargement",
      "CI couvrant le linting, le typage, les tests backend et l'intégration Docker Compose"
    ]
  },
  {
    index: "05",
    category: "BIBLIOTHÈQUE NUMÉRIQUE & ASSISTANT DE LECTURE IA",
    title: "BibloNova",
    client: "Monorepo Terminé",
    description: "BibloNova est une bibliothèque numérique développée en binôme, associant une API Spring Boot à un frontend React. Les lecteurs parcourent le catalogue, lisent dans le navigateur et conservent leurs favoris et leur historique de lecture. Un assistant Gemini répond aux questions à partir des titres du catalogue et propose des livres selon les favoris de chacun. Les administrateurs gèrent la collection et suivent son utilisation depuis un tableau de bord analytique.",
    image: "/assets/projects/BibloNova.webp",
    github: "https://github.com/SalahKhadir/BibloNova",
    stack: ["SPRING BOOT 3", "JAVA 17", "REACT (VITE)", "MYSQL", "SPRING SECURITY", "DOCKER", "GOOGLE GEMINI API"],
    coreFeatures: [
      "Recommandations Gemini vérifiées dans le catalogue pour ne proposer que des livres disponibles",
      "Authentification JWT avec des permissions distinctes pour les lecteurs et les administrateurs",
      "Environnement Docker Compose pour le backend et le frontend"
    ]
  },
  {
    index: "06",
    category: "ANALYSE DOCUMENTAIRE & CHATBOT RH",
    title: "Enterprise HR AI Assistant",
    client: "Monorepo Terminé",
    description: "Développé lors de mon stage à la Compagnie Générale Immobilière (CGI), cet assistant répond aux questions et analyse des documents PDF et des CV avec l'API Gemini. Les utilisateurs connectés conservent l'historique de leurs échanges et peuvent poser des questions de suivi sur les documents envoyés. L'accès au dossier de CV de l'entreprise est réservé aux comptes autorisés.",
    image: "/assets/projects/ai-chatbot.webp",
    github: "https://github.com/SalahKhadir/ChatBot",
    stack: ["FASTAPI", "PYTHON", "GOOGLE GEMINI SDK", "SQLALCHEMY", "MYSQL", "REACT (VITE)"],
    coreFeatures: [
      "Analyse simultanée de plusieurs PDF, avec un contexte documentaire conservé entre les questions",
      "Authentification JWT et contrôle des permissions sur le dossier de CV restreint",
      "Limites quotidiennes de requêtes et de fichiers par adresse IP"
    ]
  },
  {
    index: "07",
    category: "GÉNÉRATEUR DE FACTURES SANS SERVEUR",
    title: "Sijilmassa Invoice",
    client: "En Ligne / Déployé",
    description: "Un outil de facturation pour cabinet dentaire qui produit des factures A5 personnalisées et prêtes à imprimer. Il n'utilise ni backend ni base de données : le PDF est généré sur l'appareil de l'utilisateur et les données des patients restent dans l'onglet jusqu'à sa fermeture. L'aperçu, le téléchargement et l'impression utilisent le même fichier, donc le document imprimé est identique à l'aperçu.",
    image: "/assets/projects/sijilmassa-invoice.webp",
    github: "https://github.com/SalahKhadir/kaoutar_facturation",
    live: "https://sijilmassa-facturation.vercel.app",
    stack: ["NEXT.JS", "TYPESCRIPT", "REACT HOOK FORM", "ZOD", "PDF-LIB", "TAILWIND CSS", "VERCEL"],
    coreFeatures: [
      "Pagination automatique fondée sur les métriques exactes de la police, sans acte tronqué",
      "Totaux calculés en centimes entiers et écrits en toutes lettres",
      "Tests automatisés sur des factures allant jusqu'à 30 actes"
    ]
  },
  {
    index: "08",
    category: "COLLECTE & TRAÇABILITÉ DES DÉCHETS ÉLECTRONIQUES",
    title: "EcoTrace",
    client: "Monorepo Terminé",
    description: "EcoTrace suit les déchets électroniques, de la demande de collecte à leur traitement final. Les particuliers et les entreprises envoient leurs demandes avec des photos, les responsables logistiques planifient les collectes, les transporteurs confirment les enlèvements et les techniciens enregistrent le traitement effectué. Chacun des six rôles dispose de son propre tableau de bord, appuyé par une API Django REST et MySQL.",
    image: "/assets/projects/ecotrace.webp",
    github: "https://github.com/SalahKhadir/ecotrace-pfa",
    stack: ["DJANGO 4", "DJANGO REST FRAMEWORK", "REACT 18", "MYSQL", "JWT AUTH", "GITHUB ACTIONS"],
    coreFeatures: [
      "Six rôles utilisateurs avec tableaux de bord dédiés et authentification JWT",
      "Traçabilité de la demande de collecte au traitement, avec photos avant et après",
      "CI GitHub Actions exécutant les migrations de base de données sur MySQL 8"
    ]
  },
  {
    index: "09",
    category: "RECHERCHE GÉOSPATIALE AVEC MONGODB",
    title: "GeoLocation",
    client: "Application Terminée",
    description: "Une application Streamlit qui trouve les restaurants proches d'un logement choisi. Elle utilise les requêtes géospatiales de MongoDB pour trier les résultats par distance dans un rayon réglable de 0,5 à 5 km. Les résultats s'affichent dans un tableau et sous forme de marqueurs colorés sur une carte interactive.",
    image: "/assets/projects/geolocation.webp",
    github: "https://github.com/SalahKhadir/GeoLocation",
    stack: ["PYTHON", "STREAMLIT", "MONGODB", "PYMONGO", "PANDAS"],
    coreFeatures: [
      "Recherche de proximité avec l'opérateur $near de MongoDB sur des coordonnées GeoJSON",
      "Recherche par nom de logement ou depuis une liste prédéfinie",
      "Carte interactive avec une légende de couleur pour chaque restaurant"
    ]
  }
];

export const moreProjects = [
  {
    title: "SkillSync",
    description: "Plateforme de recrutement avec offres d'emploi, candidatures et planification d'entretiens.",
    stack: ["REACT", "PYTHON", "MYSQL"],
    github: "https://github.com/SalahKhadir/SkillSync"
  },
  {
    title: "Connect4FX",
    description: "Jeu Puissance 4 avec trois niveaux d'IA, fondé sur minimax avec élagage alpha-bêta.",
    stack: ["JAVA 17", "JAVAFX", "MAVEN"],
    github: "https://github.com/SalahKhadir/JavaFX-Connect4"
  },
  {
    title: "Pharmacy Management System",
    description: "Application de bureau pour le stock, les ventes et les factures PDF d'une pharmacie, avec rôles administrateur et pharmacien.",
    stack: ["JAVA SWING", "MYSQL"],
    github: "https://github.com/SalahKhadir/Pharmacy-Management-System"
  },
  {
    title: "Spotify Toolkit",
    description: "Application de bureau pour trier et nettoyer ses playlists Spotify.",
    stack: ["PYTHON", "PYQT5", "SPOTIFY API"],
    github: "https://github.com/SalahKhadir/SpotifyManager"
  },
  {
    title: "CarRental",
    description: "Site de location de véhicules avec réservations et tableau de bord administrateur.",
    stack: ["LARAVEL", "PHP", "MYSQL"],
    github: "https://github.com/SalahKhadir/CarRental"
  },
  {
    title: "Football Tournament Manager",
    description: "Application en ligne de commande pour gérer un tournoi, des poules à la finale.",
    stack: ["C++", "CMAKE"],
    github: "https://github.com/SalahKhadir/Gestion-Tournament"
  }
];

export const services = [
  {
    index: "01",
    title: "Architecture Backend",
    description: "Conception de monorepos modulaires, API REST sans état, microservices et flux d'événements asynchrones conçus pour la cohérence des données et la tolérance aux pannes.",
    tech: "Spring Boot, FastAPI, Django, PostgreSQL, MySQL"
  },
  {
    index: "02",
    title: "DevOps & Livraison Cloud",
    description: "Création de pipelines CI/CD automatisés avec sécurité intégrée (SAST, détection de secrets) et déploiements de conteneurs sans temps d'arrêt.",
    tech: "GitLab CI/CD, GitHub Actions, Docker, Kubernetes, OCI, Trivy, Semgrep"
  },
  {
    index: "03",
    title: "Intégration Full-Stack",
    description: "Connexion de moteurs backend d'entreprise à des interfaces web réactives haute performance, des tableaux de bord en temps réel et des API d'IA appliquées.",
    tech: "React, Next.js, Tailwind CSS, TypeScript, REST APIs, SSE"
  }
];

export const faqs = [
  {
    question: "Quand êtes-vous disponible pour votre stage PFE ?",
    answer: "Je suis disponible à partir de Février 2027 pour un stage de Projet de Fin d'Études (PFE) à temps plein (6 mois), ouvert aux opportunités à travers le Maroc (Casablanca, Rabat) et à l'étranger."
  },
  {
    question: "Quelle est votre spécialisation technique principale ?",
    answer: "Ma spécialisation principale est le Développement Backend (Java/Spring Boot, Python/FastAPI) et l'Automatisation DevOps (GitLab CI/CD, Docker, Kubernetes, et outils de sécurité Shift-Left)."
  },
  {
    question: "Quelles certifications professionnelles possédez-vous ?",
    answer: "Je détiens 3 certifications Oracle actives : OCI DevOps Professional (1Z0-1109-26), OCI Architect Professional (1Z0-997-26) et Java SE 17 Developer (1Z0-829)."
  },
  {
    question: "Comment assurez-vous la sécurité de vos déploiements ?",
    answer: "Je considère la sécurité comme un processus continu et automatisé. En intégrant des barrières de sécurité directement dans le pipeline CI/CD (Gitleaks pour la détection de secrets, Semgrep pour l'analyse statique SAST, et Trivy pour l'audit des conteneurs), je m'assure que les vulnérabilités sont résolues avant la production."
  }
];

export const experience = [
  {
    period: "Juil 2026 – Sep 2026",
    role: "Stagiaire DevOps",
    company: "Capgemini Engineering Maroc",
    location: "Casablanca, Maroc",
    summary:
      "Conception et automatisation d'un pipeline GitLab CI/CD à 6 étapes pour une plateforme d'IA générative orchestrant 9 microservices, FastAPI, React/Vite, MinIO et PostgreSQL.",
    metrics: [
      "Intégration de la sécurité shift-left (Semgrep SAST, Gitleaks, scans Trivy), détectant 32 vulnérabilités avant déploiement.",
      "Optimisation du temps d'exécution du pipeline à 4m42s (-19.7%) via parallélisation DAG.",
    ],
    stack: ["GitLab CI/CD", "Docker", "Trivy", "Semgrep", "Gitleaks", "Python", "FastAPI", "Linux"],
  },
  {
    period: "Juil 2025 – Août 2025",
    role: "Stagiaire Full-Stack & IA",
    company: "Compagnie Générale Immobilière (CGI)",
    location: "Rabat, Maroc",
    summary:
      "Développement d'un chatbot React/FastAPI avec persistance MySQL pour l'analyse de PDF et de CV via l'API Gemini.",
    metrics: [
      "Implémentation de l'authentification JWT, de l'historique des échanges et des questions de suivi contextualisées par les documents.",
      "Ajout de contrôles d'accès à un dossier de CV restreint.",
    ],
    stack: ["FastAPI", "React", "Python", "MySQL", "Google Gemini API"],
  },
  {
    period: "Avr 2024",
    role: "Stagiaire Développeur Full-Stack",
    company: "Agence du Bassin Hydraulique Guir-Ziz-Rheris",
    location: "Errachidia, Maroc",
    summary:
      "Développement d'une application de gestion des inspections de la police de l'eau avec une API Laravel et une interface React, intégrant les provinces, communes et inspecteurs.",
    metrics: [
      "Implémentation de la saisie et de la consultation des inspections, avec validation et persistance des données, des localisations et des actions associées.",
    ],
    stack: ["Laravel", "React", "REST API", "MySQL"],
  },
];

export const competitions = [
  {
    period: "Déc 2026",
    title: "AXA HackShield",
    team: "Équipe PPN",
    result: "2e place",
    summary:
      "Mon équipe est passée de la huitième place aux qualifications à la deuxième place en finale. Notre solution reliait les work items Azure DevOps aux déploiements d'infrastructure.",
  },
];

export const certifications = [
  {
    title: "OCI DevOps Professional",
    code: "1Z0-1109-26",
    issuer: "Oracle",
    type: "Certification Professionnelle",
    date: "Sep 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=E898E261D53AF98BACCAE7E0A52DCE24CA22BA5C837E20000DA4272EA84AFC98",
  },
  {
    title: "OCI Architect Professional",
    code: "1Z0-997-26",
    issuer: "Oracle",
    type: "Certification Professionnelle",
    date: "Oct 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=AF15B6554B168A5264CFC911CBAEA7E5521D4D5DC8E7DAC3DE60D3872A7F3A57",
  },
  {
    title: "Java SE 17 Developer",
    code: "1Z0-829",
    issuer: "Oracle",
    type: "Certification Professionnelle",
    date: "Nov 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=A7497453E3609DD942CFEEFC5B3522FEFBFE57C0F69E0654E6954D5CE540F12E",
  },
];

export const education = [
  {
    period: "2024 – Présent (Diplôme en 2027)",
    degree: "Diplôme d'Ingénieur d'État en Informatique & Réseaux",
    specialization: "Développement Digital et Systèmes d'Information",
    school: "École Marocaine des Sciences de l'Ingénieur (EMSI)",
    location: "Rabat, Maroc",
  },
  {
    period: "2022 – 2024",
    degree: "Diplôme de Technicien Spécialisé en Web Full-Stack",
    specialization: "Développement Web Full Stack",
    school: "Institut Spécialisé de Technologie Appliquée (ISTA)",
    location: "Errachidia, Maroc",
  },
];

export const cvTechStackData = [
  {
    category: "Langages & Cœur",
    items: [
      { name: "Java", icon: "FaJava" },
      { name: "Python", icon: "SiPython" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "SQL", icon: "TbDatabase" },
      { name: "PHP", icon: "SiPhp" }
    ]
  },
  {
    category: "Frameworks & Environnements",
    items: [
      { name: "Spring Boot", icon: "SiSpringboot" },
      { name: "FastAPI", icon: "SiFastapi" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "React", icon: "SiReact" },
      { name: "Django", icon: "SiDjango" },
      { name: "Laravel", icon: "SiLaravel" }
    ]
  },
  {
    category: "Bases de données & Stockage",
    items: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL", icon: "SiMysql" },
      { name: "Oracle DB", icon: "GrOracle" },
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "MinIO", icon: "SiMinio" }
    ]
  },
  {
    category: "DevOps & Cloud",
    items: [
      { name: "Docker", icon: "SiDocker" },
      { name: "Kubernetes", icon: "SiKubernetes" },
      { name: "Terraform", icon: "SiTerraform" },
      { name: "GitLab CI/CD", icon: "SiGitlab" },
      { name: "GitHub Actions", icon: "SiGithubactions" },
      { name: "Oracle Cloud (OCI)", icon: "GrOracle" },
      { name: "Linux", icon: "SiLinux" }
    ]
  }
];

export const ui = {
  hero: {
    greeting: "Bonjour, je m'appelle",
    andIAmA: "et je suis un",
    viewArchitectures: "VOIR LES ARCHITECTURES \u2192",
    resumeCv: "MON CV \u2197",
    getInTouch: "CONTACTEZ-MOI \u2192",
    statusLabel: "Statut :",
    focusLabel: "Focus :",
    stackLabel: "Stack :",
    locationLabel: "Localisation :",
    systemLabel: "Système :",
    refLabel: "Réf :",
    socialLinks: {
      github: "Salah Khadir sur GitHub",
      linkedin: "Salah Khadir sur LinkedIn",
      email: "Envoyer un e-mail à Salah Khadir"
    }
  },
  about: {
    tagline: "INGÉNIEUR LOGICIEL & DEVOPS",
    title: "À PROPOS",
    subtitle: "Faire le pont entre l'ingénierie backend robuste et l'infrastructure DevOps zero-trust.",
    cvDownloadTitle: "Curriculum Vitae",
    cvDownloadDesc: "Vous cherchez un dossier académique complet, l'historique de mes expériences et mes certifications ?",
    cvDownloadBtn: "TÉLÉCHARGER LE CV \u2193",
    cvFormat: "(PDF, 1 PAGE)",
    stats: {
      certificationsCount: 3,
      certificationsSuffix: "",
      certificationsLabel: "Certifications Professionnelles",
      certificationsSub: "Oracle Cloud & Java SE 17",

      systemsBuiltCount: 9,
      systemsBuiltSuffix: "+",
      systemsBuiltLabel: "Systèmes Full-Stack & Cloud Conçus",
      systemsBuiltSub: "TicketHub, Sijilmassa Dental, MédiaTrace",

      securityCount: 100,
      securitySuffix: "%",
      securityLabel: "Sécurité & Déploiement Automatisés",
      securitySub: "Docker, CI/CD, Alertes SAST",

      gradYear: 2027,
      gradSuffix: "",
      gradLabel: "Diplôme d'Ingénieur d'État PFE",
      gradSub: "EMSI Rabat — Spécialisation DDSI"
    }
  },
  navbar: {
    engineeredSystems: "Systèmes Conçus",
    capabilities: "Compétences",
    trackRecord: "Expérience",
    about: "À Propos",
    getInTouch: "Contact",
    resumeCv: "Mon CV"
  },
  page: {
    engineeredSystemsTag: "// PROJETS SÉLECTIONNÉS",
    engineeredSystemsTitle: "SYSTÈMES CONÇUS",
    engineeredSystemsDesc: "Un service desk informatique, un logiciel de gestion de cabinet dentaire et le site en ligne d'une association marocaine. Le code source de chaque projet est accessible.",
    capabilitiesTag: "// DOMAINES TECHNIQUES",
    capabilitiesTitle: "COMPÉTENCES CLÉS",
    capabilitiesDesc: "Spécialisé dans les architectures de serveurs résilientes, les flux de déploiement automatisés et les pipelines de données contextuelles.",
    faqTitle: "SPÉCIFICATIONS & FAQ",
    faqTag: "QUESTIONS APPROFONDIES"
  },
  card: {
    viewSystemSpecs: "Voir les Spécifications \u2192",
    systemSchematic: "SCHÉMA SYSTÈME :",
    sourceCode: "Code Source",
    liveSite: "Voir le Site"
  },
  services: {
    exploreCapability: "Explorer la Compétence \u2192"
  },
  contact: {
    tagline: "Phase 01 : Connexion",
    title: "Contactez-moi",
    description: "Prêt à discuter d'un défi d'ingénierie ou d'une opportunité de PFE pour 2027 ? Envoyez un message directement ou connectez-vous via les canaux ci-dessous.",
    sendMessage: "Envoyer un Message",
    namePlaceholder: "Nom",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
    submitIdle: "Envoyer",
    submitSending: "Envoi en cours...",
    submitSent: "Envoyé !",
    submitRetry: "Réessayer",
    errorMessage: "Échec de la transmission.",
    timeoutMessage: "Délai d'attente réseau. Veuillez envoyer un email directement.",
    messageDelivered: "\u2714 MESSAGE LIVRÉ",
    contactDetails: "Coordonnées",
    moroccoGmt: "Maroc (GMT)",
    currentStatus: "Statut Actuel",
    chatWhatsapp: "Discuter sur WhatsApp",
    connect: "Réseaux",
    socialDesc: "Suivez mon travail ou envoyez-moi un message sur les réseaux."
  },
  architectures: {
    tagline: "// PROJETS",
    title: "SYSTÈMES CONÇUS",
    description: "Applications web issues de ma formation, de mes stages et de projets indépendants, développées principalement avec Spring Boot, FastAPI et Next.js. Le code source de chaque projet est accessible.",
    moreTitle: "Autres projets sur GitHub",
    moreDescription: "Projets plus modestes et travaux académiques, avec leur code source."
  },
  experience: {
    tagline: "// EXPÉRIENCE PROFESSIONNELLE",
    title: "PARCOURS & DIPLÔMES",
    description: "Historique de carrière, résultats en compétition, parcours académique et certifications officielles.",
    careerTimeline: "PARCOURS PROFESSIONNEL",
    competitions: "COMPÉTITIONS",
    certifications: "CERTIFICATIONS",
    issuer: "DÉLIVRÉ PAR :",
    verifyCredential: "Vérifier la certification",
    education: "FORMATION"
  },
  capabilities: {
    tagline: "// PORTÉE TECHNIQUE",
    title: "COMPÉTENCES DE BASE",
    description: "Spécialisé dans les architectures de serveurs résilientes, la sécurité des déploiements automatisés et les pipelines de données contextuelles.",
    benchmarks: [
      {
        value: 99.9,
        suffix: "%",
        decimals: 1,
        label: "Disponibilité Cible de l'Architecture",
        sub: "Microservices sans état & bilans de santé"
      },
      {
        value: 32,
        suffix: "",
        decimals: 0,
        label: "Vulnérabilités Interceptées",
        sub: "Scans pré-déploiement Semgrep, Gitleaks, et Trivy"
      },
      {
        value: 19.7,
        prefix: "-",
        suffix: "%",
        decimals: 1,
        label: "Latence du Pipeline CI/CD",
        sub: "Optimisé à 4m42s via parallélisation DAG"
      },
      {
        value: 100,
        suffix: "%",
        decimals: 0,
        label: "Contrôle Automatisé des Tests",
        sub: "Zéro code non vérifié poussé sur la branche main"
      }
    ]
  },
  technicalArsenal: {
    tagline: "// STACK & OUTILS",
    title: "ARSENAL TECHNIQUE",
    description: "Compétences clés, environnements d'exécution et outils d'infrastructure."
  },
  footer: {
    mission: "Conception de microservices backend résilients, pipelines DevSecOps automatisés et architectures cloud haute disponibilité.",
    navigation: "Navigation",
    channelsAndResources: "Canaux & Ressources",
    downloadResume: "Télécharger CV (PDF, 1 Page)",
    pressKey: "Appuyez sur",
    forCopilot: "pour l'assistant IA",
    allRightsReserved: "Tous droits réservés.",
    backToTop: "Haut de page",
    rabatUtc: "Rabat UTC"
  },
  terminal: {
    name: "Sal",
    role: "Assistant d'ingénierie virtuel de Salah",
    initialMessage: "Bonjour ! Je suis Sal, l'assistant d'ingénierie virtuel de Salah. Posez-moi vos questions sur son architecture backend, DevOps ou sa disponibilité de stage.",
    downloadCv: "Télécharger le CV (PDF)",
    downloadCvLabel: "PDF • 1 Page",
    emailCopied: "Copié !",
    copyEmailAria: "Copier l'adresse email",
    linkedInLabel: "LinkedIn",
    openingBash: "Ouverture de l'environnement bash complet...",
    systemError: "Erreur système. Veuillez réessayer.",
    connectionFailed: "Connexion échouée. Assistant hors ligne.",
    title: "Sal",
    subtitle: "Assistant d'ingénierie virtuel de Salah",
    processing: "Traitement en cours...",
    inputPlaceholder: "Posez une question à Sal sur le backend, le cloud ou les projets...",
    openAriaLabel: "Ouvrir Sal - Assistant d'ingénierie virtuel",
    tooltipBubble: "Posez une question à Sal \u2197",
    inquiryTitle: "Sujets d'exploration",
    quickPrompts: {
      whoIsSalahLabel: "Qui est Salah ?",
      whoIsSalahDesc: "Formation d'ingénieur, parcours et vision",
      whoIsSalahPrompt: "Qui est Salah Khadir et quelle est sa formation d'ingénieur ?",

      stackLabel: "Stack Backend & DevOps",
      stackDesc: "Spring Boot, Docker, Kubernetes & Linux",
      stackPrompt: "Quelles technologies Backend et DevOps Salah maîtrise-t-il ?",

      certificationsLabel: "Certifications Cloud & Java",
      certificationsDesc: "Oracle OCI Architect, DevOps & Java SE 17",
      certificationsPrompt: "Quelles sont les certifications détenues par Salah et que valident-elles ?",

      availabilityLabel: "Disponibilité Stage",
      availabilityDesc: "Stage PFE de fin d'études 2027",
      availabilityPrompt: "Salah est-il disponible pour un stage PFE ingénieur en 2027 ?",

      tickethubLabel: "Architecture TicketHub",
      tickethubDesc: "Monorepo, flux SSE et sécurité RBAC",
      tickethubPrompt: "Comment est conçue l'architecture de la plateforme TicketHub ?",

      experienceLabel: "Expérience Professionnelle",
      experienceDesc: "Stages chez Capgemini Engineering & CGI",
      experiencePrompt: "Quels projets Salah a-t-il réalisés lors de ses stages chez Capgemini et CGI ?"
    },
    neofetch: {
      whoami: "salah khadir - Ingénieur Logiciel & DevOps. J'automatise et conçois des systèmes scalables.",
      catResume: "Ouverture du CV...",
      hireSalah: "Accès autorisé. redirection vers /contact ...",
      help: "Commandes disponibles: whoami, clear, exit, cat resume.pdf, sudo hire salah, ls"
    }
  }
};
