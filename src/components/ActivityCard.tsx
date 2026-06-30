import { colorFor } from '../lib/scoring'
import type { ActivityMeta, ActivityType } from '../types'

interface ActivityCardProps {
  activity: ActivityMeta
  onTry: (a: ActivityType) => void
}

export default function ActivityCard({ activity, onTry }: ActivityCardProps) {
  const color = colorFor(activity.sampleScore)
  return (
    <div className="group glass glow-border flex flex-col p-5 transition hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-2xl ${activity.accent}`}>
          {activity.icon}
        </div>
        <div className="text-right">
          <div className={`text-2xl font-extrabold ${color.text}`}>{activity.sampleScore}</div>
          <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500">sample</div>
        </div>
      </div>

      <h3 className="mt-4 text-base font-semibold text-white">{activity.name}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-400">{activity.analyzes}</p>

      <button
        onClick={() => onTry(activity.type)}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:text-brand-200"
      >
        Try this
        <span className="transition group-hover:translate-x-0.5">→</span>
      </button>
    </div>
  )
}
