import React, { useState, useEffect } from 'react';
import { IndustryType } from './types';
import { SeoStructuredData } from './components/ui/SeoStructuredData';
import { Layout } from './components/layout/Layout';
import { MultiIndustryHeader } from './components/layout/MultiIndustryHeader';
import { MultiIndustryFooter } from './components/layout/MultiIndustryFooter';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { HomePage } from './features/home/HomePage';
import { MultiIndustryHomePage } from './features/home/MultiIndustryHomePage';
import { AboutPage } from './features/about/AboutPage';
import { ServicesPage } from './features/services/ServicesPage';
import { WebsiteDesignServicePage } from './features/services/WebsiteDesignServicePage';
import { IndustriesPage } from './features/industries/IndustriesPage';
import { BlogsPage } from './features/blogs/BlogsPage';
import { ContactPage } from './features/contact/ContactPage';
import { GrowthAuditModal } from './components/ui/GrowthAuditModal';
import { DesignSystemPage } from './features/design-system/DesignSystemPage';
import { AdminLeadsPage } from './features/admin/AdminLeadsPage';
import { NotFoundPage } from './components/ui/NotFoundPage';
import { useRouter } from './routes/router';
import { analytics } from './services/analytics';

/**
 * GLOBAL TRACKING NOTICE:
 * Google Tag Manager (GTM-KMHLT7VV) is installed at the application/document level (index.html).
 * Do not paste the GTM "<head>" or "<body>" snippets into individual pages or components.
 * Every new route automatically inherits the global GTM implementation.
 */
