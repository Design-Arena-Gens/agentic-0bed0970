import { useMemo } from "react";

export type HydrationScheduleProps = {
  dailyGoalOz: number;
  hoursAwake: number;
};

type ScheduleBlock = {
  label: string;
  ounces: number;
  focus: string;
};

function buildSchedule(goal: number, hoursAwake: number): ScheduleBlock[] {
  const baseline = goal || 100;
  const safeHours = Math.max(hoursAwake, 12);
  const block = baseline / safeHours;

  const anchor = Math.max(block, 6);
  const schedule: ScheduleBlock[] = [
    {
      label: "Wake-up",
      ounces: Math.round(anchor * 1.5),
      focus: "Prime digestion and metabolism.",
    },
    {
      label: "Mid-morning",
      ounces: Math.round(anchor * 1.2),
      focus: "Counter caffeine or breakfast salt.",
    },
    {
      label: "Pre-lunch",
      ounces: Math.round(anchor * 1.1),
      focus: "Stay energized ahead of lunch carbs.",
    },
    {
      label: "Mid-afternoon",
      ounces: Math.round(anchor * 1.3),
      focus: "Fight the 3 p.m. slump without another coffee.",
    },
    {
      label: "Workout / commute",
      ounces: Math.round(anchor * 1.4),
      focus: "Pair with light electrolytes if sweating.",
    },
    {
      label: "Evening wind-down",
      ounces: Math.round(anchor),
      focus: "Light sips to hydrate without disturbing sleep.",
    },
  ];

  const total = schedule.reduce((sum, block) => sum + block.ounces, 0);
  if (Math.abs(total - baseline) > 10) {
    const diff = baseline - total;
    schedule[schedule.length - 1]!.ounces += Math.round(diff);
  }

  return schedule;
}

export function HydrationSchedule({ dailyGoalOz, hoursAwake }: HydrationScheduleProps) {
  const schedule = useMemo(() => buildSchedule(dailyGoalOz, hoursAwake), [
    dailyGoalOz,
    hoursAwake,
  ]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-sky-50 to-slate-50 p-6 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950">
      <header className="flex flex-col gap-2 pb-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Hydration cadence
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Translate your goal into a calm rhythm. Glance at this timeline and match sips to daily rituals.
        </p>
      </header>
      <ol className="grid gap-4 md:grid-cols-2">
        {schedule.map((block) => (
          <li
            key={block.label}
            className="rounded-2xl border border-slate-100 bg-white/80 p-4 backdrop-blur dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-sky-500 dark:text-sky-400">
                {block.label}
              </span>
              <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {block.ounces} oz
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{block.focus}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HydrationSchedule;
