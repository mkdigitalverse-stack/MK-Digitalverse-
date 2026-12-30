import {
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  CreditCard,
  Database,
  FileCode2,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutTemplate,
  LineChart,
  Lock,
  MonitorSmartphone,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Building2,
  Target,
  type LucideIcon
} from 'lucide-react';
import type { AppRoute } from '../../routes/router';

import multiHeroImg from '../../assets/images/mk_multi_hero_1798535885254.jpg';
import healthcareFlagshipImg from '../../assets/images/mk_healthcare_flagship_1798535886246.jpg';
import servicesHeroImg from '../../assets/images/mk_services_hero_1798536841530.jpg';

export interface WebServiceCard {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
}

export interface WebIndustryCategory {
  id: string;
  name: string;
  description: string;
  focus: string;
  icon: LucideIcon;
  route?: AppRoute;
  ctaLabel?: string;
}

export interface WebProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WebTechCapability {
  id: string;
  title: string;
  description: string;
  examples: string;
  icon: LucideIcon;
}

export interface WebPortfolioItem {
  id: string;
  name: string;
  industry: string;
  typeLabel: string;
  requirements: string;
  servicesDelivered: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  liveRoute?: AppRoute;
  liveUrlLabel?: string;
  isInternalSystem?: boolean;
}

export interface WebEngagementTier {
  number: string;
  title: string;
  suitability: string;
  description: string;
  typicalScope: string[];
}

export interface WebFaqItem {
  category: string;
  question: string;
  answer: string;
}

export const HERO_SUPPORTING_POINTS = [
  'Strategy-led website planning',
  'Customised design and development',
  'Mobile-responsive experiences',
  'SEO-ready website foundations',
  'Business-focused user journeys'
];

export const BUSINESS_PROBLEM_POINTS = [
  {
    number: '01',
    title: 'Outdated Visual Presentation',
    description:
      'When a website looks dated or inconsistent with your real-world standards, prospective customers may question the credibility of your business before reading a single sentence.'
  },
  {
    number: '02',
    title: 'Unclear Positioning & Messaging',
    description:
      'Visitors who cannot quickly understand what you offer, who you help, and why your approach matters often leave without making an enquiry.'
  },
  {
    number: '03',
    title: 'Poor Mobile Experience',
    description:
      'Most initial research happens on phones. Tight layouts, tiny tap targets, slow media, or awkward forms create immediate friction for mobile visitors.'
  },
  {
    number: '04',
    title: 'Complicated Navigation',
    description:
      'Cluttered menus and buried service details force users to search for basic answers instead of guiding them smoothly toward the right next step.'
  },
  {
    number: '05',
    title: 'Weak Structural Hierarchy',
    description:
      'Without logical page architecture and clear headings, both users and search engines struggle to interpret how your services connect.'
  },
  {
    number: '06',
    title: 'Technical & Speed Limitations',
    description:
      'Bloated templates, missing technical SEO basics, broken links, and unmonitored forms quietly undermine both user experience and search readiness.'
  }
];

export const STRATEGIC_APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Business Objectives & Requirements',
    description:
      'Clarifying what the website needs to accomplish—credibility, enquiries, bookings, product sales, or custom workflows—before choosing layouts.'
  },
  {
    number: '02',
    title: 'Target Audience & Expectations',
    description:
      'Mapping the practical questions, doubts, and evaluation criteria real buyers bring to your website across mobile and desktop visits.'
  },
  {
    number: '03',
    title: 'Brand Identity & Positioning',
    description:
      'Aligning visual presentation, typography, photography direction, and tone of voice so the site reflects the actual quality of your organization.'
  },
  {
    number: '04',
    title: 'Website Architecture & Hierarchy',
    description:
      'Organising pages, service pathways, internal links, and URL structure cleanly so navigation feels effortless for people and search crawlers.'
  },
  {
    number: '05',
    title: 'User Experience & Conversion Paths',
    description:
      'Designing intuitive calls to action, readable content widths, and straightforward enquiry flows without aggressive pop-ups or clutter.'
  },
  {
    number: '06',
    title: 'Technical & Search Requirements',
    description:
      'Planning performance, responsiveness, metadata, structured data, analytics tracking, and required third-party integrations from day one.'
  }
];

