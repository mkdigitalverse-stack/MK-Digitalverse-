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

export type AppRoute = 'home' | 'healthcare' | 'about' | 'design-system' | 'admin-leads' | '404';

export const HEALTHCARE_ROUTE_PATH = '/Industries/Healthcare';
const HEALTHCARE_ROUTE_PATH_LOWER = '/industries/healthcare';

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

  if (
    hash.startsWith('#/') &&
    hash !== '#/' &&
    !cleanHash.startsWith('#/design-system') &&
    !cleanHash.startsWith('#/about') &&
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
      } else if (resolved.route === 'about' || resolved.route === 'home' || resolved.route === 'healthcare') {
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
    if (currentRoute !== 'home' && currentRoute !== 'healthcare') return;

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
