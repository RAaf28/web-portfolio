export type ExperienceEntry = {
  id: string;
  role: string;
  organization: string;
  period: string;
  statusTag: string;
  details: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "privasimu",
    role: "Full-Stack Engineer",
    organization: "PRIVASIMU",
    period: "Present",
    statusTag: "ACTIVE",
    details: [
      "Helped build and maintain frontend and backend features for web applications.",
      "Designed and integrated RESTful APIs and GraphQL services.",
      "Optimized application performance for responsive and efficient experiences.",
      "Collaborated with the product team and UI/UX designers.",
    ],
  },
  {
    id: "freelance-it",
    role: "Freelance IT Technician",
    organization: "Independent",
    period: "2024 — Present",
    statusTag: "ONGOING",
    details: [
      "Diagnosed and repaired hardware and software issues on computers and phones.",
      "Performed OS installation, hardware replacement, and malware cleanup for clients.",
      "Managed the full support lifecycle from diagnosis to after-service follow-up.",
    ],
  },
];
