import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "@/contexts/LangContext";
import { dayPeriodLabels, type HourCycle } from "@/lib/locale";

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS_12 = Array.from({ length: 12 }, (_, i) => i + 1);
const HOURS_24 = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);

function parseTime(value: string): { h: number; m: number } {
  const [hs, ms] = value.split(":");
  const h = Math.min(23, Math.max(0, parseInt(hs, 10) || 0));
  const m = Math.min(59, Math.max(0, parseInt(ms, 10) || 0));
  return { h, m };
}

const selectClass =
  "appearance-none bg-transparent text-sm text-foreground tabular-nums rounded px-1.5 py-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 hover:bg-muted";

interface TimeInputProps {
  /** id for the hour select, so the field label can point at it. */
  id: string;
  /** "HH:MM", 24-hour. */
  value: string;
  onChange: (value: string) => void;
  hourCycle: HourCycle;
  /** id of the visible label; names the whole group. */
  labelledBy: string;
  "data-testid"?: string;
}

/**
 * Time picker that always shows the chosen hour cycle. A native
 * <input type="time"> follows the browser's locale instead of the page's, so
 * it could show "02:43 PM" next to 24-hour results.
 */
export function TimeInput({ id, value, onChange, hourCycle, labelledBy, "data-testid": testId }: TimeInputProps) {
  const { t } = useTranslation();
  const { lang } = useLang();
  const { am, pm, periodFirst } = useMemo(() => dayPeriodLabels(lang), [lang]);

  const { h, m } = parseTime(value);
  const isPm = h >= 12;
  const emit = (hour: number, minute: number) => onChange(`${pad(hour)}:${pad(minute)}`);

  const hourSelect =
    hourCycle === 12 ? (
      <select
        id={id}
        aria-label={t("tz.hour")}
        value={h % 12 === 0 ? 12 : h % 12}
        onChange={(e) => emit((Number(e.target.value) % 12) + (isPm ? 12 : 0), m)}
        className={selectClass}
      >
        {HOURS_12.map((v) => (
          <option key={v} value={v}>{pad(v)}</option>
        ))}
      </select>
    ) : (
      <select
        id={id}
        aria-label={t("tz.hour")}
        value={h}
        onChange={(e) => emit(Number(e.target.value), m)}
        className={selectClass}
      >
        {HOURS_24.map((v) => (
          <option key={v} value={v}>{pad(v)}</option>
        ))}
      </select>
    );

  const periodSelect =
    hourCycle === 12 ? (
      <select
        aria-label={t("tz.am_pm")}
        value={isPm ? "pm" : "am"}
        onChange={(e) => emit((h % 12) + (e.target.value === "pm" ? 12 : 0), m)}
        className={selectClass}
      >
        <option value="am">{am}</option>
        <option value="pm">{pm}</option>
      </select>
    ) : null;

  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      data-testid={testId}
      className="w-full flex items-center gap-1 px-2 rounded-lg border border-input bg-background min-h-[44px] focus-within:ring-2 focus-within:ring-primary/30"
    >
      {periodFirst && periodSelect}
      {/* Hours and minutes always read left to right, also in RTL. */}
      <span dir="ltr" className="flex items-center">
        {hourSelect}
        <span aria-hidden="true" className="text-muted-foreground">:</span>
        <select
          aria-label={t("tz.minute")}
          value={m}
          onChange={(e) => emit(h, Number(e.target.value))}
          className={selectClass}
        >
          {MINUTES.map((v) => (
            <option key={v} value={v}>{pad(v)}</option>
          ))}
        </select>
      </span>
      {!periodFirst && periodSelect}
    </div>
  );
}

interface HourCycleToggleProps {
  value: HourCycle;
  onChange: (cycle: HourCycle) => void;
}

/** 12h / 24h switch; drives both the time input and the results. */
export function HourCycleToggle({ value, onChange }: HourCycleToggleProps) {
  const { t } = useTranslation();
  return (
    <div role="group" aria-label={t("tz.time_format")} className="inline-flex rounded-md border border-border p-0.5" data-testid="toggle-hour-cycle">
      {([12, 24] as const).map((cycle) => (
        <button
          key={cycle}
          type="button"
          aria-pressed={value === cycle}
          onClick={() => onChange(cycle)}
          className={`px-2.5 min-h-[32px] rounded text-xs font-medium transition-colors ${
            value === cycle ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          {t(cycle === 12 ? "tz.hour_cycle_12" : "tz.hour_cycle_24")}
        </button>
      ))}
    </div>
  );
}
