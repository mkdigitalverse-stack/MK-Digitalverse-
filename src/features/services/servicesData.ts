import { MULTI_SERVICES, type MultiServiceItem } from '../home/multiIndustryData';

export interface ServiceDetailExtension {
  displayOrder: number;
  whatItIs: string;
  suitableFor: string[];
  challengesAddressed: string[];
  deliverables: string[];
  growthContribution: string;
  clientCollaboration: string[];
  whenToWait: string;
}

export interface FullServiceDetail extends MultiServiceItem {
  detail: ServiceDetailExtension;
}

export interface ServicesFaqItem {
  category: string;
  question: string;
  answer: string;
}

export const SERVICE_CATEGORY_ORDER: string[] = [
  'performance-marketing',
  'strategy',
  'web-development',
  'ai-automation',
  'sales-funnels',
  'personal-branding',
  'saas-solutions'
];

const SERVICE_DETAIL_EXTENSIONS: Record<string, ServiceDetailExtension> = {
  'performance-marketing': {
    displayOrder: 1,
    whatItIs:
      'Structured planning, setup, management, and measurement of paid acquisition campaigns across search, local maps, and social platforms—built around enquiry relevance rather than raw impressions.',
    suitableFor: [
      'Businesses with a clear offer, service area, and working enquiry page',
      'Teams ready to respond quickly to inbound calls, WhatsApp messages, or forms',
      'Organizations seeking measurable visibility alongside organic channels'
    ],
    challengesAddressed: [
      'Ad spend going toward broad or irrelevant clicks with poor enquiry fit',
      'Inconsistent enquiry flow from month to month',
      'Limited tracking between campaign clicks and actual qualified conversations'
    ],
    deliverables: [
      'Channel and audience targeting plan aligned to service priorities',
      'Search, local, and paid social campaign architecture and setup',
      'Ad copy and creative briefing aligned with landing page messaging',
      'Conversion event setup and campaign reporting reviews',
      'Ongoing budget pacing, search term pruning, and iterative testing'
    ],
    growthContribution:
      'Helps bring active, intent-aligned prospects into your sales or booking pipeline more consistently—while giving leadership clearer visibility into what drives qualified enquiries. Specific lead volumes, costs, or returns are never guaranteed and depend on market demand, offer competitiveness, and follow-up execution.',
    clientCollaboration: [
      'Access to relevant ad accounts, analytics, and website tracking',
      'Clear monthly media budget, target locations, and priority services',
      'Regular feedback on lead quality from your sales or front-desk team'
    ],
    whenToWait:
      'If your offer is still unclear, your website does not clearly explain next steps, or your team cannot follow up promptly on incoming enquiries, strengthening strategy and landing pages first is usually wiser.'
  },
  strategy: {
    displayOrder: 2,
    whatItIs:
      'A practical diagnostic and planning engagement that aligns your business objectives, target audience, brand positioning, digital channels, and technology priorities into one structured roadmap.',
    suitableFor: [
      'Founders and leadership teams planning a new growth phase or digital rebuild',
      'Businesses investing across multiple channels without cohesive direction',
      'Organizations unsure which capability—website, ads, funnel, or automation—should come first'
    ],
    challengesAddressed: [
      'Scattered marketing activities that consume budget without clear linkage',
      'Unclear differentiation in crowded local or online markets',
      'Misalignment between what marketing promises and what sales teams handle'
    ],
    deliverables: [
      'Current-state audit of website, messaging, channels, and enquiry handling',
      'Audience segments, buyer questions, and positioning clarity document',
      'Channel and capability prioritization matrix',
      'Phased execution roadmap with practical milestones and review points',
      'Measurement framework defining meaningful enquiry and pipeline metrics'
    ],
    growthContribution:
      'Reduces guesswork and wasted effort by clarifying where focus belongs before execution budgets are committed. Strategy guides better decisions; outcomes depend on consistent implementation.',
    clientCollaboration: [
      'Participation in discovery workshops with key decision-makers',
      'Honest view of historical enquiries, sales bottlenecks, and capacity',
      'Clarity on target customer segments, margins, and realistic timelines'
    ],
    whenToWait:
      'Rarely needs to wait—strategy is often the safest first step for businesses considering multiple investments at once.'
  },
  'web-development': {
    displayOrder: 3,
    whatItIs:
      'Custom planning, UX design, responsive development, and technical setup of business websites, landing pages, and web platforms engineered for clarity, speed, trust, and clear enquiry paths.',
    suitableFor: [
      'Businesses outgrowing slow, dated, or template-heavy websites',
      'Service providers, institutions, and brands needing stronger credibility online',
      'Teams preparing to run paid campaigns or expand into new locations or services'
    ],
    challengesAddressed: [
      'Visitors leaving without understanding what you offer or how to take the next step',
      'Poor mobile usability, slow loading speeds, or awkward inquiry forms',
      'Weak search structure and disconnected analytics or lead capture tools'
    ],
    deliverables: [
      'Information architecture, page hierarchy, and conversion-focused wireframes',
      'Responsive UI design aligned with your visual identity and readability standards',
      'Modern front-end and/or full-stack web development with clean code',
      'Technical SEO essentials (meta tags, canonicals, sitemap, structured data)',
      'Analytics, form routing, accessibility basics, and pre-launch testing'
    ],
    growthContribution:
      'Gives prospects a credible, effortless place to evaluate your business and submit an enquiry—supporting stronger results from organic search, referrals, social profiles, and paid campaigns alike.',
    clientCollaboration: [
      'Verified business details, service descriptions, and brand assets',
      'Authentic photos, team details, and approved proof where available',
      'Timely review feedback during wireframe, design, and staging rounds'
    ],
    whenToWait:
      'A full website redesign may not be necessary if your current site already loads cleanly, communicates clearly on mobile, and only needs a focused campaign landing page or tracking fix.'
  },
  'ai-automation': {
    displayOrder: 4,
    whatItIs:
      'Practical workflow automation and AI-assisted systems that capture incoming enquiries, trigger timely responses, organize lead information in your CRM, and reduce repetitive manual administration.',
    suitableFor: [
      'Businesses handling recurring enquiry volume across forms, WhatsApp, or email',
      'Teams losing leads due to delayed responses outside working hours',
      'Operations leaders wanting cleaner handoffs between marketing and sales'
    ],
    challengesAddressed: [
      'Enquiries sitting unanswered in inboxes or scattered spreadsheets',
      'Inconsistent follow-up across staff members and shifts',
      'Manual copy-pasting between website forms, messaging tools, and CRM records'
    ],
    deliverables: [
      'Enquiry workflow mapping from first touchpoint to team handoff',
      'Automated form-to-CRM capture, tagging, and notification pipelines',
      'AI-assisted inquiry sorting, FAQ handling, or draft response workflows where suitable',
      'WhatsApp, SMS, and email confirmation or follow-up sequences',
      'Documentation and staff walkthrough so your team stays in control'
    ],
    growthContribution:
      'Helps teams respond faster and more consistently without adding manual overhead—supporting better customer experience and cleaner visibility across open enquiries. AI complements human staff rather than replacing judgement on sensitive conversations.',
    clientCollaboration: [
      'Current SOPs, common customer questions, and escalation rules',
      'Access to approved CRM, messaging, and email accounts/APIs',
      'Review and approval of automated message tone and data-handling rules'
    ],
    whenToWait:
      'If you currently receive very few enquiries or have not yet clarified your basic manual sales steps, document a simple human workflow first before automating it.'
  },
  'sales-funnels': {
    displayOrder: 5,
    whatItIs:
      'End-to-end design and implementation of focused conversion pathways—connecting traffic sources, dedicated landing pages, qualification steps, booking calendars, and follow-up sequences around one specific offer.',
    suitableFor: [
      'Coaches, consultants, clinics, educators, and B2B teams offering consultation calls',
      'Real estate, interior, event, or high-consideration businesses needing pre-qualification',
      'Campaign launches where a general homepage would dilute visitor focus'
    ],
    challengesAddressed: [
      'Sending paid or social traffic to cluttered general pages with no single action',
      'High volume of unqualified enquiries consuming sales team hours',
      'Prospects dropping off after expressing initial interest due to lack of follow-up'
    ],
    deliverables: [
      'Funnel blueprint mapping each stage from initial attention to booking or enquiry',
      'Dedicated landing page structure, copy direction, and visual build',
      'Multi-step qualification form or consultation booking integration',
      'Confirmation pages, reminder emails, and structured follow-up sequences',
      'Stage-by-stage tracking to review drop-off points over time'
    ],
    growthContribution:
      'Brings structure and focus to how interested visitors become qualified conversations—making it easier to inspect where prospects hesitate and refine each step methodically.',
    clientCollaboration: [
      'Clear definition of the offer, pricing context, and ideal prospect criteria',
      'Availability and rules for consultation calendars or sales follow-up',
      'Feedback on the quality and readiness of incoming funnel enquiries'
    ],
    whenToWait:
      'Funnels work best around one well-defined offer. If your core service packaging or delivery capacity is still changing week to week, stabilize the offer first.'
  },
  'personal-branding': {
    displayOrder: 6,
    whatItIs:
      'Strategic positioning and digital presence systems for founders, doctors, consultants, coaches, and business leaders who want their expertise represented clearly and credibly online.',
    suitableFor: [
      'Founders and executives whose reputation directly influences buying decisions',
      'Doctors, advisors, coaches, and educators building trust before discovery calls',
      'Leaders looking to present a consistent message across LinkedIn, web, and media'
    ],
    challengesAddressed: [
      'Strong real-world expertise that is invisible or outdated online',
      'Inconsistent bios, visual tone, or messaging across social platforms and websites',
      'Over-reliance on cold outreach because prospects cannot quickly verify credibility'
    ],
    deliverables: [
      'Executive positioning narrative, voice guidelines, and key messaging pillars',
      'Profile optimization guidance across priority platforms (such as LinkedIn)',
      'Structured content themes and editorial calendar framework',
      'Authority bio, speaking/media summary, and website leadership section assets',
      'Sustainable publishing workflow aligned with leadership bandwidth'
    ],
    growthContribution:
      'Helps build familiarity and confidence before a formal sales conversation begins—supporting warmer enquiries, clearer differentiation, and stronger referral readiness.',
    clientCollaboration: [
      'Founder interviews or voice notes to keep content genuinely authentic',
      'Approval on real perspectives, stories, and boundaries of public sharing',
      'Consistent input so authority content reflects your real thinking—never generic filler'
    ],
    whenToWait:
      'Personal branding compounds over time; if a business needs immediate operational fixes to handle existing enquiries, address those foundations in parallel or first.'
  },
  'saas-solutions': {
    displayOrder: 7,
    whatItIs:
      'Architecture, design, and development of custom web applications, client portals, LMS platforms, booking systems, internal CRM workflows, and software products tailored to repeatable business processes.',
    suitableFor: [
      'Growing businesses outgrowing spreadsheets and disconnected off-the-shelf tools',
      'Training, coaching, and education teams needing owned LMS or cohort portals',
      'Founders and operators building specialized digital products or client platforms'
    ],
    challengesAddressed: [
      'Fragile manual processes spread across sheets, emails, and chat apps',
      'Recurring software limitations that prevent tailored customer workflows',
      'Lack of centralized visibility across leads, clients, billing, or delivery tasks'
    ],
    deliverables: [
      'Product scoping, workflow mapping, and technical architecture blueprint',
      'Role-based UI/UX design for admin, team, and client-facing views',
      'Scalable web application, API, database, and authentication implementation',
      'Security-minded access control, validation, and testing prior to rollout',
      'Deployment documentation, training walkthrough, and iteration planning'
    ],
    growthContribution:
      'Turns core business workflows into durable, owned digital infrastructure—helping teams coordinate cleanly, serve clients more reliably, and prepare for larger scale without constant manual workarounds.',
    clientCollaboration: [
      'Clear walkthrough of current operational workflows and edge cases',
      'Named internal point of contact for milestone reviews and testing',
      'Realistic prioritization of phase-one features versus later enhancements'
    ],
    whenToWait:
      'Custom software is a meaningful investment. If a reliable off-the-shelf tool solves 90% of your current workflow cleanly, using it first is often smarter than building from scratch.'
  }
};

