import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  messages,
  type LocaleId,
  type MessageKey,
} from "./locales";

const LANG_KEY = "bw_lang";
const LANG_MAX_AGE = 60 * 60 * 24 * 365; // 1 year
const LANG_STORAGE_KEY = "bw_lang";

let activeLocale: LocaleId = "en";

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

function readLangCookie(): LocaleId | null {
  const parts = document.cookie ? document.cookie.split(";") : [];
  for (const partRaw of parts) {
    const part = partRaw.trim();
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    if (part.slice(0, eq) !== LANG_KEY) continue;
    try {
      const decoded = decodeURIComponent(part.slice(eq + 1));
      if (isLocaleId(decoded)) {
        return decoded;
      }
    } catch {
      return null;
    }
  }
  return null;
}

function readLangLocal(): LocaleId | null {
  try {
    const value = localStorage.getItem(LANG_STORAGE_KEY);
    if (value && isLocaleId(value)) {
      return value;
    }
  } catch {
    // ignore
  }
  return null;
}

function writeLangCookie(locale: LocaleId): void {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${LANG_KEY}=${encodeURIComponent(locale)}` +
    "; Path=/" +
    `; Max-Age=${LANG_MAX_AGE}` +
    "; SameSite=Lax" +
    secure +
    sharedDomainAttr();
}

function writeLangLocal(locale: LocaleId): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, locale);
  } catch {
    // ignore
  }
}

function persistLocale(locale: LocaleId): void {
  writeLangCookie(locale);
  writeLangLocal(locale);
}

function isLocaleId(value: string): value is LocaleId {
  return (SUPPORTED_LOCALES as string[]).includes(value);
}

function resolveInitialLocale(): LocaleId {
  const fromCookie = readLangCookie();
  if (fromCookie) {
    return fromCookie;
  }
  const fromLocal = readLangLocal();
  if (fromLocal) {
    writeLangCookie(fromLocal);
    return fromLocal;
  }
  const nav = navigator.language?.split("-")[0]?.toLowerCase() ?? "";
  if (isLocaleId(nav)) {
    return nav;
  }
  return "en";
}

export function getLocale(): LocaleId {
  return activeLocale;
}

export function t(key: MessageKey): string {
  return messages[activeLocale][key] ?? messages.en[key];
}

function applyDocumentMeta(): void {
  document.documentElement.lang = activeLocale;
  document.title = t("meta.title");
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (desc) {
    desc.content = t("meta.description");
  }
}

function applyTranslations(): void {
  document.querySelectorAll<HTMLElement>("[data-i18n-key]").forEach((el) => {
    const key = el.getAttribute("data-i18n-key");
    if (!key || !(key in messages.en)) {
      return;
    }
    el.textContent = t(key as MessageKey);
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (!key || !(key in messages.en)) {
      return;
    }
    el.setAttribute("aria-label", t(key as MessageKey));
  });

  applyDocumentMeta();
}

function updateSwitcherUi(root: HTMLElement): void {
  const current = root.querySelector<HTMLElement>("[data-lang-current]");
  const { flag, nativeName } = LOCALE_LABELS[activeLocale];
  if (current) {
    current.textContent = `${flag} ${nativeName}`;
  }

  root.querySelectorAll<HTMLButtonElement>("[data-lang-option]").forEach((btn) => {
    const locale = btn.getAttribute("data-lang-option");
    const selected = locale === activeLocale;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
    if (selected) {
      btn.classList.add("is-active");
    } else {
      btn.classList.remove("is-active");
    }
  });
}

function closeMenu(root: HTMLElement, toggle: HTMLButtonElement): void {
  const menu = root.querySelector<HTMLElement>("[data-lang-menu]");
  if (menu) {
    menu.hidden = true;
  }
  toggle.setAttribute("aria-expanded", "false");
}

function openMenu(root: HTMLElement, toggle: HTMLButtonElement): void {
  const menu = root.querySelector<HTMLElement>("[data-lang-menu]");
  if (menu) {
    menu.hidden = false;
  }
  toggle.setAttribute("aria-expanded", "true");
}

export function setLocale(locale: LocaleId): void {
  if (!isLocaleId(locale)) {
    return;
  }
  if (locale !== activeLocale) {
    activeLocale = locale;
    persistLocale(locale);
    applyTranslations();
  }
  const switcher = document.querySelector<HTMLElement>("[data-lang-switcher]");
  if (switcher) {
    const toggle = switcher.querySelector<HTMLButtonElement>("[data-lang-toggle]");
    if (toggle) {
      updateSwitcherUi(switcher);
      closeMenu(switcher, toggle);
    }
  }
}

function initLanguageSwitcher(): void {
  const root = document.querySelector<HTMLElement>("[data-lang-switcher]");
  if (!root) {
    return;
  }

  const toggle = root.querySelector<HTMLButtonElement>("[data-lang-toggle]");
  if (!toggle) {
    return;
  }

  updateSwitcherUi(root);

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    if (expanded) {
      closeMenu(root, toggle);
    } else {
      openMenu(root, toggle);
    }
  });

  root.querySelectorAll<HTMLButtonElement>("[data-lang-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const locale = btn.getAttribute("data-lang-option");
      if (locale && isLocaleId(locale)) {
        setLocale(locale);
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Node)) {
      return;
    }
    if (!root.contains(event.target)) {
      closeMenu(root, toggle);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu(root, toggle);
    }
  });
}

export function initI18n(): void {
  activeLocale = resolveInitialLocale();
  persistLocale(activeLocale);
  applyTranslations();
  initLanguageSwitcher();
}