export const WEBSITE_SERVICES: WebServiceCard[] = [
  {
    id: 'business-website-design',
    number: '01',
    title: 'Business Website Design',
    description:
      'Credible, well-structured company websites built to present your expertise clearly, strengthen brand trust, and guide visitors toward meaningful business enquiries.',
    deliverables: [
      'Sitemap and page hierarchy planning',
      'Core company, service, and contact page layouts',
      'Clear content structure and enquiry CTAs',
      'Visual alignment with your brand identity'
    ],
    icon: Globe
  },
  {
    id: 'ui-ux-design',
    number: '02',
    title: 'UI/UX Design',
    description:
      'Thoughtful interface and user-experience design focused on visual clarity, balanced spacing, readable typography, and intuitive navigation across every screen size.',
    deliverables: [
      'User flow and wireframe architecture',
      'Reusable component and layout systems',
      'Accessible contrast and hierarchy standards',
      'Interactive prototype review where scoped'
    ],
    icon: Palette
  },
  {
    id: 'responsive-development',
    number: '03',
    title: 'Responsive Website Development',
    description:
      'Clean, maintainable front-end engineering ensuring your website adapts smoothly across mobile phones, tablets, laptops, and large desktop displays.',
    deliverables: [
      'Modern semantic HTML, CSS, and TypeScript builds',
      'Mobile-first responsive grids and touch targets',
      'Cross-browser layout and interaction testing',
      'Performance-conscious asset loading'
    ],
    icon: MonitorSmartphone
  },
  {
    id: 'ecommerce-development',
    number: '04',
    title: 'E-commerce Website Development',
    description:
      'Structured online storefronts built around clear product discovery, straightforward cart and checkout flows, and mobile shopping usability.',
    deliverables: [
      'Catalogue, category, and product page structure',
      'Shopping cart and checkout flow implementation',
      'Payment gateway integration where scoped',
      'Order confirmation and basic store setup'
    ],
    icon: ShoppingBag
  },
  {
    id: 'custom-web-applications',
    number: '05',
    title: 'Custom Website & Web Application Development',
    description:
      'Tailored platforms for businesses needing more than informational pages—such as client portals, internal dashboards, LMS interfaces, or custom enquiry workflows.',
    deliverables: [
      'Scope definition and architecture planning',
      'Frontend, backend, API, and database integration',
      'Role-based access where required by scope',
      'Testing, documentation, and handover'
    ],
    icon: Code2
  },
  {
    id: 'landing-page-development',
    number: '06',
    title: 'Landing Page Design & Development',
    description:
      'Focused standalone pages created for specific services, locations, or campaigns—built to keep visitor attention on one clear message and conversion action.',
    deliverables: [
      'Single-objective layout and messaging hierarchy',
      'Fast-loading mobile-ready build',
      'Validated enquiry form or booking handoff',
      'Conversion event tracking where configured'
    ],
    icon: LayoutTemplate
  },
  {
    id: 'website-redesign',
    number: '07',
    title: 'Website Redesign & Optimisation',
    description:
      'Structured upgrades for existing websites held back by outdated visuals, confusing navigation, weak mobile usability, or poor technical foundations.',
    deliverables: [
      'Audit of existing content, structure, and friction points',
      'Refreshed visual design and responsive layout',
      'URL mapping and redirect planning where needed',
      'Metadata, heading, and performance cleanup'
    ],
    icon: RefreshCw
  }
];

export const WEB_INDUSTRIES: WebIndustryCategory[] = [
  {
    id: 'healthcare',
    name: 'Healthcare Organisations',
    description:
      'Trust-centered websites for hospitals, specialty clinics, and medical practices requiring clear service explanations, doctor profiles, accessible navigation, and respectful enquiry flows.',
    focus: 'Clinical credibility · Clear treatment pages · Mobile appointment intake',
    icon: HeartPulse,
    route: 'healthcare',
    ctaLabel: 'Explore Healthcare Page'
  },
  {
    id: 'corporate-professional',
    name: 'Corporate & Professional Businesses',
    description:
      'Authority-driven websites for advisory firms, B2B organizations, and service companies focused on positioning clarity, stakeholder trust, and structured enquiry capture.',
    focus: 'Brand authority · Clear service taxonomy · Executive enquiry paths',
    icon: Briefcase
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Businesses',
    description:
      'Product-focused storefronts built around effortless browsing, legible pricing and specifications, responsive galleries, and streamlined checkout workflows.',
    focus: 'Catalogue clarity · Mobile checkout UX · Payment & shipping integration',
    icon: ShoppingBag
  },
  {
    id: 'technology-startups',
    name: 'Technology & Startups',
    description:
      'Structured product websites and custom web interfaces designed to explain complex solutions simply, support demo requests, and evolve alongside growing teams.',
    focus: 'Value proposition clarity · Scalable UI components · Demo & signup flows',
    icon: Rocket
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Property',
    description:
      'Project showcase websites and location-focused landing pages tailored for developers and agencies needing crisp imagery, clear specifications, and site-visit enquiries.',
    focus: 'Project showcases · Location pages · Qualified enquiry forms',
    icon: Building2
  },
  {
    id: 'education-institutions',
    name: 'Education & Institutions',
    description:
      'Informative, easily navigable platforms for schools, colleges, coaching institutes, and training organizations serving students, parents, and admission teams.',
    focus: 'Programme hierarchy · Admission enquiry paths · Accessible readability',
    icon: GraduationCap
  }
];

