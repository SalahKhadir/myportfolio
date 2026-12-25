import type { Architecture } from "./types";

export const systemConfig = {
  status: "AVAILABLE FOR PFE (FEB 2027)",
  focus: "DevOps & Backend Systems",
  stack: "Spring Boot / FastAPI / GitLab CI/CD",
  location: "Rabat / Casablanca, MOROCCO",
  system: "v2.0.0_Stable",
  ref: "Portfolio_2026",
  email: "salah.khadir@outlook.com",
  github: "https://github.com/SalahKhadir",
  linkedin: "https://linkedin.com/in/salah-khadir",
  cvUrl: "/Salah_KHADIR_CV_en.pdf",
};

export const profile = {
  name: "Salah",
  surname: "Khadir",
  titlePrimary: "SOFTWARE & DEVOPS",
  titleSecondary: "ENGINEER",
  subtitle: "Architecting resilient backend systems and automated CI/CD security pipelines.",
  aboutParagraphs: [
    "Final-year Software Engineering student at EMSI Rabat specializing in Digital Development and Information Systems. My engineering practice focuses on designing *modular, resilient backend services* and automating *cloud-native delivery pipelines*.",
    "I approach software engineering with a dual focus on *server-side architecture* and *operational security*. On the application layer, I design structured APIs and data processing workflows using *Spring Boot and FastAPI*, prioritizing relational integrity and asynchronous event handling. On the delivery layer, I implement *automated CI/CD pipelines* embedded with *shift-left security practices*—integrating static application testing and container vulnerability scanning to guarantee predictable, zero-downtime rollouts.",
    "Certified as an *Oracle Certified Java SE 17 Developer*, *OCI DevOps Professional*, and *OCI Architect Professional*, I balance clean architectural patterns with reproducible cloud infrastructure.",
    "In December 2026, my team finished *second in the AXA HackShield final*, after placing eighth in the qualifiers.",
    "Currently seeking a 6-month End-of-Studies (PFE) internship starting *February 2027*."
  ]
};

