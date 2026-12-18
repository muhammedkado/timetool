import { useCallback, useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { defaultHourCycle, type HourCycle } from "@/lib/locale";

const KEY = "tz_tools_hour_cycle";

function readStored(): HourCycle | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "12" ? 12 : v === "24" ? 24 : null;
  } catch {
    return null;
  }
}

/**
 * 12h/24h preference shared by the time input and every displayed time.
 * Defaults to the active locale's convention until the user picks one.
 */
export function useHourCycle(): [HourCycle, (cycle: HourCycle) => void] {
  const { lang } = useLang();
  const [stored, setStored] = useState<HourCycle | null>(readStored);

  const setHourCycle = useCallback((cycle: HourCycle) => {
    setStored(cycle);
    try {
      localStorage.setItem(KEY, String(cycle));
    } catch {}
  }, []);

  return [stored ?? defaultHourCycle(lang), setHourCycle];
}