export default function App() {
  const [activeIndustry, setActiveIndustry] = useState<IndustryType>('healthcare');
  const [auditModalOpen, setAuditModalOpen] = useState<boolean>(false);
  const { currentRoute, navigateTo } = useRouter();

  useEffect(() => {
    if (currentRoute === 'admin-leads') {
      // Do not contaminate public marketing analytics with internal admin workspace views
      return;
    }
    const pageTitle = currentRoute === 'design-system'
      ? 'Design System (DS-01)'
      : currentRoute === 'about'
      ? 'About MK Digitalverse'
      : currentRoute === 'services'
      ? 'Services'
      : currentRoute === 'service-web-design'
      ? 'Website Design & Development'
      : currentRoute === 'industries'
      ? 'Industries'
      : currentRoute === 'blogs'
      ? 'Blogs & Insights'
      : currentRoute === 'contact'
      ? 'Contact Us'
      : currentRoute === 'healthcare'
      ? 'Healthcare Industry'
      : currentRoute === '404'
      ? '404 Not Found'
      : 'Home';
    analytics.trackPageView(pageTitle);
  }, [currentRoute]);

  useEffect(() => {
    if (currentRoute === 'admin-leads' || typeof document === 'undefined') return;

    const getMeta = (selector: string) => document.querySelector<HTMLMetaElement>(selector);
    const getCanonical = () => document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    const defaults = {
      title: document.title,
      description: getMeta('meta[name="description"]')?.getAttribute('content') ?? '',
      canonical: getCanonical()?.getAttribute('href') ?? '',
      ogUrl: getMeta('meta[property="og:url"]')?.getAttribute('content') ?? '',
      ogTitle: getMeta('meta[property="og:title"]')?.getAttribute('content') ?? '',
      ogDescription: getMeta('meta[property="og:description"]')?.getAttribute('content') ?? '',
      twitterTitle: getMeta('meta[name="twitter:title"]')?.getAttribute('content') ?? '',
      twitterDescription: getMeta('meta[name="twitter:description"]')?.getAttribute('content') ?? ''
    };

    if (currentRoute === 'healthcare') {
      const healthcareTitle = 'Healthcare Digital Growth & Technology Partner | MK Digitalverse';
      const healthcareDesc = 'MK Digitalverse helps healthcare organisations strengthen digital presence, institutional credibility, patient education, websites and intelligent operations through responsible digital strategy and technology.';
      const healthcareUrl = 'https://mkdigitalverse.in/Industries/Healthcare';

      document.title = healthcareTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', healthcareDesc);
      getCanonical()?.setAttribute('href', healthcareUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', healthcareUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', healthcareTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', healthcareDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', healthcareTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', healthcareDesc);
    } else if (currentRoute === 'about') {
      const aboutTitle = 'About MK Digitalverse | Digital Growth Partner';
      const aboutDesc = 'Meet MK Digitalverse and founder Digital Muid. We build integrated digital growth systems combining strategy, branding, AI automation, high-converting websites, sales funnels, and performance marketing.';
      const aboutUrl = 'https://mkdigitalverse.in/about';

      document.title = aboutTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', aboutDesc);
      getCanonical()?.setAttribute('href', aboutUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', aboutUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', aboutTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', aboutDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', aboutTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', aboutDesc);
    } else if (currentRoute === 'services') {
      const servicesTitle = 'Services | Digital Growth Capabilities | MK Digitalverse';
      const servicesDesc = 'Explore integrated digital growth services from MK Digitalverse: performance marketing, digital growth strategy, website design and development, AI and automation, online sales funnels, personal branding, and SaaS solutions.';
      const servicesUrl = 'https://mkdigitalverse.in/services';

      document.title = servicesTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', servicesDesc);
      getCanonical()?.setAttribute('href', servicesUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', servicesUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', servicesTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', servicesDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', servicesTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', servicesDesc);
    } else if (currentRoute === 'service-web-design') {
      const webDesignTitle = 'Website Design & Development Company in Lucknow | MK Digitalverse';
      const webDesignDesc = 'Professional website design and development in Lucknow by MK Digitalverse. We build responsive, business-focused websites with SEO-ready foundations.';
      const webDesignUrl = 'https://mkdigitalverse.in/services/website-design-development';

      document.title = webDesignTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', webDesignDesc);
      getCanonical()?.setAttribute('href', webDesignUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', webDesignUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', webDesignTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', webDesignDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', webDesignTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', webDesignDesc);
    } else if (currentRoute === 'industries') {
      const industriesTitle = 'Industries We Serve | Digital Growth Partner | MK Digitalverse';
      const industriesDesc = 'Explore digital challenges, growth opportunities, and relevant MK Digitalverse capabilities across 15 industries—including Healthcare, Wellness, Real Estate, Interior Design, Construction, Education, E-Commerce, and Hospitality.';
      const industriesUrl = 'https://mkdigitalverse.in/industries';

      document.title = industriesTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', industriesDesc);
      getCanonical()?.setAttribute('href', industriesUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', industriesUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', industriesTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', industriesDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', industriesTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', industriesDesc);
    } else if (currentRoute === 'blogs') {
      const blogsTitle = 'Blogs & Insights | Digital Growth Partner | MK Digitalverse';
      const blogsDesc = 'Explore planned editorial briefings, industry resources, and practical digital growth guides from MK Digitalverse across strategy, marketing, websites, AI automation, sales funnels, personal branding, SaaS, and healthcare.';
      const blogsUrl = 'https://mkdigitalverse.in/blogs';

      document.title = blogsTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', blogsDesc);
      getCanonical()?.setAttribute('href', blogsUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', blogsUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', blogsTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', blogsDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', blogsTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', blogsDesc);
    } else if (currentRoute === 'contact') {
      const contactTitle = 'Contact MK Digitalverse | Digital Growth Partner';
      const contactDesc = 'Start a discovery conversation with MK Digitalverse. Call or WhatsApp +91 93358 17155, email mkdigitalverse@gmail.com, or submit our enquiry form to discuss your business growth goals.';
      const contactUrl = 'https://mkdigitalverse.in/contact';

      document.title = contactTitle;
      getMeta('meta[name="description"]')?.setAttribute('content', contactDesc);
      getCanonical()?.setAttribute('href', contactUrl);
      getMeta('meta[property="og:url"]')?.setAttribute('content', contactUrl);
      getMeta('meta[property="og:title"]')?.setAttribute('content', contactTitle);
      getMeta('meta[property="og:description"]')?.setAttribute('content', contactDesc);
      getMeta('meta[name="twitter:title"]')?.setAttribute('content', contactTitle);
      getMeta('meta[name="twitter:description"]')?.setAttribute('content', contactDesc);
    }

    return () => {
      document.title = defaults.title;
      if (defaults.description) getMeta('meta[name="description"]')?.setAttribute('content', defaults.description);
      if (defaults.canonical) getCanonical()?.setAttribute('href', defaults.canonical);
      if (defaults.ogUrl) getMeta('meta[property="og:url"]')?.setAttribute('content', defaults.ogUrl);
      if (defaults.ogTitle) getMeta('meta[property="og:title"]')?.setAttribute('content', defaults.ogTitle);
      if (defaults.ogDescription) getMeta('meta[property="og:description"]')?.setAttribute('content', defaults.ogDescription);
      if (defaults.twitterTitle) getMeta('meta[name="twitter:title"]')?.setAttribute('content', defaults.twitterTitle);
      if (defaults.twitterDescription) getMeta('meta[name="twitter:description"]')?.setAttribute('content', defaults.twitterDescription);
    };
  }, [currentRoute]);

  const handleSelectIndustry = (industry: IndustryType) => {
    setActiveIndustry(industry);
    analytics.trackIndustrySwitch(industry);
  };

  const handleOpenAuditModal = () => {
    analytics.trackDiscoveryCallBooking('App Global');
    analytics.trackCTAClick('Open Audit Modal', 'App Global');
    setAuditModalOpen(true);
  };

  const handleCloseAuditModal = () => {
    setAuditModalOpen(false);
  };

  if (currentRoute === 'admin-leads') {
    return (
      <AdminLeadsPage onReturnHome={() => navigateTo('home')} />
    );
  }

  if (currentRoute === '404') {
    return (
      <>
        <SeoStructuredData route="404" />
        <NotFoundPage 
          onReturnHome={() => navigateTo('home')} 
          onOpenAuditModal={handleOpenAuditModal} 
        />
        <GrowthAuditModal
          isOpen={auditModalOpen}
          onClose={handleCloseAuditModal}
          initialIndustry={activeIndustry}
        />
      </>
    );
  }

  if (currentRoute === 'design-system') {
    return (
      <>
        <SeoStructuredData route="design-system" />
        <DesignSystemPage onBackToHome={() => navigateTo('home')} />
      </>
    );
  }

  if (currentRoute === 'home' || currentRoute === 'about' || currentRoute === 'services' || currentRoute === 'service-web-design' || currentRoute === 'industries' || currentRoute === 'blogs' || currentRoute === 'contact') {
    return (
      <>
        <SeoStructuredData route={currentRoute} />
        <div className="min-h-screen bg-[#FDFBF7] text-[#0A192F] font-sans selection:bg-[#C5A059] selection:text-white">
          <MultiIndustryHeader
            onOpenAuditModal={handleOpenAuditModal}
            onNavigate={navigateTo}
          />
          <main id="main-content">
            {currentRoute === 'about' ? (
              <AboutPage
                onOpenAuditModal={handleOpenAuditModal}
                onNavigate={navigateTo}
                onNavigateToSolutions={() => navigateTo('services')}
              />
            ) : currentRoute === 'services' ? (
              <ServicesPage
                onOpenAuditModal={handleOpenAuditModal}
                onNavigate={navigateTo}
              />
            ) : currentRoute === 'service-web-design' ? (
              <WebsiteDesignServicePage
                onNavigate={navigateTo}
              />
            ) : currentRoute === 'industries' ? (
              <IndustriesPage
                onOpenAuditModal={handleOpenAuditModal}
                onNavigate={navigateTo}
              />
            ) : currentRoute === 'blogs' ? (
              <BlogsPage
                onOpenAuditModal={handleOpenAuditModal}
                onNavigate={navigateTo}
              />
            ) : currentRoute === 'contact' ? (
              <ContactPage onNavigate={navigateTo} />
            ) : (
              <MultiIndustryHomePage
                onOpenAuditModal={handleOpenAuditModal}
                onNavigate={navigateTo}
              />
            )}
          </main>
          <MultiIndustryFooter
            onOpenAuditModal={handleOpenAuditModal}
            onNavigate={navigateTo}
          />
          <FloatingWhatsApp />
        </div>
        <GrowthAuditModal
          isOpen={auditModalOpen}
          onClose={handleCloseAuditModal}
          initialIndustry={activeIndustry}
        />
      </>
    );
  }

  return (
    <>
      {/* SEO Schema injection */}
      <SeoStructuredData route={currentRoute} />

      {/* Global Layout (Preserved for /Industries/Healthcare) */}
      <Layout
        activeIndustry={activeIndustry}
        onSelectIndustry={handleSelectIndustry}
        onOpenAuditModal={handleOpenAuditModal}
        currentRoute={currentRoute}
        onNavigate={navigateTo}
      >
        <HomePage
          activeIndustry={activeIndustry}
          onSelectIndustry={handleSelectIndustry}
          onOpenAuditModal={handleOpenAuditModal}
        />
      </Layout>

      {/* Confidential Growth Audit Modal */}
      <GrowthAuditModal
        isOpen={auditModalOpen}
        onClose={handleCloseAuditModal}
        initialIndustry={activeIndustry}
      />
    </>
  );
}


