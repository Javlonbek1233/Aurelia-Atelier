export type Page = 'home' | 'projects' | 'services' | 'gallery' | 'contact';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  year: string;
  location: string;
  client: string;
  heroImage: string;
  accentColor: string;
  images: string[];
  beforeImage?: string;
  afterImage?: string;
  quote?: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'residential' | 'commercial' | 'lighting' | 'furniture';
  location: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
}
