const CONSENT_KEY = "bw_cookie_consent";
const MEASUREMENT_ID = (import.meta.env.PUBLIC_GA4_MEASUREMENT_ID as string | undefined)?.trim() ?? "";

type ConsentValue = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readConsent(): ConsentValue | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === "accepted" || value === "declined") {
      return value;
    }
  } catch {
    // localStorage may be unavailable; treat as no consent.
  }
  return null;
}

function writeConsent(value: ConsentValue): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ignore persistence failures; session still respects the choice.
  }
}

function loadGtag(measurementId: string): void {
  if (document.getElementById("bw-ga4-gtag")) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  // GA4 requires the Arguments object (not a rest-params Array).
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.id = "bw-ga4-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

function hideBanner(banner: HTMLElement): void {
  banner.hidden = true;
  banner.setAttribute("aria-hidden", "true");
}

function showBanner(banner: HTMLElement): void {
  banner.hidden = false;
  banner.removeAttribute("aria-hidden");
}

/**
 * Consent-gated GA4. When PUBLIC_GA4_MEASUREMENT_ID is empty, no banner and no gtag.
 */
export function initAnalytics(): void {
  if (!MEASUREMENT_ID) {
    return;
  }

  const banner = document.getElementById("cookie-consent");
  if (!(banner instanceof HTMLElement)) {
    return;
  }

  const existing = readConsent();
  if (existing === "accepted") {
    loadGtag(MEASUREMENT_ID);
    hideBanner(banner);
    return;
  }
  if (existing === "declined") {
    hideBanner(banner);
    return;
  }

  showBanner(banner);

  const accept = banner.querySelector<HTMLButtonElement>("[data-consent-accept]");
  const decline = banner.querySelector<HTMLButtonElement>("[data-consent-decline]");

  accept?.addEventListener("click", () => {
    writeConsent("accepted");
    loadGtag(MEASUREMENT_ID);
    hideBanner(banner);
  });

  decline?.addEventListener("click", () => {
    writeConsent("declined");
    hideBanner(banner);
  });
}
