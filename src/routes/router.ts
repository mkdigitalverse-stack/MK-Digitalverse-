/**
 * Application Router Strategy & Navigation Hooks
 * Standardized client-side route management and smooth scroll anchor dispatcher.
 *
 * GLOBAL TRACKING NOTICE:
 * Google Tag Manager (GTM-KMHLT7VV) is installed at the application/document level (index.html).
 * Do not paste the GTM "<head>" or "<body>" snippets into individual pages or components.
 * Every new route automatically inherits the global GTM implementation.
 */

import { useState, useEffect, useCallback } from 'react';

export type AppRoute = 'home' | 'healthcare' | 'about' | 'services' | 'service-web-design' | 'industries' | 'blogs' | 'contact' | 'design-system' | 'admin-leads' | '404';

export const HEALTHCARE_ROUTE_PATH = '/Industries/Healthcare';
const HEALTHCARE_ROUTE_PATH_LOWER = '/industries/healthcare';
export const SERVICES_ROUTE_PATH = '/services';
export const WEBSITE_DESIGN_SERVICE_ROUTE_PATH = '/services/website-design-development';
export const INDUSTRIES_ROUTE_PATH = '/industries';
export const BLOGS_ROUTE_PATH = '/blogs';
export const CONTACT_ROUTE_PATH = '/contact';

export interface RouteState {
  currentRoute: AppRoute;
  anchor: string | null;
  navigateTo: (route: AppRoute, anchor?: string) => void;
  scrollToAnchor: (anchorId: string) => void;
}

function normalizePathname(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.length > 1 && lower.endsWith('/')) {
    return lower.replace(/\/+$/, '');
  }
  return lower;
}

