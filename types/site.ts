export type SkillGroup = {
  label: string;
  description: string;
  items: string[];
};

export type ImpactMetric = {
  value: string;
  label: string;
  detail: string;
};

export type ExperienceHighlight = {
  lead: string;
  text: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  stack: string[];
  highlights: ExperienceHighlight[];
};

export type Education = {
  institution: string;
  shortName: string;
  degree: string;
  location: string;
};

export type Project = {
  name: string;
  context: string;
  award?: string;
  description: string;
  url?: string;
  internalHref?: string;
  tags?: string[];
  kind?: "system" | "product" | "hackathon";
};
