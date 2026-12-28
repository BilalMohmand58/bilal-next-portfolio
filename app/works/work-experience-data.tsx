export interface WorkExperience {
  company: string;
  title: string;
  location: string;
  startYear: string;
  endYear?: string;
  description: string;
  highlights?: string[];
  award?: string;
  url?: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Genesis Engineering",
    title: "Software Developer",
    location: "Rawalpindi",
    startYear: "Sep 2026",
    endYear: "Present",
    description: "Building enterprise applications with React and .NET.",
    highlights: [
      "Build frontend features in React and backend services in C# and ASP.NET",
      "Write and manage database operations in Microsoft SQL Server",
      "Develop cloud-based applications on Microsoft Azure",
    ],
  },
  {
    company: "Sterlings Tech",
    title: "Software Engineer",
    location: "Islamabad",
    startYear: "May 2025",
    endYear: "Sep 2026",
    description:
      "Built and ran production applications in fintech, AI and HR, across frontend, backend and deployment.",
    highlights: [
      "Built and maintained Amanapay, the RediDial AI CRM and an HRMS",
      "Implemented REST APIs, sign-in and permissions, RabbitMQ message queues and background jobs",
      "Built RediDial's AI features: tool calling, retrieval and agents",
      "Managed the production deployments of these applications on AWS",
    ],
    award: "Best Performance Award",
    url: "https://sterlingstech.com/",
  },
  {
    company: "Bredwares Technologies",
    title: "Full Stack Developer",
    location: "Islamabad",
    startYear: "Sep 2024",
    endYear: "Mar 2025",
    description:
      "Built a desktop app and a web backend from scratch, then maintained both.",
    highlights: [
      "Built the Tracker desktop app with React and Electron",
      "Built the backend of the Ytmatic web app",
      "Worked on API integrations, sign-in flows and dashboards in React and Next.js",
    ],
    award: "Employee of the Month",
    url: "https://www.bredwares.com/",
  },
  {
    company: "Agile Vectors",
    title: "MERN Stack Apprentice",
    location: "Islamabad",
    startYear: "Jul 2024",
    endYear: "Aug 2024",
    description:
      "80-hour apprenticeship in React, Next.js, Node.js, Express, MySQL and Git.",
    highlights: [
      "Worked on Hello Entertainer: API integration and a Next.js frontend",
      "Contributed to Sanabil's mobile-financing flows",
    ],
    url: "https://www.agilevectors.com/",
  },
  {
    company: "Maidaan",
    title: "Web Developer",
    location: "Islamabad",
    startYear: "Jul 2023",
    endYear: "Aug 2024",
    description:
      "Built and maintained responsive, search-optimised business and e-commerce websites.",
    highlights: [
      "Built dynamic frontends with React and Next.js",
      "Improved site structure and performance for engagement and search rankings",
    ],
    url: "https://www.themaidaan.com/",
  },
];

export const education = {
  degree: "BS Software Engineering",
  year: "2024",
  school:
    "Shaheed Zulfikar Ali Bhutto Institute of Science and Technology (SZABIST), Islamabad",
};
