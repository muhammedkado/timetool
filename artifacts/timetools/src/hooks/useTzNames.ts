import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "@/contexts/LangContext";
import { findTimezone, type TimezoneOption } from "@/lib/timezones";
import { regionName } from "@/lib/locale";

/**
 * Localized city and country names for timezone entries.
 * Cities come from the `cities` translation namespace (keyed by IANA id);
 * countries come from Intl.DisplayNames. Both fall back to the English data.
 */
export function useTzNames() {
  const { t } = useTranslation();
  const { lang } = useLang();

  const cityName = useCallback(
    (tz: string | TimezoneOption | undefined): string => {
      const info = typeof tz === "string" ? findTimezone(tz) : tz;
      const value = typeof tz === "string" ? tz : tz?.value ?? "";
      return t(`cities.${value}`, { defaultValue: info?.city ?? value });
    },
    [t],
  );

  const countryName = useCallback(
    (tz: string | TimezoneOption | undefined): string => {
      const info = typeof tz === "string" ? findTimezone(tz) : tz;
      if (!info) return "";
      if (!info.countryCode) return t("tz.universal", { defaultValue: info.country });
      if (lang === "en") return info.country;
      return regionName(info.countryCode, lang) ?? info.country;
    },
    [t, lang],
  );

  return { cityName, countryName };
}
