export type SkillTier = "hands-on" | "familiar";

export type SkillItem = {
  name: string;
  tier: SkillTier;
};

export type SkillGroup = {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
};

/**
 * Editable skill groups organized by practical engineering domain.
 * Keep items grounded in verified project or work experience.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    title: "Web Development",
    summary: "Frontend interfaces, full-stack routing, and API integration",
    items: [
      { name: "React", tier: "hands-on" },
      { name: "Next.js", tier: "hands-on" },
      { name: "Node.js", tier: "hands-on" },
      { name: "Express", tier: "hands-on" },
      { name: "REST & GraphQL APIs", tier: "hands-on" },
      { name: "Vite", tier: "hands-on" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    summary: "Cross-platform mobile builds, OAuth, and Android deployment",
    items: [
      { name: "React Native", tier: "hands-on" },
      { name: "Expo", tier: "hands-on" },
      { name: "Android Studio", tier: "hands-on" },
    ],
  },
  {
    id: "data",
    title: "Data & Backend Storage",
    summary: "Relational modeling, SQL queries, and managed realtime services",
    items: [
      { name: "MySQL", tier: "hands-on" },
      { name: "SQL", tier: "hands-on" },
      { name: "Firebase", tier: "hands-on" },
      { name: "Database Design", tier: "hands-on" },
    ],
  },
  {
    id: "cloud-systems",
    title: "Cloud & Systems",
    summary: "Object storage, system analysis, and hardware/OS diagnostics",
    items: [
      { name: "AWS S3", tier: "familiar" },
      { name: "Google Cloud", tier: "familiar" },
      { name: "System Analysis", tier: "hands-on" },
      { name: "Hardware & OS Troubleshooting", tier: "hands-on" },
    ],
  },
  {
    id: "workflow",
    title: "Tools & Workflow",
    summary: "Version control, issue tracking, and everyday engineering tooling",
    items: [
      { name: "Git", tier: "hands-on" },
      { name: "GitHub", tier: "hands-on" },
      { name: "VS Code", tier: "hands-on" },
      { name: "Jira", tier: "hands-on" },
      { name: "ClickUp", tier: "familiar" },
      { name: "Microsoft Office", tier: "hands-on" },
    ],
  },
];
