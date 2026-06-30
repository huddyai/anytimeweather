# AnytimeWeather

**Don't just check the weather. Know what to do next.**

AnytimeWeather is an AI-powered weather **decision engine** — not a basic forecast site.
You enter a location and ask what you want to do ("Should I mow the lawn today?",
"Is Saturday a good beach day?", "Can my roofing crew work tomorrow?") and it returns
a clear decision: an **Anytime Score (0–100)**, a go / caution / don't-go verdict, the
best time window, the key weather risks, and practical recommendations.

This repo is a **frontend-first MVP** built to feel functional immediately with realistic
mock data, and to drop in a live weather API later with minimal changes.

## Stack

- **React + TypeScript**
- **Vite** for dev/build
- **Tailwind CSS** for the premium, glassmorphic dark UI

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check (tsc -b) + production build
npm run preview  # preview the production build
npm run lint     # type-check only (tsc --noEmit)
```

## How it works

1. **Ask** — type a plan in plain language, or tap an activity chip.
2. **Analyze** — the scoring engine weighs the weather factors that matter for *that*
   activity (rain, wind, gusts, heat index, UV, storms, visibility, pollen, recent rain…).
3. **Decide** — get an Anytime Score, decision label, best/backup windows, ranked risks,
   an AI-style recommendation, and a prep checklist.

### Decision labels

| Score   | Label           |
| ------- | --------------- |
| 80–100  | Great Window    |
| 65–79   | Good Window     |
| 45–64   | Use Caution     |
| 25–44   | Poor Window     |
| 0–24    | Not Recommended |

## Project structure

```
src/
├── types/index.ts          # WeatherData, ForecastHour, DecisionResult, ActivityType, …
├── lib/
│   ├── activities.ts       # Activity catalog + intent/location detection from questions
│   ├── mockWeather.ts      # Deterministic, seeded mock forecast generator
│   ├── scoring.ts          # Per-activity scoring profiles, risks, confidence, windows
│   └── decision.ts         # Ties weather + scoring into a full DecisionResult
├── components/             # Header, Hero, HeroSearch, ScoreGauge, WeatherTimeline,
│                           # RiskFactors, RecommendationCard, DecisionResult,
│                           # ActivityCard(s), BusinessSection, ReportsTeaser,
│                           # PricingTeaser, EarlyAccessForm, Footer, …
├── App.tsx                 # Page composition + decision orchestration
└── index.css               # Tailwind layers + glass/glow component classes
```

## Supported activities

Car wash · Lawn mowing · Dog walking · Outdoor workout · Beach day · Boating ·
Roofing work · Outdoor event · Road trip · General outdoor plan

Each has its own scoring profile in `src/lib/scoring.ts` (see `scoreHour`).

## Connecting a real weather API

The app is wired so the **only** thing that needs to change is the data source:

- Replace `generateWeather` / `generateTomorrow` in `src/lib/mockWeather.ts` with an
  adapter that fetches from **Open-Meteo**, the **National Weather Service**,
  **OpenWeather**, or **AccuWeather** and returns the same `WeatherData` shape.
- The scoring engine, decision builder, and all UI components keep working unchanged.

## Roadmap hooks already in place

- **Early access form** stores submissions in local state — swap the submit handler in
  `EarlyAccessForm.tsx` for Netlify Forms / Supabase / Neon.
- **Weather Delay Reports** and **Pro / Business** plans are designed as future
  monetization paths (teasers only; no payments yet).

> The forecast data in this MVP is modeled for demonstration. Wire in a live provider
> before using it for real-world decisions.