export const architectures: Architecture[] = [
  {
    index: "01",
    category: "ENTERPRISE IT INCIDENT MANAGEMENT & SERVICE DESK",
    title: "TicketHub",
    client: "Completed Monorepo",
    description: "TicketHub handles IT support incidents from submission to resolution. A Spring Boot API and a Next.js frontend share one monorepo, with separate workspaces for clients, technicians, and admins. Server-Sent Events push ticket updates to the browser over a single open connection, so clients never poll. Critical tickets get a two-hour SLA deadline, and a scheduled job checks every minute for those about to miss it.",
    image: "/assets/projects/tickethub.webp",
    github: "https://github.com/SalahKhadir/tickethub-monorepo",
    stack: ["SPRING BOOT 4", "JAVA 17", "NEXT.JS 16", "MYSQL", "SPRING SECURITY", "SERVER-SENT EVENTS", "GITHUB ACTIONS"],
    coreFeatures: [
      "Real-time notifications over Server-Sent Events, with a heartbeat to keep connections alive",
      "Scheduled SLA monitoring that flags tickets within 15 minutes of their deadline",
      "Stateless JWT authentication with role checks on every protected endpoint"
    ]
  },
  {
    index: "02",
    category: "LOCAL-FIRST DENTAL PRACTICE MANAGEMENT",
    title: "Sijilmassa Dental",
    client: "Pilot Release",
    description: "Sijilmassa Dental manages a Moroccan dental practice without sending patient data to the cloud. The dentist's computer hosts the application and its database, and the front desk connects from a browser over the clinic's private network. The Spring Boot modular monolith covers patient records, scheduling, consultations, prescriptions, billing, and CNSS/CNOPS insurance forms. It is currently a pilot release tested on fictional data.",
    image: "/assets/projects/sijilmassa-dental.webp",
    github: "https://github.com/SalahKhadir/sijilmassa-dental",
    stack: ["SPRING BOOT 4", "JAVA 21", "POSTGRESQL", "FLYWAY", "NEXT.JS 16", "SPRING SECURITY", "DOCKER", "CADDY"],
    coreFeatures: [
      "Server-side separation between dentist and front-desk access, with sessions and CSRF protection",
      "Payment ledger in integer centimes, and A5 PDFs for invoices and prescriptions",
      "Windows 11 deployment with Docker, HTTPS through Caddy, and GPG-encrypted backups"
    ]
  },
  {
    index: "03",
    category: "MUSIC NON-PROFIT & INDEPENDENT LABEL",
    title: "Sounds of Morocco",
    client: "Live / Deployed",
    description: "The official website of Sounds of Morocco, a Moroccan non-profit dedicated to music, culture, and artistic development. I rebuilt it from scratch in late 2026 with a new visual identity, replacing the earlier Strapi-based version. It presents the team and partners, publishes the SOM Journal, and lets artists submit their demos directly to the label.",
    image: "/assets/projects/soundsofmorocco-v2.webp",
    github: "https://github.com/SalahKhadir/som",
    live: "https://www.soundsofmorocco.com",
    stack: ["NEXT.JS 16", "REACT 19", "TYPESCRIPT", "TAILWIND CSS 4", "MOTION", "RESEND", "VERCEL"],
    coreFeatures: [
      "Demo submissions validated on the server and emailed through Resend, protected against duplicates",
      "SOM Journal, with artist features and the SOM RADAR series",
      "Scroll-driven storytelling, animated page transitions, and a 3D team carousel"
    ]
  },
  {
    index: "04",
    category: "DEEP LEARNING & DEEPFAKE DETECTION",
    title: "MédiaTrace",
    client: "Academic Project",
    description: "MédiaTrace checks images and short videos for signs of deepfake manipulation. Built with a teammate for the Deep Learning module at EMSI Rabat, it runs entirely on CPU: a pretrained GenD model scores images, and a Vision Transformer scores up to 12 frames per video. FastAPI validates and decodes the media, and the Next.js interface shows the Real and Fake scores with the timestamps analyzed.",
    image: "/assets/projects/mediatrace.webp",
    github: "https://github.com/SalahKhadir/Deepfake-Detection",
    stack: ["PYTORCH", "TRANSFORMERS", "FASTAPI", "NEXT.JS 16", "FFMPEG", "DOCKER", "GITHUB ACTIONS"],
    coreFeatures: [
      "82% accuracy on a held-out set of 50 face-swap images from the HiDF dataset",
      "Model files pinned by SHA-256 and verified before they are loaded",
      "CI covering linting, type checks, backend tests, and Docker Compose integration"
    ]
  },
  {
    index: "05",
    category: "DIGITAL LIBRARY & AI READING ASSISTANT",
    title: "BibloNova",
    client: "Completed Monorepo",
    description: "BibloNova is a digital library built with a teammate, combining a Spring Boot API with a React frontend. Readers browse the catalog, read books in the browser, and keep their favorites and reading history. A Gemini assistant answers questions using the catalog's titles as context and suggests books based on each reader's favorites. Admins manage the collection and follow usage from an analytics dashboard.",
    image: "/assets/projects/BibloNova.webp",
    github: "https://github.com/SalahKhadir/BibloNova",
    stack: ["SPRING BOOT 3", "JAVA 17", "REACT (VITE)", "MYSQL", "SPRING SECURITY", "DOCKER", "GOOGLE GEMINI API"],
    coreFeatures: [
      "Gemini recommendations checked against the catalog, so only available books are suggested",
      "JWT authentication with separate reader and admin permissions",
      "Docker Compose setup for the backend and frontend"
    ]
  },
  {
    index: "06",
    category: "DOCUMENT ANALYSIS & HR CHATBOT",
    title: "Enterprise HR AI Assistant",
    client: "Completed Monorepo",
    description: "Built during my internship at Compagnie Générale Immobilière (CGI), this assistant answers questions and analyzes PDF documents and CVs with the Gemini API. Signed-in users keep their conversation history and can ask follow-up questions about the documents they uploaded. Access to the company's CV folder is restricted to authorized accounts.",
    image: "/assets/projects/ai-chatbot.webp",
    github: "https://github.com/SalahKhadir/ChatBot",
    stack: ["FASTAPI", "PYTHON", "GOOGLE GEMINI SDK", "SQLALCHEMY", "MYSQL", "REACT (VITE)"],
    coreFeatures: [
      "Analysis of several PDFs at once, with the document context kept between questions",
      "JWT authentication and permission checks on the restricted CV folder",
      "Daily request and file limits per IP address"
    ]
  },
  {
    index: "07",
    category: "SERVERLESS INVOICE GENERATOR",
    title: "Sijilmassa Invoice",
    client: "Live / Deployed",
    description: "A focused invoicing tool for a dental practice that produces branded, print-ready A5 invoices. There is no backend and no database: the PDF is generated on the user's device, and patient data stays in the browser tab until it is closed. The preview, download, and print actions all use the same generated file, so what the dentist sees is what gets printed.",
    image: "/assets/projects/sijilmassa-invoice.webp",
    github: "https://github.com/SalahKhadir/kaoutar_facturation",
    live: "https://sijilmassa-facturation.vercel.app",
    stack: ["NEXT.JS", "TYPESCRIPT", "REACT HOOK FORM", "ZOD", "PDF-LIB", "TAILWIND CSS", "VERCEL"],
    coreFeatures: [
      "Automatic pagination based on exact font metrics, with no truncated treatments",
      "Totals calculated in integer centimes and written out in French words",
      "Automated tests on invoices of up to 30 treatments"
    ]
  },
  {
    index: "08",
    category: "ELECTRONIC WASTE COLLECTION & TRACEABILITY",
    title: "EcoTrace",
    client: "Completed Monorepo",
    description: "EcoTrace follows electronic waste from the collection request to its final processing. Individuals and companies submit requests with photos, logistics managers plan the collections, transporters confirm the pickups, and technicians record how the waste was treated. Each of the six roles has its own dashboard, backed by a Django REST API and MySQL.",
    image: "/assets/projects/ecotrace.webp",
    github: "https://github.com/SalahKhadir/ecotrace-pfa",
    stack: ["DJANGO 4", "DJANGO REST FRAMEWORK", "REACT 18", "MYSQL", "JWT AUTH", "GITHUB ACTIONS"],
    coreFeatures: [
      "Six user roles with dedicated dashboards and JWT authentication",
      "Traceability from collection request to waste treatment, with before and after photos",
      "GitHub Actions CI running the database migrations against MySQL 8"
    ]
  },
  {
    index: "09",
    category: "GEOSPATIAL SEARCH WITH MONGODB",
    title: "GeoLocation",
    client: "Completed Application",
    description: "A Streamlit application that finds restaurants near a chosen accommodation. It uses MongoDB geospatial queries to sort results by distance within a radius the user can adjust from 0.5 to 5 km. Results appear in a table and as color-coded markers on an interactive map.",
    image: "/assets/projects/geolocation.webp",
    github: "https://github.com/SalahKhadir/GeoLocation",
    stack: ["PYTHON", "STREAMLIT", "MONGODB", "PYMONGO", "PANDAS"],
    coreFeatures: [
      "Proximity search with MongoDB's $near operator on GeoJSON coordinates",
      "Search by accommodation name or from a predefined list",
      "Interactive map with a color legend for each restaurant"
    ]
  }
];

