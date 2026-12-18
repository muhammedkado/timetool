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

/** Intl.DateTimeFormat#format throws a RangeError on an invalid date (toLocale*String does not). */
const isInvalid = (date: Date | number) => Number.isNaN(typeof date === "number" ? date : date.getTime());
const INVALID = "\u2014";

export function formatDate(
  date: Date | number,
  lang: string,
  options: Intl.DateTimeFormatOptions,
): string {
  if (isInvalid(date)) return INVALID;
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

export type HourCycle = 12 | 24;

/** The locale's own clock convention, e.g. 12h for en/ar/hi, 24h for tr/fr/es/zh. */
export function defaultHourCycle(lang: string): HourCycle {
  try {
    const hc = new Intl.DateTimeFormat(intlLocale(lang), { hour: "numeric" }).resolvedOptions().hourCycle;
    return hc === "h11" || hc === "h12" ? 12 : 24;
  } catch {
    return 24;
  }
}

/**
 * Format a clock time with an explicit hour cycle. Uses hourCycle h12/h23
 * rather than hour12, because hour12:false renders midnight as "24:05" in
 * en-US and hour12:true renders "00:05 AM" in fr/es/tr/zh.
 */
export function formatTime(
  date: Date | number,
  lang: string,
  hourCycle: HourCycle,
  options: Pick<Intl.DateTimeFormatOptions, "timeZone" | "second"> = {},
): string {
  if (isInvalid(date)) return INVALID;
  return new Intl.DateTimeFormat(intlLocale(lang), {
    hour: "2-digit",
    minute: "2-digit",
    ...options,
    hourCycle: hourCycle === 12 ? "h12" : "h23",
  }).format(date);
}

/** Localized AM/PM labels and whether the locale writes them before the hour (zh, tr). */
export function dayPeriodLabels(lang: string): { am: string; pm: string; periodFirst: boolean } {
  try {
    const fmt = new Intl.DateTimeFormat(intlLocale(lang), { hour: "numeric", hourCycle: "h12", timeZone: "UTC" });
    const amParts = fmt.formatToParts(Date.UTC(2000, 0, 1, 10));
    const pmParts = fmt.formatToParts(Date.UTC(2000, 0, 1, 14));
    const am = amParts.find((p) => p.type === "dayPeriod")?.value ?? "AM";
    const pm = pmParts.find((p) => p.type === "dayPeriod")?.value ?? "PM";
    const periodIdx = amParts.findIndex((p) => p.type === "dayPeriod");
    const hourIdx = amParts.findIndex((p) => p.type === "hour");
    return { am, pm, periodFirst: periodIdx >= 0 && periodIdx < hourIdx };
  } catch {
    return { am: "AM", pm: "PM", periodFirst: false };
  }
}
