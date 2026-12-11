const CONSENT_KEY = "bw_cookie_consent";
const CONSENT_MAX_AGE = 60 * 60 * 24 * 183; // ~6 months
const MEASUREMENT_ID =
  (import.meta.env.PUBLIC_GA4_MEASUREMENT_ID as string | undefined)?.trim() ??
  "";

type ConsentValue = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readLocal(): ConsentValue | null {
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

function writeLocal(value: ConsentValue): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ignore persistence failures; session still respects the choice.
  }
}

function readCookie(): ConsentValue | null {
  const parts = document.cookie ? document.cookie.split(";") : [];
  for (const partRaw of parts) {
    const part = partRaw.trim();
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    if (part.slice(0, eq) !== CONSENT_KEY) continue;
    try {
      const decoded = decodeURIComponent(part.slice(eq + 1));
      if (decoded === "accepted" || decoded === "declined") {
        return decoded;
      }
    } catch {
      return null;
    }
  }
  return null;
}

function sharedDomainAttr(): string {
  const host = location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
    return "";
  }
  if (host === "backwark.com" || host.endsWith(".backwark.com")) {
    return "; Domain=.backwark.com";
  }
  return "";
}

function writeCookie(value: ConsentValue): void {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${CONSENT_KEY}=${encodeURIComponent(value)}` +
    "; Path=/" +
    `; Max-Age=${CONSENT_MAX_AGE}` +
    "; SameSite=Lax" +
    secure +
    sharedDomainAttr();
}

function readConsent(): ConsentValue | null {
  const fromCookie = readCookie();
  if (fromCookie) {
    return fromCookie;
  }
  const fromLocal = readLocal();
  if (fromLocal) {
    writeCookie(fromLocal);
    return fromLocal;
  }
  return null;
}

function writeConsent(value: ConsentValue): void {
  writeCookie(value);
  writeLocal(value);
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