export const moreProjects = [
  {
    title: "SkillSync",
    description: "Recruitment platform with job postings, applications, and interview scheduling.",
    stack: ["REACT", "PYTHON", "MYSQL"],
    github: "https://github.com/SalahKhadir/SkillSync"
  },
  {
    title: "Connect4FX",
    description: "Connect 4 game with three AI levels, using minimax with alpha-beta pruning.",
    stack: ["JAVA 17", "JAVAFX", "MAVEN"],
    github: "https://github.com/SalahKhadir/JavaFX-Connect4"
  },
  {
    title: "Pharmacy Management System",
    description: "Desktop app for pharmacy stock, sales, and PDF bills, with admin and pharmacist roles.",
    stack: ["JAVA SWING", "MYSQL"],
    github: "https://github.com/SalahKhadir/Pharmacy-Management-System"
  },
  {
    title: "Spotify Toolkit",
    description: "Desktop app to sort and clean up Spotify playlists.",
    stack: ["PYTHON", "PYQT5", "SPOTIFY API"],
    github: "https://github.com/SalahKhadir/SpotifyManager"
  },
  {
    title: "CarRental",
    description: "Vehicle rental website with reservations and an admin dashboard.",
    stack: ["LARAVEL", "PHP", "MYSQL"],
    github: "https://github.com/SalahKhadir/CarRental"
  },
  {
    title: "Football Tournament Manager",
    description: "Command-line app to run a tournament from the group stage to the final.",
    stack: ["C++", "CMAKE"],
    github: "https://github.com/SalahKhadir/Gestion-Tournament"
  }
];

