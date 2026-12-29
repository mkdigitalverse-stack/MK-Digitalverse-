import {
  MULTI_INDUSTRIES,
  MULTI_SERVICES,
  type MultiIndustryItem,
  type MultiServiceItem
} from '../home/multiIndustryData';

import healthcareImg from '../../assets/images/mk_healthcare_flagship_1798535886246.jpg';
import wellnessImg from '../../assets/images/mk_ind_wellness_1798537318569.jpg';
import mlmImg from '../../assets/images/mk_ind_mlm_1798537321546.jpg';
import realEstateImg from '../../assets/images/mk_ind_realestate_1798537320381.jpg';
import interiorImg from '../../assets/images/mk_ind_interior_1798537322371.jpg';
import constructionImg from '../../assets/images/mk_ind_construction_1798537336286.jpg';
import fashionImg from '../../assets/images/mk_ind_fashion_1798537336174.jpg';
import educationImg from '../../assets/images/mk_ind_education_1798537337987.jpg';
import coachingImg from '../../assets/images/mk_ind_coaching_1798537335478.jpg';
import lmsImg from '../../assets/images/mk_ind_lms_1798537338021.jpg';
import professionalImg from '../../assets/images/mk_ind_professional_1798537354434.jpg';
import ecommerceImg from '../../assets/images/mk_ind_ecommerce_1798537354086.jpg';
import eventsImg from '../../assets/images/mk_ind_events_1798537355103.jpg';
import hotelsImg from '../../assets/images/mk_ind_hotels_1798537354203.jpg';
import restaurantsImg from '../../assets/images/mk_ind_restaurants_1798537352787.jpg';

export interface IndustryDetailExtension {
  image: string;
  imageAlt: string;
  businessTypes: string[];
  challenges: string[];
  opportunities: string[];
  relevantServiceIds: string[];
  growthSupport: string;
}

export interface FullIndustryDetail extends MultiIndustryItem {
  number: string;
  detail: IndustryDetailExtension;
  relevantServices: MultiServiceItem[];
}

export interface IndustriesFaqItem {
  category: string;
  question: string;
  answer: string;
}

const SERVICES_BY_ID = new Map<string, MultiServiceItem>(
  MULTI_SERVICES.map((service) => [service.id, service])
);

