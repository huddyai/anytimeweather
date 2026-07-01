import { useEffect, useState } from 'react'
import { colorFor } from '../lib/scoring'
import type { ActivityType } from '../types'
import { ACTIVITY_ICON, PinIcon, RainIcon, StormIcon, SunIcon, ThermometerIcon, WindIcon } from './icons'
import RadarBackground from './RadarBackground'
import ScoreRing from './ScoreRing'
import SignalBadge from './SignalBadge'

type Verdict = 'go' | 'caution' | 'no-go'

interface Scenario {
  activity: ActivityType
  activityLabel: string
  location: string
  score: number
  label: string
  verdict: Verdict
  best: string
  avoid: string
  timeline: number[]
  factors: { icon: JSX.Element; label: string; value: number; tone: 'signal' | 'caution' | 'alert' | 'sky' }[]
  generated: string
}

/** Curated, always-flattering demo scenarios that rotate to feel "live". */
const SCENARIOS: Scenario[] = [
  {
    activity: 'dog-walk',
    activityLabel: 'Dog walk',
    location: 'Greenville, SC',
    score: 88,
    label: 'Great Window',
    verdict: 'go',
    best: '7:00 – 9:00 AM',
    avoid: '2:00 – 5:00 PM',
    timeline: [70, 82, 88, 86, 78, 60, 48, 55, 64],
    factors: [
      { icon: <ThermometerIcon />, label: 'Heat', value: 34, tone: 'signal' },
      { icon: <RainIcon />, label: 'Rain', value: 12, tone: 'signal' },
      { icon: <SunIcon />, label: 'UV', value: 40, tone: 'caution' },
    ],
    generated: '7:42 AM',
  },
  {
    activity: 'beach-day',
    activityLabel: 'Beach day',
    location: 'San Diego, CA',
    score: 91,
    label: 'Great Window',
    verdict: 'go',
    best: '11:00 AM – 1:00 PM',
    avoid: 'After 6:00 PM',
    timeline: [58, 72, 84, 90, 91, 88, 79, 66, 54],
    factors: [
      { icon: <SunIcon />, label: 'UV', value: 68, tone: 'caution' },
      { icon: <WindIcon />, label: 'Wind', value: 22, tone: 'signal' },
      { icon: <RainIcon />, label: 'Rain', value: 8, tone: 'signal' },
    ],
    generated: '8:05 AM',
  },
  {
    activity: 'roofing',
    activityLabel: 'Crew work',
    location: 'Tampa, FL',
    score: 52,
    label: 'Use Caution',
    verdict: 'caution',
    best: '7:00 – 10:00 AM',
    avoid: '1:00 – 4:00 PM',
    timeline: [74, 78, 70, 58, 44, 34, 28, 40, 52],
    factors: [
      { icon: <StormIcon />, label: 'Storm', value: 62, tone: 'alert' },
      { icon: <RainIcon />, label: 'Rain', value: 58, tone: 'caution' },
      { icon: <WindIcon />, label: 'Gusts', value: 46, tone: 'caution' },
    ],
    generated: '6:58 AM',
  },
]

const toneBar: Record<string, string> = {
  signal: 'bg-signal-400',
  caution: 'bg-caution-400',
  alert: 'bg-alert-400',
  sky: 'bg-sky-400',
}
const toneText: Record<string, string> = {
  signal: 'text-signal-300',
  caution: 'text-caution-300',
  alert: 'text-alert-300',
  sky: 'text-sky-300',
}

/**
 * HeroCockpitPreview — the "Decision Cockpit" showcased in the hero. It rotates
 * through curated scenarios so the engine feels alive: an animated score ring,
 * a mini hourly timeline, a live location pulse, risk meters and a go/caution
 * signal. Purely illustrative (labelled demo data).
 */
export default function HeroCockpitPreview() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setIdx((i) => (i + 1) % SCENARIOS.length)
        setVisible(true)
      }, 320)
    }, 5200)
    return () => clearInterval(id)
  }, [])

  const s = SCENARIOS[idx]
  const ActIcon = ACTIVITY_ICON[s.activity]
  const accent = colorFor(s.score)

  return (
    <div className="panel edge-lit relative overflow-hidden p-5 sm:p-6">
      <RadarBackground intensity={0.5} pings={1} />

      {/* top bar: brand + live location pulse */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-white/8 text-sky-300">
            <ActIcon className="text-sm" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-mist-300">Decision Cockpit</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-mist-200">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-400" />
          </span>
          Live
        </span>
      </div>

      <div className={`relative mt-4 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
        {/* location + activity */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
              <PinIcon className="text-sky-300" />
              <span className="truncate">{s.location}</span>
            </div>
            <div className="mt-0.5 text-xs text-mist-300">{s.activityLabel} · today</div>
          </div>
          <SignalBadge verdict={s.verdict} size="sm" live />
        </div>

        {/* score + windows */}
        <div className="mt-4 grid grid-cols-[auto,1fr] items-center gap-4">
          <ScoreRing key={idx} score={s.score} size={132} label="" />
          <div className="space-y-2">
            <div>
              <div className="kicker">Decision</div>
              <div className={`font-display text-lg font-bold ${accent.text}`}>{s.label}</div>
            </div>
            <div className="rounded-xl border border-signal-400/20 bg-signal-500/[0.07] px-3 py-2">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-signal-300">Best window</div>
              <div className="tnum text-sm font-bold text-white">{s.best}</div>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-mist-300">Avoid</div>
              <div className="tnum text-sm font-semibold text-mist-100">{s.avoid}</div>
            </div>
          </div>
        </div>

        {/* mini hourly timeline */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="kicker">Hourly outlook</span>
            <span className="text-[10px] text-mist-300">6a → 8p</span>
          </div>
          <div className="flex h-16 items-end gap-1.5">
            {s.timeline.map((v, i) => {
              const c = colorFor(v)
              return (
                <div
                  key={i}
                  className="flex-1 origin-bottom animate-grow-bar rounded-full"
                  style={{
                    height: `${20 + (v / 100) * 80}%`,
                    background: `linear-gradient(to top, ${c.hex}33, ${c.hex})`,
                    boxShadow: `0 0 10px ${c.hex}40`,
                    animationDelay: `${i * 55}ms`,
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* risk meters */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {s.factors.map((f) => (
            <div key={f.label} className="rounded-xl border border-white/8 bg-white/[0.025] px-2.5 py-2">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-mist-200">
                <span className={toneText[f.tone]}>{f.icon}</span>
                {f.label}
              </div>
              <div className="meter mt-1.5">
                <span className={toneBar[f.tone]} style={{ width: `${f.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* footer proof line */}
      <div className="relative mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[10px] text-mist-400">
        <span>Generated {s.generated} · demo forecast model</span>
        <span className="flex items-center gap-1 text-mist-300">Confidence 92%</span>
      </div>
    </div>
  )
}
