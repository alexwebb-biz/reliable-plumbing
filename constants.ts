import { Wrench, Droplet, Flame, ShieldCheck, Zap, Hammer } from 'lucide-react';
import { Service, Testimonial, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Emergency Plumbing',
    description: '24/7 rapid response for burst pipes, major leaks, and overflowing drains.',
    icon: Zap,
    priceStart: '£95 call-out',
  },
  {
    id: '2',
    title: 'Blocked Drains',
    description: 'High-pressure water jetting and CCTV camera inspections to clear blockage.',
    icon: Droplet,
    priceStart: '£85',
  },
  {
    id: '3',
    title: 'Boiler Services',
    description: 'Repair, installation, and annual servicing of gas and electric boilers.',
    icon: Flame,
    priceStart: '£80',
  },
  {
    id: '4',
    title: 'Leak Detection',
    description: 'Advanced non-invasive technology to locate hidden leaks in walls or floors.',
    icon: ShieldCheck,
    priceStart: '£120',
  },
  {
    id: '5',
    title: 'General Maintenance',
    description: 'Tap washers, toilet repairs, radiators, and general plumbing health checks.',
    icon: Wrench,
    priceStart: '£60',
  },
  {
    id: '6',
    title: 'Bathrooms & Kitchens',
    description: 'Full renovation plumbing, appliance fitting, and wet room installations.',
    icon: Hammer,
    priceStart: 'Custom Quote',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    location: 'Waterbury North',
    text: 'Mike came out at 2 AM when our boiler packed up in the middle of winter. He was professional, calm, and fixed it quickly. Highly recommended!',
    rating: 5,
  },
  {
    id: '2',
    name: 'David Chen',
    location: 'Westview',
    text: 'Great pricing for a bathroom renovation. The team was clean and tidy, which is rare for tradespeople. Very happy with the result.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Ross',
    location: 'City Centre',
    text: 'Reliable is the right name. They showed up exactly on time and fixed the leaking tap in minutes. No hidden fees.',
    rating: 4,
  },
];

export const CONTACT_INFO = {
  phone: '07700 900123',
  email: 'hello@reliableplumbing.co.uk',
  address: '42 High Street, Waterbury, WB1 4AB',
};