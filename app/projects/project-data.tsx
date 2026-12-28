export type ProjectCategory = "product" | "website";
export interface SystemStep {
  part: string;
  tech: string;
}

export interface Project {
  slug: string;
  title: string;
  year: number;
  /** One line that says what the product is. */
  tagline: string;
  description: string;
  category: ProjectCategory;
  accent: string;
  tags: string[];
  /** The parts of the system and what each is built with. */
  system?: SystemStep[];
  contributions?: string[];
  context?: string;
  credit?: { text: string; url: string };
  liveUrl?: string;
  githubUrl?: string;
  githubLabel?: string;
  image?: string;
  /** More screens, shown on the project page. */
  gallery?: { src: string; alt: string }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "amanapay",
    title: "Amanapay",
    year: 2025,
    tagline: "A payments platform for merchants and their customers",
    description:
      "Wallets, transfers, bill payments and transaction history, on the web and in a mobile app. Merchants manage cashiers, roles and cash flow from one dashboard.",
    category: "product",
    accent: "#0d9488",
    context: "Built at Sterlings Tech",
    tags: ["React", "React Native", "Express", "PostgreSQL", "MongoDB", "AWS"],
    system: [
      { part: "Web and mobile app", tech: "React, React Native" },
      { part: "API", tech: "Express.js" },
      { part: "Data", tech: "PostgreSQL, MongoDB" },
      { part: "Runs on", tech: "AWS" },
    ],
    contributions: [
      "Built payment features and the secure screens around them",
      "Connected third-party services through API integrations",
      "Worked on both the web platform and the React Native app",
      "Managed production deployment on AWS",
    ],
    liveUrl: "https://app.amanapay.so/login",
    image: "/previews/amanapay.png",
    featured: true,
  },
  {
    slug: "redidial",
    title: "RediDial AI",
    year: 2025,
    tagline: "A CRM that answers calls and follows up with leads",
    description:
      "Helps dealerships and service businesses respond to every lead by call, text and message. Each company works in its own space on a shared, multi-tenant system.",
    category: "product",
    accent: "#0369a1",
    context: "Built at Sterlings Tech",
    tags: ["React", "React Native", "Express", "PostgreSQL", "LangChain", "AWS"],
    system: [
      { part: "Web and mobile app", tech: "React, React Native" },
      { part: "API", tech: "Express.js" },
      { part: "AI agents", tech: "LangChain with OpenAI, Claude, Gemini" },
      { part: "Data", tech: "PostgreSQL, multi-tenant" },
      { part: "Runs on", tech: "AWS" },
    ],
    contributions: [
      "Built the AI features: tool calling, retrieval (RAG) and agents",
      "Built call handling, messaging, lead management and automated workflows",
      "Worked on the multi-tenant design that keeps each company's data separate",
      "Managed production deployment on AWS",
    ],
    liveUrl: "https://crm.redidial.ai/",
    image: "/previews/redidial.png",
    featured: true,
  },
  {
    slug: "hrms",
    title: "HRMS",
    year: 2025,
    tagline: "One place for a company's people, attendance and access",
    description:
      "An HR system for Balitech with separate portals for employees, HR and administrators. What each person can see and do depends on their role.",
    category: "product",
    accent: "#1d4ed8",
    context: "Built at Sterlings Tech",
    tags: ["NestJS", "PostgreSQL", "MongoDB", "Role-based access", "AWS"],
    system: [
      { part: "Portals", tech: "Employee, HR and admin" },
      { part: "API", tech: "NestJS, role-based access" },
      { part: "Data", tech: "PostgreSQL, MongoDB" },
      { part: "Runs on", tech: "AWS" },
    ],
    contributions: [
      "Built the employee management and attendance modules",
      "Implemented role-based access control",
      "Handled sensitive employee data securely",
      "Managed production deployment on AWS",
    ],
    liveUrl: "https://hrms.balitech.org/",
    image: "/previews/hrms.png",
    featured: true,
  },
  {
    slug: "fantasy-reality",
    title: "Fantasy Reality TV",
    year: 2025,
    tagline: "Fantasy leagues for reality-TV fans",
    description:
      "Viewers pick a team, join contests and collect winnings as the show plays out. Show producers run everything from an admin area.",
    category: "product",
    accent: "#b45309",
    tags: ["Next.js", "Payments", "Wallet", "Admin tools"],
    contributions: [
      "Built contests and team selection",
      "Built the wallet, payment and winnings flows",
      "Built invitations and the admin tools",
    ],
    liveUrl: "https://fantasyreality.org/",
    image: "/previews/fantasy.png",
    featured: true,
  },
  {
    slug: "innovatify-pos",
    title: "Innovatify POS",
    year: 2026,
    tagline: "A shop till that keeps selling without the internet",
    description:
      "Sales, stock, receipts and day-end reports in one desktop program for Windows, Mac and Linux. All data stays encrypted on the shop's own computer.",
    category: "product",
    accent: "#1e40af",
    context: "Built on an open-source base",
    tags: ["Electron", "React", "TypeScript", "Fastify", "tRPC", "SQLite"],
    system: [
      { part: "Desktop till", tech: "Electron, React" },
      { part: "API", tech: "Fastify, tRPC" },
      { part: "Data", tech: "Encrypted SQLite, Drizzle" },
      { part: "Runs on", tech: "The shop's own computer" },
    ],
    contributions: [
      "Added setup for 13 kinds of business, each with its own tools and categories",
      "Built barcode label printing and reworked receipt printing",
      "Built jobs and bookings for salons and repair shops, with no double booking",
      "Added supplier balances, and support for 20 more countries",
      "Hardened sign-in, permissions, backups and network access",
    ],
    credit: {
      text: "A modified version of Puntovivo by Johnny IV Young Ospino, used under the MIT License. The list above covers what I added.",
      url: "https://github.com/johnny4young/puntovivo",
    },
    image: "/previews/pos.png",
    gallery: [
      { src: "/previews/pos-reports.png", alt: "Sales and profit report" },
      { src: "/previews/pos-stock.png", alt: "Stock overview" },
    ],
    featured: true,
  },
  {
    slug: "realestate-flow",
    title: "RealEstate Flow",
    year: 2026,
    tagline: "A sales CRM for real-estate teams in Pakistan",
    description:
      "Agencies capture leads, plan follow-ups, move deals through a pipeline and track projects, properties and site visits. Each agency has its own private workspace.",
    category: "product",
    accent: "#115e59",
    context: "Independent product",
    tags: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Zod"],
    system: [
      { part: "Web app", tech: "Next.js, Tailwind CSS" },
      { part: "API", tech: "Express, Zod validation" },
      { part: "Access", tech: "JWT, scoped to one agency" },
      { part: "Data", tech: "Prisma, PostgreSQL" },
    ],
    contributions: [
      "Built leads, activities, follow-ups and lead-to-deal conversion",
      "Built the deal pipeline, property inventory and site visits",
      "Built the analytics dashboard and team member management",
      "Hardened data integrity, security and reliability",
    ],
    image: "/previews/realestate.png",
    gallery: [
      { src: "/previews/realestate-pipeline.png", alt: "Deals moving through the sales pipeline" },
      { src: "/previews/realestate-analytics.png", alt: "Sales analytics" },
      { src: "/previews/realestate-leads.png", alt: "Lead list" },
    ],
    featured: true,
  },
  {
    slug: "scribe",
    title: "Scribe",
    year: 2024,
    tagline: "An AI study tool",
    description:
      "Turns course material into something easier to learn from, with AI summaries and course and content workflows.",
    category: "product",
    accent: "#0f766e",
    tags: ["Python", "Express", "React", "RAG", "Tool calling"],
    contributions: [
      "Built AI learning features with retrieval, tool calling and agent workflows",
      "Worked on the Python backend that runs the AI models",
      "Built course workflows, sign-in and the responsive interface",
    ],
    githubUrl: "https://github.com/BilalMohmand58/scribe-nlp-mini-project",
    githubLabel: "See a simplified public version of the summariser",
  },
  {
    slug: "victory-builders",
    title: "Victory Builders",
    year: 2025,
    tagline: "Construction company in Oklahoma",
    description:
      "Marketing site for a builder of insulated-concrete homes. Built with one other developer.",
    category: "website",
    accent: "#a16207",
    tags: ["JavaScript", "Marketing site"],
    liveUrl: "https://www.buildvictory.com/",
    image: "/previews/victory.png",
  },
  {
    slug: "node-proptech",
    title: "Node PropTech",
    year: 2025,
    tagline: "Real-estate tokenisation platform",
    description:
      "Product site that explains a regulated property-investment platform to sponsors and investors.",
    category: "website",
    accent: "#0f172a",
    tags: ["Next.js", "Proptech"],
    liveUrl: "https://nodeproptech.com/",
    image: "/previews/nodeproptech.png",
  },
  {
    slug: "rogue-recruitment",
    title: "Rogue Recruitment",
    year: 2025,
    tagline: "Global recruitment agency",
    description:
      "Site for an agency hiring in tech, hospitality and finance across the USA, UK and Gulf.",
    category: "website",
    accent: "#1e3a5f",
    tags: ["Recruitment", "Responsive"],
    liveUrl: "https://www.roguerecruitment.co/",
    image: "/previews/rogue.png",
  },
  {
    slug: "trendy-creations",
    title: "Trendy Creations",
    year: 2025,
    tagline: "Handmade crochet and gifts",
    description:
      "Shop with collections, custom orders and ordering over WhatsApp.",
    category: "website",
    accent: "#be185d",
    tags: ["Next.js", "E-commerce"],
    liveUrl: "https://trendycreations.pk/",
    image: "/previews/trendy.png",
  },
  {
    slug: "grand-islamabad-hotel",
    title: "Grand Islamabad Hotel",
    year: 2024,
    tagline: "Hotel in Islamabad",
    description: "Rooms, restaurants, conference halls and booking enquiries.",
    category: "website",
    accent: "#854d0e",
    tags: ["Hospitality", "SEO"],
    liveUrl: "https://grandislamabadhotel.com/",
    image: "/previews/grand-hotel.png",
  },
  {
    slug: "himalayan-pantry",
    title: "Himalayan Pantry",
    year: 2024,
    tagline: "Pink salt and organic food shop",
    description: "Online store with product categories, search and checkout.",
    category: "website",
    accent: "#9a3412",
    tags: ["WooCommerce", "SEO"],
    liveUrl: "https://himalayanpantry.com/",
    image: "/previews/himalayan.png",
  },
  {
    slug: "zeyvar",
    title: "Zeyvar",
    year: 2026,
    tagline: "Silver jewellery store",
    description:
      "A custom WooCommerce theme and plugin for a jewellery shop, replacing a slow page-builder site.",
    category: "website",
    accent: "#14532d",
    tags: ["WordPress", "WooCommerce", "PHP"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const productProjects = projects.filter((p) => p.category === "product");
export const websiteProjects = projects.filter((p) => p.category === "website");
