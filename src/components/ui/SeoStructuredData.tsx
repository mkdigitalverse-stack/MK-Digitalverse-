import React from 'react';
import { FAQS } from '../../data/content';
import { MULTI_FAQS } from '../../features/home/multiIndustryData';
import { ABOUT_FAQS } from '../../features/about/aboutFaqs';
import { ORDERED_FULL_SERVICES, SERVICES_FAQS } from '../../features/services/servicesData';
import { FULL_INDUSTRIES, INDUSTRIES_FAQS } from '../../features/industries/industriesData';
import { AppRoute, HEALTHCARE_ROUTE_PATH, SERVICES_ROUTE_PATH, WEBSITE_DESIGN_SERVICE_ROUTE_PATH, INDUSTRIES_ROUTE_PATH, BLOGS_ROUTE_PATH, CONTACT_ROUTE_PATH } from '../../routes/router';

interface SeoStructuredDataProps {
  route?: AppRoute;
}

const CANONICAL_ORIGIN = 'https://mkdigitalverse.in';
const HEALTHCARE_CANONICAL_URL = `${CANONICAL_ORIGIN}${HEALTHCARE_ROUTE_PATH}`;
const ABOUT_CANONICAL_URL = `${CANONICAL_ORIGIN}/about`;
const SERVICES_CANONICAL_URL = `${CANONICAL_ORIGIN}${SERVICES_ROUTE_PATH}`;
const WEB_DESIGN_CANONICAL_URL = `${CANONICAL_ORIGIN}${WEBSITE_DESIGN_SERVICE_ROUTE_PATH}`;
const INDUSTRIES_CANONICAL_URL = `${CANONICAL_ORIGIN}${INDUSTRIES_ROUTE_PATH}`;
const BLOGS_CANONICAL_URL = `${CANONICAL_ORIGIN}${BLOGS_ROUTE_PATH}`;
const CONTACT_CANONICAL_URL = `${CANONICAL_ORIGIN}${CONTACT_ROUTE_PATH}`;

