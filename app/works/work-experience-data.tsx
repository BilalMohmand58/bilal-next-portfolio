export interface WorkExperience {
  company: string;
  title: string;
  startYear: string;
  endYear?: string;
  description: string;
  highlights?: string[];
  url?: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Sterlings Tech",
    title: "Software Engineer",
    startYear: "May, 2025",
    endYear: "Present",
    description:
      "Building and maintaining production applications across frontend and backend with the MERN/MEAN stack — fintech, AI CRM, and enterprise HR systems.",
    highlights: [
      "Shipped Amanapay payment features, API integrations, and secure transaction UIs",
      "Built and maintained RediDial AI CRM with multi-tenant architecture, messaging, and lead workflows",
      "Implemented HRMS modules for employees, attendance, and role-based access control",
      "Recognized with the Best Performance award",
    ],
    url: "https://sterlingstech.com/",
  },
  {
    company: "Bredwares Technologies",
    title: "Full Stack Developer",
    startYear: "Sept, 2024",
    endYear: "March, 2025",
    description:
      "Built application backends and desktop tooling from scratch, with ongoing maintenance and feature delivery.",
    highlights: [
      "Built Ytmatic web app and Tracker Electron desktop app from scratch",
      "Maintained production features across API integration, auth flows, and dynamic dashboards",
      "Delivered responsive UI components with React.js and Next.js",
    ],
  },
  {
    company: "Agile Vectors",
    title: "MERN Stack Developer [Apprenticeship]",
    startYear: "Aug, 2024",
    endYear: "Sept, 2024",
    description:
      "Contributed to client platforms with API integration and Next.js frontend development.",
    highlights: [
      "Worked on Hello Entertainer — API integration and frontend with Next.js",
      "Contributed to Sanabil mobile-financing flows using modern web stack",
    ],
  },
  {
    company: "Maidaan",
    title: "Web Developer",
    startYear: "July, 2023",
    endYear: "Aug, 2024",
    description:
      "Developed and maintained responsive, SEO-optimised marketing and e-commerce websites with a focus on performance and maintainability.",
    highlights: [
      "Built dynamic frontends with HTML, CSS, JavaScript, React.js, and Next.js",
      "Optimised structure and performance for engagement and search rankings",
      "Collaborated with Git-based workflows for ongoing site maintenance",
    ],
  },
];

export const education = {
  degree: "BS Software Engineering",
  year: "2024",
  school:
    "Shaheed Zulfikar Ali Bhutto Institute of Science and Technology (SZABIST), Islamabad",
};
