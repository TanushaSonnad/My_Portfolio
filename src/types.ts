export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  github?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  period: string;
  degree: string;
  performance: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

