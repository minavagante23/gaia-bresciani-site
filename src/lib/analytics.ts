/** Google Analytics 4 — lo script Google si carica solo dopo consenso analitici */

export const GA_MEASUREMENT_ID = 'G-CE4E4BH1CY';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaPageviewSent?: boolean;
    __gaScriptLoading?: boolean;
  }
}

function ensureGtagStub() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

function injectGtagScript(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`
  );
  if (existing) return Promise.resolve();
  if (window.__gaScriptLoading) {
    return new Promise((resolve) => {
      const check = () => {
        if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`)) {
          resolve();
        } else {
          setTimeout(check, 50);
        }
      };
      check();
    });
  }

  window.__gaScriptLoading = true;
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.onload = () => {
      window.__gaScriptLoading = false;
      resolve();
    };
    script.onerror = () => {
      window.__gaScriptLoading = false;
      reject(new Error('Failed to load Google Analytics'));
    };
    document.head.appendChild(script);
  });
}

/** Attiva GA solo dopo consenso analitici: inject script + consent granted + pageview. */
export async function loadGoogleAnalytics() {
  if (typeof window === 'undefined') return;

  ensureGtagStub();
  try {
    await injectGtagScript();
  } catch {
    return;
  }

  window.gtag?.('js', new Date());
  window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
  window.gtag?.('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    send_page_view: !window.__gaPageviewSent,
  });
  window.__gaPageviewSent = true;
}

/** Revoca analytics: deny storage (se gtag già presente). */
export function disableGoogleAnalytics() {
  if (typeof window === 'undefined') return;
  ensureGtagStub();
  window.gtag?.('consent', 'update', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.__gaPageviewSent = false;
}
