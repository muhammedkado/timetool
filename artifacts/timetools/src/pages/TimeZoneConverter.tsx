import { useState, useCallback, useId } from "react";
import { Plus, Trash2, ArrowLeftRight, Clock, Share2, Check } from "lucide-react";
import { useSeo } from "@/hooks/useSeo";
import { PageLayout, FaqSection } from "@/components/Layout";
import { AdSlot } from "@/components/AdSlot";
import { TimezoneSelect } from "@/components/TimezoneSelect";
import { parseInTimezone, getUserTimezone, getUtcOffset, isValidTimeZone, isValidDateString, isValidTimeString } from "@/lib/timezones";
import { formatDate, formatTime } from "@/lib/locale";
import { useTzNames } from "@/hooks/useTzNames";
import { useHourCycle } from "@/hooks/useHourCycle";
import { TimeInput, HourCycleToggle } from "@/components/TimeInput";
import { useTranslation } from "react-i18next";
import { useLang } from "@/contexts/LangContext";

function getTodayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getCurrentTimeString() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function parseShareParams(): { src: string; targets: string[]; date: string; time: string } | null {
  try {
    const p = new URLSearchParams(window.location.search);
    const src = p.get("src");
    // A share link can carry any string; Intl throws on a bad zone, date or time.
    const targets = p.get("targets")?.split(",").filter((tz) => tz && isValidTimeZone(tz));
    if (!src || !isValidTimeZone(src) || !targets?.length) return null;
    const date = p.get("date");
    const time = p.get("time");
    return {
      src,
      targets,
      date: date && isValidDateString(date) ? date : getTodayString(),
      time: time && isValidTimeString(time) ? time : getCurrentTimeString(),
    };
  } catch {
    return null;
  }
}

