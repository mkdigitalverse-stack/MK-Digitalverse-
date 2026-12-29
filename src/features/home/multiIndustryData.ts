import {
  Compass,
  TrendingUp,
  Globe,
  Cpu,
  Filter,
  UserCheck,
  Layers,
  HeartPulse,
  Flower2,
  Users,
  Building2,
  Palette,
  Hammer,
  Shirt,
  GraduationCap,
  Briefcase,
  BookOpen,
  Scale,
  ShoppingBag,
  Camera,
  Hotel,
  UtensilsCrossed,
  type LucideIcon
} from 'lucide-react';
import type { AppRoute } from '../../routes/router';

export interface MultiServiceItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  summary: string;
  outcome: string;
  icon: LucideIcon;
  featured?: boolean;
}

export type IndustryFilterCategory =
  | 'all'
  | 'healthcare-lifestyle'
  | 'real-estate-spaces'
  | 'education-digital'
  | 'hospitality-retail';

export interface MultiIndustryItem {
  id: string;
  name: string;
  category: Exclude<IndustryFilterCategory, 'all'>;
  summary: string;
  focusAreas: string;
  icon: LucideIcon;
  route?: AppRoute;
  ctaLabel?: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface MultiFaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface GrowthGuidePreview {
  id: string;
  category: string;
  title: string;
  summary: string;
  readScope: string;
  actionLabel: string;
  targetRoute?: AppRoute;
  targetAnchor?: string;
}

export const MULTI_SERVICES: MultiServiceItem[] = [
  {
    id: 'strategy',
    number: '01',
    title: 'Digital Growth Strategy',
    shortTag: 'Roadmap & Positioning',
    summary:
      'Clear market diagnosis, buyer journey mapping, channel prioritization, and structured 12-month growth roadmaps built around your revenue targets.',
    outcome: 'Replaces ad-hoc marketing tasks with one coordinated plan.',
    icon: Compass,
    featured: true
  },
  {
    id: 'performance-marketing',
    number: '02',
    title: 'Performance Marketing',
    shortTag: 'Search & Paid Acquisition',
    summary:
      'High-intent Google Search, Local Maps, and Meta campaigns structured around qualified enquiries, lead quality tracking, and disciplined ad budgets.',
    outcome: 'Turns ad spend into measurable pipeline rather than vanity clicks.',
    icon: TrendingUp
  },
  {
    id: 'web-development',
    number: '03',
    title: 'Website Design & Development',
    shortTag: 'Conversion Platforms',
    summary:
      'Fast, mobile-first business websites, landing pages, and web applications engineered for clarity, search visibility, trust, and enquiry conversion.',
    outcome: 'Gives decision-makers a credible digital flagship that converts.',
    icon: Globe,
    featured: true
  },
  {
    id: 'ai-automation',
    number: '04',
    title: 'AI & Automation',
    shortTag: 'Workflows & Follow-Up',
    summary:
      'Automated lead capture, instant WhatsApp and email follow-up workflows, smart inquiry routing, and CRM pipelines that reduce manual delays.',
    outcome: 'Shortens response times and frees teams from repetitive admin work.',
    icon: Cpu
  },
  {
    id: 'sales-funnels',
    number: '05',
    title: 'Online Sales Funnels & Strategies',
    shortTag: 'Lead to Conversion',
    summary:
      'End-to-end funnel architecture connecting ads, landing pages, qualification forms, booking calendars, and nurture sequences into one flow.',
    outcome: 'Captures, qualifies, and follows up with every inbound opportunity.',
    icon: Filter
  },
  {
    id: 'personal-branding',
    number: '06',
    title: 'Personal Branding',
    shortTag: 'Founder & Leader Authority',
    summary:
      'Executive positioning, LinkedIn and content systems, authority profiles, and digital storytelling for founders, doctors, consultants, and educators.',
    outcome: 'Builds recognition and trust before a prospect ever reaches out.',
    icon: UserCheck
  },
  {
    id: 'saas-solutions',
    number: '07',
    title: 'SaaS Products & Business Solutions',
    shortTag: 'Custom Software & Portals',
    summary:
      'Tailored client portals, LMS platforms, internal CRM workflows, booking systems, and scalable SaaS web products built for operational growth.',
    outcome: 'Turns repeatable business processes into owned digital assets.',
    icon: Layers
  }
];

export const MARQUEE_SERVICES = [
  'Digital Growth Strategy',
  'Performance Marketing',
  'Website Design & Development',
  'AI & Automation',
  'Online Sales Funnels',
  'Personal Branding',
  'SaaS Products & Business Solutions',
  'Conversion Optimization',
  'Search & Local Visibility',
  'CRM & Lead Routing'
];

export const INDUSTRY_FILTER_TABS: Array<{ id: IndustryFilterCategory; label: string }> = [
  { id: 'all', label: 'All Industries (15)' },
  { id: 'healthcare-lifestyle', label: 'Healthcare & Wellness' },
  { id: 'real-estate-spaces', label: 'Real Estate & Spaces' },
  { id: 'education-digital', label: 'Education & Digital' },
  { id: 'hospitality-retail', label: 'Hospitality & Retail' }
];

export const MULTI_INDUSTRIES: MultiIndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    category: 'healthcare-lifestyle',
    summary:
      'Dedicated growth systems for hospitals, specialty clinics, IVF institutes, dental networks, and diagnostic centers.',
    focusAreas: 'Patient acquisition · Trust websites · AI intake routing',
    icon: HeartPulse,
    route: 'healthcare',
    ctaLabel: 'View Healthcare Page'
  },
  {
    id: 'wellness',
    name: 'Wellness',
    category: 'healthcare-lifestyle',
    summary:
      'Booking-focused digital experiences, local discovery, and retention funnels for wellness studios, longevity clinics, and holistic brands.',
    focusAreas: 'Local SEO · Membership funnels · Automated reminders',
    icon: Flower2
  },
  {
    id: 'mlm-direct-selling',
    name: 'MLM & Direct Selling',
    category: 'education-digital',
    summary:
      'Structured digital lead pipelines, onboarding portals, personal brand assets, and compliant automated follow-up systems for distributor networks.',
    focusAreas: 'Recruiting funnels · Team portals · Leader branding',
    icon: Users
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    category: 'real-estate-spaces',
    summary:
      'High-intent property lead funnels, project showcase microsites, CRM qualification, and instant WhatsApp site-visit scheduling.',
    focusAreas: 'Project microsites · Site-visit funnels · Geo-targeted ads',
    icon: Building2
  },
  {
    id: 'interior-design',
    name: 'Interior Design',
    category: 'real-estate-spaces',
    summary:
      'Portfolio-driven websites, consultation funnels, visual storytelling, and inquiry qualification for residential and commercial interior studios.',
    focusAreas: 'Portfolio websites · Consultation funnels · Visual authority',
    icon: Palette
  },
  {
    id: 'construction',
    name: 'Construction',
    category: 'real-estate-spaces',
    summary:
      'Credible project showcase platforms, tender and quote inquiry routing, local search visibility, and structured lead follow-up for builders and contractors.',
    focusAreas: 'Project showcases · Quote pipelines · Local visibility',
    icon: Hammer
  },
  {
    id: 'fashion',
    name: 'Fashion',
    category: 'hospitality-retail',
    summary:
      'Editorial brand storytelling, mobile-first storefronts, performance ad funnels, and repeat customer retention for apparel and lifestyle labels.',
    focusAreas: 'Storefront UX · Paid social funnels · Brand identity',
    icon: Shirt
  },
  {
    id: 'education',
    name: 'Education',
    category: 'education-digital',
    summary:
      'Enrollment-ready websites, admission lead pipelines, and parent/student inquiry automation for schools, colleges, and institutes.',
    focusAreas: 'Admission funnels · Campus SEO · Counselor CRM routing',
    icon: GraduationCap
  },
  {
    id: 'coaching-consulting',
    name: 'Coaching & Consulting',
    category: 'education-digital',
    summary:
      'Founder authority platforms, webinar and discovery-call funnels, personal branding, and automated nurture systems for independent advisors.',
    focusAreas: 'Authority positioning · Call booking funnels · Content systems',
    icon: Briefcase
  },
  {
    id: 'lms-training',
    name: 'LMS & Training',
    category: 'education-digital',
    summary:
      'Custom learning management platforms, cohort registration funnels, student onboarding automation, and course marketing engines.',
    focusAreas: 'LMS architecture · Enrollment funnels · Student automation',
    icon: BookOpen
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    category: 'education-digital',
    summary:
      'High-trust web presence, search visibility, thought leadership, and structured lead capture for legal, accounting, advisory, and B2B firms.',
    focusAreas: 'Trust architecture · B2B lead capture · Authority content',
    icon: Scale
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    category: 'hospitality-retail',
    summary:
      'Conversion-focused online stores, checkout optimization, performance marketing, and automated cart recovery and retention journeys.',
    focusAreas: 'Conversion UX · Performance ads · Lifecycle automation',
    icon: ShoppingBag
  },
  {
    id: 'events-photography',
    name: 'Events & Photography',
    category: 'hospitality-retail',
    summary:
      'Visual showcase platforms, package inquiry funnels, seasonal campaign acquisition, and automated booking workflows for creative studios.',
    focusAreas: 'Visual portfolios · Booking inquiries · Social discovery',
    icon: Camera
  },
  {
    id: 'hotels-banquet',
    name: 'Hotels & Banquet Venues',
    category: 'hospitality-retail',
    summary:
      'Direct-booking websites, wedding and event inquiry funnels, local search visibility, and reputation workflows that reduce aggregator dependence.',
    focusAreas: 'Direct bookings · Event inquiries · Maps & review systems',
    icon: Hotel
  },
  {
    id: 'restaurants-bakeries',
    name: 'Restaurants & Bakeries',
    category: 'hospitality-retail',
    summary:
      'Local discovery campaigns, menu and ordering experiences, catering inquiry pipelines, and repeat-visit marketing for food businesses.',
    focusAreas: 'Local search · Catering funnels · Customer retention',
    icon: UtensilsCrossed
  }
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Discovery & Business Audit',
    subtitle: 'Understand the real bottlenecks',
    description:
      'We evaluate your current website, lead sources, enquiry handling, messaging, and operational friction so decisions start from facts rather than guesswork.',
    deliverable: 'Clear diagnostic summary & priority gaps'
  },
  {
    number: '02',
    title: 'Growth Strategy & Architecture',
    subtitle: 'Align channels, offers, and systems',
    description:
      'Together we define your audience positioning, funnel structure, required digital assets, and realistic milestones tied directly to business enquiries.',
    deliverable: 'Actionable digital growth roadmap'
  },
  {
    number: '03',
    title: 'Design, Build & Automation',
    subtitle: 'Ship clean, connected foundations',
    description:
      'We design and develop your website, landing pages, tracking, CRM routing, and AI follow-up workflows as one cohesive operating system.',
    deliverable: 'Conversion platform & connected workflows'
  },
  {
    number: '04',
    title: 'Launch & Demand Acquisition',
    subtitle: 'Turn visibility into qualified enquiries',
    description:
      'Once foundations and measurement are verified, we activate search visibility, performance marketing, and authority content targeted at ready buyers.',
    deliverable: 'Live acquisition campaigns & reporting'
  },
  {
    number: '05',
    title: 'Measure, Refine & Scale',
    subtitle: 'Improve what actually converts',
    description:
      'We review enquiry quality, conversion rates, and response speed regularly—refining pages, funnels, and campaigns to support steady long-term growth.',
    deliverable: 'Ongoing performance reviews & optimization'
  }
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Business Growth Over Isolated Tasks',
    description:
      'Instead of handing off disconnected ads, posts, or template pages, we align strategy, websites, funnels, automation, and acquisition around one commercial goal.'
  },
  {
    number: '02',
    title: 'Connected Technology & AI Workflows',
    description:
      'Every enquiry should receive a timely, structured response. We integrate forms, CRM tracking, WhatsApp routing, and automation so leads do not slip through the cracks.'
  },
  {
    number: '03',
    title: 'Multi-Industry Perspective, Deep Execution',
    description:
      'From our specialized healthcare vertical to real estate, education, hospitality, and SaaS, we adapt proven conversion principles to how your buyers actually decide.'
  },
  {
    number: '04',
    title: 'Direct Accountability & Honest Reporting',
    description:
      'Clear communication, realistic timelines, and verified tracking without vanity metrics, fabricated screenshots, or inflated promises.'
  }
];