export const services = [
  {
    index: "01",
    title: "Backend Architecture",
    description: "Designing modular monorepos, stateless REST APIs, microservices, and asynchronous event streams engineered for data consistency and fault-tolerance.",
    tech: "Spring Boot, FastAPI, Django, PostgreSQL, MySQL"
  },
  {
    index: "02",
    title: "DevOps & Cloud Delivery",
    description: "Building automated CI/CD pipelines with integrated shift-left security (SAST, secret detection, container auditing) and zero-downtime container rollouts.",
    tech: "GitLab CI/CD, GitHub Actions, Docker, Kubernetes, OCI, Trivy, Semgrep"
  },
  {
    index: "03",
    title: "Full-Stack Integration",
    description: "Connecting enterprise backend engines to high-performance reactive web interfaces, real-time dashboards, and applied AI APIs.",
    tech: "React, Next.js, Tailwind CSS, TypeScript, REST APIs, SSE"
  }
];

export const faqs = [
  {
    question: "When are you available for your PFE internship?",
    answer: "I am available starting February 2027 for a full-time end-of-studies (PFE) internship (6 months), open to opportunities across Morocco (Casablanca, Rabat) and abroad."
  },
  {
    question: "What is your primary technical focus?",
    answer: "My core specialization is Backend Development (Java/Spring Boot, Python/FastAPI) and DevOps Automation (GitLab CI/CD, Docker, Kubernetes, and Shift-Left security tooling)."
  },
  {
    question: "What professional certifications do you hold?",
    answer: "I hold 3 active Oracle credentials: OCI DevOps Professional (1Z0-1109-26), OCI Architect Professional (1Z0-997-26), and Java SE 17 Developer (1Z0-829)."
  },
  {
    question: "How do you ensure security across your deployments?",
    answer: "I treat security as a continuous, automated process rather than an afterthought. By embedding shift-left security gates directly into the CI/CD pipeline—using Gitleaks for secret detection, Semgrep for static analysis (SAST), and Trivy for container auditing—I ensure vulnerabilities are resolved before they ever hit production."
  }
];

export const experience = [
  {
    period: "Jul 2026 – Sep 2026",
    role: "DevOps Intern",
    company: "Capgemini Engineering Morocco",
    location: "Casablanca, Morocco",
    summary:
      "Designed and automated a 6-stage GitLab CI/CD pipeline for a generative AI platform orchestrating 9 microservices, FastAPI, React/Vite, MinIO, and PostgreSQL.",
    metrics: [
      "Integrated shift-left security (Semgrep SAST, Gitleaks, dual Trivy scans), detecting 32 vulnerabilities pre-deployment.",
      "Optimized pipeline execution latency to 4m42s (-19.7%) via DAG parallelization and automated SSH-less deployments.",
    ],
    stack: ["GitLab CI/CD", "Docker", "Trivy", "Semgrep", "Gitleaks", "Python", "FastAPI", "Linux"],
  },
  {
    period: "Jul 2025 – Aug 2025",
    role: "Full-Stack & AI Intern",
    company: "Compagnie Générale Immobilière (CGI)",
    location: "Rabat, Morocco",
    summary:
      "Developed a React/FastAPI chatbot with MySQL persistence for PDF and CV analysis through the Gemini API.",
    metrics: [
      "Implemented JWT authentication, conversation history, and document-context follow-up questions.",
      "Added permission checks for a restricted CV folder.",
    ],
    stack: ["FastAPI", "React", "Python", "MySQL", "Google Gemini API"],
  },
  {
    period: "Apr 2024",
    role: "Full-Stack Developer Intern",
    company: "Agence du Bassin Hydraulique Guir-Ziz-Rheris",
    location: "Errachidia, Morocco",
    summary:
      "Developed a water-police inspection management application with Laravel API endpoints and a React interface, covering provinces, communes, and inspectors.",
    metrics: [
      "Implemented inspection entry and consultation, with input validation and database persistence for records, locations, and related actions.",
    ],
    stack: ["Laravel", "React", "REST API", "MySQL"],
  },
];

