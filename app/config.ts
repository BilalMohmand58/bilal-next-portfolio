export const metaData = {
  baseUrl: "https://blal.vercel.app",
  title: "Bilal Ahmad | Software Engineer",
  name: "Bilal Ahmad",
  jobTitle: "Software Engineer",
  location: "Islamabad, Pakistan",
  ogImage: "/og",
  description:
    "Full-stack software engineer in Islamabad. Builds payments, AI CRM, HR and point-of-sale software with React, Next.js, Node.js, TypeScript, C# and .NET.",
  twitterHandle: "@BilalMohmand58",
};

export const phoneNumber = "+923420232079";
export const emailAddress = "bilalahmadkhan1729@gmail.com";

export const socialLinks = {
  twitter: "https://x.com/BilalMohmand58?s=09",
  github: "https://github.com/BilalMohmand58",
  instagram: "https://www.instagram.com/bilalmohmand58?igsh=a24ya2dtMG9qcDk5",
  linkedin: "https://www.linkedin.com/in/bilal-ahmad-323403203/",
  email: `mailto:${emailAddress}`,
  whatsapp:
    "https://wa.me/923420232079?text=Hi%20Bilal%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.",
};

export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: "Languages",
    items: ["JavaScript", "TypeScript", "C#", "Python", "SQL"],
  },
  {
    name: "Frontend and mobile",
    items: [
      "React",
      "Next.js",
      "Angular",
      "React Native",
      "Electron",
      "Redux",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      ".NET",
      "ASP.NET Core",
      "REST APIs",
      "GraphQL",
      "RabbitMQ",
      "JWT and OAuth",
    ],
  },
  {
    name: "AI",
    items: [
      "OpenAI, Claude and Gemini APIs",
      "LangChain",
      "RAG",
      "Tool calling",
      "Agent workflows",
    ],
  },
  {
    name: "Data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQL Server",
      "MySQL",
      "Supabase",
      "Firebase",
    ],
  },
  {
    name: "Cloud and delivery",
    items: [
      "AWS",
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "Nginx",
      "CI/CD",
      "Vercel",
      "Jest",
      "React Testing Library",
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.items);
