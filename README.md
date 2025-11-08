# Hydration Studio

Hydration Studio is a Next.js web experience focused on smart drinking habits. It combines a hydration requirement calculator, an interactive drink log with hydration efficiency scoring, a rhythm-based schedule, and a beverage intelligence guide—ready to ship to Vercel.

## Features

- 💧 **Dynamic hydration calculator** – adjust weight, unit system, activity, climate, and hours awake for a personalized daily fluid target.
- 📈 **Intelligent drink log** – log beverages with net hydration impact, track progress toward your goal, and keep tabs on caffeinated/alcoholic intake.
- 🗓️ **Daily cadence planner** – translate your goal into an actionable sip-by-sip schedule matched to typical daily touchpoints.
- 🧠 **Expert tips & beverage guide** – get behavioral nudges and quick-reference insights for picking the right drink.
- 🌗 **Responsive, theme-aware design** – crafted for modern browsers with Tailwind CSS v4, dark mode support, and glassmorphism accents.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser. Update the calculator to tailor the dashboard to your day, then log beverages to see net hydration progress.

## Production Build

```bash
npm run build
npm start
```

Deploy seamlessly to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0bed0970
```

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Modern CSS features (CSS variables, gradients, glassmorphism)

Enjoy building healthier drinking rhythms!
