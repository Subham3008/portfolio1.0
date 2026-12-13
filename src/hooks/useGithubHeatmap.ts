import { useEffect, useState } from "react";
import { site } from "@/config/site";

interface Day { date: string; level: number; count: number }
type Heatmap = {
  status: "loading" | "ready" | "empty" | "error";
  cells: (number | null)[];
  total: number | null;
};
const loading: Heatmap = { status: "loading", cells: [], total: null };

function isDay(day: Day) {
  return day && /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isFinite(Date.parse(day.date))
    && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4
    && Number.isSafeInteger(day.count) && day.count >= 0;
}

export function useGithubHeatmap(user: string): Heatmap {
  const [heatmap, setHeatmap] = useState<Heatmap>(loading);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    let active = true;
    setHeatmap(loading);
    async function load() {
      try {
        const response = await fetch(`${site.github.api}/${encodeURIComponent(user)}?y=last`, { signal: controller.signal });
        if (!response.ok) throw new Error("Contribution service unavailable");
        const { contributions: days } = await response.json();
        if (!Array.isArray(days) || !days.every(isDay)) throw new Error("Invalid contribution data");
        const total = days.reduce((sum, day: Day) => sum + day.count, 0);
        const cells = days.length ? [
          ...Array(new Date(days[0].date).getUTCDay()).fill(null),
          ...days.map((day: Day) => day.level),
        ] : [];
        if (active) setHeatmap({ status: total ? "ready" : "empty", total: days.length ? total : null, cells });
      } catch {
        if (active) setHeatmap({ ...loading, status: "error" });
      } finally {
        clearTimeout(timeout);
      }
    }
    void load();
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [user]);

  return heatmap;
}