export const competitions = [
  {
    period: "Dec 2026",
    title: "AXA HackShield",
    team: "Team PPN",
    result: "2nd Place",
    summary:
      "My team moved up from eighth place in the qualifiers to second in the final. Our solution connected Azure DevOps work items to infrastructure deployments.",
  },
];

export const certifications = [
  {
    title: "OCI DevOps Professional",
    code: "1Z0-1109-26",
    issuer: "Oracle",
    type: "Professional Certification",
    date: "Sep 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=E898E261D53AF98BACCAE7E0A52DCE24CA22BA5C837E20000DA4272EA84AFC98",
  },
  {
    title: "OCI Architect Professional",
    code: "1Z0-997-26",
    issuer: "Oracle",
    type: "Professional Certification",
    date: "Oct 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=AF15B6554B168A5264CFC911CBAEA7E5521D4D5DC8E7DAC3DE60D3872A7F3A57",
  },
  {
    title: "Java SE 17 Developer",
    code: "1Z0-829",
    issuer: "Oracle",
    type: "Professional Certification",
    date: "Nov 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=A7497453E3609DD942CFEEFC5B3522FEFBFE57C0F69E0654E6954D5CE540F12E",
  },
];

export const education = [
  {
    period: "2024 – Present (Graduating 2027)",
    degree: "State Engineering Degree in Computer Science & Networks",
    specialization: "Développement Digital et Systèmes d'Information",
    school: "École Marocaine des Sciences de l'Ingénieur (EMSI)",
    location: "Rabat, Morocco",
  },
  {
    period: "2022 – 2024",
    degree: "Diplôme de Technicien Spécialisé en Web Full-Stack",
    specialization: "Web Full Stack Development",
    school: "Institut Spécialisé de Technologie Appliquée (ISTA)",
    location: "Errachidia, Morocco",
  },
];

