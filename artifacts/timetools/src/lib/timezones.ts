export interface TimezoneOption {
  value: string;
  label: string;
  city: string;
  country: string;
  /** ISO 3166-1 alpha-2 code, used to localize the country name via Intl.DisplayNames. */
  countryCode?: string;
  region: string;
}

export const TIMEZONES: TimezoneOption[] = [
  // UTC
  { value: "UTC", label: "UTC — Coordinated Universal Time", city: "UTC", country: "Universal", region: "UTC" },
  // Americas
  { value: "America/New_York", label: "New York — EST/EDT", city: "New York", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Los_Angeles", label: "Los Angeles — PST/PDT", city: "Los Angeles", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Chicago", label: "Chicago — CST/CDT", city: "Chicago", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Denver", label: "Denver — MST/MDT", city: "Denver", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Phoenix", label: "Phoenix — MST", city: "Phoenix", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Anchorage", label: "Anchorage — AKST/AKDT", city: "Anchorage", country: "United States", countryCode: "US", region: "Americas" },
  { value: "Pacific/Honolulu", label: "Honolulu — HST", city: "Honolulu", country: "United States", countryCode: "US", region: "Americas" },
  { value: "America/Toronto", label: "Toronto — EST/EDT", city: "Toronto", country: "Canada", countryCode: "CA", region: "Americas" },
  { value: "America/Vancouver", label: "Vancouver — PST/PDT", city: "Vancouver", country: "Canada", countryCode: "CA", region: "Americas" },
  { value: "America/Halifax", label: "Halifax — AST/ADT", city: "Halifax", country: "Canada", countryCode: "CA", region: "Americas" },
  { value: "America/Mexico_City", label: "Mexico City — CST/CDT", city: "Mexico City", country: "Mexico", countryCode: "MX", region: "Americas" },
  { value: "America/Sao_Paulo", label: "Sao Paulo — BRT", city: "Sao Paulo", country: "Brazil", countryCode: "BR", region: "Americas" },
  { value: "America/Buenos_Aires", label: "Buenos Aires — ART", city: "Buenos Aires", country: "Argentina", countryCode: "AR", region: "Americas" },
  { value: "America/Bogota", label: "Bogota — COT", city: "Bogota", country: "Colombia", countryCode: "CO", region: "Americas" },
  { value: "America/Lima", label: "Lima — PET", city: "Lima", country: "Peru", countryCode: "PE", region: "Americas" },
  { value: "America/Santiago", label: "Santiago — CLT", city: "Santiago", country: "Chile", countryCode: "CL", region: "Americas" },
  { value: "America/Caracas", label: "Caracas — VET", city: "Caracas", country: "Venezuela", countryCode: "VE", region: "Americas" },
  // Europe
  { value: "Europe/London", label: "London — GMT/BST", city: "London", country: "United Kingdom", countryCode: "GB", region: "Europe" },
  { value: "Europe/Paris", label: "Paris — CET/CEST", city: "Paris", country: "France", countryCode: "FR", region: "Europe" },
  { value: "Europe/Berlin", label: "Berlin — CET/CEST", city: "Berlin", country: "Germany", countryCode: "DE", region: "Europe" },
  { value: "Europe/Madrid", label: "Madrid — CET/CEST", city: "Madrid", country: "Spain", countryCode: "ES", region: "Europe" },
  { value: "Europe/Rome", label: "Rome — CET/CEST", city: "Rome", country: "Italy", countryCode: "IT", region: "Europe" },
  { value: "Europe/Amsterdam", label: "Amsterdam — CET/CEST", city: "Amsterdam", country: "Netherlands", countryCode: "NL", region: "Europe" },
  { value: "Europe/Brussels", label: "Brussels — CET/CEST", city: "Brussels", country: "Belgium", countryCode: "BE", region: "Europe" },
  { value: "Europe/Stockholm", label: "Stockholm — CET/CEST", city: "Stockholm", country: "Sweden", countryCode: "SE", region: "Europe" },
  { value: "Europe/Oslo", label: "Oslo — CET/CEST", city: "Oslo", country: "Norway", countryCode: "NO", region: "Europe" },
  { value: "Europe/Copenhagen", label: "Copenhagen — CET/CEST", city: "Copenhagen", country: "Denmark", countryCode: "DK", region: "Europe" },
  { value: "Europe/Warsaw", label: "Warsaw — CET/CEST", city: "Warsaw", country: "Poland", countryCode: "PL", region: "Europe" },
  { value: "Europe/Prague", label: "Prague — CET/CEST", city: "Prague", country: "Czech Republic", countryCode: "CZ", region: "Europe" },
  { value: "Europe/Vienna", label: "Vienna — CET/CEST", city: "Vienna", country: "Austria", countryCode: "AT", region: "Europe" },
  { value: "Europe/Zurich", label: "Zurich — CET/CEST", city: "Zurich", country: "Switzerland", countryCode: "CH", region: "Europe" },
  { value: "Europe/Helsinki", label: "Helsinki — EET/EEST", city: "Helsinki", country: "Finland", countryCode: "FI", region: "Europe" },
  { value: "Europe/Athens", label: "Athens — EET/EEST", city: "Athens", country: "Greece", countryCode: "GR", region: "Europe" },
  { value: "Europe/Istanbul", label: "Istanbul — TRT", city: "Istanbul", country: "Turkey", countryCode: "TR", region: "Europe" },
  { value: "Europe/Moscow", label: "Moscow — MSK", city: "Moscow", country: "Russia", countryCode: "RU", region: "Europe" },
  { value: "Europe/Kyiv", label: "Kyiv — EET/EEST", city: "Kyiv", country: "Ukraine", countryCode: "UA", region: "Europe" },
  { value: "Europe/Lisbon", label: "Lisbon — WET/WEST", city: "Lisbon", country: "Portugal", countryCode: "PT", region: "Europe" },
  { value: "Europe/Dublin", label: "Dublin — GMT/IST", city: "Dublin", country: "Ireland", countryCode: "IE", region: "Europe" },
  { value: "Europe/Budapest", label: "Budapest — CET/CEST", city: "Budapest", country: "Hungary", countryCode: "HU", region: "Europe" },
  { value: "Europe/Bucharest", label: "Bucharest — EET/EEST", city: "Bucharest", country: "Romania", countryCode: "RO", region: "Europe" },
  // Asia
  { value: "Asia/Dubai", label: "Dubai — GST", city: "Dubai", country: "UAE", countryCode: "AE", region: "Asia" },
  { value: "Asia/Riyadh", label: "Riyadh — AST", city: "Riyadh", country: "Saudi Arabia", countryCode: "SA", region: "Asia" },
  { value: "Asia/Tehran", label: "Tehran — IRST", city: "Tehran", country: "Iran", countryCode: "IR", region: "Asia" },
  { value: "Asia/Kolkata", label: "Mumbai / Delhi — IST", city: "Mumbai", country: "India", countryCode: "IN", region: "Asia" },
  { value: "Asia/Karachi", label: "Karachi — PKT", city: "Karachi", country: "Pakistan", countryCode: "PK", region: "Asia" },
  { value: "Asia/Dhaka", label: "Dhaka — BST", city: "Dhaka", country: "Bangladesh", countryCode: "BD", region: "Asia" },
  { value: "Asia/Colombo", label: "Colombo — SLST", city: "Colombo", country: "Sri Lanka", countryCode: "LK", region: "Asia" },
  { value: "Asia/Bangkok", label: "Bangkok — ICT", city: "Bangkok", country: "Thailand", countryCode: "TH", region: "Asia" },
  { value: "Asia/Singapore", label: "Singapore — SGT", city: "Singapore", country: "Singapore", countryCode: "SG", region: "Asia" },
  { value: "Asia/Hong_Kong", label: "Hong Kong — HKT", city: "Hong Kong", country: "Hong Kong", countryCode: "HK", region: "Asia" },
  { value: "Asia/Shanghai", label: "Shanghai / Beijing — CST", city: "Shanghai", country: "China", countryCode: "CN", region: "Asia" },
  { value: "Asia/Tokyo", label: "Tokyo — JST", city: "Tokyo", country: "Japan", countryCode: "JP", region: "Asia" },
  { value: "Asia/Seoul", label: "Seoul — KST", city: "Seoul", country: "South Korea", countryCode: "KR", region: "Asia" },
  { value: "Asia/Taipei", label: "Taipei — CST", city: "Taipei", country: "Taiwan", countryCode: "TW", region: "Asia" },
  { value: "Asia/Kuala_Lumpur", label: "Kuala Lumpur — MYT", city: "Kuala Lumpur", country: "Malaysia", countryCode: "MY", region: "Asia" },
  { value: "Asia/Jakarta", label: "Jakarta — WIB", city: "Jakarta", country: "Indonesia", countryCode: "ID", region: "Asia" },
  { value: "Asia/Manila", label: "Manila — PHT", city: "Manila", country: "Philippines", countryCode: "PH", region: "Asia" },
  { value: "Asia/Ho_Chi_Minh", label: "Ho Chi Minh — ICT", city: "Ho Chi Minh", country: "Vietnam", countryCode: "VN", region: "Asia" },
  { value: "Asia/Kathmandu", label: "Kathmandu — NPT", city: "Kathmandu", country: "Nepal", countryCode: "NP", region: "Asia" },
  { value: "Asia/Almaty", label: "Almaty — ALMT", city: "Almaty", country: "Kazakhstan", countryCode: "KZ", region: "Asia" },
  { value: "Asia/Tashkent", label: "Tashkent — UZT", city: "Tashkent", country: "Uzbekistan", countryCode: "UZ", region: "Asia" },
  { value: "Asia/Yekaterinburg", label: "Yekaterinburg — YEKT", city: "Yekaterinburg", country: "Russia", countryCode: "RU", region: "Asia" },
  // Africa
  { value: "Africa/Cairo", label: "Cairo — EET", city: "Cairo", country: "Egypt", countryCode: "EG", region: "Africa" },
  { value: "Africa/Lagos", label: "Lagos — WAT", city: "Lagos", country: "Nigeria", countryCode: "NG", region: "Africa" },
  { value: "Africa/Johannesburg", label: "Johannesburg — SAST", city: "Johannesburg", country: "South Africa", countryCode: "ZA", region: "Africa" },
  { value: "Africa/Nairobi", label: "Nairobi — EAT", city: "Nairobi", country: "Kenya", countryCode: "KE", region: "Africa" },
  { value: "Africa/Casablanca", label: "Casablanca — WET", city: "Casablanca", country: "Morocco", countryCode: "MA", region: "Africa" },
  { value: "Africa/Accra", label: "Accra — GMT", city: "Accra", country: "Ghana", countryCode: "GH", region: "Africa" },
  // Oceania
  { value: "Australia/Sydney", label: "Sydney — AEST/AEDT", city: "Sydney", country: "Australia", countryCode: "AU", region: "Oceania" },
  { value: "Australia/Melbourne", label: "Melbourne — AEST/AEDT", city: "Melbourne", country: "Australia", countryCode: "AU", region: "Oceania" },
  { value: "Australia/Perth", label: "Perth — AWST", city: "Perth", country: "Australia", countryCode: "AU", region: "Oceania" },
  { value: "Australia/Brisbane", label: "Brisbane — AEST", city: "Brisbane", country: "Australia", countryCode: "AU", region: "Oceania" },
  { value: "Australia/Adelaide", label: "Adelaide — ACST/ACDT", city: "Adelaide", country: "Australia", countryCode: "AU", region: "Oceania" },
  { value: "Pacific/Auckland", label: "Auckland — NZST/NZDT", city: "Auckland", country: "New Zealand", countryCode: "NZ", region: "Oceania" },
  { value: "Pacific/Honolulu", label: "Honolulu — HST", city: "Honolulu", country: "United States", countryCode: "US", region: "Oceania" },
];

export function getUtcOffset(timezone: string, date: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "shortOffset",
    });
    const parts = formatter.formatToParts(date);
    return parts.find((p) => p.type === "timeZoneName")?.value ?? "UTC";
  } catch {
    return "UTC";
  }
}

/** True if Intl accepts the IANA zone id (share links can carry any string). */
export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** "YYYY-MM-DD" naming a real calendar day. */
export function isValidDateString(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s);
}

/** "HH:MM", 24-hour. */
export function isValidTimeString(s: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
}

export function parseInTimezone(dateStr: string, timeStr: string, tz: string): Date {
  const isoString = `${dateStr}T${timeStr}:00`;
  const utcGuess = new Date(isoString + "Z");
  // A cleared date input gives "", which makes Intl.format() throw below.
  if (Number.isNaN(utcGuess.getTime())) return utcGuess;

  const localInTz = new Intl.DateTimeFormat("sv-SE", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
    .format(utcGuess)
    .replace(" ", "T");

  const desiredMs = utcGuess.getTime();
  const actualMs = new Date(localInTz + "Z").getTime();
  const diffMs = desiredMs - actualMs;

  return new Date(utcGuess.getTime() + diffMs);
}

export function formatInTimezone(
  date: Date,
  timezone: string,
  options: Intl.DateTimeFormatOptions
): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: timezone }).format(date);
}

export function getUserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "America/New_York";
  }
}

export function findTimezone(tzValue: string): TimezoneOption | undefined {
  return TIMEZONES.find((t) => t.value === tzValue);
}
