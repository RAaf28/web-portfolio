export type ProgrammingLanguage = {
  name: string;
  context: string;
};

export type SpokenLanguage = {
  name: string;
  level: string;
};

export const programmingLanguages: ProgrammingLanguage[] = [
  { name: "JavaScript", context: "Web apps, React, Node.js, Expo" },
  { name: "TypeScript", context: "Next.js & typed full-stack development" },
  { name: "Python", context: "Backend logic & data-backed applications" },
  { name: "SQL", context: "Relational schemas, MySQL queries & reporting" },
  { name: "HTML5", context: "Semantic structure & accessible markup" },
  { name: "CSS3", context: "Responsive layouts & custom UI systems" },
  { name: "Java", context: "Academic & object-oriented foundations" },
];

export const spokenLanguages: SpokenLanguage[] = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Advanced" },
];
