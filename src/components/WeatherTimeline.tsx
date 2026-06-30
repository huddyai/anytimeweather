import { colorFor } from '../lib/scoring'
import type { DecisionResult } from '../types'

interface WeatherTimelineProps {
  timeline: DecisionResult['timeline']
  bestWindowLabel: string
}

/**
 * Hour-by-hour bar chart of the activity score across the day, with the temp
 * and rain chance underneath. Bars are colored by their own score so the best
 * window pops visually.
 */
export default function WeatherTimeline({ timeline, bestWindowLabel }: WeatherTimelineProps) {
  // Show a readable subset on small screens by stepping when crowded.
  const data = timeline

  return (
    <div className="glass-soft p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">Hourly outlook</h4>
        <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-medium text-brand-200">
          Best: {bestWindowLabel}
        </span>
      </div>

      <div className="flex items-end gap-1.5 overflow-x-auto pb-2 sm:gap-2">
        {data.map((d) => {
          const color = colorFor(d.score)
          const height = 24 + (d.score / 100) * 96
          return (
            <div key={d.hour} className="group flex min-w-[34px] flex-1 flex-col items-center gap-2">
              <span className="text-[10px] font-semibold text-slate-400">{d.score}</span>
              <div className="relative flex h-[120px] w-full items-end justify-center">
                <div
                  className="w-5 rounded-full sm:w-6"
                  style={{
                    height,
                    background: `linear-gradient(to top, ${color.hex}40, ${color.hex})`,
                    boxShadow: `0 0 12px ${color.hex}40`,
                  }}
                />
              </div>
              <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">
                {d.time.replace(':00', '')}
              </span>
              <span className="text-[10px] text-slate-600">{d.temperature}°</span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center gap-4 border-t border-white/5 pt-3 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Great</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" /> Caution</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" /> Avoid</span>
      </div>
    </div>
  )
}