export const WEB_DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Business-First Planning',
    description:
      'Every project begins with your commercial goals, audience questions, and practical requirements—never by forcing your brand into a generic template.'
  },
  {
    number: '02',
    title: 'Purposeful Design',
    description:
      'Visual decisions support readability, hierarchy, and trust so your website communicates professionalism without unnecessary decoration.'
  },
  {
    number: '03',
    title: 'Clear Communication',
    description:
      'Structured copy layout, direct headings, and straightforward service explanations help visitors understand your value quickly.'
  },
  {
    number: '04',
    title: 'Responsive Development',
    description:
      'Layouts, typography, navigation, and forms are engineered and checked across desktop, tablet, and mobile viewports.'
  },
  {
    number: '05',
    title: 'SEO-Conscious Foundations',
    description:
      'Clean URLs, semantic headings, metadata, canonical tags, sitemaps, and structured data are built into the foundation from the start.'
  },
  {
    number: '06',
    title: 'Conversion-Focused Experience',
    description:
      'Thoughtful call-to-action placement, friction-free enquiry forms, and direct contact paths make taking the next step feel natural.'
  }
];

export const WEB_PROCESS_STEPS: WebProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Requirement Analysis',
    description:
      'We discuss your business objectives, target audience, existing website (if any), required pages, integrations, and project priorities.'
  },
  {
    number: '02',
    title: 'Website Strategy & Architecture',
    description:
      'We define the sitemap, URL structure, content outline, key user journeys, and technical scope before design begins.'
  },
  {
    number: '03',
    title: 'UI/UX & Visual Design',
    description:
      'We craft cohesive layouts, typography, card systems, and responsive screen structures aligned with your brand identity.'
  },
  {
    number: '04',
    title: 'Website Development',
    description:
      'We build the frontend, interactive features, forms, and any scoped backend, CMS, API, or database integrations cleanly.'
  },
  {
    number: '05',
    title: 'Content & SEO Foundations',
    description:
      'We implement page titles, meta descriptions, semantic headings, alt text, canonical URLs, sitemap rules, and relevant structured data.'
  },
  {
    number: '06',
    title: 'Testing & Quality Assurance',
    description:
      'We check responsive layouts, navigation, form validation, links, accessibility basics, browser behavior, and production builds.'
  },
  {
    number: '07',
    title: 'Deployment & Handover',
    description:
      'We support launch setup, verify key live routes and tracking tags, and provide clear handover guidance for your team.'
  }
];

export const TECH_CAPABILITIES: WebTechCapability[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Responsive, component-driven interfaces crafted for clean code structure, smooth interactions, and accessible readability.',
    examples: 'React, TypeScript, Vite, Tailwind CSS, semantic HTML5',
    icon: FileCode2
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Server-side application routes and business logic built only where projects require dynamic workflows, notifications, or protected operations.',
    examples: 'Node.js, Express, REST API endpoints',
    icon: Server
  },
  {
    id: 'cms',
    title: 'CMS Integration',
    description:
      'Structured content workflows enabling your team to update approved pages, articles, or listings when ongoing publishing is part of the scope.',
    examples: 'Headless CMS or custom admin-managed content where scoped',
    icon: Layers
  },
  {
    id: 'database',
    title: 'Database Integration',
    description:
      'Reliable cloud data storage for lead management, client portals, booking records, and custom web applications.',
    examples: 'PostgreSQL / Supabase with structured schemas and RPC gateways',
    icon: Database
  },
  {
    id: 'api',
    title: 'API Integration',
    description:
      'Connecting websites to approved CRM pipelines, email notification handlers, WhatsApp routing, or external business tools.',
    examples: 'REST APIs, webhooks, CRM & messaging handoffs',
    icon: Compass
  },
  {
    id: 'payment',
    title: 'Payment Integration',
    description:
      'Checkout and payment gateway integration implemented for e-commerce stores, booking platforms, or paid program enrollments when required.',
    examples: 'Approved third-party payment gateways with server verification',
    icon: CreditCard
  },
  {
    id: 'analytics',
    title: 'Analytics Integration',
    description:
      'Privacy-conscious measurement setup connecting key pages, CTA clicks, and confirmed form submissions to your analytics accounts.',
    examples: 'Google Tag Manager, GA4, Meta Pixel, Search Console readiness',
    icon: LineChart
  },
  {
    id: 'security',
    title: 'Security Considerations',
    description:
      'Sensible web security practices applied during build and configuration—including input validation, safe link attributes, and environment-separated secrets.',
    examples: 'HTTPS readiness, RLS/server-side checks, security headers, safe DOM bindings',
    icon: Lock
  }
];

