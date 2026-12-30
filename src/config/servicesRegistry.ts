import { SERVICES_ROUTE_PATH } from '../routes/router';
import {
  TrendingUp,
  Compass,
  UserCheck,
  Filter,
  Globe,
  Cpu,
  Layers,
  type LucideIcon
} from 'lucide-react';

export interface ServiceRegistryItem {
  id: string;
  title: string;
  shortTitle: string;
  slug: string;
  routePath: string;
  published: boolean;
  icon: LucideIcon;
  summary: string;
}

export const SERVICES_REGISTRY: ServiceRegistryItem[] = [
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    shortTitle: 'Performance Marketing',
    slug: 'performance-marketing',
    routePath: '/services/performance-marketing',
    published: false,
    icon: TrendingUp,
    summary: 'High-intent search, local maps, and paid acquisition campaigns structured around qualified enquiries.'
  },
  {
    id: 'strategy',
    title: 'Digital Growth Strategy',
    shortTitle: 'Digital Growth Strategy',
    slug: 'digital-growth',
    routePath: '/services/digital-growth',
    published: false,
    icon: Compass,
    summary: 'Clear market diagnosis, buyer journey mapping, and 12-month growth roadmaps.'
  },
  {
    id: 'personal-branding',
    title: 'Personal Branding',
    shortTitle: 'Personal Branding',
    slug: 'personal-branding',
    routePath: '/services/personal-branding',
    published: false,
    icon: UserCheck,
    summary: 'Executive positioning, LinkedIn content systems, and authority profiles for leaders.'
  },
  {
    id: 'sales-funnels',
    title: 'Online Sales Funnels & Strategies',
    shortTitle: 'Online Sales Funnels & Strategies',
    slug: 'sales-funnels',
    routePath: '/services/sales-funnels',
    published: false,
    icon: Filter,
    summary: 'End-to-end funnel architecture connecting ads, landing pages, and nurture sequences.'
  },
  {
    id: 'web-development',
    title: 'Website Design & Development',
    shortTitle: 'Website Design & Development',
    slug: 'website-design-development',
    routePath: '/services/website-design-development',
    published: true,
    icon: Globe,
    summary: 'Professional, responsive, strategically structured websites engineered for enquiry conversion.'
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    slug: 'ai-automation',
    routePath: '/services/ai-automation',
    published: false,
    icon: Cpu,
    summary: 'Automated lead capture, instant follow-up workflows, and smart CRM pipelines.'
  },
  {
    id: 'saas-solutions',
    title: 'SaaS Products & Business Solutions',
    shortTitle: 'SaaS Products & Business Solutions',
    slug: 'saas-solutions',
    routePath: '/services/saas-solutions',
    published: false,
    icon: Layers,
    summary: 'Custom software, portals, and scalable digital business solutions.'
  }
];

export function getServiceHref(item: ServiceRegistryItem): string {
  return item.published ? item.routePath : SERVICES_ROUTE_PATH;
}
