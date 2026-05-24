export interface MediaItem {
  type: "image" | "video";
  src: string;
  alt?: string;
  label?: string;
}

export interface StorySection {
  heading?: string;
  body: string;
}

export interface Project {
  id: string;
  featured?: boolean;
  tag?: string;
  title: string;
  desc: string;
  stack: string[];
  demo?: string;
  github?: string;
  thumbnail?: string;
  /** Legacy — kept for non-media projects */
  images?: string[];
  /** Rich media for the carousel (images + videos) */
  media?: MediaItem[];
  /** Storytelling article — paragraphs shown as a blog narrative */
  story?: StorySection[];
  problem?: string;
  solution?: string;
  result?: string;
  classified?: boolean;
}

export const projects: Project[] = [
  {
    id: "resaas",
    featured: true,
    tag: "★ FEATURED · 2025 · EN PROD",
    title: "RESAAS.FR",
    desc: "Plateforme de réservation pensée pour les indépendants de la beauté. Née après une discussion avec un masseur lyonnais frustré par les outils existants. Construite seul : produit, architecture multi-tenant, infra, branding, acquisition et marketing.",
    stack: [
      "NEXT.JS",
      "HONO.JS",
      "POSTGRESQL",
      "STRIPE CONNECT",
      "DOCKER",
      "TRAEFIK",
      "LLM",
      "MULTI-TENANT",
    ],
    demo: "https://resaas.fr",
    thumbnail: "/images/resaas/hero.png",
    media: [
      {
        type: "image",
        src: "/images/resaas/hero.png",
        alt: "Resaas — vue d'ensemble de l'app",
      },
      {
        type: "video",
        src: "/images/resaas/resaas-app-showcase.mp4",
        label: "App showcase",
      },
      {
        type: "video",
        src: "/images/resaas/pub-ia-1.mp4",
        label: "Pub IA — take 1",
      },
      {
        type: "video",
        src: "/images/resaas/pub-ia-2.mp4",
        label: "Pub IA — take 2",
      },
      {
        type: "video",
        src: "/images/resaas/resaas-create-booking.mp4",
        label: "Création d'une réservation",
      },
      {
        type: "video",
        src: "/images/resaas/resaas-create-schedule.mp4",
        label: "Gestion du planning",
      },
      {
        type: "video",
        src: "/images/resaas/resaas-create-service.mp4",
        label: "Ajout d'une prestation",
      },
    ],
    story: [
      {
        heading: "Le déclic",
        body: "RESAAS est né dans un salon de massage à Lyon. Pendant une séance, le gérant m'explique à quel point il déteste les plateformes de réservation existantes. Trop impersonnelles, trop rigides, pensées pour leurs propres marketplaces plutôt que pour les indépendants. Il me demande alors une chose simple : lui créer un site avec un système de réservation adapté à sa manière de travailler. En échange : 100€ par mois. C’est à ce moment-là que j’ai eu un déclic. Je venais de comprendre qu’on pouvait construire un produit une seule fois, le maintenir, et créer quelque chose qui génère de la valeur réelle sur internet.",
      },
      {
        heading: "Comprendre le vrai problème",
        body: "Au départ, je pensais simplement construire un outil de réservation. Puis j’ai commencé à apprendre le marketing, les notions d’ICP, de positionnement, d’acquisition. Je me suis rendu compte que les plateformes du secteur ne comprenaient pas vraiment leurs utilisateurs. Beaucoup de petits salons et indépendants étaient devenus dépendants de marketplaces qui les poussaient à casser leurs prix au lieu de construire une vraie marque. J’ai décidé de me concentrer sur eux : les petites structures, souvent en sortie de formation, qui avaient besoin d’un outil simple, accessible et pensé pour les aider à fidéliser leurs propres clients.",
      },
      {
        heading: "Construire seul",
        body: "J’ai développé RESAAS entièrement seul. Frontend, backend, architecture multi-tenant, infrastructure Docker, CI/CD, branding, acquisition, publicité. Le plus difficile a été la partie multi-tenant : peu documentée, pleine de compromis techniques, avec énormément d’essais et de remises en question. À un moment, je pensais avoir terminé la V1… jusqu’à réaliser que toute l’architecture devait être repensée pour supporter proprement plusieurs organisations.",
      },
      {
        heading: "Le problème invisible : l’agenda",
        body: "L’autre énorme défi a été l’agenda. Les bons calendriers de réservation sont extrêmement complexes à développer et les solutions existantes coûtaient parfois plusieurs centaines d’euros par an en licence. Grâce à l’IA, Tailwind UI et des mois d’itérations, j’ai fini par construire un système cohérent : gestion des durées, tailles dynamiques, disponibilités, exceptions, multi-prestataires. Ce n’est probablement pas la feature la plus visible du produit, mais c’est celle qui m’a demandé le plus de patience.",
      },
      {
        heading: "Passer de développeur à founder",
        body: "RESAAS m’a appris bien plus que du développement. J’ai découvert le branding, la publicité, la vision produit, la relation client et surtout la responsabilité qu’implique un produit utilisé par de vraies personnes. Aujourd’hui, des professionnels utilisent l’application quotidiennement pour gérer leurs réservations et générer du chiffre d’affaires. Ça paraît simple vu de l’extérieur, mais derrière, chaque notification d’erreur ou webhook Stripe raté peut avoir un impact réel sur leur activité.",
      },
      {
        heading: "La suite",
        body: "Mon ambition avec RESAAS n’est pas simplement de créer un autre outil de réservation. Je veux construire une plateforme qui aide réellement les indépendants de la beauté à développer leur activité, fidéliser leurs clients et créer une marque forte — sans dépendre entièrement d’une marketplace.",
      },
    ],
    problem:
      "Les indépendants de la beauté dépendaient de plateformes de réservation pensées comme des marketplaces : commissions, guerre des prix, faible personnalisation et peu d’outils pour construire une vraie relation client.",
    solution:
      "Création d’une plateforme de réservation multi-tenant pensée pour les petites structures : agenda avancé, paiements Stripe Connect, onboarding simplifié, branding personnalisable et outils orientés fidélisation plutôt qu’acquisition marketplace.",
    result:
      "Produit en production utilisé par de vrais professionnels depuis 2025. Plusieurs centaines de réservations traitées, revenus générés côté clients et une montée en compétence massive sur le produit, l’infrastructure, le marketing et la vision founder.",
  },
  {
    id: "crm-abafim",
    title: "CRM ABAFIM",
    desc: "4 ans à maintenir un CRM immobilier vieux de 20 ans sans Git, sans environnement local et avec des déploiements FTP directement en production. L’expérience qui m’a appris la vraie vie du développement.",
    stack: ["PHP", "MARIADB", "PYTHON", "NODE.JS"],
    thumbnail: "/images/abafim/aby.jpg",
    media: [
      {
        type: "image",
        src: "/images/abafim/aby.jpg",
        alt: "CRM Abafim — interface de gestion",
      },
    ],
    story: [
      {
        heading: "Le piège parfait",
        body: "Quand je suis arrivé chez Abafim, j’étais plutôt confiant. La stack semblait simple : PHP, MariaDB, JavaScript vanilla, beaucoup de procédural. Les premières tâches étaient accessibles et je pensais honnêtement que ça allait être tranquille. Puis les responsabilités ont commencé à grandir. Plus je touchais au cœur du CRM, plus je découvrais l’ampleur réelle du système et de sa dette technique.",
      },
      {
        heading: "20 ans de bricolage accumulé",
        body: "Le CRM avait été construit et modifié pendant près de 20 ans sans vraie refonte globale. Pas de Git. Pas d’environnement local fonctionnel. Pas de tests. Les modifications se faisaient directement en FTP sur la production, parfois en pleine journée. Le système gérait absolument tout : génération de PDF, statistiques commerciales, espaces clients, passerelles d’annonces immobilières, traductions, emails automatiques, gestion des commissions, blogs dynamiques… avec des milliers de lignes de code dupliquées et des variables parfois nommées avec une seule lettre.",
      },
      {
        heading: "La dette technique invisible",
        body: "Le plus difficile n’était pas de développer des fonctionnalités. C’était de comprendre les conséquences invisibles de chaque modification. Une simple feature pouvait casser une autre partie du CRM plusieurs semaines plus tard. Pendant longtemps, ça m’a fait perdre confiance en moi. Je passais des nuits et des week-ends à corriger des bugs en production avant de réaliser que le problème principal n’était pas forcément mon code, mais l’état global du système.",
      },
      {
        heading: "Les problèmes absurdes deviennent normaux",
        body: "À certains moments, on devait gérer des situations complètement irréelles. Par exemple, une migration des emails professionnels a provoqué des mois de dysfonctionnements pour plus de 100 agents immobiliers internationaux, simplement parce que l’infrastructure mail historique reposait sur un bricolage devenu incompatible avec Gmail. Une autre fois, un ancien système de duplication de biens supprimait aléatoirement les photos des annonces lors des renouvellements de mandats. J’ai fini par réécrire toute la logique avec un système de file d’attente et de batchs pour stabiliser le processus.",
      },
      {
        heading: "Les projets qui m'ont fait progresser",
        body: "Malgré le chaos, certains projets ont été extrêmement formateurs. J’ai développé une solution de signature électronique interne inspirée de Yousign avec React, TypeScript et une API REST PHP — une énorme bouffée d’air frais dans un environnement très legacy. J’ai aussi conçu un chatbot multilingue temps réel avant l’arrivée massive des LLMs, entièrement basé sur des systèmes de détection de mots-clés et du JavaScript temps réel fait maison.",
      },
      {
        heading: "Ce que cette expérience m’a appris",
        body: "Abafim m’a appris que le développement ne consiste pas seulement à écrire du code. Chaque bug peut avoir un impact direct sur le business, l’image d’une entreprise ou le travail quotidien de dizaines de personnes. Cette expérience m’a aussi appris à ralentir avant de coder : comprendre une architecture, analyser les dépendances, mesurer les conséquences réelles d’un changement et traiter la dette technique comme un vrai sujet business — pas seulement technique.",
      },
      {
        heading: "Avec le recul",
        body: "Avec le recul, je suis reconnaissant d’avoir commencé là-bas. C’était parfois épuisant, souvent chaotique, mais incroyablement formateur. Survivre à ce genre d’environnement donne une perspective très différente sur le développement moderne et les outils actuels.",
      },
    ],
    problem:
      "Maintenir et faire évoluer un CRM immobilier critique construit sur plus de 20 ans de dette technique : aucune documentation, aucun Git, déploiements FTP en production et architecture devenue extrêmement fragile.",
    solution:
      "Stabilisation progressive du système via des migrations critiques, refontes ciblées, APIs REST modernes, micro-services, systèmes de batchs et améliorations d’architecture sans interrompre l’activité de l’entreprise.",
    result:
      "4 ans de maintenance et d’évolution sur un CRM utilisé quotidiennement par plus de 100 agents immobiliers internationaux. Une expérience extrêmement formatrice sur la dette technique, les systèmes legacy et les enjeux business réels du développement.",
  },
  {
    id: "ecrabe",
    title: "EQRABE",
    desc: "Plateforme de gestion de formations née d’une frustration très simple : voir de bons formateurs freinés par des plateformes médiocres. Mon premier vrai projet d’équipe moderne avec Next.js et GraphQL.",
    stack: ["NEXT.JS", "GRAPHQL", "APOLLO", "Tailwind", "ShadcnUI"],
    thumbnail: "/images/ecrabe/1.png",
    media: [
      {
        type: "image",
        src: "/images/ecrabe/1.png",
        alt: "EQRABE - landing page",
      },
      {
        type: "image",
        src: "/images/ecrabe/2.png",
        alt: "EQRABE - dashboard",
      },
      {
        type: "image",
        src: "/images/ecrabe/3.png",
        alt: "EQRABE - créer une formation",
      },
      {
        type: "image",
        src: "/images/ecrabe/4.png",
        alt: "EQRABE - page d'une formation publié",
      },
      {
        type: "image",
        src: "/images/ecrabe/5.png",
        alt: "EQRABE - page pour créer une leçon - take 1",
      },
      {
        type: "image",
        src: "/images/ecrabe/6.png",
        alt: "EQRABE - page pour créer une leçon - take 2",
      },
      {
        type: "image",
        src: "/images/ecrabe/7.png",
        alt: "EQRABE - page leçons publié (vue de l'étudiant)",
      },
      {
        type: "image",
        src: "/images/ecrabe/8.png",
        alt: "EQRABE - Client Appolo graphql (générer et tester les query et mutations)",
      },
    ],
    story: [
      {
        heading: "L’idée de départ",
        body: "À l’époque, je consommais beaucoup de contenus de formateurs et de créateurs en ligne, notamment dans le développement personnel. Je voyais souvent des plateformes avec un excellent contenu… mais une expérience utilisateur catastrophique : bugs, lenteurs, mauvais design, parcours compliqués. En tant que développeur, ça me frustrait énormément. Je trouvais dommage que des créateurs compétents soient limités par leurs outils plutôt que mis en valeur par eux.",
      },
      {
        heading: "Créer une plateforme qui ne freine pas ses utilisateurs",
        body: "L’idée d’EQRABE est née de là : concevoir une plateforme capable d’aider des formateurs à vendre leurs contenus sans avoir besoin de comprendre le développement ou de gérer une usine à gaz technique. L’objectif était de créer quelque chose de propre, moderne et suffisamment flexible pour gérer aussi bien le contenu que l’expérience utilisateur.",
      },
      {
        heading: "Le virage Qualiopi",
        body: "Au départ, le projet ressemblait surtout à une plateforme e-learning moderne. Puis nos professeurs nous ont poussés à intégrer la problématique Qualiopi pour donner une vraie dimension professionnelle et réglementaire au projet. Ça a complètement changé l’approche. Il fallait maintenant comprendre les contraintes des organismes de formation, les audits, la conformité et toute la logique administrative derrière les formations certifiées.",
      },
      {
        heading: "Mon premier vrai projet d’équipe moderne",
        body: "On était seulement deux dans le groupe, ce qui nous a obligés à être très autonomes. Je m’occupais principalement du produit, du frontend, de l’analyse concurrentielle et de l’intégration GraphQL côté client. Mon binôme gérait le backend, la base de données et certaines fonctionnalités avancées comme l’upload et les outils IA.",
      },
      {
        heading: "Découvrir une autre manière de développer",
        body: "Ce projet a été une énorme bouffée d’air frais après mes expériences très legacy. J’ai découvert Next.js, GraphQL, Apollo Client, les pull requests, les branches Git, les reviews de code et plus globalement une manière beaucoup plus moderne de collaborer. Ça peut sembler banal aujourd’hui, mais pour moi c’était une vraie découverte à l’époque.",
      },
      {
        heading: "Les erreurs qui font progresser",
        body: "La partie la plus difficile a clairement été l’intégration des contraintes Qualiopi. On sous-estimait complètement la complexité du sujet et nos professeurs, qui avaient déjà vécu des audits réels, nous ont vite rappelé que le problème dépassait largement la technique. Avec le recul, c’est probablement ce qui a rendu le projet beaucoup plus intéressant et réaliste.",
      },
      {
        heading: "Avec le recul",
        body: "Aujourd’hui, je vois EQRABE comme une étape importante dans mon évolution. Ce projet m’a ouvert à des technologies modernes, au vrai travail d’équipe et surtout à la réflexion produit. D’une certaine manière, certaines idées explorées dans EQRABE ont aussi participé à la naissance de RESAAS quelques années plus tard.",
      },
    ],
    problem:
      "De nombreux formateurs et organismes disposaient de contenus de qualité mais étaient freinés par des plateformes peu modernes, difficiles à maintenir et mal adaptées aux contraintes Qualiopi.",
    solution:
      "Conception d’une plateforme moderne de gestion de formations avec Next.js, GraphQL et Apollo : gestion des contenus, suivi des formations et réflexion autour des contraintes Qualiopi et de l’expérience utilisateur.",
    result:
      "Projet de Mastère réalisé en équipe ayant permis de découvrir le travail collaboratif moderne, GraphQL, les workflows Git et les enjeux produit autour de la formation en ligne.",
  },
  {
    id: "SRT-GEN",
    title: "Générateur de Sous-Titres SRT",
    desc: "Générateur de sous-titres SRT pour faciliter le montage vidéo sur la version gratuite de davinci resolve.",
    stack: [
      "cloudflare R2",
      "Whisper API",
      "Next.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Railway",
    ],
    demo: "https://srt-generator-front-production.up.railway.app/dashboard",
    thumbnail: "/images/srt-gen/1.png",
    media: [
      {
        type: "image",
        src: "/images/srt-gen/1.png",
        alt: "Générateur de sous-titres SRT — interface de gestion",
      },
      {
        type: "image",
        src: "/images/srt-gen/2.png",
        alt: "Générateur de sous-titres SRT — interface de gestion",
      },
      {
        type: "image",
        src: "/images/srt-gen/3.png",
        alt: "Générateur de sous-titres SRT — interface de gestion",
      },
    ],
    story: [
      {
        heading: "Le besoin",
        body: "Dans le cadre de l'opération marketing de mon SaaS (Resaas), je devais créer des contenus vidéos pour promouvoir le produit. Je me suis rendu compte que la version gratuite de davinci resolve ne générait pas de sous-titres SRT. J'ai donc décidé de créer un générateur de sous-titres SRT pour faciliter le montage vidéo.",
      },
    ],
    problem:
      "La version gratuite de davinci resolve ne générait pas de sous-titres automatiquement comme capcut donc j'étais obligé de les transcrire manuellement.",
    solution:
      "Générateur de sous-titres SRT avec Whisper API et cloudflare R2. j'upload la vidéo sur cloudflare R2 et je génère les sous-titres avec Whisper API. Je stocke les sous-titres dans cloudflare R2 et je les retourne au format SRT.",
    result:
      "Résultat très satisfaisant, j'ai pu générer les sous-titres de manière semi-automatique et les utiliser dans mon montage vidéo. ça m'as fait gagné facilement 2h de montage par jour.",
  },
  {
    id: "script-flow",
    title: "Script Flow",
    desc: "Script Flow est un outil qui permet de générer des scripts de vidéos en fonction d'un prompt. Il est basé sur le modèle de langage GPT-4o.",
    stack: ["Next.js", "laravel", "Apify", "OpenAI", "Tailwind CSS", "Railway"],
    thumbnail: "/images/script-flow/1.png",
    media: [
      {
        type: "image",
        src: "/images/script-flow/1.png",
        alt: "Script Flow — Canvas de création de scripts",
      },
      {
        type: "image",
        src: "/images/script-flow/2.png",
        alt: "Script Flow — générateur de scripts avec IA - take 1",
      },
      {
        type: "image",
        src: "/images/script-flow/3.png",
        alt: "Script Flow — générateur de scripts avec IA - take 2",
      },
      {
        type: "image",
        src: "/images/script-flow/4.png",
        alt: "Script Flow — générateur de scripts avec IA - take 3",
      },
      {
        type: "image",
        src: "/images/script-flow/5.png",
        alt: "Script Flow — Boite à idées",
      },
      {
        type: "image",
        src: "/images/script-flow/6.png",
        alt: "Script Flow — Analyse de vidéos outliers (transcriptions, analyse, sauvegardes, stats,...)",
      },
      {
        type: "image",
        src: "/images/script-flow/7.png",
        alt: "Script Flow — Le coffre fort pour conserver les différentes recettes d'une vidéo réussie",
      },
    ],
    story: [
      {
        heading: "Le besoin",
        body: "J'avais besoins de mettre mes idées de script à plat, mais pourquoi faire simple quand on peut faire compliqué ? en plus je tombais très vite en panne d'inspiration donc j'avais besoin d'un outil qui me permettrait de ne jamais tomber à court d'idées. J'ai donc décidé de créer un outil qui me permettrait de générer des scripts de vidéos à partir d'une idée, d'un contexte et un audience cible. Il est basé sur le modèle de langage GPT-4o.",
      },
      {
        heading: "La solution",
        body: "Je me suis inspiré de l'interface de railway pour laisser libre cours à mon imagination, et je me suis aussi basé sur le logiciel sandcastles.ai pour toutes la partie théorie, analyse concurentielle et outliers, création de script du hook au cta,etc.",
      },
      {
        heading: "Le résultat",
        body: "très satisfait d'avoir crée ce projet, j'ai pu laisser libre cours à ma créativité sur l'UI/UX, j'ai aussi pu monter en compétences sur laravel, le scrapping instagram, et l'intégration de l'IA.",
      },
    ],
    problem:
      "J'avais besoins de mettre mes idées de script à plat, mais pourquoi faire simple quand on peut faire compliqué ? en plus je tombais très vite en panne d'inspiration donc j'avais besoin d'un outil qui me permettrait de ne jamais tomber à court d'idées.",
    solution:
      "Je me suis inspiré de l'interface de railway pour laisser libre cours à mon imagination, et je me suis aussi basé sur le logiciel sandcastles.ai pour toutes la partie théorie, analyse concurentielle et outliers, création de script du hook au cta,etc.",
    result:
      "très satisfait d'avoir crée ce projet, j'ai pu laisser libre cours à ma créativité sur l'UI/UX, j'ai aussi pu monter en compétences sur laravel, le scrapping instagram, et l'intégration de l'IA.",
  },
];
