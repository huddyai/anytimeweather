import Section from './Section'

export default function NotJustForecast() {
  return (
    <Section id="why">
      <div className="glass glow-border grid gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
        <div className="text-left">
          <span className="eyebrow">Not just a forecast</span>
          <h2 className="section-title mt-4">Other apps show numbers. We tell you what they mean.</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A normal weather app shows you 78°F and a 40% chance of rain — then leaves you to guess. AnytimeWeather
            translates those numbers into a decision for your actual plan, factoring in the variables that matter for
            <em className="text-slate-300"> that specific activity</em>.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'Knows that wet grass ruins a mow and a fresh wash hates next-day rain',
              'Finds the best 2-hour window instead of a vague daily summary',
              'Flags the real risks: hot pavement, gusts, storms, low visibility',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-[11px] text-emerald-300">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Comparison visual */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Typical app</div>
            <div className="mt-4 text-4xl font-bold text-slate-200">78°F</div>
            <div className="mt-1 text-sm text-slate-400">40% rain · Wind 9 mph</div>
            <div className="mt-4 rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-slate-500">…now you figure it out.</div>
          </div>
          <div className="rounded-2xl border border-brand-400/25 bg-brand-500/[0.08] p-5 shadow-glow-sm">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">AnytimeWeather</div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-emerald-300">87</span>
              <span className="text-sm text-slate-400">/100</span>
            </div>
            <div className="mt-1 text-sm font-semibold text-white">Good Window</div>
            <div className="mt-4 space-y-1.5 text-xs text-slate-300">
              <div>🕘 Best: 9:00–11:30 AM</div>
              <div>⚠️ Heat builds after noon</div>
              <div>✅ Go early, bring water</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
