import type { AppRoute } from '../../routes/router';

import featuredImg from '../../assets/images/mk_blogs_featured_1798537833706.jpg';
import automationImg from '../../assets/images/mk_blogs_automation_1798537834001.jpg';
import funnelsImg from '../../assets/images/mk_blogs_funnels_1798537834526.jpg';
import strategyImg from '../../assets/images/mk_approach_strategy_1798535885263.jpg';
import ecosystemImg from '../../assets/images/mk_growth_ecosystem_1798535885561.jpg';
import servicesHeroImg from '../../assets/images/mk_services_hero_1798536841530.jpg';
import healthcareImg from '../../assets/images/mk_healthcare_flagship_1798535886246.jpg';
import coachingImg from '../../assets/images/mk_ind_coaching_1798537335478.jpg';
import lmsImg from '../../assets/images/mk_ind_lms_1798537338021.jpg';
import realEstateImg from '../../assets/images/mk_ind_realestate_1798537320381.jpg';
import educationImg from '../../assets/images/mk_ind_education_1798537337987.jpg';
import ecommerceImg from '../../assets/images/mk_ind_ecommerce_1798537354086.jpg';
import hotelsImg from '../../assets/images/mk_ind_hotels_1798537354203.jpg';

export type BlogCategory =
  | 'all'
  | 'Digital Growth Strategy'
  | 'Performance Marketing'
  | 'Website Design and Development'
  | 'AI and Automation'
  | 'Online Sales Funnels'
  | 'Personal Branding'
  | 'SaaS and Digital Business'
  | 'Healthcare Digital Growth'
  | 'Business and Industry Insights';

export type EditorialStatus = 'editorial_preview' | 'live_resource';

/**
 * Maintainable static editorial schema prepared for future published articles.
 * No fake authors, credentials, publication dates, or unverified metrics are stored here.
 * When a CMS or Markdown publishing pipeline is added in a future stage,
 * populate `slug`, `publishedAt`, and `status: 'published'` to activate article detail pages.
 */
export interface InsightEntry {
  id: string;
  slug?: string;
  title: string;
  category: Exclude<BlogCategory, 'all'>;
  summary: string;
  keyTopics: string[];
  status: EditorialStatus;
  statusLabel: string;
  image: string;
  imageAlt: string;
  editorialDesk: string;
  publishedAt?: string;
  featured?: boolean;
  /** Safe existing route to visit instead of a broken article link */
  relatedRoute: AppRoute;
  relatedAnchor?: string;
  relatedLabel: string;
}

export interface IndustryInsightLink {
  id: string;
  sector: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  route: AppRoute;
  anchor?: string;
  ctaLabel: string;
}

export const BLOG_CATEGORIES: Array<{ id: BlogCategory; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'Digital Growth Strategy', label: 'Digital Growth Strategy' },
  { id: 'Performance Marketing', label: 'Performance Marketing' },
  { id: 'Website Design and Development', label: 'Website Design and Development' },
  { id: 'AI and Automation', label: 'AI and Automation' },
  { id: 'Online Sales Funnels', label: 'Online Sales Funnels' },
  { id: 'Personal Branding', label: 'Personal Branding' },
  { id: 'SaaS and Digital Business', label: 'SaaS and Digital Business' },
  { id: 'Healthcare Digital Growth', label: 'Healthcare Digital Growth' },
  { id: 'Business and Industry Insights', label: 'Business and Industry Insights' }
];

export const FEATURED_INSIGHT: InsightEntry = {
  id: 'connected-growth-architecture',
  title: 'From Isolated Digital Tasks to a Connected Business Growth System',
  category: 'Digital Growth Strategy',
  summary:
    'An upcoming editorial briefing outlining how founders and leadership teams can align positioning, websites, acquisition, sales funnels, and follow-up automation before increasing marketing spend.',
  keyTopics: [
    'Diagnosing where enquiries stall between click, website, and sales team',
    'Choosing which digital capability belongs first for your current stage',
    'Measuring enquiry quality and response speed instead of vanity activity'
  ],
  status: 'editorial_preview',
  statusLabel: 'Editorial Preview · Planned Briefing',
  image: featuredImg,
  imageAlt: 'Sunlit modern strategy lounge with limestone walls, navy sofa, and linen-bound journals',
  editorialDesk: 'MK Digitalverse Editorial Desk',
  featured: true,
  relatedRoute: 'services',
  relatedAnchor: 'strategy',
  relatedLabel: 'Explore Digital Growth Strategy'
};