export const SeoStructuredData: React.FC<SeoStructuredDataProps> = ({ route = 'home' }) => {
  const isHealthcareRoute = route === 'healthcare';
  const isMultiHomeRoute = route === 'home';
  const isAboutRoute = route === 'about';
  const isServicesRoute = route === 'services';
  const isWebDesignServiceRoute = route === 'service-web-design';
  const isIndustriesRoute = route === 'industries';
  const isBlogsRoute = route === 'blogs';
  const isContactRoute = route === 'contact';
  const baseUrl = CANONICAL_ORIGIN;

  const organizationSchema =
    isMultiHomeRoute || isAboutRoute || isServicesRoute || isWebDesignServiceRoute || isIndustriesRoute || isBlogsRoute || isContactRoute
      ? {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN,
          'description':
            'Digital Growth Partner helping businesses across industries grow through strategy, branding, AI-powered systems, high-converting websites, sales funnels, personal branding, SaaS solutions, and performance marketing.',
          'email': 'mkdigitalverse@gmail.com',
          'telephone': '+919335817155',
          ...(isAboutRoute
            ? {
                'founder': {
                  '@type': 'Person',
                  'name': 'Digital Muid',
                  'jobTitle': 'Founder and Growth Strategist'
                }
              }
            : {}),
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
          'logo': `${CANONICAL_ORIGIN}/icon-512.png`,
          'description':
            'MK Digitalverse is a Healthcare Digital Growth & Technology Partner helping healthcare organisations strengthen their digital presence, institutional credibility, patient education, websites and intelligent operations through responsible digital strategy and technology.',
          'knowsAbout': [
            'Healthcare Digital Strategy',
            'Healthcare Website Design and Development',
            'Healthcare Digital Platforms',
            'Digital Information Architecture',
            'Healthcare Digital Communication',
            'Patient Education and Information Accessibility',
            'AI and Administrative Workflow Automation',
            'Digital Technology Solutions',
            'SaaS and Digital Platforms'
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
        'description':
          'Multi-industry Digital Growth Partner for strategy, performance marketing, websites, AI automation, sales funnels, personal branding, and SaaS solutions.'
      }
    : null;

  const webPageSchema = isHealthcareRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Healthcare Digital Growth & Technology Partner | MK Digitalverse',
        'url': HEALTHCARE_CANONICAL_URL,
        'description':
          'MK Digitalverse helps healthcare organisations strengthen digital presence, institutional credibility, patient education, websites and intelligent operations through responsible digital strategy and technology.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'about': {
          '@type': 'Service',
          'name': 'Healthcare Digital Strategy and Technology Solutions',
          'provider': {
            '@type': 'Organization',
            'name': 'MK Digitalverse',
            'url': CANONICAL_ORIGIN
          }
        }
      }
    : isAboutRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'name': 'About MK Digitalverse | Digital Growth Partner',
        'url': ABOUT_CANONICAL_URL,
        'description':
          'Learn about MK Digitalverse, founded by Digital Muid, and why we build integrated digital growth systems across strategy, branding, AI automation, websites, funnels, and performance marketing.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        }
      }
    : isServicesRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Services | Digital Growth Capabilities | MK Digitalverse',
        'url': SERVICES_CANONICAL_URL,
        'description':
          'Explore MK Digitalverse integrated digital growth services: performance marketing, digital growth strategy, website design and development, AI and automation, online sales funnels, personal branding, and SaaS solutions.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'about': ORDERED_FULL_SERVICES.map((service) => ({
          '@type': 'Service',
          'name': service.title,
          'url': `${SERVICES_CANONICAL_URL}#${service.id}`,
          'description': service.summary,
          'provider': {
            '@type': 'Organization',
            'name': 'MK Digitalverse',
            'url': CANONICAL_ORIGIN
          }
        }))
      }
    : isWebDesignServiceRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Website Design & Development Company in Lucknow | MK Digitalverse',
        'url': WEB_DESIGN_CANONICAL_URL,
        'description':
          'Professional website design and development in Lucknow by MK Digitalverse. We build responsive, business-focused websites with SEO-ready foundations.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'mainEntity': {
          '@type': 'Service',
          'name': 'Website Design & Development',
          'serviceType': 'Website Design and Development',
          'url': WEB_DESIGN_CANONICAL_URL,
          'description':
            'Strategy-led, responsive, and SEO-conscious website design and development services including business websites, UI/UX design, e-commerce platforms, custom web applications, landing pages, and website redesigns.',
          'provider': {
            '@type': 'Organization',
            'name': 'MK Digitalverse',
            'url': CANONICAL_ORIGIN,
            'email': 'mkdigitalverse@gmail.com',
            'telephone': '+919335817155'
          },
          'areaServed': [
            {
              '@type': 'City',
              'name': 'Lucknow'
            },
            {
              '@type': 'Country',
              'name': 'India'
            }
          ],
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': 'Website Design & Development Services',
            'itemListElement': [
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Business Website Design' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'UI/UX Design' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Responsive Website Development' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'E-commerce Website Development' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Custom Website & Web Application Development' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Landing Page Design & Development' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Website Redesign & Optimisation' } }
            ]
          }
        }
      }
    : isIndustriesRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Industries We Serve | Digital Growth Partner | MK Digitalverse',
        'url': INDUSTRIES_CANONICAL_URL,
        'description':
          'Explore how MK Digitalverse adapts digital growth strategy, websites, funnels, AI automation, and performance marketing across 15 business sectors including Healthcare, Real Estate, Education, E-Commerce, and Hospitality.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': FULL_INDUSTRIES.length,
          'itemListElement': FULL_INDUSTRIES.map((industry, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': industry.name,
            'url':
              industry.route === 'healthcare'
                ? HEALTHCARE_CANONICAL_URL
                : `${INDUSTRIES_CANONICAL_URL}#industry-${industry.id}`
          }))
        }
      }
    : isBlogsRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Blogs & Insights | Digital Growth Partner | MK Digitalverse',
        'url': BLOGS_CANONICAL_URL,
        'description':
          'Strategic briefings, editorial previews, and practical guides from MK Digitalverse covering digital growth strategy, performance marketing, websites, AI automation, sales funnels, personal branding, SaaS, healthcare, and industry insights.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        }
      }
    : isContactRoute
    ? {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        'name': 'Contact MK Digitalverse | Start a Growth Conversation',
        'url': CONTACT_CANONICAL_URL,
        'description':
          'Connect with MK Digitalverse to discuss digital growth strategy, performance marketing, websites, AI automation, sales funnels, personal branding, or SaaS solutions.',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN
        },
        'mainEntity': {
          '@type': 'Organization',
          'name': 'MK Digitalverse',
          'url': CANONICAL_ORIGIN,
          'email': 'mkdigitalverse@gmail.com',
          'telephone': '+919335817155'
        }
      }
    : null;

  const faqItems = isMultiHomeRoute
    ? MULTI_FAQS
    : isAboutRoute
    ? ABOUT_FAQS
    : isServicesRoute
    ? SERVICES_FAQS
    : isIndustriesRoute
    ? INDUSTRIES_FAQS
    : isBlogsRoute || isContactRoute || isWebDesignServiceRoute
    ? null
    : FAQS;

  const faqSchema = faqItems
    ? {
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
      }
    : null;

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
            'item': INDUSTRIES_CANONICAL_URL
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'Healthcare',
            'item': HEALTHCARE_CANONICAL_URL
          }
        ]
      }
    : isAboutRoute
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
            'name': 'About',
            'item': ABOUT_CANONICAL_URL
          }
        ]
      }
    : isServicesRoute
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
            'name': 'Services',
            'item': SERVICES_CANONICAL_URL
          }
        ]
      }
    : isWebDesignServiceRoute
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
            'name': 'Services',
            'item': SERVICES_CANONICAL_URL
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'Website Design & Development',
            'item': WEB_DESIGN_CANONICAL_URL
          }
        ]
      }
    : isIndustriesRoute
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
            'item': INDUSTRIES_CANONICAL_URL
          }
        ]
      }
    : isBlogsRoute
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
            'name': 'Blogs & Insights',
            'item': BLOGS_CANONICAL_URL
          }
        ]
      }
    : isContactRoute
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
            'name': 'Contact',
            'item': CONTACT_CANONICAL_URL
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
            'item': `${CANONICAL_ORIGIN}/`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Healthcare Growth Systems',
            'item': HEALTHCARE_CANONICAL_URL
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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
};
