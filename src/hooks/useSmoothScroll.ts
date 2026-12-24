import { useEffect } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from './useMotion';

const HEADER_OFFSET_PX = 108;
const ANCHOR_SCROLL_DURATION_S = 1.5;

function easeOutQuartic(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a target element using the active Lenis instance when available,
 * falling back to native scrollIntoView when reduced motion is enabled.
 */
export function scrollToTarget(
  target: HTMLElement | number,
  options?: { immediate?: boolean; offset?: number },
) {
  const offset = options?.offset ?? -HEADER_OFFSET_PX;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      duration: options?.immediate ? 0 : ANCHOR_SCROLL_DURATION_S,
      immediate: options?.immediate ?? false,
      easing: easeOutQuartic,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth', block: 'start' });
  }
}

/**
 * Enables unhurried, silky smooth wheel & anchor scrolling via Lenis.
 * - No scroll locking, no forced snapping, no full-screen transitions.
 * - Native touch scrolling preserved (`syncTouch: false`).
 * - Disabled entirely when `prefers-reduced-motion: reduce` is set.
 * - Automatically stops/starts while modal dialogs lock `body` overflow.
 */
export function useSmoothScroll() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      activeLenis = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.055,
      wheelMultiplier: 0.65,
      smoothWheel: true,
      syncTouch: false,
      overscroll: true,
    });

    activeLenis = lenis;

    // Intercept same-page anchor links for consistent slow glide + preserved history
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = decodeURIComponent(href.slice(1));
      const rawTarget = document.getElementById(targetId);
      const mobileFallback = document.getElementById(`mobile-${targetId}`);
      const targetEl =
        rawTarget && rawTarget.offsetParent !== null
          ? rawTarget
          : mobileFallback && mobileFallback.offsetParent !== null
            ? mobileFallback
            : rawTarget;
      if (!targetEl) return;

      event.preventDefault();

      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }

      if (targetId === 'home') {
        scrollToTarget(0, { offset: 0 });
      } else {
        scrollToTarget(targetEl, { offset: -HEADER_OFFSET_PX });
      }

      // Move focus accessibly for keyboard / skip-link navigation without jumping scroll
      if (targetId === 'main-content') {
        targetEl.setAttribute('tabindex', '-1');
        targetEl.focus({ preventScroll: true });
      }
    };

    document.addEventListener('click', onDocumentClick);

    // Pause Lenis while a modal dialog (e.g. gallery lightbox) locks body scrolling
    const bodyObserver = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      document.removeEventListener('click', onDocumentClick);
      bodyObserver.disconnect();
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [reducedMotion]);
}
