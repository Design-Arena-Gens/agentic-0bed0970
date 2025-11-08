"use client";

import { useState } from "react";
import BeverageGuide from "@/components/BeverageGuide";
import DrinkLog from "@/components/DrinkLog";
import HydrationCalculator from "@/components/HydrationCalculator";
import HydrationSchedule from "@/components/HydrationSchedule";
import HydrationTips from "@/components/HydrationTips";

const highlights = [
  {
    title: "Hydration age",
    value: "Great",
    detail: "Stay under three dehydrating drinks per day to maintain it.",
  },
  {
    title: "Electrolyte check",
    value: "Balanced",
    detail: "Add minerals when training >45 minutes or traveling by air.",
  },
  {
    title: "Deep sleep risk",
    value: "Low",
    detail: "Cut caffeine after lunch and favor herbal tea in the evening.",
  },
];

export default function Home() {
  const [dailyGoal, setDailyGoal] = useState(96);
  const [hoursAwake, setHoursAwake] = useState(15);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-emerald-100 px-4 pb-16 pt-14 text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="grid gap-8 rounded-[2.5rem] border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/70 lg:grid-cols-[1.7fr,1fr]">
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:bg-sky-600/20 dark:text-sky-200">
              Hydration studio
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
              Design your drinking rhythm.
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              A modern hydration lab that respects your lifestyle. Model your fluid goals, log beverages with net impact, and turn the science of drinking into a daily cadence you can trust.
            </p>
            <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-inner dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {item.title}
                  </p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {item.value}
                  </p>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-400 via-sky-500 to-emerald-400 p-6 text-white shadow-lg">
            <div>
              <p className="text-xs uppercase tracking-wide text-sky-100/80">Today&apos;s target</p>
              <p className="mt-2 text-4xl font-semibold">{Math.round(dailyGoal)} oz</p>
              <p className="mt-1 text-sm text-sky-100/80">Based on your weight, activity, and climate inputs.</p>
            </div>
            <div className="mt-6 rounded-2xl bg-white/20 p-4 text-sm text-sky-50 shadow-inner backdrop-blur">
              <p className="font-semibold">Water pacing tip</p>
              <p>Sip 8 oz every hour you are awake. For active windows, increase to 12 oz with a pinch of minerals.</p>
            </div>
          </div>
        </header>

        <HydrationCalculator
          onGoalChange={setDailyGoal}
          onHoursAwakeChange={setHoursAwake}
        />

        <DrinkLog dailyGoalOz={dailyGoal} />

        <HydrationSchedule dailyGoalOz={dailyGoal} hoursAwake={hoursAwake} />

        <HydrationTips />

        <BeverageGuide />
      </div>
    </div>
  );
}
