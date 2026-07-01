import { colorFor, labelFor, verdictFor } from '../lib/scoring'
import type { ActivityMeta, ActivityType } from '../types'
import { ACTIVITY_ICON, ArrowRightIcon } from './icons'
import SignalBadge from './SignalBadge'

interface ActivityCardProps {
  activity: ActivityMeta
  onTry: (a: ActivityType) => void
}

/** Distinct accent hue per activity so no two cards look identical. */
const ACCENT: Record<ActivityType, string> = {
  'car-wash': '#3aa6ff',
  'lawn-mowing': '#34d98a',
  'dog-walk': '#ffb35c',
  'outdoor-workout': '#9c7bff',
  'beach-day': '#38d6ff',
  boating: '#0a84ff',
  roofing: '#ff7a4d',
  'outdoor-event': '#f472b6',
  'road-trip': '#7a4dff',
  general: '#7cc6ff',
}

/** Sample "condition mix" bars shown on each card (favorability, 0–100). */
const FACTORS: Record<ActivityType, { label: string; value: number }[]> = {
  'car-wash': [{ label: 'Rain', value: 82 }, { label: 'Wind', value: 70 }, { label: 'Pollen', value: 64 }],
  'lawn-mowing': [{ label: 'Dryness', value: 68 }, { label: 'Heat', value: 74 }, { label: 'Wind', value: 80 }],
  'dog-walk': [{ label: 'Comfort', value: 91 }, { label: 'Pavement', value: 82 }, { label: 'Rain', value: 88 }],
  'outdoor-workout': [{ label: 'Feels-like', value: 79 }, { label: 'Humidity', value: 66 }, { label: 'UV', value: 60 }],
  'beach-day': [{ label: 'Sun', value: 88 }, { label: 'Wind', value: 78 }, { label: 'Surf', value: 72 }],
  boating: [{ label: 'Wind', value: 60 }, { label: 'Waves', value: 58 }, { label: 'Visibility', value: 82 }],
  roofing: [{ label: 'Dry surface', value: 71 }, { label: 'Gusts', value: 64 }, { label: 'Storm', value: 60 }],
  'outdoor-event': [{ label: 'Rain', value: 84 }, { label: 'Wind', value: 76 }, { label: 'Comfort', value: 80 }],
  'road-trip': [{ label: 'Visibility', value: 86 }, { label: 'Storm', value: 78 }, { label: 'Wind', value: 82 }],
  general: [{ label: 'Comfort', value: 80 }, { label: 'Rain', value: 76 }, { label: 'UV', value: 72 }],
}

/**
 * ActivityScoreCard — a "Decision Score Card". Each carries a distinct accent,
 * a custom icon, a sample Anytime Score + decision label, a mini condition-mix
 * meter and a CTA that runs the real engine for that activity.
 */
export default function ActivityCard({ activity, onTry }: ActivityCardProps) {
  const accent = ACCENT[activity.type]
  const score = colorFor(activity.sampleScore)
  const Icon = ACTIVITY_ICON[activity.type]
  const factors = FACTORS[activity.type]
  const verdict = verdictFor(activity.sampleScore)
  const label = labelFor(activity.sampleScore)

  return (
    <button
      onClick={() => onTry(activity.type)}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-white/20"
      style={{ boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.05)' }}
    >
      {/* accent glow that intensifies on hover */}
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-40 blur-2xl transition duration-500 group-hover:opacity-80"
        style={{ background: accent }}
      />
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      <div className="relative flex items-start justify-between">
        <span
          className="grid h-12 w-12 place-items-center rounded-2xl text-2xl text-white"
          style={{ background: `linear-gradient(140deg, ${accent}cc, ${accent}55)`, boxShadow: `0 8px 22px -10px ${accent}` }}
        >
          <Icon className="text-[1.4rem]" />
        </span>
        <div className="text-right">
          <div className={`font-display text-3xl font-extrabold leading-none tnum ${score.text}`}>{activity.sampleScore}</div>
          <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-mist-400">sample score</div>
        </div>
      </div>

      <h3 className="relative mt-4 font-display text-base font-bold text-white">{activity.name}</h3>
      <div className="relative mt-2">
        <SignalBadge verdict={verdict} label={label} size="sm" />
      </div>

      {/* condition mix mini-meters */}
      <div className="relative mt-4 space-y-2">
        {factors.map((f) => (
          <div key={f.label} className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-[10px] font-medium uppercase tracking-wide text-mist-300">{f.label}</span>
            <div className="meter">
              <span style={{ width: `${f.value}%`, backgroundColor: accent, opacity: 0.85 }} />
            </div>
          </div>
        ))}
      </div>

      <p className="relative mt-4 flex-1 text-[13px] leading-relaxed text-mist-300">{activity.analyzes}</p>

      <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: accent }}>
        Run this score
        <ArrowRightIcon className="text-base transition group-hover:translate-x-0.5" />
      </span>
    </button>
  )
}
