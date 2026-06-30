import { ACTIVITY_LIST } from '../lib/activities'
import type { ActivityType } from '../types'

interface ActivityChipsProps {
  onSelect: (activity: ActivityType) => void
  active?: ActivityType
}

/** Horizontal row of quick-pick activity chips shown under the hero search. */
export default function ActivityChips({ onSelect, active }: ActivityChipsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {ACTIVITY_LIST.filter((a) => a.type !== 'general').map((a) => (
        <button
          key={a.type}
          onClick={() => onSelect(a.type)}
          className={`chip ${active === a.type ? 'border-brand-400/60 bg-brand-500/15 text-white' : ''}`}
        >
          <span aria-hidden>{a.icon}</span>
          {a.shortName}
        </button>
      ))}
    </div>
  )
}