export const INSIGHTS_LIBRARY: InsightEntry[] = [
  {
    id: 'preview-growth-strategy',
    title: 'How to Build a Practical 90-Day Digital Growth Roadmap',
    category: 'Digital Growth Strategy',
    summary:
      'Planned guide covering how to sequence audience clarity, offer structure, website readiness, and channel selection without overspending on disconnected tasks.',
    keyTopics: ['Priority sequencing', 'Clear messaging before ads', 'Realistic milestone reviews'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: strategyImg,
    imageAlt: 'Clean executive planning table symbolizing structured digital growth strategy',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'strategy',
    relatedLabel: 'View Strategy Service'
  },
  {
    id: 'preview-performance-marketing',
    title: 'Why Enquiry Relevance Matters More Than Raw Ad Clicks',
    category: 'Performance Marketing',
    summary:
      'Planned briefing on structuring Google Search, Maps, and paid social campaigns around qualified enquiries, clear landing pages, and disciplined budget pacing.',
    keyTopics: ['Intent alignment', 'Landing page match', 'Tracking beyond impressions'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: servicesHeroImg,
    imageAlt: 'Bright contemporary business studio representing disciplined marketing planning',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'performance-marketing',
    relatedLabel: 'View Performance Marketing'
  },
  {
    id: 'preview-website-conversion',
    title: 'What Makes a Service Business Website Easy to Trust on Mobile',
    category: 'Website Design and Development',
    summary:
      'Planned checklist covering page hierarchy, mobile speed, honest proof, clear enquiry paths, and technical SEO essentials that help visitors take action.',
    keyTopics: ['Mobile-first clarity', 'Structured SEO basics', 'Friction-free enquiry forms'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: ecosystemImg,
    imageAlt: 'Modern architectural workspace representing structured web platform design',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'web-development',
    relatedLabel: 'View Web Development'
  },
  {
    id: 'preview-ai-automation',
    title: 'Practical AI & Automation for Faster Lead Follow-Up',
    category: 'AI and Automation',
    summary:
      'Planned framework showing how small and growing teams connect website forms, CRM pipelines, and timely WhatsApp or email notifications without over-engineering.',
    keyTopics: ['Response-speed workflows', 'Clean CRM hand-offs', 'Human-in-the-loop quality'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: automationImg,
    imageAlt: 'Minimalist technology desk with laptop, brass compass, and grid notebook',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'ai-automation',
    relatedLabel: 'View AI & Automation'
  },
  {
    id: 'preview-sales-funnels',
    title: 'Designing Online Sales Funnels That Qualify Serious Enquiries',
    category: 'Online Sales Funnels',
    summary:
      'Planned walkthrough of how landing pages, light qualification forms, scheduling flows, and follow-up sequences work together across service and B2B cycles.',
    keyTopics: ['Clear offer steps', 'Pre-call qualification', 'Drop-off reduction'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: funnelsImg,
    imageAlt: 'Sunlit advisory conference table prepared for buyer journey mapping',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'sales-funnels',
    relatedLabel: 'View Sales Funnels'
  },
  {
    id: 'preview-personal-branding',
    title: 'Building Founder and Expert Authority Without Noise',
    category: 'Personal Branding',
    summary:
      'Planned notes on positioning founders, consultants, and practice leaders with calm, educational content that builds recognition before a prospect reaches out.',
    keyTopics: ['Consistent point of view', 'LinkedIn & profile clarity', 'Educational storytelling'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: coachingImg,
    imageAlt: 'Private executive advisory room with navy paneling and leather armchairs',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'personal-branding',
    relatedLabel: 'View Personal Branding'
  },
  {
    id: 'preview-saas-business',
    title: 'Turning Repeatable Service Workflows Into Digital Platforms',
    category: 'SaaS and Digital Business',
    summary:
      'Planned overview on deciding when a client portal, LMS, booking platform, or lightweight SaaS tool makes practical business sense—and when simpler tools suffice.',
    keyTopics: ['Build vs. buy clarity', 'Scoped MVP planning', 'Operational adoption'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: lmsImg,
    imageAlt: 'Bright digital studio desk representing custom SaaS and LMS platforms',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'services',
    relatedAnchor: 'saas-solutions',
    relatedLabel: 'View SaaS Solutions'
  },
  {
    id: 'live-healthcare-vertical',
    title: 'Healthcare Digital Growth Architecture for Hospitals & Clinics',
    category: 'Healthcare Digital Growth',
    summary:
      'Explore our complete live Healthcare page detailing patient discovery, trust-focused clinic websites, structured intake routing, and multi-specialty growth considerations.',
    keyTopics: ['Patient journey clarity', 'Local search visibility', 'Live dedicated vertical page'],
    status: 'live_resource',
    statusLabel: 'Live Vertical Resource',
    image: healthcareImg,
    imageAlt: 'Modern architectural healthcare clinic atrium in warm stone',
    editorialDesk: 'MK Digitalverse Vertical',
    relatedRoute: 'healthcare',
    relatedLabel: 'Open Healthcare Page'
  },
  {
    id: 'preview-industry-comparison',
    title: 'Why Buyer Decision Cycles Change Your Digital Channel Mix',
    category: 'Business and Industry Insights',
    summary:
      'Planned cross-sector analysis comparing urgent local searches, high-ticket project evaluations, enrollment cycles, and repeat retail buying habits.',
    keyTopics: ['High-trust vs. impulse cycles', 'Channel fit by sector', 'Tailored intake forms'],
    status: 'editorial_preview',
    statusLabel: 'Editorial Preview · Planned',
    image: realEstateImg,
    imageAlt: 'Contemporary architectural villa representing high-consideration buyer journeys',
    editorialDesk: 'MK Digitalverse Editorial Desk',
    relatedRoute: 'industries',
    relatedAnchor: 'industry-directory',
    relatedLabel: 'Explore 15 Industries'
  }
];

export const INDUSTRY_INSIGHTS: IndustryInsightLink[] = [
  {
    id: 'ind-insight-healthcare',
    sector: 'Healthcare',
    title: 'Patient Trust & Structured Intake',
    summary: 'How hospitals and specialty clinics reduce friction between online discovery and appointment confirmation.',
    image: healthcareImg,
    imageAlt: 'Modern healthcare clinic interior',
    route: 'healthcare',
    ctaLabel: 'Open Healthcare Page'
  },
  {
    id: 'ind-insight-realestate',
    sector: 'Real Estate & Spaces',
    title: 'Qualifying Site-Visit & Project Enquiries',
    summary: 'Structuring project showcases and intake forms so teams focus on ready buyers across property, interiors, and construction.',
    image: realEstateImg,
    imageAlt: 'Contemporary luxury residential villa',
    route: 'industries',
    anchor: 'industry-real-estate',
    ctaLabel: 'View Real Estate Profile'
  },
  {
    id: 'ind-insight-education',
    sector: 'Education & LMS',
    title: 'Clear Admissions & Cohort Onboarding',
    summary: 'Helping schools, coaching firms, and training academies simplify discovery and timely counselor follow-up.',
    image: educationImg,
    imageAlt: 'Sunlit modern university library atrium',
    route: 'industries',
    anchor: 'industry-education',
    ctaLabel: 'View Education Profile'
  },
  {
    id: 'ind-insight-commerce',
    sector: 'Commerce & Hospitality',
    title: 'Direct Bookings & Repeat Customer Flows',
    summary: 'Moving beyond aggregator dependence with faster mobile pages, seasonal campaigns, and structured catering or cart recovery.',
    image: hotelsImg,
    imageAlt: 'Boutique hotel lobby and banquet ballroom',
    route: 'industries',
    anchor: 'industry-hotels-banquet',
    ctaLabel: 'View Hospitality Profile'
  }
];

export { ecommerceImg };