export const SEO_FOUNDATION_ITEMS = [
  'Logical website structure and URL hierarchy',
  'Search-friendly page titles and meta descriptions',
  'Descriptive heading hierarchy (single H1, structured H2/H3)',
  'Mobile-responsive implementation across devices',
  'Image optimisation and descriptive alt text',
  'Crawlable internal linking between relevant pages',
  'XML sitemap and robots.txt configuration',
  'Canonical URLs and indexation controls',
  'Relevant JSON-LD structured data',
  'Core Web Vitals and performance considerations',
  'Google Search Console and analytics integration where included'
];

export const LOCAL_SEO_ITEMS = [
  'Location-relevant service information written naturally for real visitors',
  'Accurate business name, phone number, email, and service-area details',
  'Dedicated local landing pages where genuinely appropriate for your market',
  'Google Business Profile supporting considerations (matching site links & service scope)',
  'Consistent business information across website pages, footer, and structured data'
];

/**
 * Verified live MK Digitalverse platforms only.
 * Zero fabricated client names, testimonials, metrics, or unverified URLs.
 */
export const VERIFIED_PORTFOLIO_ITEMS: WebPortfolioItem[] = [
  {
    id: 'mk-multi-industry',
    name: 'MK Digitalverse Multi-Industry Platform',
    industry: 'Digital Growth & Professional Services',
    typeLabel: 'MK Digitalverse-Owned Platform · Live Demo',
    requirements:
      'Internal brand platform built to position MK Digitalverse as a multi-industry Digital Growth Partner with clean navigation, 7 core service definitions, 15 industry overviews, and structured enquiry capture.',
    servicesDelivered: [
      'Website Architecture & UI/UX',
      'Responsive React & TypeScript Build',
      'Technical SEO, Sitemap & Structured Data',
      'Contact Form & Analytics Integration'
    ],
    highlights: [
      'Consistent warm ivory, deep navy, and brushed brass design system',
      'Canonical multi-route architecture with case-insensitive routing and 404 handling',
      'Integrated /contact#contact-form enquiry flow connected to lead intake'
    ],
    image: multiHeroImg,
    imageAlt: 'Sunlit executive strategy boardroom representing the MK Digitalverse-owned multi-industry website demonstration',
    liveRoute: 'home',
    liveUrlLabel: 'Inspect Live Platform'
  },
  {
    id: 'mk-healthcare-vertical',
    name: 'Healthcare Growth System™ Vertical Platform',
    industry: 'Healthcare Organisations',
    typeLabel: 'MK Digitalverse-Owned Vertical · Work Demonstration',
    requirements:
      'Dedicated in-house vertical demonstration built for hospitals, specialty clinics, IVF institutes, dental chains, and diagnostic networks under a preserved canonical URL.',
    servicesDelivered: [
      'Industry-Specific UX & Content Architecture',
      'Interactive Readiness & ROI Tools',
      'Dedicated Lead Qualification Modal',
      'Vertical SEO & Breadcrumb Schema'
    ],
    highlights: [
      'Accessible at /Industries/Healthcare without altering existing vertical functionality',
      'Section-level anchor navigation tailored to healthcare decision-makers',
      'Dedicated healthcare WhatsApp enquiry context preserved alongside main site'
    ],
    image: healthcareFlagshipImg,
    imageAlt: 'Calm modern healthcare reception representing the MK Digitalverse-owned Healthcare Growth System vertical demonstration',
    liveRoute: 'healthcare',
    liveUrlLabel: 'Inspect /Industries/Healthcare'
  },
  {
    id: 'mk-internal-crm',
    name: 'Integrated Enquiry, CRM & Admin Workspace',
    industry: 'Business Operations & Lead Management',
    typeLabel: 'Internal Platform · Private System',
    requirements:
      'Owned internal web application connecting public website enquiries directly into a structured pipeline covering lead attribution, follow-up tracking, clients, contracts, and billing workflows.',
    servicesDelivered: [
      'Custom Web Application UI',
      'Form Validation & Supabase RPC Integration',
      'Role-Based Admin Interface',
      'Attribution & Notification Pipeline'
    ],
    highlights: [
      'Selected internal demonstration of end-to-end website-to-operations engineering',
      'Separates public marketing routes from protected internal management views',
      'Not a third-party client build — private walkthrough available on discovery call'
    ],
    image: servicesHeroImg,
    imageAlt: 'Architectural design studio desk representing the MK Digitalverse internal CRM and admin web application',
    isInternalSystem: true
  }
];