export const cvTechStackData = [
  {
    category: "Languages & Core",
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
    category: "Frameworks & Runtimes",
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
    category: "Databases & Storage",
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
    greeting: "Hi, my name is",
    andIAmA: "and I'm a",
    viewArchitectures: "VIEW ARCHITECTURES \u2192",
    resumeCv: "RESUME / CV \u2197",
    getInTouch: "GET IN TOUCH \u2192",
    statusLabel: "Status:",
    focusLabel: "Focus:",
    stackLabel: "Stack:",
    locationLabel: "Location:",
    systemLabel: "System:",
    refLabel: "Ref:",
    socialLinks: {
      github: "Salah Khadir on GitHub",
      linkedin: "Salah Khadir on LinkedIn",
      email: "Send Email to Salah Khadir"
    }
  },
  about: {
    tagline: "SOFTWARE & DEVOPS ENGINEER",
    title: "ABOUT ME",
    subtitle: "Bridging the gap between robust backend engineering and zero-trust DevOps infrastructure.",
    cvDownloadTitle: "Resume / Curriculum Vitae",
    cvDownloadDesc: "Looking for complete academic records, experience timelines, and verified certifications?",
    cvDownloadBtn: "DOWNLOAD CV \u2193",
    cvFormat: "(PDF, 1 PAGE)",
    stats: {
      certificationsCount: 3,
      certificationsSuffix: "",
      certificationsLabel: "Professional Certifications",
      certificationsSub: "Oracle Cloud & Java SE 17",

      systemsBuiltCount: 9,
      systemsBuiltSuffix: "+",
      systemsBuiltLabel: "Full-Stack & Cloud Systems Built",
      systemsBuiltSub: "TicketHub, Sijilmassa Dental, MédiaTrace",

      securityCount: 100,
      securitySuffix: "%",
      securityLabel: "Automated Security & Delivery",
      securitySub: "Docker, CI/CD, SAST Escalation",

      gradYear: 2027,
      gradSuffix: "",
      gradLabel: "State Engineer PFE",
      gradSub: "EMSI Rabat — DDSI Specialization"
    }
  },
  navbar: {
    engineeredSystems: "Engineered Systems",
    capabilities: "Capabilities",
    trackRecord: "Track Record",
    about: "About",
    getInTouch: "Get In Touch",
    resumeCv: "Resume / CV"
  },
  page: {
    engineeredSystemsTag: "// SELECTED PROJECTS",
    engineeredSystemsTitle: "ENGINEERED SYSTEMS",
    engineeredSystemsDesc: "An IT service desk, a dental practice system, and the live website of a Moroccan non-profit. Each one links to its source code.",
    capabilitiesTag: "// TECHNICAL DOMAINS",
    capabilitiesTitle: "CORE CAPABILITIES",
    capabilitiesDesc: "Specializing in resilient server architectures, automated deployment workflows, and contextual data pipelines.",
    faqTitle: "SYSTEM SPECS & FAQ",
    faqTag: "DEEP DIVE INQUIRIES"
  },
  card: {
    viewSystemSpecs: "View System Specs \u2192",
    systemSchematic: "SYSTEM SCHEMATIC:",
    sourceCode: "Source Code",
    liveSite: "Live Site"
  },
  services: {
    exploreCapability: "Explore Capability \u2192"
  },
  contact: {
    tagline: "Phase 01: Connection",
    title: "Get In Touch",
    description: "Ready to discuss an engineering challenge or a 2027 PFE opportunity? Send a message directly or connect via the channels below.",
    sendMessage: "Send a Message",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
    submitIdle: "Submit Inquiry",
    submitSending: "Sending...",
    submitSent: "Sent!",
    submitRetry: "Retry",
    errorMessage: "Transmission failed.",
    timeoutMessage: "Network timeout. Please email directly.",
    messageDelivered: "\u2714 MESSAGE DELIVERED",
    contactDetails: "Contact Details",
    moroccoGmt: "Morocco (GMT)",
    currentStatus: "Current Status",
    chatWhatsapp: "Chat on WhatsApp",
    connect: "Connect",
    socialDesc: "Follow my work or send me a message on social platforms."
  },
  architectures: {
    tagline: "// PROJECTS",
    title: "ENGINEERED SYSTEMS",
    description: "Web applications from university, internships, and independent work, built mostly with Spring Boot, FastAPI, and Next.js. Each one links to its source code.",
    moreTitle: "More on GitHub",
    moreDescription: "Smaller projects and coursework, with source code."
  },
  experience: {
    tagline: "// PROFESSIONAL EXPERIENCE",
    title: "TRACK RECORD & CREDENTIALS",
    description: "Career timeline, competition results, academic background, and official certifications.",
    careerTimeline: "CAREER TIMELINE",
    competitions: "COMPETITIONS",
    certifications: "CERTIFICATIONS",
    issuer: "ISSUER:",
    verifyCredential: "Verify credential",
    education: "EDUCATION"
  },
  capabilities: {
    tagline: "// TECHNICAL SCOPE",
    title: "CORE CAPABILITIES",
    description: "Specializing in resilient server architectures, automated deployment security, and contextual data pipelines.",
    benchmarks: [
      {
        value: 99.9,
        suffix: "%",
        decimals: 1,
        label: "Architecture Target Availability",
        sub: "Stateless microservice failover & healthchecks"
      },
      {
        value: 32,
        suffix: "",
        decimals: 0,
        label: "Vulnerabilities Intercepted",
        sub: "Pre-prod Semgrep, Gitleaks, and Trivy scans"
      },
      {
        value: 19.7,
        prefix: "-",
        suffix: "%",
        decimals: 1,
        label: "CI/CD Pipeline Latency",
        sub: "Optimized to 4m42s via DAG parallel stages"
      },
      {
        value: 100,
        suffix: "%",
        decimals: 0,
        label: "Automated Test Gate Enforcement",
        sub: "Zero unverified code pushed to main branch"
      }
    ]
  },
  technicalArsenal: {
    tagline: "// STACK & TOOLCHAIN",
    title: "TECHNICAL ARSENAL",
    description: "Core competencies, runtime environments, and infrastructure tooling."
  },
  footer: {
    mission: "Architecting resilient backend systems, shift-left DevSecOps automation, and high-availability cloud infrastructure.",
    navigation: "Navigation",
    channelsAndResources: "Channels & Resources",
    downloadResume: "Download Resume (PDF, 1 Page)",
    pressKey: "Press",
    forCopilot: "for AI Copilot",
    allRightsReserved: "All rights reserved.",
    backToTop: "Back to top",
    rabatUtc: "Rabat UTC"
  },
  terminal: {
    name: "SAL",
    role: "Virtual Engineering Assistant",
    initialMessage: "Hello! I'm Sal, Salah's virtual engineering assistant. Ask me anything about Salah's backend systems, DevOps architecture, or internship availability.",
    downloadCv: "Download CV (PDF)",
    downloadCvLabel: "PDF • 1 Page",
    emailCopied: "Copied!",
    copyEmailAria: "Copy email address",
    linkedInLabel: "LinkedIn",
    openingBash: "Opening full bash environment...",
    systemError: "System error. Please try again.",
    connectionFailed: "Connection failed. Assistant offline.",
    title: "SAL",
    subtitle: "Salah's Virtual Engineering Assistant",
    processing: "Processing...",
    inputPlaceholder: "Ask Sal about Salah's backend, cloud, or projects...",
    openAriaLabel: "Open Sal - Virtual Engineering Assistant",
    tooltipBubble: "Ask Sal anything ↗",
    inquiryTitle: "Inquiry Topics",
    quickPrompts: {
      whoIsSalahLabel: "Who is Salah?",
      whoIsSalahDesc: "Engineering background, education & core focus",
      whoIsSalahPrompt: "Who is Salah Khadir and what is his engineering background?",

      stackLabel: "Backend & DevOps Stack",
      stackDesc: "Spring Boot, Docker, Kubernetes & Linux",
      stackPrompt: "What backend and DevOps technologies does Salah use?",

      certificationsLabel: "Cloud & Java Certs",
      certificationsDesc: "Oracle OCI Architect, DevOps & Java SE 17",
      certificationsPrompt: "What certifications does Salah hold and what do they validate?",

      availabilityLabel: "Internship Availability",
      availabilityDesc: "2027 End-of-Studies PFE engineering role",
      availabilityPrompt: "Is Salah available for a 2027 PFE internship?",

      tickethubLabel: "TicketHub Architecture",
      tickethubDesc: "Monorepo, SSE stream & Spring Security RBAC",
      tickethubPrompt: "How is the TicketHub incident management system architected?",

      experienceLabel: "Work Experience",
      experienceDesc: "Capgemini Engineering Morocco & CGI internships",
      experiencePrompt: "What did Salah build during his internships at Capgemini and CGI?"
    },
    neofetch: {
      whoami: "salah khadir - Software & DevOps Engineer. I automate things and build scalable systems.",
      catResume: "Opening resume...",
      hireSalah: "Access granted. redirecting to /contact ...",
      help: "Available commands: whoami, clear, exit, cat resume.pdf, sudo hire salah, ls"
    }
  }
};
