export type ProjectCategory = "product" | "website";

export interface Project {
  title: string;
  year: number;
  description: string;
  category: ProjectCategory;
  tags: string[];
  accent: string;
  liveUrl?: string;
  image?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Amanapay",
    year: 2025,
    description:
      "Secure fintech platform for digital payments — wallets, transfers, transaction history, and API integrations with a responsive dashboard UI.",
    category: "product",
    tags: ["Fintech", "React", "Next.js", "APIs", "Auth"],
    accent: "#0d9488",
    liveUrl: "https://app.amanapay.so/login",
    image: "/previews/amanapay.png",
    featured: true,
  },
  {
    title: "RediDial AI",
    year: 2025,
    description:
      "AI-powered multi-tenant CRM with intelligent call handling, messaging, lead management, and automated workflows built to scale.",
    category: "product",
    tags: ["AI", "CRM", "Multi-tenant", "React", "Node.js"],
    accent: "#0369a1",
    liveUrl: "https://crm.redidial.ai/",
    image: "/previews/redidial.png",
    featured: true,
  },
  {
    title: "HRMS",
    year: 2025,
    description:
      "Enterprise HR platform with employee management, attendance, role-based access, and secure portals for HR, ESS, and admin.",
    category: "product",
    tags: ["HR", "RBAC", "MERN", "Dashboards"],
    accent: "#1d4ed8",
    liveUrl: "https://hrms.balitech.org/",
    image: "/previews/hrms.png",
    featured: true,
  },
  {
    title: "Fantasy Reality TV",
    year: 2025,
    description:
      "Reality-TV gaming platform with fantasy contests, team selection, wallet and payment flows, winnings, invitations, and admin tools.",
    category: "product",
    tags: ["Gaming", "Payments", "React", "APIs"],
    accent: "#b45309",
    liveUrl: "https://fantasyreality.org/",
    image: "/previews/fantasy.png",
    featured: true,
  },
  {
    title: "Scribe",
    year: 2024,
    description:
      "AI-powered learning platform with course and content workflows, authentication, API integrations, and responsive interfaces.",
    category: "product",
    tags: ["AI", "Learning", "APIs", "Auth"],
    accent: "#0f766e",
    githubUrl: "https://github.com/BilalMohmand58/scribe-nlp-mini-project",
  },
  {
    title: "Grand Islamabad Hotel",
    year: 2024,
    description:
      "Hospitality site for rooms, restaurants, conferences, and bookings — responsive, SEO-focused marketing experience.",
    category: "website",
    tags: ["Hospitality", "SEO", "Responsive"],
    accent: "#854d0e",
    liveUrl: "https://grandislamabadhotel.com/",
    image: "/previews/grand-hotel.png",
  },
  {
    title: "Himalayan Pantry",
    year: 2024,
    description:
      "E-commerce storefront for Himalayan pink salt and organic products with shop flows and product discovery.",
    category: "website",
    tags: ["E-commerce", "WooCommerce", "SEO"],
    accent: "#9a3412",
    liveUrl: "https://himalayanpantry.com/",
    image: "/previews/himalayan.png",
  },
  {
    title: "Trendy Creations",
    year: 2025,
    description:
      "Handmade crochet and personalized gifts studio — collections, custom orders, and WhatsApp-led purchase flow.",
    category: "website",
    tags: ["E-commerce", "Branding", "Next.js"],
    accent: "#be185d",
    liveUrl: "https://trendycreations.pk/",
    image: "/previews/trendy.png",
  },
  {
    title: "Rogue Recruitment",
    year: 2025,
    description:
      "Global recruitment and executive search site for tech, hospitality, and finance hiring across USA, UK, and GCC.",
    category: "website",
    tags: ["Recruitment", "Marketing", "Responsive"],
    accent: "#1e3a5f",
    liveUrl: "http://roguerecruitment.co/",
    image: "/previews/rogue.png",
  },
  {
    title: "Node Proptech",
    year: 2025,
    description:
      "Compliance-native real estate tokenization platform site — SPVs, capital flows, and institutional-facing product narrative.",
    category: "website",
    tags: ["Proptech", "Fintech", "Product"],
    accent: "#0f172a",
    liveUrl: "https://nodeproptech.com/",
    image: "/previews/nodeproptech.png",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const productProjects = projects.filter((p) => p.category === "product");
export const websiteProjects = projects.filter(
  (p) => p.category === "website"
);
