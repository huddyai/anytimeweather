import type { DecisionResult } from '../types'

interface RecommendationCardProps {
  result: DecisionResult
}

/**
 * AI-style recommendation summary + prep checklist. Reads like a short analyst
 * note so the result feels generated rather than templated.
 */
export default function RecommendationCard({ result }: RecommendationCardProps) {
  return (
    <div className="glass-soft p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/20 text-sm">✨</span>
        <h4 className="text-sm font-semibold text-white">AnytimeWeather recommendation</h4>
      </div>

      <div className="space-y-2">
        {result.recommendations.map((r, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-300">
            {i === 0 ? <span className="font-medium text-white">{r.text}</span> : r.text}
          </p>
        ))}
      </div>

      {result.prepChecklist.length > 0 && (
        <div className="mt-5">
          <h5 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Prep checklist</h5>
          <ul className="grid gap-2 sm:grid-cols-2">
            {result.prepChecklist.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm text-slate-300">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-500/30 text-[10px] text-brand-100">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
