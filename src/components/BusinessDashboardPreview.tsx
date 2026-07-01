import { colorFor } from '../lib/scoring'
import { BellIcon, DocumentIcon, LayersIcon, PinIcon } from './icons'
import RadarBackground from './RadarBackground'
import SignalBadge, { type Verdict } from './SignalBadge'

type Site = { name: string; type: string; score: number; verdict: Verdict; window: string }

const SITES: Site[] = [
  { name: 'Riverside Commercial', type: 'Roofing', score: 48, verdict: 'caution', window: '7:00 – 10:00 AM' },
  { name: 'Maple Grove HOA', type: 'Landscaping', score: 82, verdict: 'go', window: 'All morning' },
  { name: 'Pier 12 Marina', type: 'Boating ops', score: 31, verdict: 'no-go', window: 'Hold until 3 PM' },
  { name: 'Downtown Event Lawn', type: 'Event setup', score: 74, verdict: 'go', window: '8:00 AM – 1:00 PM' },
]

const WEEK = [
  { d: 'M', v: 82 },
  { d: 'T', v: 68 },
  { d: 'W', v: 44 },
  { d: 'T', v: 29 },
  { d: 'F', v: 57 },
  { d: 'S', v: 78 },
  { d: 'S', v: 88 },
]

/**
 * BusinessDashboardPreview — a serious B2B "Weather Command Center" mock:
 * per-site risk scores + crew windows, an active weather-delay report, live
 * alerts, and a 7-day outlook strip.
 */
export default function BusinessDashboardPreview() {
  return (
    <div className="panel edge-lit relative overflow-hidden p-5 sm:p-6">
      <RadarBackground intensity={0.3} sweep={false} particles={false} pings={1} />

      {/* header */}
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-storm-500 text-white shadow-glow-sm">
            <LayersIcon className="text-lg" />
          </span>
          <div>
            <div className="text-sm font-bold text-white">Weather Command Center</div>
            <div className="text-[11px] text-mist-300">4 active sites · updated 7:15 AM</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-alert-400/30 bg-alert-500/10 px-2.5 py-1 text-[11px] font-semibold text-alert-300">
          <BellIcon className="text-sm" /> 2 alerts
        </span>
      </div>

      {/* site grid */}
      <div className="relative mt-4 grid gap-2.5 sm:grid-cols-2">
        {SITES.map((s) => {
          const c = colorFor(s.score)
          return (
            <div key={s.name} className="rounded-2xl border border-white/8 bg-white/[0.025] p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-sm font-semibold text-white">
                    <PinIcon className="shrink-0 text-sky-300" />
                    <span className="truncate">{s.name}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-mist-300">{s.type}</div>
                </div>
                <span className={`font-display text-xl font-extrabold tnum ${c.text}`}>{s.score}</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <SignalBadge verdict={s.verdict} size="sm" />
                <span className="tnum text-[11px] font-medium text-mist-200">{s.window}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* footer: delay report + weekly outlook */}
      <div className="relative mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-2xl border border-caution-400/25 bg-caution-500/[0.06] p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-caution-500/15 text-caution-300">
            <DocumentIcon className="text-lg" />
          </span>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-white">Delay report ready</div>
            <div className="truncate text-[11px] text-mist-300">Riverside · storm hold 1:00–3:30 PM</div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="kicker">7-day outlook</span>
            <span className="text-[10px] text-mist-400">crew score</span>
          </div>
          <div className="flex items-end justify-between gap-1.5">
            {WEEK.map((w, i) => {
              const c = colorFor(w.v)
              return (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-9 w-full items-end justify-center">
                    <span
                      className="w-2 rounded-full"
                      style={{ height: `${25 + (w.v / 100) * 75}%`, backgroundColor: c.hex, boxShadow: `0 0 8px ${c.hex}55` }}
                    />
                  </div>
                  <span className="text-[9px] font-medium text-mist-400">{w.d}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
