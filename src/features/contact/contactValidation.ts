import type { LeadSubmission } from '../../types/crm';

export const CONTACT_INDUSTRY_OPTIONS = [
  'Healthcare',
  'Wellness',
  'MLM / Direct Selling',
  'Real Estate',
  'Interior Design',
  'Construction',
  'Fashion',
  'Education',
  'Coaching & Consulting',
  'LMS & Training',
  'Professional Services',
  'E-commerce',
  'Events & Photography',
  'Hotels & Wedding Venues',
  'Restaurants & Bakeries',
  'Other'
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  'Performance Marketing',
  'Digital Growth Strategy',
  'Website Design & Development',
  'AI & Automation',
  'Online Sales Funnels & Strategies',
  'Personal Branding',
  'SaaS Products & Business Solutions',
  'Not Sure — Need Guidance'
] as const;

export const MAX_GOALS_LENGTH = 900;

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  industry: string;
  website: string;
  serviceOfInterest: string;
  businessGoals: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface AttributionFields {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landingPage?: string;
  referrer?: string;
}

export const INITIAL_CONTACT_FORM_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  industry: '',
  website: '',
  serviceOfInterest: '',
  businessGoals: ''
};

export function normalizeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = values.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const email = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your business email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (values.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or business name.';
  }

  if (!values.industry) {
    errors.industry = 'Please select your industry.';
  }

  if (values.website.trim()) {
    const candidate = normalizeWebsiteUrl(values.website);
    try {
      const parsed = new URL(candidate);
      if (!parsed.hostname.includes('.')) {
        errors.website = 'Please enter a valid website URL (for example, https://example.com).';
      }
    } catch {
      errors.website = 'Please enter a valid website URL (for example, https://example.com).';
    }
  }

  if (!values.serviceOfInterest) {
    errors.serviceOfInterest = 'Please select a service of interest.';
  }

  const goals = values.businessGoals.trim();
  if (goals.length < 15) {
    errors.businessGoals = 'Please share a brief overview of your business goals (at least 15 characters).';
  } else if (goals.length > MAX_GOALS_LENGTH) {
    errors.businessGoals = `Please keep your message within ${MAX_GOALS_LENGTH} characters.`;
  }

  return errors;
}

/**
 * Maps Contact page enquiry fields onto the existing approved LeadSubmission schema
 * used by public.submit_public_lead RPC without altering database columns or CRM logic.
 */
export function mapContactFormToLeadPayload(
  values: ContactFormValues,
  attribution: AttributionFields
): LeadSubmission {
  const serviceLabel = values.serviceOfInterest.trim();
  const formattedGoals = `Service of Interest: ${serviceLabel}\n\nBusiness Goals:\n${values.businessGoals.trim()}`;

  return {
    contactName: values.fullName.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    organizationName: values.companyName.trim(),
    website: normalizeWebsiteUrl(values.website),
    healthcareCategory: values.industry.trim(),
    biggestChallenge: `Service of Interest: ${serviceLabel}`,
    growthObjective: formattedGoals.slice(0, 1000),
    leadType: 'contact_enquiry',
    utm_source: attribution.utm_source || '',
    utm_medium: attribution.utm_medium || '',
    utm_campaign: attribution.utm_campaign || '',
    utm_content: attribution.utm_content || '',
    utm_term: attribution.utm_term || '',
    gclid: attribution.gclid || '',
    fbclid: attribution.fbclid || '',
    landingPage: attribution.landingPage || '',
    referrer: attribution.referrer || ''
  };
}
