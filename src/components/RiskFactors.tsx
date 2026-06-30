import type { RiskFactor, RiskSeverity } from '../types'

const severityStyles: Record<RiskSeverity, { dot: string; chip: string; label: string }> = {
  low: { dot: 'bg-emerald-400', chip: 'bg-emerald-500/10 text-emerald-300', label: 'Low' },
  moderate: { dot: 'bg-amber-400', chip: 'bg-amber-500/10 text-amber-300', label: 'Moderate' },
  high: { dot: 'bg-rose-400', chip: 'bg-rose-500/10 text-rose-300', label: 'High' },
}

export default function RiskFactors({ risks }: { risks: RiskFactor[] }) {
  return (
    <div className="glass-soft p-4 sm:p-5">
      <h4 className="mb-4 text-sm font-semibold text-white">Key risk factors</h4>
      <ul className="space-y-3">
        {risks.map((r) => {
          const s = severityStyles[r.severity]
          return (
            <li key={r.label} className="flex items-start gap-3">
              <span className="mt-0.5 text-lg leading-none">{r.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{r.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${s.chip}`}>
                    {s.label}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-slate-400">{r.detail}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