export const ORDERED_FULL_SERVICES: FullServiceDetail[] = SERVICE_CATEGORY_ORDER.map((id, idx) => {
  const base = MULTI_SERVICES.find((s) => s.id === id);
  const detail = SERVICE_DETAIL_EXTENSIONS[id];
  if (!base || !detail) {
    throw new Error(`Missing service definition for ${id}`);
  }
  return {
    ...base,
    number: String(idx + 1).padStart(2, '0'),
    detail
  };
});

export const BUSINESS_CHALLENGES = [
  {
    number: '01',
    title: 'Disconnected Vendors & Tools',
    description:
      'Websites, ads, content, and CRMs are often built separately—creating messaging gaps, broken tracking, and wasted effort.'
  },
  {
    number: '02',
    title: 'Traffic Without Qualified Enquiries',
    description:
      'Getting visits or clicks matters little when landing pages do not build trust or guide prospects toward a clear next step.'
  },
  {
    number: '03',
    title: 'Slow, Inconsistent Lead Follow-Up',
    description:
      'Manual inbox checking and spreadsheet tracking leave genuine enquiries waiting longer than modern buyers expect.'
  },
  {
    number: '04',
    title: 'Unclear Priorities & ROI Visibility',
    description:
      'Without a roadmap and proper measurement, businesses struggle to decide which capability to invest in next.'
  }
];

