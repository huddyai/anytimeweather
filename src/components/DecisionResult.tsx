import { ACTIVITIES } from '../lib/activities'
import { colorFor } from '../lib/scoring'
import type { DecisionResult as DecisionResultType } from '../types'
import RecommendationCard from './RecommendationCard'
import RiskFactors from './RiskFactors'
import ScoreGauge from './ScoreGauge'
import WeatherTimeline from './WeatherTimeline'

interface DecisionResultProps {
  result: DecisionResultType
  onReset?: () => void
}

const verdictCopy = {
  go: { text: 'Go', emoji: '✅', chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' },
  caution: { text: 'Caution', emoji: '⚠️', chip: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
  'no-go': { text: "Don't go", emoji: '🛑', chip: 'bg-rose-500/15 text-rose-300 border-rose-400/30' },
} as const

/** The full decision experience rendered after a question is asked. */
export default function DecisionResult({ result, onReset }: DecisionResultProps) {
  const meta = ACTIVITIES[result.activity]
  const color = colorFor(result.score)
  const verdict = verdictCopy[result.verdict]

  return (
    <div className="animate-fade-up">
      <div className="glass glow-border overflow-hidden">
        {/* Header */}
        <div className="border-b border-white/8 bg-gradient-to-br from-white/[0.04] to-transparent p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span className="text-xl">{meta.icon}</span>
                <span className="font-medium text-slate-300">{meta.name}</span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1">📍 {result.location}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">“{result.question}”</h3>
            </div>
            {onReset && (
              <button onClick={onReset} className="btn-ghost shrink-0 px-4 py-2 text-xs">
                Ask another
              </button>
            )}
          </div>
        </div>

        {/* Score + verdict band */}
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[auto,1fr] lg:items-center">
          <div className="flex justify-center lg:justify-start">
            <ScoreGauge score={result.score} />
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${verdict.chip}`}>
                <span>{verdict.emoji}</span> {result.label}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300">
                Confidence: <span className="font-semibold text-white">{result.confidence}</span>
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={`rounded-2xl border border-white/10 p-4 ${color.bg}`}>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300/80">Best window {result.bestWindow.day && `· ${result.bestWindow.day}`}</div>
                <div className="mt-1 text-lg font-bold text-white">{result.bestWindow.label}</div>
                <div className="text-xs text-slate-300/80">Window score {result.bestWindow.score}/100</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Backup window {result.backupWindow.day && `· ${result.backupWindow.day}`}</div>
                <div className="mt-1 text-lg font-bold text-white">{result.backupWindow.label}</div>
                <div className="text-xs text-slate-400">Window score {result.backupWindow.score}/100</div>
              </div>
            </div>
          </div>
        </div>

        {/* Details grid */}
        <div className="grid gap-4 border-t border-white/8 p-5 sm:p-7 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <WeatherTimeline timeline={result.timeline} bestWindowLabel={result.bestWindow.label} />
          </div>
          <RiskFactors risks={result.risks} />
          <RecommendationCard result={result} />
        </div>

        <div className="border-t border-white/8 px-5 py-3 text-center text-[11px] text-slate-500 sm:px-7">
          Generated from modeled forecast data for demonstration. Connect a live weather API for production decisions.
        </div>
      </div>
    </div>
  )
}
