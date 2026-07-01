import { colorFor } from '../lib/scoring'
import type { DecisionResult } from '../types'
import { ClockIcon } from './icons'

interface WeatherTimelineProps {
  timeline: DecisionResult['timeline']
  bestWindowLabel: string
}

/**
 * Hour-by-hour activity-score bars across the day. Each bar is colored by its
 * own score and reveals with a staggered grow animation, so the best window
 * visibly rises out of the timeline.
 */
export default function WeatherTimeline({ timeline, bestWindowLabel }: WeatherTimelineProps) {
  return (
    <div className="glass-soft relative overflow-hidden p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-500/12 text-sky-300">
            <ClockIcon className="text-base" />
          </span>
          <h4 className="text-sm font-semibold text-white">Hourly decision timeline</h4>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-signal-400/25 bg-signal-500/10 px-3 py-1 text-[11px] font-semibold text-signal-300">
          Best: {bestWindowLabel}
        </span>
      </div>

      <div className="relative flex items-end gap-1.5 overflow-x-auto pb-1 sm:gap-2">
        {/* baseline gridlines */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[124px] flex-col justify-between">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-px w-full bg-white/[0.04]" />
          ))}
        </div>

        {timeline.map((d, i) => {
          const color = colorFor(d.score)
          const height = 22 + (d.score / 100) * 100
          return (
            <div key={d.hour} className="group relative flex min-w-[34px] flex-1 flex-col items-center gap-2">
              <span className={`tnum text-[10px] font-bold ${color.text}`}>{d.score}</span>
              <div className="relative flex h-[124px] w-full items-end justify-center">
                <div
                  className="w-5 origin-bottom animate-grow-bar rounded-full sm:w-6"
                  style={{
                    height,
                    background: `linear-gradient(to top, ${color.hex}33, ${color.hex})`,
                    boxShadow: `0 0 12px ${color.hex}44`,
                    animationDelay: `${i * 45}ms`,
                  }}
                />
              </div>
              <span className="whitespace-nowrap text-[10px] font-medium text-mist-300">
                {d.time.replace(':00', '')}
              </span>
              <span className="tnum text-[10px] text-mist-400">{d.temperature}°</span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center gap-4 border-t border-white/6 pt-3 text-[11px] text-mist-300">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal-400" /> Great</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-caution-400" /> Caution</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-alert-400" /> Avoid</span>
        <span className="ml-auto hidden text-mist-400 sm:inline">Score per hour · temp below</span>
      </div>
    </div>
  )
}
