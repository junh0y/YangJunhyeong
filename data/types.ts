export type Milestone = {
  title: string;
  description: string;
  period?: string;
};

export type DetailTab = {
  label: string;
  role: string;
  stack: string[];
  milestones: Milestone[];
};

export type Detail = {
  tabs: DetailTab[];
};

export type Experience = {
  company: string;
  period: string;
  role: string;
  tasks: string[];
  stack: string[];
  logo: string;
  link?: string;
  detail?: Detail;
};

export type Project = {
  name: string;
  period: string;
  role: string;
  tasks: string[];
  stack: string[];
  logo: string;
  link?: string;
  detail?: Detail;
};

export type SkillGroup = {
  label: string;
  items: string[];
  notes?: string[];
};

export type Education = {
  school: string;
  period: string;
  lines: string[];
  logo: string;
};

export type Content = {
  meta: { title: string; description: string };
  ui: {
    sections: {
      about: string;
      experience: string;
      projects: string;
      skills: string;
      education: string;
    };
    viewProject: string;
    close: string;
    otherLocaleLabel: string; // 언어 전환 링크에 보일 글자
    copyright: string;
  };
  profile: {
    name: string;
    title: string;
    intro: string;
    github: string;
    linkedin: string;
    email: string;
  };
  experiences: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
};