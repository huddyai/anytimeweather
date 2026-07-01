import { ACTIVITIES } from '../lib/activities'
import { colorFor } from '../lib/scoring'
import type { DecisionResult as DecisionResultType } from '../types'
import { ACTIVITY_ICON, ArrowRightIcon, GaugeIcon, PinIcon, RadarIcon } from './icons'
import RadarBackground from './RadarBackground'
import RecommendationCard from './RecommendationCard'
import RiskFactors from './RiskFactors'
import ScoreRing from './ScoreRing'
import SignalBadge from './SignalBadge'
import WeatherTimeline from './WeatherTimeline'

interface DecisionResultProps {
  result: DecisionResultType
  onReset?: () => void
}

/** Local time formatted like "7:42 AM" for the report's generated stamp. */
function generatedStamp(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

/**
 * DecisionCockpit — the full decision experience, rendered as a freshly
 * generated AI weather report / mini dashboard: score on the left, decision
 * summary on the right, hourly timeline across the width, risks and
 * recommendations underneath.
 */
export default function DecisionResult({ result, onReset }: DecisionResultProps) {
  const meta = ACTIVITIES[result.activity]
  const color = colorFor(result.score)
  const ActIcon = ACTIVITY_ICON[result.activity]

  return (
    <div className="panel edge-lit relative overflow-hidden">
      {/* Report header */}
      <div className="relative overflow-hidden border-b border-white/8 bg-gradient-to-br from-white/[0.06] to-transparent px-5 py-4 sm:px-7">
        <RadarBackground intensity={0.35} sweep={false} particles={false} pings={1} />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-storm-500 text-white shadow-glow-sm">
              <RadarIcon className="text-lg" />
            </span>
            <div>
              <div className="text-sm font-bold text-white">Weather Decision Report</div>
              <div className="text-[11px] text-mist-300">Generated {generatedStamp()} · demo forecast model</div>
            </div>
          </div>
          {onReset && (
            <button onClick={onReset} className="btn-ghost shrink-0 px-4 py-2 text-xs">
              Ask another
              <ArrowRightIcon className="text-sm" />
            </button>
          )}
        </div>
      </div>

      {/* Query line */}
      <div className="border-b border-white/8 px-5 py-4 sm:px-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mist-300">
          <span className="inline-flex items-center gap-1.5 font-medium text-mist-100">
            <span className="text-sky-300"><ActIcon /></span>
            {meta.name}
          </span>
          <span className="text-mist-500">•</span>
          <span className="inline-flex items-center gap-1"><PinIcon className="text-sky-300" /> {result.location}</span>
        </div>
        <h3 className="mt-1.5 font-display text-lg font-semibold text-white sm:text-xl">“{result.question}”</h3>
      </div>

      {/* Dashboard band: score + decision summary */}
      <div className="grid gap-6 px-5 py-6 sm:px-7 lg:grid-cols-[auto,1fr] lg:items-center lg:gap-8">
        <div className="flex justify-center lg:justify-start">
          <ScoreRing score={result.score} sublabel={result.label} />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <SignalBadge verdict={result.verdict} label={result.label} />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-mist-200">
              <GaugeIcon className="text-sm text-sky-300" />
              Confidence <span className="font-semibold text-white">{result.confidence}</span>
            </span>
          </div>

          {/* AI summary lead */}
          <p className="max-w-xl text-sm leading-relaxed text-mist-200">
            <span className="font-semibold text-white">{result.summary}</span>
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-signal-400/25 bg-signal-500/[0.07] p-4">
              <div className="kicker text-signal-300">
                Best window{result.bestWindow.day ? ` · ${result.bestWindow.day}` : ''}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white">{result.bestWindow.label}</div>
              <div className="tnum text-xs text-mist-300">Window score {result.bestWindow.score}/100</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="kicker">Backup window{result.backupWindow.day ? ` · ${result.backupWindow.day}` : ''}</div>
              <div className="mt-1 font-display text-lg font-bold text-white">{result.backupWindow.label}</div>
              <div className="tnum text-xs text-mist-300">Window score {result.backupWindow.score}/100</div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="border-t border-white/8 px-5 py-6 sm:px-7">
        <WeatherTimeline timeline={result.timeline} bestWindowLabel={result.bestWindow.label} />
      </div>

      {/* Risks + recommendation */}
      <div className="grid gap-4 border-t border-white/8 px-5 py-6 sm:px-7 lg:grid-cols-2">
        <RiskFactors risks={result.risks} />
        <RecommendationCard result={result} />
      </div>

      <div className="border-t border-white/8 px-5 py-3 text-center text-[11px] text-mist-400 sm:px-7">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.hex }} />
          Generated from a modeled demo forecast. Live API connection coming next — decisions are weather guidance, not a guarantee.
        </span>
      </div>
    </div>
  )
}
