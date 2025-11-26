import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  priceStart: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface QuoteRequest {
  service: string;
  urgency: 'low' | 'medium' | 'high';
  description: string;
}