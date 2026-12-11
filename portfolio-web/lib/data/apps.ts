export type AppId =
  | "about"
  | "projects"
  | "experience"
  | "languages"
  | "skills"
  | "contact"
  | "resume"
  | "terminal"
  | "asciicam"
  | "about-os";

export type AppDefinition = {
  id: AppId;
  label: string;
  fileName: string;
  description: string;
  category: "profile" | "portfolio" | "career" | "capabilities" | "connect" | "document" | "utility" | "system";
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  showOnDesktop: boolean;
  showInStartMenu: boolean;
  featuredOnWelcome?: boolean;
};

export const APP_REGISTRY: AppDefinition[] = [
  {
    id: "about",
    label: "About Me",
    fileName: "ABOUT.EXE",
    description: "Profile, introduction, education, and working approach",
    category: "profile",
    defaultSize: { width: 640, height: 470 },
    minSize: { width: 420, height: 340 },
    showOnDesktop: true,
    showInStartMenu: true,
    featuredOnWelcome: true,
  },
  {
    id: "projects",
    label: "Projects",
    fileName: "PROJECTS.DIR",
    description: "Project directory and case studies",
    category: "portfolio",
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 480, height: 360 },
    showOnDesktop: true,
    showInStartMenu: true,
    featuredOnWelcome: true,
  },
  {
    id: "experience",
    label: "Experience",
    fileName: "EXPERIENCE.LOG",
    description: "Work history and responsibilities",
    category: "career",
    defaultSize: { width: 660, height: 490 },
    minSize: { width: 440, height: 340 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "languages",
    label: "Languages",
    fileName: "LANGUAGES.EXE",
    description: "Programming languages and spoken languages",
    category: "capabilities",
    defaultSize: { width: 560, height: 430 },
    minSize: { width: 400, height: 320 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "skills",
    label: "Skills",
    fileName: "SKILLS.EXE",
    description: "Frameworks, tools, cloud, and systems",
    category: "capabilities",
    defaultSize: { width: 690, height: 500 },
    minSize: { width: 440, height: 350 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "contact",
    label: "Contact",
    fileName: "CONTACT.MSG",
    description: "Email, GitHub, LinkedIn, and CV download",
    category: "connect",
    defaultSize: { width: 560, height: 450 },
    minSize: { width: 400, height: 340 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "resume",
    label: "My Resume",
    fileName: "RESUME.PDF",
    description: "CV preview and PDF download",
    category: "document",
    defaultSize: { width: 740, height: 580 },
    minSize: { width: 460, height: 380 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "terminal",
    label: "Terminal",
    fileName: "TERMINAL.EXE",
    description: "Command-based portfolio navigation",
    category: "utility",
    defaultSize: { width: 640, height: 440 },
    minSize: { width: 440, height: 320 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "asciicam",
    label: "ASCII Cam",
    fileName: "ASCIICAM.EXE",
    description: "Live in-browser ASCII webcam feed",
    category: "utility",
    defaultSize: { width: 580, height: 470 },
    minSize: { width: 420, height: 360 },
    showOnDesktop: true,
    showInStartMenu: true,
  },
  {
    id: "about-os",
    label: "About Rafly OS",
    fileName: "SYSTEM.INF",
    description: "System information and environment details",
    category: "system",
    defaultSize: { width: 460, height: 360 },
    minSize: { width: 360, height: 280 },
    showOnDesktop: false,
    showInStartMenu: false,
  },
];

export const DESKTOP_APPS = APP_REGISTRY.filter((app) => app.showOnDesktop);
export const START_MENU_APPS = APP_REGISTRY.filter((app) => app.showInStartMenu);

export function getAppDefinition(id: AppId): AppDefinition {
  const found = APP_REGISTRY.find((app) => app.id === id);
  if (!found) {
    throw new Error(`Unknown app id: ${id}`);
  }
  return found;
}
