import { useState, useRef, useEffect, useId } from "react";
import { Check, ChevronDown, Search, X, Clock } from "lucide-react";
import { TIMEZONES, getUtcOffset } from "@/lib/timezones";
import { useRecentTimezones } from "@/hooks/useRecentTimezones";
import { useTranslation } from "react-i18next";
import { useTzNames } from "@/hooks/useTzNames";

interface TimezoneSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showOffset?: boolean;
  /** id for the trigger button, so a <label htmlFor> can point at it. */
  id?: string;
  /** id of the visible label; the button is named "<label> <current value>". */
  "aria-labelledby"?: string;
  /** Accessible name when there is no visible label. */
  "aria-label"?: string;
  "data-testid"?: string;
}

export function TimezoneSelect({
  value,
  onChange,
  placeholder = "Select timezone...",
  showOffset = true,
  id,
  "aria-labelledby": labelledBy,
  "aria-label": ariaLabel,
  "data-testid": testId,
}: TimezoneSelectProps) {
  const autoId = useId();
  const buttonId = id ?? `${autoId}-button`;
  const listboxId = `${autoId}-listbox`;
  // Without a visible label, name the button "<aria-label> <current value>" via a hidden span.
  const hiddenLabelId = `${autoId}-label`;
  const nameIds = labelledBy ?? (ariaLabel ? hiddenLabelId : undefined);
  const { t } = useTranslation();
  const { getRecent, addRecent } = useRecentTimezones();
  const { cityName, countryName } = useTzNames();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = TIMEZONES.find((tz) => tz.value === value);

  const recentValues = getRecent();
  const recentTimezones = recentValues
    .map((v) => TIMEZONES.find((tz) => tz.value === v))
    .filter(Boolean) as typeof TIMEZONES;

  // Match both the localized names and the English data, so "London" still finds Londres.
  const query = search.trim().toLocaleLowerCase();
  const filtered =
    query.length > 0
      ? TIMEZONES.filter((tz) =>
          [cityName(tz), countryName(tz), tz.city, tz.country, tz.label, tz.value].some((s) =>
            s.toLocaleLowerCase().includes(query)
          )
        )
      : TIMEZONES;

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelect = (tzValue: string) => {
    addRecent(tzValue);
    onChange(tzValue);
    setOpen(false);
    setSearch("");
  };

  const offset = selected ? getUtcOffset(selected.value) : "";

  const TzOption = ({ tz }: { tz: typeof TIMEZONES[0] }) => (
    <button
      key={tz.value}
      type="button"
      role="option"
      aria-selected={value === tz.value}
      onClick={() => handleSelect(tz.value)}
      className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-muted transition-colors text-start gap-2"
    >
      <div className="min-w-0">
        <span className="font-medium text-foreground">{cityName(tz)}</span>
        <span className="text-muted-foreground ms-1.5 text-xs">{countryName(tz)}</span>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span className="text-xs font-mono text-[#475569] dark:text-[#94a3b8]">
          {getUtcOffset(tz.value)}
        </span>
        {value === tz.value && <Check size={12} className="text-primary" />}
      </div>
    </button>
  );

  return (
    <div ref={containerRef} className="relative" data-testid={testId}>
      {!labelledBy && ariaLabel && (
        <span id={hiddenLabelId} className="sr-only">
          {ariaLabel}
        </span>
      )}
      <button
        type="button"
        id={buttonId}
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-input bg-background text-sm hover:bg-muted transition-colors text-start min-h-[44px]"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-labelledby={nameIds ? `${nameIds} ${buttonId}` : undefined}
      >
        <div className="flex items-center gap-2 min-w-0">
          {selected ? (
            <>
              <span className="font-medium text-foreground truncate">{cityName(selected)}</span>
              <span className="text-muted-foreground text-xs truncate hidden sm:inline">
                {countryName(selected)}
              </span>
              {showOffset && (
                <span className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded text-[#475569] dark:text-[#94a3b8] flex-shrink-0">
                  {offset}
                </span>
              )}
            </>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </div>
        <ChevronDown
          size={16}
          className={`text-muted-foreground flex-shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full min-w-[260px] bg-popover border border-popover-border rounded-lg shadow-xl max-h-[320px] overflow-hidden flex flex-col">
          <div className="p-2 border-b border-border flex-shrink-0">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-md border border-input bg-background">
              <Search size={14} className="text-muted-foreground flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder={t("common.search_timezone")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                aria-label={t("common.search_timezone")}
                aria-controls={listboxId}
                data-testid="input-timezone-search"
                onClick={(e) => e.stopPropagation()}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
          <div
            id={listboxId}
            className="overflow-y-auto flex-1"
            role="listbox"
            aria-labelledby={nameIds}
            aria-label={nameIds ? undefined : placeholder}
          >
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground p-4 text-center">{t("common.no_results")}</p>
            ) : (
              <>
                {search.trim().length === 0 && recentTimezones.length > 0 && (
                  <>
                    <div className="px-3 py-1.5 flex items-center gap-1.5 border-b border-border/50">
                      <Clock size={11} className="text-muted-foreground" />
                      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                        {t("common.recent_timezones")}
                      </span>
                    </div>
                    {recentTimezones.map((tz) => <TzOption key={`recent-${tz.value}`} tz={tz} />)}
                    <div className="border-b border-border/50 my-1" />
                  </>
                )}
                {filtered.map((tz) => <TzOption key={tz.value} tz={tz} />)}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
