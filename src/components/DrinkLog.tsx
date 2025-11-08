"use client";

import { useEffect, useMemo, useState } from "react";

export type DrinkLogProps = {
  dailyGoalOz: number;
};

type BeverageCategory =
  | "water"
  | "electrolyte"
  | "caffeinated"
  | "alcohol"
  | "sugary"
  | "other";

type BeverageType = {
  id: string;
  name: string;
  hydrationFactor: number;
  category: BeverageCategory;
  defaultSize: number;
  description: string;
  allowCustomFactor?: boolean;
  placeholderName?: string;
};

type DrinkEntry = {
  id: string;
  beverageId: string;
  ounces: number;
  timestamp: string;
  hydrationFactor: number;
  label: string;
  category: BeverageCategory;
};

const STORAGE_KEY = "hydration-tracker-log";

const beverages: BeverageType[] = [
  {
    id: "water",
    name: "Filtered Water",
    hydrationFactor: 1,
    category: "water",
    defaultSize: 12,
    description: "Zero-calorie baseline for daily hydration.",
  },
  {
    id: "sparkling",
    name: "Sparkling Water",
    hydrationFactor: 0.95,
    category: "water",
    defaultSize: 12,
    description: "Carbonation slightly reduces volume comfort—sip slowly.",
  },
  {
    id: "electrolyte",
    name: "Electrolyte Drink",
    hydrationFactor: 1.1,
    category: "electrolyte",
    defaultSize: 16,
    description: "Ideal after workouts or outdoor heat exposure.",
  },
  {
    id: "tea",
    name: "Herbal Tea",
    hydrationFactor: 0.9,
    category: "other",
    defaultSize: 10,
    description: "Naturally caffeine-free blends keep hydration solid.",
  },
  {
    id: "coffee",
    name: "Coffee (black)",
    hydrationFactor: 0.75,
    category: "caffeinated",
    defaultSize: 8,
    description: "Limit to early hours to avoid sleep disruption.",
  },
  {
    id: "espresso",
    name: "Espresso",
    hydrationFactor: 0.6,
    category: "caffeinated",
    defaultSize: 2,
    description: "Intense caffeine hit—follow with 10 oz of water.",
  },
  {
    id: "beer",
    name: "Beer",
    hydrationFactor: 0.4,
    category: "alcohol",
    defaultSize: 12,
    description: "Alcohol pulls water—pair with equal water volume.",
  },
  {
    id: "wine",
    name: "Wine",
    hydrationFactor: 0.35,
    category: "alcohol",
    defaultSize: 5,
    description: "Keep servings modest and hydrate between glasses.",
  },
  {
    id: "cocktail",
    name: "Cocktail",
    hydrationFactor: 0.3,
    category: "alcohol",
    defaultSize: 6,
    description: "High sugar & alcohol—schedule a water chaser afterwards.",
  },
  {
    id: "juice",
    name: "Cold-Pressed Juice",
    hydrationFactor: 0.8,
    category: "sugary",
    defaultSize: 8,
    description: "Dense in natural sugars—treat as a small hydration boost.",
  },
  {
    id: "smoothie",
    name: "Smoothie",
    hydrationFactor: 0.75,
    category: "sugary",
    defaultSize: 12,
    description: "Blend boosts micronutrients; still chase with water.",
  },
  {
    id: "custom",
    name: "Custom Beverage",
    hydrationFactor: 1,
    category: "other",
    defaultSize: 12,
    description: "Fine-tune name, ounces, and hydration factor.",
    allowCustomFactor: true,
    placeholderName: "e.g. Coconut Water",
  },
];

const categoryColors: Record<BeverageCategory, string> = {
  water: "bg-sky-500",
  electrolyte: "bg-emerald-500",
  caffeinated: "bg-amber-500",
  alcohol: "bg-rose-500",
  sugary: "bg-purple-500",
  other: "bg-slate-500",
};

