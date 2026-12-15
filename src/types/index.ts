export type ProjectCategory =
  | 'landing'
  | 'webapp'
  | 'ecommerce'
  | 'commercial'
  | 'tool'
  | 'automation';

export interface DemoProject {
  id: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  category: ProjectCategory;
  industry: string;
  industryEn: string;
  image: string;
  gallery: string[];
  galleryCaptions?: Record<string, { vi: string; en: string }>;
  tags: string[];
  metrics: {
    label: string;
    labelEn: string;
    value: string;
  };
  priceVnd?: number;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  techStack: string[];
  status: string;
  deliveryTime: string;
  deliveryTimeEn: string;
  freebies?: string[];
  demoLink?: string;
  githubLink?: string;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  deliverables: string[];
  deliverablesEn: string[];
  technologies: string[];
  idealFor: string;
  idealForEn: string;
  timeframe: string;
  timeframeEn: string;
  priceVnd: number;
}

export interface IdeaItem {
  id: string;
  title: string;
  category: string;
  stage: string;
  description: string;
  targetMarket: string;
  monetization: string;
  techStack: string[];
  transferType: string;
  priceTag: string;
  highlight: string;
}
