import type { RiskFactor, RiskSeverity } from '../types'
import { riskIcon, ShieldIcon } from './icons'

const severityStyles: Record<RiskSeverity, { icon: string; chip: string; label: string; bar: string; width: string }> = {
  low: { icon: 'text-signal-300 bg-signal-500/12', chip: 'bg-signal-500/12 text-signal-300', label: 'Low', bar: 'bg-signal-400', width: '32%' },
  moderate: { icon: 'text-caution-300 bg-caution-500/12', chip: 'bg-caution-500/12 text-caution-300', label: 'Moderate', bar: 'bg-caution-400', width: '64%' },
  high: { icon: 'text-alert-300 bg-alert-500/12', chip: 'bg-alert-500/12 text-alert-300', label: 'High', bar: 'bg-alert-400', width: '92%' },
}

/**
 * Risk radar — each weather factor gets a tinted icon, a severity chip and a
 * mini meter so the level reads instantly.
 */
export default function RiskFactors({ risks }: { risks: RiskFactor[] }) {
  return (
    <div className="glass-soft p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-storm-500/12 text-storm-300">
          <ShieldIcon className="text-base" />
        </span>
        <h4 className="text-sm font-semibold text-white">Risk radar</h4>
      </div>
      <ul className="space-y-3.5">
        {risks.map((r) => {
          const s = severityStyles[r.severity]
          const Icon = riskIcon(r.label)
          return (
            <li key={r.label} className="flex items-start gap-3">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-base ${s.icon}`}>
                <Icon />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{r.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${s.chip}`}>
                    {s.label}
                  </span>
                </div>
                <div className="meter mt-1.5 max-w-[220px]">
                  <span className={s.bar} style={{ width: s.width }} />
                </div>
                <p className="mt-1 text-sm leading-relaxed text-mist-300">{r.detail}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