function formatTime(iso: string) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function DrinkLog({ dailyGoalOz }: DrinkLogProps) {
  const [selectedBeverage, setSelectedBeverage] = useState<string>("water");
  const [ounces, setOunces] = useState(() => beverages[0]?.defaultSize ?? 12);
  const [customFactor, setCustomFactor] = useState(1);
  const [customName, setCustomName] = useState("");
  const [entries, setEntries] = useState<DrinkEntry[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as DrinkEntry[];
      setEntries(
        parsed.map((entry) => ({
          ...entry,
          hydrationFactor: entry.hydrationFactor ?? 1,
          label: entry.label ?? beverages.find((b) => b.id === entry.beverageId)?.name ?? "Custom",
          category: entry.category ?? beverages.find((b) => b.id === entry.beverageId)?.category ?? "other",
        }))
      );
    } catch (error) {
      console.error("Failed to parse stored hydration log", error);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    const beverage = beverages.find((item) => item.id === selectedBeverage);
    if (!beverage) return;

    setOunces(beverage.defaultSize);
    setCustomFactor(beverage.hydrationFactor);
    setCustomName("");
  }, [selectedBeverage]);

  const stats = useMemo(() => {
    const total = entries.reduce((sum, entry) => sum + entry.ounces, 0);
    const net = entries.reduce((sum, entry) => sum + entry.ounces * entry.hydrationFactor, 0);
    const caffeinated = entries
      .filter((entry) => entry.category === "caffeinated")
      .reduce((sum, entry) => sum + entry.ounces, 0);
    const alcohol = entries
      .filter((entry) => entry.category === "alcohol")
      .reduce((sum, entry) => sum + entry.ounces, 0);

    return {
      total,
      net,
      caffeinated,
      alcohol,
      progress: dailyGoalOz > 0 ? Math.min((net / dailyGoalOz) * 100, 130) : 0,
    };
  }, [dailyGoalOz, entries]);

  function handleAddEntry() {
    const beverage = beverages.find((item) => item.id === selectedBeverage);
    if (!beverage) return;

    const entry: DrinkEntry = {
      id: crypto.randomUUID(),
      beverageId: beverage.id,
      ounces,
      timestamp: new Date().toISOString(),
      hydrationFactor: beverage.allowCustomFactor ? customFactor : beverage.hydrationFactor,
      label: beverage.allowCustomFactor && customName.trim() ? customName.trim() : beverage.name,
      category: beverage.category,
    };

    setEntries((prev) => [...prev, entry]);
    if (!beverage.allowCustomFactor) {
      setCustomFactor(beverage.hydrationFactor);
    }
  }

  function handleReset() {
    if (entries.length === 0) return;
    setEntries([]);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  const groupedEntries = useMemo(() => {
    const groups: Record<string, DrinkEntry[]> = {};
    for (const entry of entries) {
      const dateKey = entry.timestamp.slice(0, 10);
      groups[dateKey] ??= [];
      groups[dateKey].push(entry);
    }
    return Object.entries(groups).sort((a, b) => (a[0] > b[0] ? -1 : 1));
  }, [entries]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-col gap-2 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Drink Log & Progress
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Capture every glass. Not all drinks hydrate equally—track the net impact.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="self-start rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          Reset day
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1.15fr]">
        <div className="grid gap-5">
          <div className="grid gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-200">Select beverage</span>
              <select
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                value={selectedBeverage}
                onChange={(event) => setSelectedBeverage(event.target.value)}
              >
                {beverages.map((beverage) => (
                  <option key={beverage.id} value={beverage.id}>
                    {beverage.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-4 sm:flex-row">
              <label className="flex w-full flex-col gap-1 text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Volume (oz)
                </span>
                <input
                  type="number"
                  min={2}
                  value={ounces}
                  onChange={(event) => setOunces(Number(event.target.value) || 0)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>

              {beverages.find((item) => item.id === selectedBeverage)?.allowCustomFactor && (
                <label className="flex w-full flex-col gap-1 text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    Hydration factor
                  </span>
                  <input
                    type="number"
                    step={0.05}
                    min={0}
                    max={1.5}
                    value={customFactor}
                    onChange={(event) => setCustomFactor(Number(event.target.value) || 0)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
              )}
            </div>

            {beverages.find((item) => item.id === selectedBeverage)?.allowCustomFactor && (
              <label className="flex flex-col gap-1 text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">Custom label</span>
                <input
                  type="text"
                  value={customName}
                  onChange={(event) => setCustomName(event.target.value)}
                  placeholder={beverages.find((item) => item.id === selectedBeverage)?.placeholderName}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
            )}

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-600 dark:text-slate-300">Impact</span>
              <span>
                Hydration factor × ounces =&nbsp;
                <strong className="text-slate-900 dark:text-slate-100">
                  {(
                    (beverages.find((item) => item.id === selectedBeverage)?.allowCustomFactor
                      ? customFactor
                      : beverages.find((item) => item.id === selectedBeverage)?.hydrationFactor ?? 0) * ounces
                  ).toFixed(1)}
                  
                </strong>
              </span>
              <span className="hidden sm:inline">•</span>
              <span>
                {beverages.find((item) => item.id === selectedBeverage)?.description ?? "Set factor for custom beverages."}
              </span>
            </div>

            <button
              onClick={handleAddEntry}
              className="inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-slate-50 dark:bg-sky-600 dark:hover:bg-sky-500 dark:focus:ring-offset-slate-950"
            >
              Log beverage
            </button>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/80">
            {groupedEntries.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No drinks logged yet. Start with a glass of water and log it instantly.
              </p>
            ) : (
              groupedEntries.map(([date, items]) => (
                <div key={date} className="grid gap-3">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    <span>{formatDate(date)}</span>
                    <span>{items.length} entr{items.length === 1 ? "y" : "ies"}</span>
                  </div>
                  <ul className="grid gap-2">
                    {items
                      .slice()
                      .sort((a, b) => (a.timestamp > b.timestamp ? 1 : -1))
                      .map((entry) => (
                        <li
                          key={entry.id}
                          className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${categoryColors[entry.category]}`}
                              aria-hidden
                            />
                            <div className="flex flex-col">
                              <span className="font-medium text-slate-800 dark:text-slate-100">
                                {entry.label}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                {formatTime(entry.timestamp)} · {entry.ounces} oz · net {(entry.ounces * entry.hydrationFactor).toFixed(1)} oz
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setEntries((current) => current.filter((item) => item.id !== entry.id))
                            }
                            className="rounded-full border border-slate-200 px-2 py-1 text-xs text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-900"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Today&apos;s progress
            </p>
            <p className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {Math.round(stats.net)} oz net
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {Math.round(stats.total)} oz consumed
            </p>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-500 transition-[width] duration-500"
              style={{ width: `${stats.progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Goal: {dailyGoalOz ? `${Math.round(dailyGoalOz)} oz` : "set goal"}. Values above goal glow at 130% cap.
          </p>

          <div className="grid gap-3">
            <div className="flex justify-between rounded-2xl bg-white p-3 text-sm text-slate-600 shadow-sm dark:bg-slate-950 dark:text-slate-300">
              <span>Caffeinated intake</span>
              <span>{Math.round(stats.caffeinated)} oz</span>
            </div>
            <div className="flex justify-between rounded-2xl bg-white p-3 text-sm text-slate-600 shadow-sm dark:bg-slate-950 dark:text-slate-300">
              <span>Alcohol intake</span>
              <span>{Math.round(stats.alcohol)} oz</span>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-500/90 p-4 text-sm text-white shadow-lg">
              <p className="font-semibold">Balance reminder</p>
              <p>
                For every alcoholic or caffeinated drink logged, schedule an extra 10–12 oz of water to maintain hydration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DrinkLog;