function parseAnchorFromHash(hash: string): string | null {
  if (!hash || hash === '#' || hash.includes('/')) {
    return null;
  }
  const clean = hash.replace(/^#/, '').trim();
  return clean || null;
}

function resolveRoute(pathname: string, hash: string): {
  route: AppRoute;
  anchor: string | null;
  canonicalizeTo?: string;
} {
  const cleanHash = hash.toLowerCase();
  const normalizedHash = cleanHash.length > 2 && cleanHash.endsWith('/')
    ? cleanHash.replace(/\/+$/, '')
    : cleanHash;
  const cleanPath = normalizePathname(pathname);

  const isAdminOrLogin =
    cleanHash.includes('/admin') ||
    cleanHash.includes('/login') ||
    cleanHash === '#admin' ||
    cleanHash === '#login' ||
    cleanHash === '#admin/leads' ||
    cleanPath.startsWith('/admin') ||
    cleanPath.startsWith('/login');

  if (isAdminOrLogin) {
    return { route: 'admin-leads', anchor: null };
  }

  if (
    cleanHash.includes('/design-system') ||
    cleanHash === '#design-system' ||
    cleanPath === '/design-system'
  ) {
    return { route: 'design-system', anchor: null };
  }

  if (
    cleanHash.includes('/about') ||
    cleanHash === '#about' ||
    cleanPath === '/about'
  ) {
    return { route: 'about', anchor: null };
  }

  const isWebDesignServiceHash = normalizedHash === `#${WEBSITE_DESIGN_SERVICE_ROUTE_PATH}`;
  const isWebDesignServicePath = cleanPath === WEBSITE_DESIGN_SERVICE_ROUTE_PATH;

  if (isWebDesignServicePath || isWebDesignServiceHash) {
    const hashAnchor = isWebDesignServiceHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== WEBSITE_DESIGN_SERVICE_ROUTE_PATH || isWebDesignServiceHash;
    const canonicalUrl = `${WEBSITE_DESIGN_SERVICE_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'service-web-design',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  const isServicesHash = normalizedHash === `#${SERVICES_ROUTE_PATH}`;
  const isServicesPath = cleanPath === SERVICES_ROUTE_PATH;

  if (isServicesPath || isServicesHash) {
    const hashAnchor = isServicesHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== SERVICES_ROUTE_PATH || isServicesHash;
    const canonicalUrl = `${SERVICES_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'services',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  const isHealthcareHash =
    normalizedHash === `#${HEALTHCARE_ROUTE_PATH_LOWER}`;
  const isHealthcarePath = cleanPath === HEALTHCARE_ROUTE_PATH_LOWER;

  if (isHealthcarePath || isHealthcareHash) {
    const hashAnchor = isHealthcareHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== HEALTHCARE_ROUTE_PATH || isHealthcareHash;
    const canonicalUrl = `${HEALTHCARE_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'healthcare',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  const isIndustriesHash = normalizedHash === `#${INDUSTRIES_ROUTE_PATH}`;
  const isIndustriesPath = cleanPath === INDUSTRIES_ROUTE_PATH;

  if (isIndustriesPath || isIndustriesHash) {
    const hashAnchor = isIndustriesHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== INDUSTRIES_ROUTE_PATH || isIndustriesHash;
    const canonicalUrl = `${INDUSTRIES_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'industries',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  const isBlogsHash = normalizedHash === `#${BLOGS_ROUTE_PATH}`;
  const isBlogsPath = cleanPath === BLOGS_ROUTE_PATH;

  if (isBlogsPath || isBlogsHash) {
    const hashAnchor = isBlogsHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== BLOGS_ROUTE_PATH || isBlogsHash;
    const canonicalUrl = `${BLOGS_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'blogs',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  const isContactHash = normalizedHash === `#${CONTACT_ROUTE_PATH}`;
  const isContactPath = cleanPath === CONTACT_ROUTE_PATH;

  if (isContactPath || isContactHash) {
    const hashAnchor = isContactHash ? null : parseAnchorFromHash(hash);
    const needsCanonicalPath =
      pathname !== CONTACT_ROUTE_PATH || isContactHash;
    const canonicalUrl = `${CONTACT_ROUTE_PATH}${hashAnchor ? `#${hashAnchor}` : ''}`;

    return {
      route: 'contact',
      anchor: hashAnchor,
      canonicalizeTo: needsCanonicalPath ? canonicalUrl : undefined
    };
  }

  if (
    hash.startsWith('#/') &&
    hash !== '#/' &&
    !cleanHash.startsWith('#/design-system') &&
    !cleanHash.startsWith('#/about') &&
    !cleanHash.startsWith('#/services') &&
    normalizedHash !== `#${WEBSITE_DESIGN_SERVICE_ROUTE_PATH}` &&
    normalizedHash !== `#${INDUSTRIES_ROUTE_PATH}` &&
    normalizedHash !== `#${BLOGS_ROUTE_PATH}` &&
    normalizedHash !== `#${CONTACT_ROUTE_PATH}` &&
    !cleanHash.startsWith('#/admin') &&
    !cleanHash.startsWith('#/login') &&
    normalizedHash !== `#${HEALTHCARE_ROUTE_PATH_LOWER}`
  ) {
    return { route: '404', anchor: null };
  }

  if (
    cleanPath !== '/' &&
    cleanPath !== '' &&
    cleanPath !== '/index.html' &&
    cleanPath !== '/design-system' &&
    cleanPath !== '/about' &&
    cleanPath !== SERVICES_ROUTE_PATH &&
    cleanPath !== WEBSITE_DESIGN_SERVICE_ROUTE_PATH &&
    cleanPath !== INDUSTRIES_ROUTE_PATH &&
    cleanPath !== BLOGS_ROUTE_PATH &&
    cleanPath !== CONTACT_ROUTE_PATH &&
    cleanPath !== HEALTHCARE_ROUTE_PATH_LOWER &&
    !cleanPath.startsWith('/admin') &&
    !cleanPath.startsWith('/login')
  ) {
    return { route: '404', anchor: null };
  }

  return {
    route: 'home',
    anchor: parseAnchorFromHash(hash)
  };
}

function getInitialRoute(): { route: AppRoute; anchor: string | null } {
  if (typeof window === 'undefined') {
    return { route: 'home', anchor: null };
  }
  const resolved = resolveRoute(window.location.pathname, window.location.hash);
  return { route: resolved.route, anchor: resolved.anchor };
}

export function getRouteHref(route: AppRoute, targetAnchor?: string): string {
  const hashPart = targetAnchor ? `#${targetAnchor}` : '';
  if (route === 'healthcare') {
    return `${HEALTHCARE_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'about') {
    return `/about${hashPart}`;
  }
  if (route === 'service-web-design') {
    return `${WEBSITE_DESIGN_SERVICE_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'services') {
    return `${SERVICES_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'industries') {
    return `${INDUSTRIES_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'blogs') {
    return `${BLOGS_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'contact') {
    return `${CONTACT_ROUTE_PATH}${hashPart}`;
  }
  if (route === 'design-system') {
    return '#/design-system';
  }
  if (route === 'admin-leads') {
    return '#/admin/leads';
  }
  return `/${hashPart}`;
}

export function useRouter(): RouteState {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => getInitialRoute().route);
  const [anchor, setAnchor] = useState<string | null>(() => getInitialRoute().anchor);

  const scrollToAnchor = useCallback((anchorId: string) => {
    const element = document.getElementById(anchorId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const parseUrl = () => {
      const resolved = resolveRoute(window.location.pathname, window.location.hash);

      if (resolved.canonicalizeTo) {
        const currentFull = `${window.location.pathname}${window.location.hash}`;
        if (currentFull !== resolved.canonicalizeTo) {
          window.history.replaceState(window.history.state, '', resolved.canonicalizeTo);
        }
      }

      setCurrentRoute(resolved.route);
      setAnchor(resolved.anchor);

      if (resolved.anchor) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(resolved.anchor!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      } else if (resolved.route === 'about' || resolved.route === 'services' || resolved.route === 'service-web-design' || resolved.route === 'industries' || resolved.route === 'blogs' || resolved.route === 'contact' || resolved.route === 'home' || resolved.route === 'healthcare') {
        window.scrollTo(0, 0);
      }
    };

    parseUrl();
    window.addEventListener('hashchange', parseUrl);
    window.addEventListener('popstate', parseUrl);

    return () => {
      window.removeEventListener('hashchange', parseUrl);
      window.removeEventListener('popstate', parseUrl);
    };
  }, []);

  useEffect(() => {
    if (!anchor) return;
    if (currentRoute !== 'home' && currentRoute !== 'healthcare' && currentRoute !== 'services' && currentRoute !== 'service-web-design' && currentRoute !== 'industries' && currentRoute !== 'blogs' && currentRoute !== 'contact') return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [currentRoute, anchor]);

  const navigateTo = useCallback((route: AppRoute, targetAnchor?: string) => {
    if (route === 'admin-leads') {
      window.location.hash = '#/admin/leads';
      setCurrentRoute('admin-leads');
      setAnchor(null);
      return;
    }

    if (route === 'design-system') {
      window.location.hash = '#/design-system';
      setCurrentRoute('design-system');
      setAnchor(null);
      return;
    }

    const nextUrl = getRouteHref(route, targetAnchor);
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    const isSameRoute = route === currentRoute;

    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentRoute(route);
    setAnchor(targetAnchor ?? null);

    if (targetAnchor) {
      if (isSameRoute) {
        scrollToAnchor(targetAnchor);
      } else {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => scrollToAnchor(targetAnchor), 60);
        });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentRoute, scrollToAnchor]);

  return {
    currentRoute,
    anchor,
    navigateTo,
    scrollToAnchor
  };
}
