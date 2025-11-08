const beverages = [
  {
    category: "Hydration heroes",
    items: [
      {
        name: "Mineral water",
        why: "Naturally alkaline and mineral rich, great post-workout support.",
      },
      {
        name: "Coconut water",
        why: "Potassium dense and gentle on digestion; ideal for afternoon slump.",
      },
      {
        name: "Electrolyte mocktail",
        why: "Mix sparkling water with citrus juice and a pinch of sea salt for flavor without sugar overload.",
      },
    ],
  },
  {
    category: "Watch the timing",
    items: [
      {
        name: "Cold brew coffee",
        why: "High caffeine concentration; cap at 12 oz and drink before 2 p.m.",
      },
      {
        name: "Energy drinks",
        why: "Sugar plus caffeine spikes stress hormones; offset with an equal water serving.",
      },
      {
        name: "Red wine",
        why: "Polyphenols are great, but alcohol still dehydrates. Alternate with water every glass.",
      },
    ],
  },
  {
    category: "Hydration saboteurs",
    items: [
      {
        name: "Sugary cocktails",
        why: "High alcohol plus syrups strip electrolytes and spike blood sugar.",
      },
      {
        name: "Soda",
        why: "Sodium + sugar combo slows rehydration; treat as dessert.",
      },
      {
        name: "Excess espresso",
        why: "Too many shots compromise sleep, raising next-day dehydration risk.",
      },
    ],
  },
];

export function BeverageGuide() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <header className="flex flex-col gap-2 pb-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Beverage playbook
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Not every drink hydrates the same. Use this cheat sheet when scanning your fridge or menu.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {beverages.map((section) => (
          <div
            key={section.category}
            className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm shadow-inner dark:border-slate-800 dark:bg-slate-900/60"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {section.category}
            </h3>
            <ul className="mt-3 grid gap-2">
              {section.items.map((item) => (
                <li key={item.name} className="rounded-xl bg-white p-3 text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
                  <p className="font-medium text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">{item.why}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BeverageGuide;