export const INTEGRATED_SYSTEM_LAYERS = [
  {
    stage: '01 · Direction',
    title: 'Digital Growth Strategy',
    role: 'Clarifies positioning, target buyers, priorities, and measurable milestones before execution begins.'
  },
  {
    stage: '02 · Trust & Platform',
    title: 'Personal Branding & Websites',
    role: 'Gives decision-makers credible leadership authority and a fast, clear place to evaluate your business.'
  },
  {
    stage: '03 · Demand & Conversion',
    title: 'Performance Marketing & Funnels',
    role: 'Connects active intent directly to focused landing pages, qualification forms, and booking flows.'
  },
  {
    stage: '04 · Speed & Continuity',
    title: 'AI & Automation',
    role: 'Captures leads reliably, triggers timely responses, and routes enquiries cleanly to your team.'
  },
  {
    stage: '05 · Scale & Ownership',
    title: 'SaaS Products & Business Solutions',
    role: 'Replaces fragile manual operations with owned portals, LMS platforms, and custom internal systems.'
  }
];

export const SERVICES_FAQS: ServicesFaqItem[] = [
  {
    category: 'Selecting Services',
    question: 'Do we need all seven services to work with MK Digitalverse?',
    answer:
      'No. Not every service fits every business at the same time. During our discovery call, we look at your current stage, bottlenecks, and goals to recommend only the capabilities that make practical sense first.'
  },
  {
    category: 'Expectations',
    question: 'Do you guarantee specific leads, rankings, revenue, or conversion rates?',
    answer:
      'No. Honest growth partners do not guarantee outcomes controlled by markets, competition, pricing, offer readiness, and internal follow-up speed. What we do commit to is disciplined planning, clean execution, transparent tracking, and clear communication.'
  },
  {
    category: 'Collaboration',
    question: 'How much involvement is needed from our internal team?',
    answer:
      'Every service requires thoughtful collaboration—sharing accurate business context, approving messaging, granting necessary account access, and giving feedback on enquiry quality. We keep reviews structured so your team stays focused without unnecessary meetings.'
  },
  {
    category: 'Healthcare',
    question: 'Do you offer healthcare-specific digital growth services?',
    answer:
      'Yes. Our dedicated healthcare vertical—built for hospitals, specialty clinics, IVF centers, dental chains, and diagnostic networks—remains available at /Industries/Healthcare.'
  },
  {
    category: 'Starting Point',
    question: 'How do we decide whether to start with strategy, a website, ads, or automation?',
    answer:
      'If positioning or priorities are unclear, strategy comes first. If visitors arrive on a slow or confusing site, improving web and funnel clarity protects future ad spend. If enquiries already arrive but fall through the cracks, CRM and automation often provide immediate operational relief.'
  },
  {
    category: 'Custom Software',
    question: 'When should a business consider custom SaaS or portal development?',
    answer:
      'Custom software is most useful when repeatable operations have genuinely outgrown spreadsheets and standard tools. If an off-the-shelf platform handles your workflow well, we will tell you honestly.'
  }
];