export const TRUSTED_ORG_GROUPS = [
  {
    title: 'Hospitals & Specialty Clinics',
    detail: 'Dedicated healthcare growth systems, doctor positioning, and structured patient intake.'
  },
  {
    title: 'Founders, Coaches & Educators',
    detail: 'Personal branding, course enrollment funnels, LMS platforms, and call-booking flows.'
  },
  {
    title: 'Real Estate & Interior Firms',
    detail: 'High-intent project showcases, site-visit pipelines, and instant lead qualification.'
  },
  {
    title: 'Hospitality, Dining & Events',
    detail: 'Direct booking experiences, banquet and catering inquiries, and local search visibility.'
  },
  {
    title: 'E-Commerce & Retail Brands',
    detail: 'Mobile-first storefronts, performance campaigns, and automated retention journeys.'
  },
  {
    title: 'B2B & SaaS Organizations',
    detail: 'Custom web products, client portals, CRM workflows, and scalable lead generation.'
  }
];

export const GROWTH_GUIDES: GrowthGuidePreview[] = [
  {
    id: 'healthcare-playbook',
    category: 'Dedicated Vertical · Live Now',
    title: 'Healthcare Growth System™ Architecture',
    summary:
      'Explore our complete specialist blueprint built specifically for hospitals, IVF institutes, dental chains, and diagnostic centers.',
    readScope: 'Full interactive page',
    actionLabel: 'Open Healthcare Vertical',
    targetRoute: 'healthcare'
  },
  {
    id: 'strategy-before-ads',
    category: 'Growth Strategy · Briefing',
    title: 'Why Disconnected Ads Fail Without a Conversion Funnel',
    summary:
      'How aligning offer clarity, fast landing pages, and automated WhatsApp follow-up protects your advertising budget across service businesses.',
    readScope: 'Covered on discovery call',
    actionLabel: 'Discuss Your Funnel',
    targetAnchor: 'contact'
  },
  {
    id: 'ai-followup-ops',
    category: 'AI & Automation · Briefing',
    title: 'Eliminating Slow Lead Follow-Up With Practical Automation',
    summary:
      'A straightforward framework for connecting website enquiries, CRM stages, and instant team notifications without over-engineering.',
    readScope: 'Covered on discovery call',
    actionLabel: 'Ask About Automation',
    targetAnchor: 'contact'
  }
];