export default function TimeZoneConverter() {
  const { t } = useTranslation();
  const { lang } = useLang();
  const { cityName, countryName } = useTzNames();
  const [hourCycle, setHourCycle] = useHourCycle();

  const shared = parseShareParams();

  useSeo({
    title: `${t("tz.page_title")} | TimeZone.tools`,
    description: t("tz.page_description"),
    canonical: `https://timezone.tools/${lang}/time-zone-converter`,
    breadcrumbs: [
      { name: "TimeZone.tools", url: `https://timezone.tools/${lang}/` },
      { name: t("tz.page_title"), url: `https://timezone.tools/${lang}/time-zone-converter` },
    ],
  });

  const faqItems = Array.from({ length: 6 }, (_, i) => ({
    q: t(`tz.faq_q${i + 1}`),
    a: t(`tz.faq_a${i + 1}`),
  }));

  const [date, setDate] = useState(shared?.date ?? getTodayString);
  const [time, setTime] = useState(shared?.time ?? getCurrentTimeString);
  const [source, setSource] = useState(() => shared?.src ?? getUserTimezone());
  const [targets, setTargets] = useState<string[]>(shared?.targets ?? ["Europe/London", "Asia/Tokyo", "Australia/Sydney"]);
  const [copied, setCopied] = useState(false);
  const fieldId = useId();
  const dateId = `${fieldId}-date`;
  const timeId = `${fieldId}-time`;
  const timeLabelId = `${fieldId}-time-label`;
  const tzId = `${fieldId}-tz`;
  const tzLabelId = `${fieldId}-tz-label`;

  const utcMoment = parseInTimezone(date, time, source);

  const addTarget = () => setTargets((prev) => [...prev, "America/Chicago"]);
  const removeTarget = (i: number) => setTargets((prev) => prev.filter((_, idx) => idx !== i));
  const updateTarget = (i: number, val: string) => setTargets((prev) => prev.map((t, idx) => (idx === i ? val : t)));
  const swap = (targetTz: string) => setSource(targetTz);

  const formatResult = (tz: string) => {
    // Same hour cycle as the time input, and no seconds since the input has none.
    const timeStr = formatTime(utcMoment, lang, hourCycle, { timeZone: tz });
    const dateStr = formatDate(utcMoment, lang, { timeZone: tz, dateStyle: "full" });
    const offset = getUtcOffset(tz, utcMoment);
    return { timeStr, dateStr, offset };
  };

  const share = useCallback(() => {
    const params = new URLSearchParams({ src: source, targets: targets.join(","), date, time });
    const url = `${window.location.origin}${window.location.pathname}?${params}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [source, targets, date, time]);

  const sourceResult = formatResult(source);

  return (
    <PageLayout title={t("tz.page_title")} description={t("tz.page_description")}>
      <div className="space-y-6">
        <div className="bg-card border border-card-border rounded-xl p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Clock size={15} className="text-primary" />
              {t("tz.source_time")}
            </h2>
            <HourCycleToggle value={hourCycle} onChange={setHourCycle} />
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor={dateId} className="block text-xs font-medium text-muted-foreground mb-1.5">{t("tz.date")}</label>
              <input id={dateId} type="date" value={date} onChange={(e) => setDate(e.target.value)} data-testid="input-source-date"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground min-h-[44px] focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label id={timeLabelId} htmlFor={timeId} className="block text-xs font-medium text-muted-foreground mb-1.5">{t("tz.time")}</label>
              <TimeInput id={timeId} labelledBy={timeLabelId} value={time} onChange={setTime} hourCycle={hourCycle} data-testid="input-source-time" />
            </div>
            <div>
              <label id={tzLabelId} htmlFor={tzId} className="block text-xs font-medium text-muted-foreground mb-1.5">{t("tz.timezone")}</label>
              <TimezoneSelect id={tzId} aria-labelledby={tzLabelId} value={source} onChange={setSource} placeholder={t("tz.placeholder_source")} data-testid="select-source-timezone" />
            </div>
          </div>
          <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <p className="text-xs text-muted-foreground mb-0.5">{cityName(source)}{countryName(source) && ` (${countryName(source)})`}</p>
            <p className="text-2xl font-mono font-bold text-primary tabular-nums">{sourceResult.timeStr}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{sourceResult.dateStr}</p>
            <p className="text-xs font-mono text-[#475569] dark:text-[#94a3b8] mt-0.5">{sourceResult.offset}</p>
          </div>
        </div>

        <div className="space-y-3">
          {targets.map((tz, i) => {
            const result = formatResult(tz);
            return (
              <div key={i} className="bg-card border border-card-border rounded-xl p-4" data-testid={`target-timezone-${i}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1">
                    <TimezoneSelect value={tz} onChange={(v) => updateTarget(i, v)} placeholder={t("tz.placeholder_target")} aria-label={t("tz.placeholder_target")} data-testid={`select-target-${i}`} />
                  </div>
                  <button type="button" onClick={() => swap(tz)} title={t("tz.use_as_source")} aria-label={t("tz.use_as_source")} data-testid={`button-swap-${i}`}
                    className="p-2 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors flex-shrink-0">
                    <ArrowLeftRight size={15} />
                  </button>
                  <button type="button" onClick={() => removeTarget(i)} title={t("tz.remove")} aria-label={t("tz.remove")} data-testid={`button-remove-${i}`}
                    className="p-2 rounded-md border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors flex-shrink-0">
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-2xl font-mono font-bold text-foreground tabular-nums">{result.timeStr}</span>
                  <span className="text-sm text-muted-foreground">{result.dateStr}</span>
                  <span className="text-xs font-mono text-[#475569] dark:text-[#94a3b8] ms-auto">{result.offset}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <button onClick={addTarget} data-testid="button-add-timezone"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-border hover:border-primary text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <Plus size={16} />
            {t("tz.add_timezone")}
          </button>
          <button onClick={share} data-testid="button-share"
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            {copied ? <Check size={15} /> : <Share2 size={15} />}
            {copied ? t("common.copied") : t("common.share")}
          </button>
        </div>
      </div>

      {/* Ads sit after the tool so the converter is the first thing on screen. */}
      <AdSlot slot="top" className="mt-6" />
      <FaqSection items={faqItems} />
      <AdSlot slot="bottom" className="mt-6" />
    </PageLayout>
  );
}
