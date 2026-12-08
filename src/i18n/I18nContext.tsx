import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";

export type Locale = "en" | "es" | "fr" | "de" | "zh" | "it" | "ko" | "ja" | "hi";

export interface LocaleInfo {
  code: Locale;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const LOCALES: LocaleInfo[] = [
  { code: "en", label: "English", nativeLabel: "English", flag: "🇬🇧" },
  { code: "es", label: "Spanish", nativeLabel: "Español", flag: "🇪🇸" },
  { code: "fr", label: "French", nativeLabel: "Français", flag: "🇫🇷" },
  { code: "de", label: "German", nativeLabel: "Deutsch", flag: "🇩🇪" },
  { code: "zh", label: "Chinese", nativeLabel: "中文", flag: "🇨🇳" },
  { code: "it", label: "Italian", nativeLabel: "Italiano", flag: "🇮🇹" },
  { code: "ko", label: "Korean", nativeLabel: "한국어", flag: "🇰🇷" },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", flag: "🇯🇵" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", flag: "🇮🇳" },
];

// Flat dot-notation key access
type NestedRecord = { [key: string]: string | NestedRecord };

function getNestedValue(obj: NestedRecord, path: string): string {
  const keys = path.split(".");
  let current: NestedRecord | string = obj;
  for (const key of keys) {
    if (typeof current !== "object" || current === null) return path;
    current = current[key];
  }
  return typeof current === "string" ? current : path;
}

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

// Lazy load translations
const translationModules: Record<Locale, () => Promise<{ default: NestedRecord }>> = {
  en: () => import("@/i18n/en"),
  es: () => import("@/i18n/es"),
  fr: () => import("@/i18n/fr"),
  de: () => import("@/i18n/de"),
  zh: () => import("@/i18n/zh"),
  it: () => import("@/i18n/it"),
  ko: () => import("@/i18n/ko"),
  ja: () => import("@/i18n/ja"),
  hi: () => import("@/i18n/hi"),
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = localStorage.getItem("locale") as Locale;
    if (stored && LOCALES.some((l) => l.code === stored)) return stored;
    // Detect browser language
    const browser = navigator.language.split("-")[0] as Locale;
    if (LOCALES.some((l) => l.code === browser)) return browser;
    return "en";
  });

  const [translations, setTranslations] = useState<NestedRecord>({});
  const [enFallback, setEnFallback] = useState<NestedRecord>({});

  // Load English fallback once
  useEffect(() => {
    translationModules.en().then((mod) => setEnFallback(mod.default));
  }, []);

  // Load current locale translations
  useEffect(() => {
    translationModules[locale]().then((mod) => setTranslations(mod.default));
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("locale", newLocale);
    document.documentElement.lang = newLocale;
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => {
      let value = getNestedValue(translations, key);
      // Fallback to English
      if (value === key && locale !== "en") {
        value = getNestedValue(enFallback, key);
      }
      // Still not found
      if (value === key) return key;
      // Interpolate params
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          value = value.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
      }
      return value;
    },
    [translations, enFallback, locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

const fallbackI18n: I18nContextType = {
  locale: "en",
  setLocale: () => {},
  t: (key: string) => key,
};

export function useI18n() {
  const ctx = useContext(I18nContext);
  // Return fallback during HMR context mismatches instead of crashing
  if (!ctx) return fallbackI18n;
  return ctx;
}
