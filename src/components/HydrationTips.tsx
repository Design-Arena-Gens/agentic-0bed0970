const hydrationTips = [
  {
    title: "Rhythm your sips",
    description:
      "Spread your intake through the day: drink 12-16 oz within 30 minutes of waking, then 8 oz every hour until lunch, and taper with lighter sips before bed.",
  },
  {
    title: "Pair drinks wisely",
    description:
      "For each caffeinated or alcoholic beverage, pair a matching glass of water to offset diuretic effects and protect sleep quality.",
  },
  {
    title: "Eat your hydration",
    description:
      "Add cucumbers, citrus, melon, and leafy greens to meals. Water-rich foods can cover up to 20% of your daily hydration needs.",
  },
  {
    title: "Minerals matter",
    description:
      "Rotate in mineral-rich options (electrolyte mixes, coconut water) when training, sweating heavily, or flying to keep sodium and potassium balanced.",
  },
  {
    title: "Temperature strategy",
    description:
      "Room-temperature water absorbs fastest during workouts, while chilled water helps cool your core on hot days. Adjust for climate cues.",
  },
];

export function HydrationTips() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <header className="flex flex-col gap-2 pb-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Hydration intelligence
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Small behavioral nudges keep your hydration strategy consistent without overthinking it.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {hydrationTips.map((tip) => (
          <li
            key={tip.title}
            className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm shadow-inner dark:border-slate-800 dark:bg-slate-900/60"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {tip.title}
            </h3>
            <p className="mt-1 leading-6 text-slate-600 dark:text-slate-300">{tip.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default HydrationTips;
