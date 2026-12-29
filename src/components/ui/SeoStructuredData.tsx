import React from 'react';
import { FAQS } from '../../data/content';
import { MULTI_FAQS } from '../../features/home/multiIndustryData';
import { AppRoute, HEALTHCARE_ROUTE_PATH } from '../../routes/router';

interface SeoStructuredDataProps {
  route?: AppRoute;
}

const CANONICAL_ORIGIN = 'https://mkdigitalverse.in';
const HEALTHCARE_CANONICAL_URL = `${CANONICAL_ORIGIN}${HEALTHCARE_ROUTE_PATH}`;

export const SeoStructuredData: React.FC<SeoStructuredDataProps> = ({ route = 'home' }) => {
  const isHealthcareRoute = route === 'healthcare';
  const isMultiHomeRoute = route === 'home';
  const baseUrl = isHealthcareRoute || isMultiHomeRoute ? CANONICAL_ORIGIN : 'https://mkdigitalverse.com';

  const organizationSchema = isMultiHomeRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'MK Digitalverse',
        'url': CANONICAL_ORIGIN,
        'description': 'Digital Growth Partner helping businesses across industries grow through strategy, performance marketing, website design and development, AI automation, sales funnels, personal branding, and SaaS solutions.',
        'email': 'mkdigitalverse@gmail.com',
        'telephone': '+919335817155',
        'knowsAbout': [
          'Digital Growth Strategy',
          'Performance Marketing',
          'Website Design and Development',
          'AI and Automation',
          'Online Sales Funnels',
          'Personal Branding',
          'SaaS Products and Business Solutions',
          'Healthcare Growth Systems'
        ],
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'IN'
        },
        'sameAs': [
          'https://www.facebook.com/share/1d4V9P5x7B/',
          'https://www.instagram.com/mk_digitalverse?igsh=bXc3MWFycGI1ejVr',
          'https://www.linkedin.com/company/mk-digitalverse',
          'https://www.youtube.com/@mkdigitalverse'
        ]
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'MK Digitalverse',
        'url': baseUrl,
        'logo': `${baseUrl}/logo.png`,
        'description': 'Premier Digital Growth Partner for Healthcare Organizations.',
        'knowsAbout': [
          'Healthcare Patient Acquisition',
          'Hospital Marketing Systems',
          'Clinical Reputation Engineering',
          'AI Lead Pre-Qualification',
          'High-Converting Healthcare Web Development',
          'Performance Marketing'
        ],
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'IN'
        },
        'sameAs': [
          'https://www.facebook.com/share/1d4V9P5x7B/',
          'https://www.instagram.com/mk_digitalverse?igsh=bXc3MWFycGI1ejVr',
          'https://www.linkedin.com/company/mk-digitalverse/',
          'https://www.youtube.com/@mkdigitalverse'
        ]
      };

  const webSiteSchema = isMultiHomeRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'MK Digitalverse',
        'url': CANONICAL_ORIGIN,
        'description': 'Multi-industry Digital Growth Partner for strategy, performance marketing, websites, AI automation, sales funnels, personal branding, and SaaS solutions.'
      }
    : null;

  const webPageSchema = isHealthcareRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Healthcare Digital Growth Partner | MK Digitalverse',
        'url': HEALTHCARE_CANONICAL_URL,
        'description': 'Predictable patient acquisition systems, AI business automation, conversion-focused websites, and authority branding built for hospitals, specialty clinics, and medical groups.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'about': {
          '@type': 'Service',
          'name': 'Healthcare Digital Growth Systems',
          'provider': {
            '@type': 'Organization',
            'name': 'MK Digitalverse',
            'url': CANONICAL_ORIGIN
          }
        }
      }
    : null;

  const faqItems = isMultiHomeRoute ? MULTI_FAQS : FAQS;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqItems.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  const breadcrumbSchema = isHealthcareRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': `${CANONICAL_ORIGIN}/`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Industries',
            'item': `${CANONICAL_ORIGIN}/`
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'Healthcare',
            'item': HEALTHCARE_CANONICAL_URL
          }
        ]
      }
    : isMultiHomeRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': `${CANONICAL_ORIGIN}/`
          }
        ]
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://mkdigitalverse.com'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Healthcare Growth Systems',
            'item': 'https://mkdigitalverse.com#healthcare'
          }
        ]
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {webSiteSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
      )}
      {webPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
};