export const WHY_CHOOSE_WEB_ITEMS = [
  {
    number: '01',
    title: 'Strategic Planning Before Execution',
    description:
      'We define goals, page hierarchy, and user paths up front so development stays focused on what actually matters for your business.'
  },
  {
    number: '02',
    title: 'Design Aligned With Business Identity',
    description:
      'Your website should look unmistakably like your brand—refined, credible, and appropriate for the clients you want to attract.'
  },
  {
    number: '03',
    title: 'Development Based on Project Requirements',
    description:
      'We select technologies and integrations that fit your actual scope rather than over-engineering simple sites or under-building complex ones.'
  },
  {
    number: '04',
    title: 'SEO-Conscious Technical Foundations',
    description:
      'Core search readiness, clean URLs, metadata, sitemaps, and structured data are treated as standard build hygiene—not an afterthought.'
  },
  {
    number: '05',
    title: 'Clear, Consultative Communication',
    description:
      'Honest scope boundaries, straightforward milestone updates, and direct answers about timelines, trade-offs, and ownership.'
  },
  {
    number: '06',
    title: 'Focus on Usability, Credibility & Objectives',
    description:
      'Every layout choice aims to make evaluating your business easier, answering key questions faster, and supporting real enquiries.'
  }
];

export const INVESTMENT_FACTORS = [
  'Number of pages and content depth',
  'UI/UX and custom visual design complexity',
  'Functional features and interactive workflows',
  'Third-party API, CRM, or payment integrations',
  'Copywriting, photography, and content preparation',
  'E-commerce, CMS, or database architecture needs',
  'Technical and local SEO scope',
  'Ongoing maintenance, updates, and support'
];

export const ENGAGEMENT_TIERS: WebEngagementTier[] = [
  {
    number: '01',
    title: 'Business Website',
    suitability: 'Ideal for growing service businesses, clinics, and professional firms',
    description:
      'A clear, responsive multi-page website built to establish credibility, present core services effectively, and capture enquiries smoothly.',
    typicalScope: [
      'Structured sitemap and responsive UI design',
      'Core company, service, and contact pages',
      'Basic on-page & technical SEO foundations',
      'Enquiry form and essential analytics setup'
    ]
  },
  {
    number: '02',
    title: 'Advanced Website',
    suitability: 'Ideal for multi-service brands, expanding teams, and redesign projects',
    description:
      'A deeper digital platform incorporating tailored service pages, dedicated landing pages, CMS workflows, or structured third-party integrations.',
    typicalScope: [
      'Custom page templates and deeper content hierarchy',
      'Targeted service, location, or campaign pages',
      'CMS, CRM, or messaging integration where scoped',
      'Enhanced structured data and launch QA'
    ]
  },
  {
    number: '03',
    title: 'Custom Web Solutions',
    suitability: 'Ideal for e-commerce, portals, LMS, or bespoke web applications',
    description:
      'Custom-engineered web platforms tailored to specific operational workflows, product catalogues, customer accounts, or database-driven features.',
    typicalScope: [
      'Discovery workshop and technical specification',
      'Frontend, backend, API, and database build',
      'Payment, auth, or role-based access where required',
      'Testing, deployment support, and team handover'
    ]
  }
];