export const MULTI_FAQS: MultiFaqItem[] = [
  {
    category: 'Partnership',
    question: 'Does MK Digitalverse only work with healthcare businesses?',
    answer:
      'No. MK Digitalverse is a multi-industry Digital Growth Partner. While we maintain a dedicated vertical page for healthcare organizations at /Industries/Healthcare, we also support businesses across wellness, MLM and direct selling, real estate, interior design, construction, fashion, education, coaching and consulting, LMS and training, professional services, e-commerce, events and photography, hotels and banquet venues, and restaurants and bakeries.'
  },
  {
    category: 'Services',
    question: 'What core services are included under one roof?',
    answer:
      'Our core capabilities cover Digital Growth Strategy, Performance Marketing, Website Design and Development, AI and Automation, Online Sales Funnels and Strategies, Personal Branding, and SaaS Products and Business Solutions. You can engage us for a focused foundation build or a connected multi-channel growth partnership.'
  },
  {
    category: 'Healthcare',
    question: 'Where can I view your dedicated healthcare solutions?',
    answer:
      'Our complete healthcare-focused platform—covering hospitals, specialty clinics, IVF centers, dental chains, and diagnostic networks—is preserved at /Industries/Healthcare. You can open it directly from the Industries section or footer on this page.'
  },
  {
    category: 'Process',
    question: 'How do we get started with MK Digitalverse?',
    answer:
      'Every engagement starts with a focused Discovery & Strategy Call. We learn about your business goals, current digital presence, and bottlenecks, then outline practical next steps—without pushy sales scripts or unnecessary retainers.'
  },
  {
    category: 'Reviews & Proof',
    question: 'Why do you not display generic star ratings or unnamed quotes here?',
    answer:
      'We only publish verified, client-approved testimonials, reviews, and project metrics. We never fabricate numbers, star ratings, or client quotes. You can follow our active channels on LinkedIn, Instagram, Facebook, and YouTube, or request relevant references during a strategy call.'
  },
  {
    category: 'Timelines',
    question: 'How long does it take to build a website, funnel, or growth system?',
    answer:
      'Scope depends on what you need—a focused conversion website or funnel typically launches faster than a custom SaaS product or LMS platform. During your discovery call we share a clear milestone schedule before any work begins.'
  }
];
