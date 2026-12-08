/**
 * IT Solutions offered by SIBONTA Finance Ltd (from the "Go digital. Grow faster." flyer).
 * Titles are sent to SIBONTA in English; the website shows them in the visitor's language.
 */
export type ItIcon = 'website' | 'mobile' | 'hosting' | 'email' | 'software' | 'support';

export interface ItService {
  id: string;
  icon: ItIcon;
  title: string;
  summary: string;
  includes: string[];
}

export const IT_SERVICES: ItService[] = [
  {
    id: 'website',
    icon: 'website',
    title: 'Website Development',
    summary: 'Business, e-commerce and portfolio websites that represent you 24/7.',
    includes: ['Modern design that works on phones', 'Online shop and payments', 'Found on Google'],
  },
  {
    id: 'mobile',
    icon: 'mobile',
    title: 'Mobile Apps',
    summary: 'Android and iOS apps that turn your ideas into engaging customer experiences.',
    includes: ['Android and iPhone', 'Simple, easy-to-use screens', 'Publishing on the app stores'],
  },
  {
    id: 'hosting',
    icon: 'hosting',
    title: 'Web Hosting',
    summary: 'Secure, reliable hosting and domain names to keep your site always online.',
    includes: ['Domain name registration', 'Secure HTTPS connection', 'Backups and monitoring'],
  },
  {
    id: 'email',
    icon: 'email',
    title: 'Email Setup',
    summary: 'Professional business email like you@yourcompany, set up and ready to use.',
    includes: ['Email with your company name', 'Works on phone and computer', 'Protection against spam'],
  },
  {
    id: 'software',
    icon: 'software',
    title: 'Software Development',
    summary: 'Custom software and web apps built around your processes and goals.',
    includes: ['Systems for sales, stock and records', 'Built around how you work', 'Training for your team'],
  },
  {
    id: 'support',
    icon: 'support',
    title: 'IT Support',
    summary: 'Fast help with computers, networks and software, plus regular maintenance.',
    includes: ['Computer and network repairs', 'Software installation and updates', 'Regular maintenance visits'],
  },
];

export const IT_BUSINESS_TYPES = ['Individual', 'Startup', 'Small or medium business (SME)', 'Large company', 'NGO or institution', 'Other'];
export const IT_TIMELINES = ['As soon as possible', 'Within 1 month', 'In 1 to 3 months', 'Just exploring'];
export const IT_BUDGETS = ['Not sure yet', 'Under RWF 500,000', 'RWF 500,000 to 2,000,000', 'RWF 2,000,000 to 5,000,000', 'Above RWF 5,000,000'];
