export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategoryKey;
  tags?: string[];
}

export type FaqCategoryKey =
  | 'general'
  | 'healthcare'
  | 'process'
  | 'pricing_engagement';

export interface FaqCategory {
  key: FaqCategoryKey;
  label: string;
  description: string;
  iconName: string;
}

export class FaqCategories {
  static readonly ALL: FaqCategory[] = [
    {
      key: 'general',
      label: 'Strategy & Partnership',
      description: 'How MK Digitalverse works as a Healthcare Digital Growth & Technology Partner.',
      iconName: 'Building2'
    },
    {
      key: 'healthcare',
      label: 'Digital Capabilities',
      description: 'Websites, digital platforms, SaaS, AI, automation, information experiences and digital marketing.',
      iconName: 'HeartPulse'
    },
    {
      key: 'process',
      label: 'Responsible Communication & Governance',
      description: 'Professional boundaries, RMP communication limits, privacy awareness and client approvals.',
      iconName: 'ShieldCheck'
    },
    {
      key: 'pricing_engagement',
      label: 'Engagement & Implementation',
      description: 'How projects begin, ongoing platform management and scope planning.',
      iconName: 'Compass'
    }
  ];
}

export const FAQ_DATA: FaqItem[] = [
  // Strategy & Partnership (3)
  {
    id: 'strat-1',
    category: 'general',
    question: 'What does MK Digitalverse do for healthcare organisations?',
    answer:
      'MK Digitalverse works as a Healthcare Digital Growth & Technology Partner. We support hospitals, clinics, specialty practices, diagnostic networks and eligible healthcare organisations with digital strategy, website design and development, digital platforms, SaaS solutions, AI and suitable administrative automation, and structured digital information experiences. Our focus is on building dependable, accessible and well-organised digital foundations rather than offering disconnected promotional deliverables or guaranteed commercial outcomes.',
    tags: ['digital strategy', 'healthcare partner', 'technology']
  },
  {
    id: 'strat-2',
    category: 'general',
    question: 'How is a Digital Growth & Technology Partner different from a traditional digital agency?',
    answer:
      'A traditional digital agency often focuses on standalone campaigns, ad execution or isolated website tasks. As a Digital Growth & Technology Partner, MK Digitalverse connects digital strategy, information architecture, website engineering, software platforms and suitable automation around actual organisational requirements. We prioritise clarity, maintainability, responsible communication and practical long-term digital development rather than short-term promotional volume or revenue guarantees.',
    tags: ['partnership', 'strategy', 'digital foundation']
  },
  {
    id: 'strat-3',
    category: 'general',
    question: 'Does MK Digitalverse work alongside existing internal teams?',
    answer:
      'Yes. We regularly collaborate with an organisation’s leadership, administrative coordinators, internal IT staff, communications personnel and authorised clinical reviewers. Roles, review checkpoints and handover responsibilities are agreed upfront so our digital strategy and technical execution support your team without overlapping clinical judgement or institutional governance.',
    tags: ['internal teams', 'collaboration', 'governance']
  },

  // Digital Capabilities (5)
  {
    id: 'cap-1',
    category: 'healthcare',
    question: 'What healthcare website design and development services do you provide?',
    answer:
      'We design and develop responsive, accessible and clearly structured websites tailored to institutional information needs. This includes planning clear navigation and information architecture, organising department, facility and service details, building mobile-friendly interfaces, preparing factual content structures for client review and approval, and implementing maintainable technical foundations.',
    tags: ['websites', 'web development', 'information architecture']
  },
  {
    id: 'cap-2',
    category: 'healthcare',
    question: 'Can you develop digital platforms and SaaS solutions for healthcare organisations?',
    answer:
      'Yes. We design and engineer custom web platforms, portals, digital workflow systems and SaaS solutions aligned with documented organisational requirements. Depending on scope, this can include structured information management, role-appropriate access, administrative coordination tools and scalable architecture designed for ongoing maintenance. Every platform is scoped around practical needs and appropriate privacy and data safeguards.',
    tags: ['digital platforms', 'saas', 'software']
  },
  {
    id: 'cap-3',
    category: 'healthcare',
    question: 'How can AI and automation support healthcare operations?',
    answer:
      'AI and automation can assist with suitable administrative and informational workflows — such as organising routine non-clinical enquiries, reducing repetitive manual coordination tasks, routing administrative messages and supporting structured internal processes. Any AI-supported workflow is designed with appropriate human oversight and transparency. AI does not replace qualified medical professionals, exercise clinical judgement or independently provide clinical advice or diagnosis.',
    tags: ['ai', 'automation', 'human oversight']
  },
  {
    id: 'cap-4',
    category: 'healthcare',
    question: 'Can you help organise patient education and institutional information?',
    answer:
      'Yes. We help healthcare organisations structure factual institutional information and educational resource libraries so patients and families can find and understand relevant details more easily. All healthcare educational content requires appropriate medical or institutional review and client approval before publication, and must remain informative rather than promotional or misleading.',
    tags: ['patient education', 'institutional information', 'review']
  },
  {
    id: 'cap-5',
    category: 'healthcare',
    question: 'Do you provide digital marketing and performance marketing services?',
    answer:
      'We provide digital marketing strategy and, where appropriate to the organisation and applicable professional requirements, performance marketing services. Not every marketing channel or activity is suitable for every healthcare organisation or individual practitioner. Recommendations are made carefully based on actual requirements, factual communication standards and client review and approvals — without guaranteeing enquiries, bookings or revenue.',
    tags: ['digital marketing', 'performance marketing', 'strategy']
  },

  // Responsible Communication & Governance (3)
  {
    id: 'gov-1',
    category: 'process',
    question: 'How do you approach responsible healthcare communication?',
    answer:
      'Our approach emphasises factual, verifiable information, clear presentation of institutional services and facilities, appropriate privacy and confidentiality safeguards for patient data, and human oversight in suitable AI-supported workflows. We develop digital work with awareness of relevant professional standards and applicable requirements, including relevant National Medical Commission guidance for Registered Medical Practitioners, while noting that MK Digitalverse does not provide legal opinions, regulatory approval or legal compliance certification.',
    tags: ['responsible communication', 'privacy', 'governance']
  },
  {
    id: 'gov-2',
    category: 'process',
    question: 'Do you provide promotional personal branding or patient solicitation for individual RMPs?',
    answer:
      'No. We do not provide prohibited promotional personal branding, inappropriate advertising or patient solicitation for individual Registered Medical Practitioners (RMPs). For individual RMPs, our digital support is strictly limited to factual professional information, permitted educational or academic communication, and suitable administrative technology systems.',
    tags: ['rmp', 'professional boundaries', 'factual communication']
  },
  {
    id: 'gov-3',
    category: 'process',
    question: 'Who is responsible for clinical accuracy, medical review and professional approvals?',
    answer:
      'MK Digitalverse is responsible for the agreed digital strategy, website development, technology platforms and technical implementation. The healthcare organisation remains responsible for clinical accuracy, medical review of educational information, institutional authorisation, appropriate professional approvals and safeguarding patient confidentiality in its operations. Client-specific legal or regulatory questions should be reviewed by suitably qualified legal or regulatory professionals.',
    tags: ['medical review', 'client responsibility', 'approvals']
  },

  // Engagement & Implementation (3)
  {
    id: 'eng-1',
    category: 'pricing_engagement',
    question: 'How does a healthcare digital project begin?',
    answer:
      'Projects begin with a structured discovery conversation to understand your organisation, specialties, audiences, existing digital presence, technology requirements and practical priorities. From there, we assess current digital gaps, outline a prioritised roadmap, agree on scope and responsibilities, and move into design, engineering, testing, client review and authorised approvals prior to launch.',
    tags: ['discovery', 'project approach', 'implementation']
  },
  {
    id: 'eng-2',
    category: 'pricing_engagement',
    question: 'Can you support ongoing website and digital platform management?',
    answer:
      'Yes. Beyond initial design and engineering, we can support ongoing website and platform maintenance, technical monitoring, approved content updates and phased digital improvements as your organisation’s requirements evolve. Support arrangements are tailored to what your internal team needs rather than bundling unnecessary deliverables.',
    tags: ['ongoing support', 'maintenance', 'platform management']
  },
  {
    id: 'eng-3',
    category: 'pricing_engagement',
    question: 'How are project scope and engagement costs determined?',
    answer:
      'Scope and investment are determined after understanding your actual requirements — such as website complexity, information architecture, custom platform or SaaS development, administrative automation needs, integration scope and ongoing management expectations. We prepare clear proposals detailing deliverables, responsibilities and approval stages rather than using one-size-fits-all packages or promising financial returns.',
    tags: ['scope', 'engagement', 'proposal']
  }
];