const INDUSTRY_DETAIL_EXTENSIONS: Record<string, IndustryDetailExtension> = {
  healthcare: {
    image: healthcareImg,
    imageAlt: 'Modern architectural healthcare clinic atrium in warm stone and soft light',
    businessTypes: [
      'Hospitals and multi-specialty centers',
      'Dental, IVF, dermatology, and diagnostic clinics',
      'Independent practitioners and specialty medical groups'
    ],
    challenges: [
      'Patients comparing multiple providers online before calling or booking',
      'Disconnected ad campaigns sending inquiries to slow or unorganized front desks',
      'Maintaining clear, trustworthy, and compliant information across locations'
    ],
    opportunities: [
      'Structured local search and service-specific landing pages for patient clarity',
      'Faster enquiry triage and appointment follow-up workflows',
      'Dedicated vertical roadmap available on our existing Healthcare page'
    ],
    relevantServiceIds: ['strategy', 'performance-marketing', 'web-development', 'ai-automation'],
    growthSupport:
      'Helps healthcare organizations present clear clinical information and organize inbound patient enquiries without relying on disconnected marketing tasks. Visit /Industries/Healthcare to explore the full preserved healthcare page.'
  },
  wellness: {
    image: wellnessImg,
    imageAlt: 'Calm luxury wellness studio interior with limestone walls and shallow water basin',
    businessTypes: [
      'Holistic wellness studios, spas, and recovery centers',
      'Nutrition, fitness, yoga, and lifestyle clinics',
      'Preventive care and boutique self-care brands'
    ],
    challenges: [
      'High local competition relying heavily on social media reach alone',
      'First-time visitors hesitating when pricing, schedules, or booking steps feel unclear',
      'Drop-off between trial sessions and repeat memberships'
    ],
    opportunities: [
      'Calm, mobile-first booking journeys built around clear programs and expectations',
      'Local discovery campaigns reaching people actively searching nearby',
      'Automated appointment reminders and gentle retention follow-ups'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Connects local discovery, clear program presentation, and simple booking follow-up so wellness businesses can turn curiosity into repeat visits.'
  },
  'mlm-direct-selling': {
    image: mlmImg,
    imageAlt: 'Collaborative seminar table in a sunlit training room with navy notebooks',
    businessTypes: [
      'Direct selling organizations and distributor networks',
      'Independent team leaders building structured outreach',
      'Product-led community sales teams'
    ],
    challenges: [
      'Inconsistent messaging and presentation quality across team members',
      'Manual follow-ups over chat leaving prospects without clear information',
      'Over-reliance on personal circles instead of structured digital enquiry paths'
    ],
    opportunities: [
      'Compliant, transparent product and onboarding landing pages',
      'Personal brand positioning for leaders focused on trust and education',
      'Centralized CRM intake and automated onboarding sequences'
    ],
    relevantServiceIds: ['sales-funnels', 'personal-branding', 'ai-automation', 'saas-solutions'],
    growthSupport:
      'Replaces scattered manual messaging with clear digital onboarding assets, structured follow-up workflows, and consistent brand communication.'
  },
  'real-estate': {
    image: realEstateImg,
    imageAlt: 'Contemporary luxury residential villa with travertine stone facade at golden hour',
    businessTypes: [
      'Property developers and residential builders',
      'Real estate brokerages and channel partners',
      'Commercial leasing and plotted development firms'
    ],
    challenges: [
      'High volumes of unqualified enquiries that strain sales teams',
      'Generic project pages that fail to answer buyer questions on location and specs',
      'Delayed response times causing buyers to move on to competing projects'
    ],
    opportunities: [
      'Focused project microsites with clear floor-plan, location, and visit booking paths',
      'Geo-targeted paid acquisition paired with qualification questions',
      'Instant CRM routing and WhatsApp site-visit scheduling workflows'
    ],
    relevantServiceIds: ['performance-marketing', 'web-development', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Aligns property visibility with qualification forms and faster sales hand-off so teams spend more time speaking with serious site-visit prospects.'
  },
  'interior-design': {
    image: interiorImg,
    imageAlt: 'Curated modern living room featuring ivory sofa, walnut joinery, and navy accents',
    businessTypes: [
      'Residential and luxury interior design studios',
      'Commercial office and retail fit-out designers',
      'Turnkey styling and bespoke furniture practices'
    ],
    challenges: [
      'Beautiful work buried on slow sites or unorganized social feeds',
      'Enquiries arriving without realistic budget, timeline, or property context',
      'Difficulty standing out among look-alike local studio listings'
    ],
    opportunities: [
      'Fast editorial portfolio sites that frame design process and project scope clearly',
      'Guided consultation request flows that pre-qualify space and preferences',
      'Founder-led authority content explaining design decisions and material standards'
    ],
    relevantServiceIds: ['web-development', 'personal-branding', 'sales-funnels', 'performance-marketing'],
    growthSupport:
      'Turns visual work into a structured digital showroom that educates prospective homeowners and businesses before the first consultation.'
  },
  construction: {
    image: constructionImg,
    imageAlt: 'Modern concrete and steel commercial building during precision final construction',
    businessTypes: [
      'General contractors and civil construction firms',
      'Commercial, industrial, and turnkey builders',
      'Specialized engineering and structural service providers'
    ],
    challenges: [
      'Outdated web presence that understates project capability and safety standards',
      'Quote requests arriving via scattered calls and emails without documentation',
      'Reliance on word-of-mouth alone during slower bidding cycles'
    ],
    opportunities: [
      'Structured project archives highlighting scope, capabilities, and service regions',
      'Dedicated quote and RFP intake forms routed cleanly to estimators',
      'Local and B2B search visibility aligned to specific construction categories'
    ],
    relevantServiceIds: ['strategy', 'web-development', 'performance-marketing', 'ai-automation'],
    growthSupport:
      'Builds credible digital documentation and organized enquiry intake so developers, architects, and property owners can evaluate your firm with confidence.'
  },
  fashion: {
    image: fashionImg,
    imageAlt: 'Minimalist fashion boutique interior with ivory linen and navy wool garments',
    businessTypes: [
      'Direct-to-consumer apparel and boutique labels',
      'Ethnic, occasionwear, and bespoke tailoring houses',
      'Footwear, jewelry, and lifestyle accessory brands'
    ],
    challenges: [
      'Rising paid social costs when product pages lack clarity or mobile speed',
      'High browsing traffic that does not convert into completed orders or visits',
      'Limited repeat purchase engagement after a customer buys once'
    ],
    opportunities: [
      'Editorial, fast-loading storefront layouts designed for mobile discovery',
      'Coordinated campaign landing pages aligned with seasonal drops',
      'Automated cart-recovery, sizing enquiry, and post-purchase communication'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Helps fashion brands connect strong visual identity with practical mobile shopping paths and repeatable customer communication.'
  },
  education: {
    image: educationImg,
    imageAlt: 'Sunlit modern university library atrium with limestone arches and navy seating',
    businessTypes: [
      'Schools, colleges, and higher education institutions',
      'Test-prep academies and skill institutes',
      'Vocational and campus-based training organizations'
    ],
    challenges: [
      'Peak-season enquiry spikes overwhelming admissions counselors',
      'Parents and students struggling to find clear curriculum, fee, and process info',
      'Fragmented tracking between online campaigns and completed campus visits'
    ],
    opportunities: [
      'Clear admissions websites organized by program, eligibility, and next steps',
      'Campus-visit and counseling enquiry funnels with automated acknowledgments',
      'Structured counselor CRM pipelines keeping follow-ups consistent'
    ],
    relevantServiceIds: ['strategy', 'web-development', 'performance-marketing', 'ai-automation'],
    growthSupport:
      'Supports smoother admissions cycles by making program information effortless to navigate and helping admissions teams respond promptly.'
  },
  'coaching-consulting': {
    image: coachingImg,
    imageAlt: 'Refined private executive advisory office with leather armchairs and navy paneling',
    businessTypes: [
      'Executive, business, and leadership coaches',
      'Management, HR, and niche independent consultants',
      'Advisory practices built around high-trust client relationships'
    ],
    challenges: [
      'Website copy sounding generic rather than clarifying who the advisor helps',
      'Inconsistent enquiry pipeline dependent on sporadic referrals',
      'Time lost on unstructured discovery calls with mismatched prospects'
    ],
    opportunities: [
      'Authority-focused personal branding and LinkedIn positioning frameworks',
      'Clear call-booking funnels with light pre-call context questions',
      'Consistent thought-leadership publishing and email nurture sequences'
    ],
    relevantServiceIds: ['personal-branding', 'strategy', 'sales-funnels', 'web-development'],
    growthSupport:
      'Translates expertise into a clear digital presence that helps prospective clients understand your thinking before scheduling a conversation.'
  },
  'lms-training': {
    image: lmsImg,
    imageAlt: 'Bright modern digital learning studio desk with sleek laptop and notebook',
    businessTypes: [
      'Online course creators and cohort-based academies',
      'Corporate training and certification providers',
      'EdTech platforms managing recurring learner enrollments'
    ],
    challenges: [
      'Friction across course discovery, payment, login, and learner onboarding',
      'High drop-off between free content interest and paid cohort enrollment',
      'Manual spreadsheet tracking for student progress and batch reminders'
    ],
    opportunities: [
      'Custom LMS platforms, member portals, and streamlined onboarding flows',
      'Structured webinar, workshop, and enrollment funnels',
      'Automated learner reminders, cohort notifications, and renewal prompts'
    ],
    relevantServiceIds: ['saas-solutions', 'sales-funnels', 'web-development', 'ai-automation'],
    growthSupport:
      'Connects enrollment marketing directly with dependable learning software and automated onboarding so training teams can focus on teaching.'
  },
  'professional-services': {
    image: professionalImg,
    imageAlt: 'Distinguished law and advisory boardroom with travertine table and navy chairs',
    businessTypes: [
      'Accounting, audit, tax, and CA advisory firms',
      'Legal practices, corporate consultancies, and compliance firms',
      'B2B technical, IT, and specialist service agencies'
    ],
    challenges: [
      'Decision-makers vetting credibility quietly across search and LinkedIn before reaching out',
      'Websites crowded with jargon rather than practical client-problem framing',
      'Slow manual routing of multi-department corporate enquiries'
    ],
    opportunities: [
      'Measured, trust-first websites organized around services and business contexts',
      'Executive thought leadership supporting partner and firm credibility',
      'Structured B2B enquiry routing and follow-up documentation'
    ],
    relevantServiceIds: ['strategy', 'web-development', 'personal-branding', 'ai-automation'],
    growthSupport:
      'Reinforces firm credibility online and ensures serious corporate enquiries reach the right partner cleanly and promptly.'
  },
  ecommerce: {
    image: ecommerceImg,
    imageAlt: 'Minimalist cream and navy product packaging boxes on a warm travertine counter',
    businessTypes: [
      'Direct-to-consumer product brands',
      'Specialty retail and multi-SKU online stores',
      'Wholesale and B2B catalog ordering businesses'
    ],
    challenges: [
      'Traffic arriving from ads without clear product differentiation or smooth checkout',
      'Abandoned carts and one-time buyers with little lifecycle follow-up',
      'Fragmented analytics making it difficult to judge campaign efficiency'
    ],
    opportunities: [
      'Conversion-minded store UX focused on clarity, mobile speed, and trust signals',
      'Structured paid search and paid social testing aligned to priority margins',
      'Automated cart-recovery, reorder prompts, and customer support routing'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Aligns storefront usability, disciplined acquisition, and post-click follow-up around sustainable unit economics rather than raw click volume.'
  },
  'events-photography': {
    image: eventsImg,
    imageAlt: 'Refined creative photography studio set with cinema camera and warm arched backdrop',
    businessTypes: [
      'Wedding and commercial photography studios',
      'Event planners, decor houses, and production teams',
      'Corporate conference and experiential agencies'
    ],
    challenges: [
      'Seasonal booking spikes followed by unpredictable quiet months',
      'Slow-loading gallery websites that weaken visual impact on mobile phones',
      'Repetitive back-and-forth on dates, locations, and package scope'
    ],
    opportunities: [
      'Lightweight visual portfolios crafted for fast mobile browsing',
      'Date-and-scope inquiry forms that qualify availability before calls',
      'Local search and targeted seasonal campaigns timed to booking windows'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'personal-branding'],
    growthSupport:
      'Presents visual work cleanly on mobile and streamlines availability enquiries so creative teams spend less time on unscreened chat threads.'
  },
  'hotels-banquet': {
    image: hotelsImg,
    imageAlt: 'Luxury boutique hotel lobby and grand banquet ballroom with limestone arches',
    businessTypes: [
      'Boutique hotels, resorts, and serviced stays',
      'Wedding lawns, convention halls, and banquet venues',
      'Hospitality groups managing multiple properties'
    ],
    challenges: [
      'Heavy commission dependence on third-party listing aggregators',
      'Complex banquet and wedding enquiries requiring timely follow-up and tours',
      'Inconsistent local visibility across maps, photos, and guest questions'
    ],
    opportunities: [
      'Direct-booking websites showcasing rooms, event capacity, and clear contact options',
      'Dedicated wedding, corporate event, and venue-tour inquiry funnels',
      'Automated enquiry confirmations, tour scheduling, and guest feedback workflows'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Strengthens direct online discovery and organizes high-value event enquiries so venues can build healthier direct booking pipelines.'
  },
  'restaurants-bakeries': {
    image: restaurantsImg,
    imageAlt: 'Artisanal restaurant dining table and sunlit bakery counter with warm brass details',
    businessTypes: [
      'Independent restaurants, cafes, and dining groups',
      'Artisanal bakeries, patisseries, and dessert brands',
      'Cloud kitchens and catering-focused food businesses'
    ],
    challenges: [
      'Customers discovering menus only through high-commission delivery apps',
      'Outdated online menus, hours, or location details hurting walk-in trust',
      'Missed bulk-order, gifting, and catering enquiries without clear intake flows'
    ],
    opportunities: [
      'Clean mobile-first menu, location, and reservation websites',
      'Local maps discovery and targeted neighbourhood awareness campaigns',
      'Structured catering, custom cake, and corporate gifting enquiry forms'
    ],
    relevantServiceIds: ['web-development', 'performance-marketing', 'sales-funnels', 'ai-automation'],
    growthSupport:
      'Makes local discovery effortless and builds direct enquiry channels for reservations, celebrations, and repeat bakery or catering orders.'
  }
};

export const FULL_INDUSTRIES: FullIndustryDetail[] = MULTI_INDUSTRIES.map((industry, index) => {
  const detail = INDUSTRY_DETAIL_EXTENSIONS[industry.id];
  if (!detail) {
    throw new Error(`Missing industry extension data for id: ${industry.id}`);
  }
  const relevantServices = detail.relevantServiceIds
    .map((id) => SERVICES_BY_ID.get(id))
    .filter((s): s is MultiServiceItem => Boolean(s));

  return {
    ...industry,
    number: String(index + 1).padStart(2, '0'),
    detail,
    relevantServices
  };
});

export const INDUSTRIES_FAQS: IndustriesFaqItem[] = [
  {
    category: 'Scope',
    question: 'Does MK Digitalverse claim specialist experience across every single industry listed?',
    answer:
      'No—we believe in being honest. We maintain a dedicated vertical page for healthcare organizations at /Industries/Healthcare. Across the other 14 sectors, we apply practical cross-industry digital growth principles—strategy, clear positioning, responsive websites, funnels, paid acquisition, automation, and software—tailored to how buyers research and enquire in each sector.'
  },
  {
    category: 'Healthcare',
    question: 'Where is the dedicated healthcare website located?',
    answer:
      'Our existing healthcare-focused page remains completely preserved at /Industries/Healthcare. You can open it directly from the Healthcare card on this page or from the footer navigation.'
  },
  {
    category: 'Strategy',
    question: 'How do you tailor a digital growth system to a specific industry?',
    answer:
      'We start by mapping how your actual customers discover options, what questions slow down trust, and where inbound enquiries currently stall. From there, we recommend only the channels, web pages, and follow-up workflows that fit your stage and team capacity.'
  },
  {
    category: 'Industries',
    question: 'What if my business sits between two industries or serves a different sector?',
    answer:
      'Many organizations overlap—for example, a hospitality brand with a bakery, or a coaching business running its own LMS. During a discovery call, we focus on your specific business model and buyer journey rather than forcing you into a rigid category template.'
  },
  {
    category: 'Expectations',
    question: 'Do you guarantee specific leads, rankings, or revenue for any industry?',
    answer:
      'No. Digital outcomes depend on your offer, pricing, local demand, competition, budget, and how consistently your team follows up with enquiries. We commit to disciplined execution, clear tracking, and transparent reporting.'
  },
  {
    category: 'Getting Started',
    question: 'What happens during the first discovery call?',
    answer:
      'We review your current website, channels, enquiry flow, and growth priorities, then outline realistic next steps—whether that means starting with strategy, refreshing your website, structuring a funnel, or fixing lead follow-up.'
  }
];
