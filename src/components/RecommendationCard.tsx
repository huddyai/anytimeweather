import type { DecisionResult } from '../types'
import { CheckIcon, SparkleIcon } from './icons'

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
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-sky-500/25 to-storm-500/25 text-sky-200">
          <SparkleIcon className="text-base" />
        </span>
        <h4 className="text-sm font-semibold text-white">AnytimeWeather recommendation</h4>
      </div>

      <div className="space-y-2 rounded-2xl border border-white/8 bg-white/[0.02] p-3.5">
        {result.recommendations.map((r, i) => (
          <p key={i} className="text-sm leading-relaxed text-mist-200">
            {i === 0 ? <span className="font-semibold text-white">{r.text}</span> : r.text}
          </p>
        ))}
      </div>

      {result.prepChecklist.length > 0 && (
        <div className="mt-4">
          <h5 className="kicker mb-2">Prep checklist</h5>
          <ul className="grid gap-2 sm:grid-cols-2">
            {result.prepChecklist.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm text-mist-200">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-signal-500/25 text-[10px] text-signal-300">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
