import type { SupportedLang } from "@/i18n";

/**
 * BCP 47 locale passed to Intl for each UI language.
 * Arabic keeps Latin digits so results line up with the date/time inputs and
 * the GMT offsets; drop "-u-nu-latn" to switch to Arabic-Indic digits.
 */
const INTL_LOCALES: Record<SupportedLang, string> = {
  en: "en-US",
  ar: "ar-u-nu-latn",
  tr: "tr-TR",
  fr: "fr-FR",
  es: "es-ES",
  hi: "hi-IN",
  zh: "zh-CN",
};

export function intlLocale(lang: string): string {
  return INTL_LOCALES[lang as SupportedLang] ?? "en-US";
}

export function formatDate(
  date: Date | number,
  lang: string,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(intlLocale(lang), options).format(date);
}

const regionNames = new Map<string, Intl.DisplayNames | null>();

/** Localized country/region name for an ISO 3166-1 alpha-2 code, if Intl supports it. */
export function regionName(code: string, lang: string): string | undefined {
  // Hong Kong's long form is "Hong Kong SAR China" and similar; the short form reads naturally.
  const style = code === "HK" ? "short" : "long";
  const key = `${lang}|${style}`;
  if (!regionNames.has(key)) {
    try {
      regionNames.set(key, new Intl.DisplayNames([intlLocale(lang)], { type: "region", style }));
    } catch {
      regionNames.set(key, null);
    }
  }
  try {
    return regionNames.get(key)?.of(code) ?? undefined;
  } catch {
    return undefined;
  }
}
