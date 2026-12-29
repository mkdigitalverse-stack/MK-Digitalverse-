import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone
} from 'lucide-react';
import { submitPublicLead } from '../../services/supabasePublicLeads';
import { analytics } from '../../services/analytics';
import { getAttributionData } from '../../lib/utm';
import {
  CONTACT_INDUSTRY_OPTIONS,
  CONTACT_SERVICE_OPTIONS,
  INITIAL_CONTACT_FORM_VALUES,
  MAX_GOALS_LENGTH,
  mapContactFormToLeadPayload,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues
} from './contactValidation';

const CONTACT_EMAIL = 'mkdigitalverse@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91 93358 17155';
const CONTACT_TEL_HREF = 'tel:+919335817155';
const CONTACT_WHATSAPP_HREF = 'https://wa.me/919335817155';

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_FORM_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const submitLockRef = useRef(false);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submitLockRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalidField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`contact-${firstInvalidField}`);
      if (targetEl) {
        targetEl.focus();
      }
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const attribution = getAttributionData();
      const leadPayload = mapContactFormToLeadPayload(values, attribution);

      // Existing approved Supabase lead submission RPC (submit_public_lead)
      const result = await submitPublicLead(leadPayload);

      if (!result.success) {
        setSubmitError(
          result.error ||
            'We could not confirm receipt of your enquiry right now. Please try again or reach us directly via WhatsApp, phone, or email.'
        );
        return;
      }

      try {
        analytics.trackCustomEvent('contact_form_submission', {
          source: 'contact_page',
          industry: values.industry,
          service: values.serviceOfInterest,
          organizationName: values.companyName.trim()
        });
      } catch {
        // Non-blocking analytics guard
      }

      setSubmittedLeadId(result.leadId);
      setValues(INITIAL_CONTACT_FORM_VALUES);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : 'A network error occurred while submitting your enquiry. Please reach us directly via WhatsApp, phone, or email.'
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  if (submittedLeadId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-8 sm:p-10 rounded-3xl bg-white border border-[#C5A059]/55 shadow-sm text-center space-y-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#FDFBF7] border border-[#C5A059]/45 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7 text-[#8B6B23]" />
        </div>
        <div className="space-y-2 max-w-lg mx-auto">
          <h3 className="font-display font-extrabold text-2xl text-[#0A192F]">
            Thank you — your enquiry has been received.
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our team will review your business goals and contact you regarding the next step. If your matter is time-sensitive, feel free to call or message us directly.
          </p>
          <p className="text-xs font-mono text-slate-500 pt-1">
            Reference ID: {submittedLeadId}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={CONTACT_WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.trackWhatsAppClick('ContactSuccess')}
            className="btn-gold-primary px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 text-[#0A192F]" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedLeadId(null)}
            className="px-5 py-3 rounded-xl bg-[#FDFBF7] border border-[#0A192F]/15 text-sm font-semibold text-[#0A192F] hover:border-[#C5A059] transition-colors cursor-pointer min-h-[44px]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    'w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/25 transition-colors';

  const getBorderClass = (field: keyof ContactFormValues) =>
    errors[field]
      ? 'border-rose-500 focus:border-rose-500'
      : 'border-[#0A192F]/15 focus:border-[#C5A059]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#0A192F]/10 shadow-sm space-y-6"
    >
      <div className="space-y-1.5">
        <h3 className="font-display font-bold text-2xl text-[#0A192F]">
          Discovery Enquiry Form
        </h3>
        <p className="text-sm text-slate-600">
          Fields marked with <span className="text-rose-600 font-semibold">*</span> are required so we can review your enquiry properly.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Unable to submit enquiry</p>
              <p className="text-xs sm:text-sm text-rose-700 mt-0.5">{submitError}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold pl-7">
            <a href={CONTACT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline hover:text-rose-950">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a href={CONTACT_TEL_HREF} className="inline-flex items-center gap-1 underline hover:text-rose-950">
              <Phone className="w-3.5 h-3.5" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1 underline hover:text-rose-950">
              <Mail className="w-3.5 h-3.5" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="contact-fullName" className="block text-xs font-semibold text-[#0A192F]">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
            placeholder="Your full name"
            className={`${inputBaseClass} ${getBorderClass('fullName')}`}
          />
          {errors.fullName && (
            <p id="contact-fullName-error" className="text-xs text-rose-600 font-medium">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0A192F]">
            Business Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@company.com"
            className={`${inputBaseClass} ${getBorderClass('email')}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-rose-600 font-medium">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone / WhatsApp Number */}
        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#0A192F]">
            Phone / WhatsApp Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            placeholder="+91 98765 43210"
            className={`${inputBaseClass} ${getBorderClass('phone')} tabular-nums`}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="text-xs text-rose-600 font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Company / Business Name */}
        <div className="space-y-1.5">
          <label htmlFor="contact-companyName" className="block text-xs font-semibold text-[#0A192F]">
            Company / Business Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => handleFieldChange('companyName', e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'contact-companyName-error' : undefined}
            placeholder="Your company or practice name"
            className={`${inputBaseClass} ${getBorderClass('companyName')}`}
          />
          {errors.companyName && (
            <p id="contact-companyName-error" className="text-xs text-rose-600 font-medium">
              {errors.companyName}
            </p>
          )}
        </div>

        {/* Industry */}
        <div className="space-y-1.5">
          <label htmlFor="contact-industry" className="block text-xs font-semibold text-[#0A192F]">
            Industry <span className="text-rose-600">*</span>
          </label>
          <select
            id="contact-industry"
            name="industry"
            required
            value={values.industry}
            onChange={(e) => handleFieldChange('industry', e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'contact-industry-error' : undefined}
            className={`${inputBaseClass} ${getBorderClass('industry')}`}
          >
            <option value="">Select your industry</option>
            {CONTACT_INDUSTRY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p id="contact-industry-error" className="text-xs text-rose-600 font-medium">
              {errors.industry}
            </p>
          )}
        </div>

        {/* Website URL (optional) */}
        <div className="space-y-1.5">
          <label htmlFor="contact-website" className="block text-xs font-semibold text-[#0A192F]">
            Website URL <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            id="contact-website"
            name="website"
            type="url"
            autoComplete="url"
            value={values.website}
            onChange={(e) => handleFieldChange('website', e.target.value)}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? 'contact-website-error' : undefined}
            placeholder="https://yourbusiness.com"
            className={`${inputBaseClass} ${getBorderClass('website')}`}
          />
          {errors.website && (
            <p id="contact-website-error" className="text-xs text-rose-600 font-medium">
              {errors.website}
            </p>
          )}
        </div>
      </div>

      {/* Service of Interest */}
      <div className="space-y-1.5">
        <label htmlFor="contact-serviceOfInterest" className="block text-xs font-semibold text-[#0A192F]">
          Service of Interest <span className="text-rose-600">*</span>
        </label>
        <select
          id="contact-serviceOfInterest"
          name="serviceOfInterest"
          required
          value={values.serviceOfInterest}
          onChange={(e) => handleFieldChange('serviceOfInterest', e.target.value)}
          aria-invalid={Boolean(errors.serviceOfInterest)}
          aria-describedby={errors.serviceOfInterest ? 'contact-serviceOfInterest-error' : undefined}
          className={`${inputBaseClass} ${getBorderClass('serviceOfInterest')}`}
        >
          <option value="">Select a service or choose guidance</option>
          {CONTACT_SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.serviceOfInterest && (
          <p id="contact-serviceOfInterest-error" className="text-xs text-rose-600 font-medium">
            {errors.serviceOfInterest}
          </p>
        )}
      </div>

      {/* Tell Us About Your Business Goals */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="contact-businessGoals" className="block text-xs font-semibold text-[#0A192F]">
            Tell Us About Your Business Goals <span className="text-rose-600">*</span>
          </label>
          <span className="text-[11px] text-slate-400 tabular-nums">
            {values.businessGoals.length}/{MAX_GOALS_LENGTH}
          </span>
        </div>
        <textarea
          id="contact-businessGoals"
          name="businessGoals"
          required
          rows={5}
          maxLength={MAX_GOALS_LENGTH}
          value={values.businessGoals}
          onChange={(e) => handleFieldChange('businessGoals', e.target.value)}
          aria-invalid={Boolean(errors.businessGoals)}
          aria-describedby={errors.businessGoals ? 'contact-businessGoals-error' : undefined}
          placeholder="Briefly share your current digital setup, main challenges, and what you would like to improve next."
          className={`${inputBaseClass} ${getBorderClass('businessGoals')} resize-y`}
        />
        {errors.businessGoals && (
          <p id="contact-businessGoals-error" className="text-xs text-rose-600 font-medium">
            {errors.businessGoals}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#0A192F]/8">
        <p className="text-xs text-slate-500">
          Your enquiry is submitted securely via our existing intake system. We review enquiries during business hours ({'Mon–Sat, 9 AM – 7 PM IST'}).
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-gold-primary px-8 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed min-h-[48px] shrink-0 whitespace-nowrap"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#0A192F]" />
              <span>Submitting…</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
