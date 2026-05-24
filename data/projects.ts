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
    desc: "SaaS de réservation multi-tenant pour pros de la beauté. Concurrent direct de Planity. Architecture, dev, infra, marketing — tout seul. En prod depuis janvier 2025.",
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
        body: "Tout part d'une conversation avec une coiffeuse de Lyon. Elle payait 2% de commission sur chaque réservation à Planity, plus un abonnement mensuel. Pour un salon qui tourne à 3 000€ de CA par mois, ça commence à faire mal. Et l'outil était à peine plus évolué qu'un Google Calendar. Je me suis dit que je pouvais faire mieux.",
      },
      {
        heading: "Construire seul, vraiment seul",
        body: "J'ai commencé en octobre 2024. Pas d'associé, pas d'investisseur, pas de template. Next.js pour le front, Hono.js pour l'API (ultra léger, parfait pour un mono-repo edge-first), PostgreSQL avec Row-Level Security pour le multi-tenant. Chaque prestataire est isolé au niveau base de données — pas question de merger les données d'un salon dans celles d'un autre.",
      },
      {
        heading: "Les galères qu'on ne voit pas",
        body: "Stripe Connect m'a pris deux semaines. Gérer les onboardings de comptes marchands, les webhooks de paiement, les remboursements partiels — la doc est bien faite mais les edge cases sont nombreux. J'ai aussi dû construire un moteur de disponibilités from scratch : créneaux récurrents, exceptions, congés, multi-prestataire dans le même salon. Un vrai casse-tête d'algo.",
      },
      {
        heading: "L'IA comme levier, pas comme gadget",
        body: "J'ai intégré des LLMs pour deux choses concrètes : la génération de descriptions de prestations (les pros de la beauté ne passent pas leur temps à écrire du marketing) et un assistant de configuration de l'agenda. L'objectif c'est de réduire le temps d'onboarding de 30 minutes à 5. Ça marche.",
      },
      {
        heading: "En prod depuis janvier 2025",
        body: "Premier client payant en janvier 2025. Pas un beta testeur, un vrai client qui sort sa CB. Depuis, 79 réservations traitées, ~2 000€ de CA généré côté prestataires. Le produit tourne, l'infra tient (Docker + CI/CD sur Coolify), et je continue à itérer. Prochain chantier : les rappels SMS automatiques et l'export comptable.",
      },
    ],
    problem:
      "Les pros de la beauté manquaient d'un outil de réservation abordable, multi-tenant et avec paiement en ligne intégré.",
    solution:
      "SaaS multi-tenant construit seul : Next.js, Hono.js, PostgreSQL, Stripe Connect, Docker, CI/CD automatisé, LLMs pour les suggestions intelligentes.",
    result:
      "En prod depuis janvier 2025 — 1 client payant, ~2 000€ de CA généré côté prestataires, 79 réservations traitées.",
  },
  {
    id: "crm-abafim",
    title: "CRM ABAFIM",
    desc: "20 ans de dette technique. Pas de Git, pas de tests, prod directe via FTP. Le genre de projet qui te fait apprécier Git à sa juste valeur.",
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
        heading: "95 tables, 0 documentation",
        body: "Mon premier jour chez Abafim, on m'a mis devant un CRM PHP écrit entre 2001 et 2021 par des développeurs successifs qui ne se sont jamais parlé. Pas de Git. Pas de tests. On déployait en prod directement via FTP. Le genre d'environnement qui te forme vite ou qui te brise.",
      },
      {
        heading: "4 ans de chantiers",
        body: "Migration PHP 7 vers 8, refonte de l'encodage UTF-8 sur 10 Go de données, signature électronique intégrée from scratch (avant que ce soit standard), quelques microservices Python et Node.js pour des traitements asynchrones, et en bout de course : la migration de 22 000 biens immobiliers vers l'API Apimo. À chaque fois, sans filet.",
      },
    ],
    problem:
      "CRM PHP vieux de 20 ans, 95 tables SQL, 10 Go de données, aucune documentation, aucun test.",
    solution:
      "Migration PHP 7→8, UTF-8, signature électronique from scratch, microservices Python/Node.js, migration 22 000 biens vers Apimo.",
    result:
      "Système stabilisé et modernisé sur 4 ans, migration réussie vers Apimo.",
  },
  {
    id: "ecrabe",
    title: "ECRABE",
    desc: "Plateforme de gestion de formations compatible Qualiopi — sessions, formateurs, stagiaires, suivi de conformité. Projet Bac+5 en équipe.",
    stack: ["NEXT.JS", "GRAPHQL", "APOLLO", "Tailwind", "ShadcnUI"],
    thumbnail: "/images/ecrabe/1.png",
    media: [
      {
        type: "image",
        src: "/images/ecrabe/1.png",
        alt: "ecrabe - landing page",
      },
      {
        type: "image",
        src: "/images/ecrabe/2.png",
        alt: "ecrabe - dashboard",
      },
      {
        type: "image",
        src: "/images/ecrabe/3.png",
        alt: "ecrabe - créer une formation",
      },
      {
        type: "image",
        src: "/images/ecrabe/4.png",
        alt: "ecrabe - page d'une formation publié",
      },
      {
        type: "image",
        src: "/images/ecrabe/5.png",
        alt: "ecrabe - page pour créer une leçon - take 1",
      },
      {
        type: "image",
        src: "/images/ecrabe/6.png",
        alt: "ecrabe - page pour créer une leçon - take 2",
      },
      {
        type: "image",
        src: "/images/ecrabe/7.png",
        alt: "ecrabe - page leçons publié (vue de l'étudiant)",
      },
      {
        type: "image",
        src: "/images/ecrabe/8.png",
        alt: "ecrabe - Client Appolo graphql (générer et tester les query et mutations)",
      },
    ],
    story: [
      {
        heading: "Projet de fin d'études, niveau prod",
        body: "Dans le cadre du Mastère Isitech, on a construit en équipe une plateforme de gestion de formations certifiées Qualiopi. L'idée : permettre aux organismes de formation de suivre leurs sessions, leurs formateurs et leurs stagiaires avec un tableau de bord de conformité. Stack : Next.js, GraphQL, Apollo Client. Architecture pensée pour scale, même si on était cinq en cours.",
      },
    ],
    problem:
      "Les organismes de formation géraient leurs sessions Qualiopi manuellement, sans outil de suivi de conformité dédié.",
    solution:
      "Plateforme complète : gestion des sessions, formateurs, stagiaires, et tableau de bord de conformité compatible Qualiopi.",
    result:
      "Projet Bac+5 livré en équipe, architecture GraphQL + Next.js + Apollo Client.",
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
