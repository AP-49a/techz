import { useCallback, useEffect, useState } from 'react';
import { isDomainId, type DomainId } from '../data/domains';
import { scrollToTarget } from './useSmoothScroll';

const DOMAIN_HASH_PREFIX = '#domain-';

export function parseDomainFromHash(hash: string): DomainId | null {
  if (!hash.startsWith(DOMAIN_HASH_PREFIX)) return null;
  const candidate = hash.slice(DOMAIN_HASH_PREFIX.length);
  return isDomainId(candidate) ? candidate : null;
}

/**
 * Syncs selected domain state with deep links like `#domain-iot-robotics`.
 * On initial load or hashchange, reveals the matching domain before scrolling smoothly to it.
 */
export function useDomainHashSelection(defaultDomain: DomainId = 'iot-robotics') {
  const [selectedDomainId, setSelectedDomainId] = useState<DomainId>(() => {
    if (typeof window === 'undefined') return defaultDomain;
    return parseDomainFromHash(window.location.hash) ?? defaultDomain;
  });

  const scrollToDomain = useCallback((domainId: DomainId, behavior: ScrollBehavior = 'smooth') => {
    const desktopTarget = document.getElementById(`domain-${domainId}`);
    const mobileTarget = document.getElementById(`mobile-domain-${domainId}`);
    const visibleTarget =
      desktopTarget && desktopTarget.offsetParent !== null
        ? desktopTarget
        : mobileTarget && mobileTarget.offsetParent !== null
          ? mobileTarget
          : document.getElementById('domains');
    if (visibleTarget) {
      scrollToTarget(visibleTarget, { immediate: behavior === 'auto' });
    }
  }, []);

  const selectDomain = useCallback(
    (domainId: DomainId, options?: { scroll?: boolean; updateHash?: boolean }) => {
      setSelectedDomainId(domainId);

      if (options?.updateHash !== false && typeof window !== 'undefined') {
        const nextHash = `#domain-${domainId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }

      if (options?.scroll) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Wait a frame so the newly revealed disclosure/panel has final layout before scrolling
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToDomain(domainId, prefersReduced ? 'auto' : 'smooth');
          });
        });
      }
    },
    [scrollToDomain],
  );

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseDomainFromHash(window.location.hash);
      if (parsed) {
        setSelectedDomainId(parsed);
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        requestAnimationFrame(() => {
          scrollToDomain(parsed, prefersReduced ? 'auto' : 'smooth');
        });
      }
    };

    // Initial deep-link reveal on load
    const initial = parseDomainFromHash(window.location.hash);
    if (initial) {
      setSelectedDomainId(initial);
      const timer = window.setTimeout(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollToDomain(initial, prefersReduced ? 'auto' : 'smooth');
      }, 60);
      window.addEventListener('hashchange', handleHashChange);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('hashchange', handleHashChange);
      };
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToDomain]);

  return { selectedDomainId, selectDomain };
}