export const WEB_DESIGN_FAQS: WebFaqItem[] = [
  {
    category: 'Scope',
    question: 'What does website design and development include?',
    answer:
      'Depending on your scope, it typically covers requirement discovery, sitemap and UX planning, responsive visual design, frontend and any needed backend development, technical SEO essentials, form and analytics setup, testing, and launch support. Exact deliverables are agreed clearly in your project proposal before work starts.'
  },
  {
    category: 'Investment',
    question: 'How much does website design and development cost in India?',
    answer:
      'Investment depends on page count, design customization, content readiness, integrations, e-commerce or database requirements, and ongoing support. A focused business website requires less investment than an advanced multi-section platform or custom web application. We share a transparent proposal after understanding your exact requirements.'
  },
  {
    category: 'Timelines',
    question: 'How long does it take to develop a website?',
    answer:
      'Timelines vary based on scope, feedback turnaround, and how quickly final content and assets are ready. Focused business websites launch faster than custom e-commerce stores or web applications. We outline realistic milestones during discovery so both teams share clear expectations.'
  },
  {
    category: 'Responsiveness',
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Every website we build is planned and tested with responsive layouts across mobile phones, tablets, laptops, and desktop monitors—ensuring readable typography, comfortable touch targets, and smooth navigation.'
  },
  {
    category: 'SEO',
    question: 'Will my website be SEO-friendly?',
    answer:
      'Yes, we build SEO-conscious technical foundations including logical URL hierarchy, unique titles and meta descriptions, semantic headings, alt text, internal linking, canonical tags, XML sitemap, robots.txt, and relevant structured data. However, no honest agency can guarantee specific search rankings or traffic levels, as those also depend on content, competition, and ongoing effort.'
  },
  {
    category: 'Redesign',
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. We review your current website to identify usability friction, outdated visuals, mobile issues, and structural gaps—then plan an upgraded design and development approach with careful URL mapping where existing pages already carry search value.'
  },
  {
    category: 'E-commerce',
    question: 'Do you develop e-commerce websites?',
    answer:
      'Yes. We design and develop responsive e-commerce storefronts structured around clear product presentation, smooth mobile browsing, cart and checkout usability, and scoped payment or operational integrations.'
  },
  {
    category: 'Integrations',
    question: 'Can you integrate payment gateways and third-party tools?',
    answer:
      'Yes, where included in your project scope. We can integrate approved payment gateways, CRM pipelines, email notifications, WhatsApp links or routing, analytics platforms, and REST APIs suited to your technical environment.'
  },
  {
    category: 'Support',
    question: 'Do you provide website maintenance and support?',
    answer:
      'Ongoing maintenance, content updates, technical checks, and incremental improvements can be arranged as an optional support scope after launch, tailored to how frequently your website changes.'
  },
  {
    category: 'Local Services',
    question: 'Do you provide website design services in Lucknow?',
    answer:
      'Yes. MK Digitalverse provides website design and development services for businesses in Lucknow as well as clients across India and globally, collaborating smoothly over discovery calls, WhatsApp, and structured review checkpoints.'
  },
  {
    category: 'Healthcare',
    question: 'Can you develop custom websites for healthcare organisations?',
    answer:
      'Yes. We maintain a dedicated healthcare vertical at /Industries/Healthcare tailored for hospitals, specialty clinics, IVF centers, dental networks, and diagnostic providers—focusing on patient trust, clear specialty pages, and straightforward enquiry flows.'
  },
  {
    category: 'Getting Started',
    question: 'How do I get started with MK Digitalverse?',
    answer:
      'Submit your requirements through our contact form at /contact#contact-form or message us on WhatsApp. We will review your current website or project goals, hold a focused discovery conversation, and outline sensible next steps with no obligation.'
  }
];

export const RELATED_INSIGHT_LINKS: Array<{
  title: string;
  category: string;
  description: string;
  route: AppRoute;
  anchor?: string;
  ctaLabel: string;
}> = [
  {
    title: 'All Digital Growth Services',
    category: 'Services Overview',
    description:
      'See how website design and development connects with strategy, performance marketing, funnels, AI automation, branding, and SaaS.',
    route: 'services',
    ctaLabel: 'Open Services Page'
  },
  {
    title: 'Blogs & Strategic Insights',
    category: 'Editorial Library',
    description:
      'Browse planned editorial briefings across digital growth strategy, websites, SEO, online sales funnels, and automation.',
    route: 'blogs',
    ctaLabel: 'Explore Insights'
  },
  {
    title: 'About MK Digitalverse',
    category: 'Our Philosophy',
    description:
      'Learn about founder Digital Muid and why we treat websites as connected business growth assets rather than isolated design tasks.',
    route: 'about',
    ctaLabel: 'About Our Team'
  }
];

export const SUPPORTING_SEO_NOTES = {
  checkIcon: CheckCircle2,
  searchIcon: Search,
  targetIcon: Target,
  shieldIcon: ShieldCheck
};
