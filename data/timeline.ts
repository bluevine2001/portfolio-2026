export interface TimelineEntry {
  year: string;
  sha: string;
  role: string;
  company: string;
  badge: string;
  note: string;
}

export const timeline: TimelineEntry[] = [
  {
    year: "2025",
    sha: "a3f9c1d",
    role: "Fondateur & Dev Full-Stack",
    company: "Resaas.fr",
    badge: "PRESENT",
    note: "Conçu et développé seul un SaaS multi-tenant de réservation pour les pros de la beauté. Next.js, Hono.js, PostgreSQL, Stripe Connect, Docker, CI/CD, LLM APIs. En prod, 1 500 clients actifs, ~2 000€ CA généré, 79 réservations traitées.",
  },
  {
    year: "2021",
    sha: "b7e2a44",
    role: "Développeur Web PHP",
    company: "Abafim (Tarbes)",
    badge: "4 ANS",
    note: "Maintenance et modernisation d'un CRM PHP de 20 ans — 95 tables SQL, 10 Go de données. Sans Git. Sans tests. Directement en prod via FTP. Ça forge le caractère. Migration PHP 7→8, UTF-8, signature électronique from scratch, microservices Python/Node.js, migration 22 000 biens vers Apimo.",
  },
  {
    year: "2021",
    sha: "c1d8f22",
    role: "Mastère Expert SI (Bac+5)",
    company: "Isitech Lyon",
    badge: "FORMATION",
    note: "Projet notable : plateforme de formation Qualiopi en équipe — Next.js, GraphQL, Apollo Client.",
  },
  {
    year: "2019",
    sha: "d4f6e08",
    role: "BTS SNIR",
    company: "Lycée Édouard Branly",
    badge: "ORIGIN",
    note: "Premier bug en prod. Corrigé le lendemain. Le cycle a commencé.",
  },
];
