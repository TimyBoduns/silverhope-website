export type PageRoute = 'home' | 'about' | 'services' | 'projects' | 'contact';

export type ProjectCategory =
  | 'Security Doors'
  | 'Entrance Gates'
  | 'Decorative Gates'
  | 'Custom Metal Fabrication'
  | 'Welding Projects';

export type PortfolioFilter = 'All' | ProjectCategory;

export type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Email';

export interface ProjectItem {
  id: string;
  title: string;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  image: string;
  alt: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait';
  finish: string;
  summary: string;
  relatedService: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  applications: string[];
  image?: string;
  imageAlt?: string;
  relatedCategory?: ProjectCategory;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  service: string;
  quote: string;
  date?: string;
}

export interface QuotePrefill {
  service?: string;
  description?: string;
  nonce: number;
}
