export type ProjectSlug = "clynic" | "geoconnect" | "moneywise";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: ProjectSlug;
  name: string;
  folderName: string;
  label: string;
  purpose: string;
  description: string;
  role: string;
  images: ProjectImage[];
  stack: string[];
  highlights: string[];
  links: {
    github?: string;
    caseStudy?: string;
    demo?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "clynic",
    name: "Clynic",
    folderName: "CLYNIC.PRJ",
    label: "Clinic Management System",
    purpose:
      "Streamline clinic operations, appointment scheduling, and patient records across administrators, doctors, and staff.",
    description:
      "A full-stack clinic management platform with role-based access, appointment handling, and reporting workflows for admin, doctors, and staff.",
    role: "Full-Stack Developer & System Designer",
    images: [
      {
        src: "/projects/clynic/dashboard.png",
        alt: "Clynic clinical operations dashboard",
        caption: "Operations Dashboard",
      },
      {
        src: "/projects/clynic/appointments.png",
        alt: "Clynic appointment management screen",
        caption: "Appointment Scheduling",
      },
      {
        src: "/projects/clynic/records.png",
        alt: "Clynic patient records screen",
        caption: "Patient Records",
      },
    ],
    stack: ["React 19", "Vite", "Node.js", "Express", "MySQL"],
    highlights: [
      "Designed the application architecture and relational database schema.",
      "Implemented role-based access control and reporting features including XLS/PDF export.",
      "Followed a structured SDLC process as part of a software engineering project.",
    ],
    links: {
      github: "https://github.com/RAaf28/Clinic-cystem",
    },
  },
  {
    slug: "geoconnect",
    name: "GeoConnect",
    folderName: "GEOCONNECT.PRJ",
    label: "Location-Based Mobile App",
    purpose:
      "Enable real-world location discovery and nearby interactions on mobile devices with reliable authentication and cloud sync.",
    description:
      "A mobile app built for real-world location interactions, with Firebase integration, Google Sign-In setup, and Android release troubleshooting.",
    role: "Mobile Developer & Release Troubleshooting",
    images: [
      {
        src: "/projects/geoconnect/explore.png",
        alt: "GeoConnect map and nearby posts screen",
        caption: "Explore Nearby",
      },
      {
        src: "/projects/geoconnect/notifications.png",
        alt: "GeoConnect notifications screen",
        caption: "Activity Notifications",
      },
      {
        src: "/projects/geoconnect/profile.png",
        alt: "GeoConnect user profile screen",
        caption: "User Profile",
      },
    ],
    stack: ["React Native", "Expo", "Firebase", "Android Studio"],
    highlights: [
      "Configured Firebase services and Google OAuth login for app authentication.",
      "Resolved build issues, keystore setup, and EAS deployment problems to ship a stable release.",
      "Worked across app configuration, debugging, and release stability challenges.",
    ],
    links: {
      github: "https://github.com/RAaf28/GeoConnect",
    },
  },
  {
    slug: "moneywise",
    name: "MoneyWise",
    folderName: "MONEYWISE.PRJ",
    label: "Financial Management App",
    purpose:
      "Help users track budgets and spending habits with SQL-backed persistence and AI-assisted financial insights.",
    description:
      "A financial management platform with SQL-backed storage and AI-assisted insights for everyday budgeting and planning needs.",
    role: "Backend & Data Architecture Developer",
    images: [
      {
        src: "/projects/moneywise/dashboard.png",
        alt: "MoneyWise financial dashboard",
        caption: "Financial Overview",
      },
      {
        src: "/projects/moneywise/budget.png",
        alt: "MoneyWise budget management screen",
        caption: "Budget Controls",
      },
      {
        src: "/projects/moneywise/circles.png",
        alt: "MoneyWise social accountability circles screen",
        caption: "Accountability Circles",
      },
    ],
    stack: ["Python", "HTML", "SQL"],
    highlights: [
      "Architected the application data layer and core financial workflows.",
      "Built a system that combines financial tracking with real-time AI-powered guidance.",
      "Applied practical product thinking around data structure and usability.",
    ],
    links: {
      github: "https://github.com/RAaf28/Money-Wise",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
