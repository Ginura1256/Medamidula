export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
  features: string[];
  imageSrc: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Bespoke Design' | '3D Architectural render' | 'Complete Maintenance';
  imageSrc: string;
  description: string;
  tags: string[];
  location: string;
  size: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatarSrc: string;
}
