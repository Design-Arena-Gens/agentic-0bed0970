"use client";

import { useEffect, useMemo, useState } from "react";

type ActivityLevel = "sedentary" | "light" | "moderate" | "intense";
type Climate = "temperate" | "warm" | "hot" | "arid";

type CalculatorResult = {
  dailyGoalOz: number;
  hourlyGoalOz: number;
  electrolyteRecommendation: string;
};

const activityModifiers: Record<ActivityLevel, number> = {
  sedentary: 0,
  light: 12,
  moderate: 24,
  intense: 36,
};

const climateModifiers: Record<Climate, number> = {
  temperate: 0,
  warm: 8,
  hot: 16,
  arid: 12,
};

function round(value: number, precision = 1) {
  const multiplier = 10 ** precision;
  return Math.round(value * multiplier) / multiplier;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatOunces(oz: number) {
  return `${round(oz, 1)} oz`;
}

export type HydrationCalculatorProps = {
  onGoalChange?: (goalOz: number) => void;
  onHoursAwakeChange?: (hours: number) => void;
};

export function HydrationCalculator({
  onGoalChange,
  onHoursAwakeChange,
}: HydrationCalculatorProps) {
  const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
  const [weight, setWeight] = useState(160);
  const [activity, setActivity] = useState<ActivityLevel>("moderate");
  const [climate, setClimate] = useState<Climate>("temperate");
  const [hoursAwake, setHoursAwake] = useState(15);

  const result: CalculatorResult = useMemo(() => {
    const weightInPounds = unit === "imperial" ? weight : weight * 2.20462;
    const base = weightInPounds * 0.67;
    const goal = base + activityModifiers[activity] + climateModifiers[climate];
    const hourly = goal / hoursAwake;
    const electrolyte = goal > 120
      ? "Add one electrolyte-rich drink (16 oz) during your most active period."
      : "Focus on water; include a pinch of sea salt in one glass if sweating heavily.";

    const dailyGoalOz = Math.max(goal, 64);
    const hourlyGoalOz = Math.max(hourly, 6);

    return {
      dailyGoalOz,
      hourlyGoalOz,
      electrolyteRecommendation: electrolyte,
    };
  }, [activity, climate, hoursAwake, unit, weight]);

  useEffect(() => {
    onGoalChange?.(result.dailyGoalOz);
  }, [onGoalChange, result.dailyGoalOz]);

  useEffect(() => {
    onHoursAwakeChange?.(hoursAwake);
  }, [hoursAwake, onHoursAwakeChange]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-100 to-blue-200/70 p-6 shadow-sm backdrop-blur dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
      <header className="flex flex-col gap-2 pb-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Daily Hydration Blueprint
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Estimate how much fluid your body needs today based on weight, activity, and climate.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Body weight
            </span>
            <div className="inline-flex rounded-full border border-slate-300 bg-white p-1 text-xs font-medium dark:border-slate-600 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (unit === "imperial") return;
                  setUnit("imperial");
                  setWeight((prev) => clamp(Math.round(prev * 2.20462), 90, 250));
                }}
                className={`rounded-full px-3 py-1 transition ${
                  unit === "imperial"
                    ? "bg-slate-900 text-white dark:bg-sky-500"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                lbs
              </button>
              <button
                type="button"
                onClick={() => {
                  if (unit === "metric") return;
                  setUnit("metric");
                  setWeight((prev) => clamp(Math.round(prev / 2.20462), 40, 130));
                }}
                className={`rounded-full px-3 py-1 transition ${
                  unit === "metric"
                    ? "bg-slate-900 text-white dark:bg-sky-500"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                kg
              </button>
            </div>
          </div>
          <input
            type="range"
            min={unit === "imperial" ? 90 : 40}
            max={unit === "imperial" ? 250 : 130}
            value={weight}
            onChange={(event) => setWeight(Number(event.target.value))}
            className="w-full accent-sky-500"
          />
          <div className="flex items-baseline justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>{unit === "imperial" ? "90 lbs" : "40 kg"}</span>
            <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {unit === "imperial" ? `${weight} lbs` : `${weight} kg`}
            </span>
            <span>{unit === "imperial" ? "250 lbs" : "130 kg"}</span>
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-sm shadow-inner dark:border-slate-700 dark:bg-slate-900">
          <label className="flex flex-col gap-1">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Activity intensity
            </span>
            <select
              value={activity}
              onChange={(event) => setActivity(event.target.value as ActivityLevel)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="sedentary">Sedentary (desk work)</option>
              <option value="light">Light (3x/week workouts)</option>
              <option value="moderate">Moderate (daily training)</option>
              <option value="intense">Intense (endurance / heavy labor)</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Climate today
            </span>
            <select
              value={climate}
              onChange={(event) => setClimate(event.target.value as Climate)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="temperate">Temperate</option>
              <option value="warm">Warm / humid</option>
              <option value="hot">Hot and sunny</option>
              <option value="arid">Dry / high altitude</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Hours awake
            </span>
            <input
              type="number"
              min={10}
              max={20}
              value={hoursAwake}
              onChange={(event) => {
                const value = Number(event.target.value) || 15;
                setHoursAwake(value);
                onHoursAwakeChange?.(value);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/60">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-sky-100/60 p-4 text-sky-900 dark:bg-sky-600/10 dark:text-sky-300">
            <p className="text-xs uppercase tracking-wide">Daily target</p>
            <p className="text-3xl font-semibold">{formatOunces(result.dailyGoalOz)}</p>
          </div>
          <div className="rounded-2xl bg-slate-100/80 p-4 text-slate-900 dark:bg-slate-700/30 dark:text-slate-200">
            <p className="text-xs uppercase tracking-wide">Per hour</p>
            <p className="text-3xl font-semibold">{formatOunces(result.hourlyGoalOz)}</p>
          </div>
          <div className="rounded-2xl bg-emerald-100/70 p-4 text-emerald-900 dark:bg-emerald-700/20 dark:text-emerald-200">
            <p className="text-xs uppercase tracking-wide">Hydration factor</p>
            <p className="text-base leading-5">
              Every sip counts. Aim to sip {formatOunces(result.hourlyGoalOz)} each hour.
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {result.electrolyteRecommendation}
        </p>
      </div>
    </section>
  );
}

export default HydrationCalculator;
