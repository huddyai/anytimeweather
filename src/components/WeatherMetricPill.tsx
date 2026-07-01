import type { ReactNode } from 'react'

type Tone = 'neutral' | 'sky' | 'signal' | 'caution' | 'alert' | 'storm'

const TONES: Record<Tone, { icon: string; value: string }> = {
  neutral: { icon: 'text-mist-200 bg-white/8', value: 'text-white' },
  sky: { icon: 'text-sky-300 bg-sky-500/12', value: 'text-white' },
  signal: { icon: 'text-signal-300 bg-signal-500/12', value: 'text-signal-200' },
  caution: { icon: 'text-caution-300 bg-caution-500/12', value: 'text-caution-200' },
  alert: { icon: 'text-alert-300 bg-alert-500/12', value: 'text-alert-200' },
  storm: { icon: 'text-storm-300 bg-storm-500/12', value: 'text-white' },
}

interface WeatherMetricPillProps {
  icon: ReactNode
  label: string
  value: string
  tone?: Tone
  className?: string
}

/**
 * WeatherMetricPill — a compact instrument readout: tinted icon tile, a label
 * and a tabular value. Used across the cockpit preview and comparison cards.
 */
export default function WeatherMetricPill({ icon, label, value, tone = 'neutral', className = '' }: WeatherMetricPillProps) {
  const t = TONES[tone]
  return (
    <div className={`flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-2.5 py-2 ${className}`}>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[15px] ${t.icon}`}>{icon}</span>
      <div className="min-w-0 leading-tight">
        <div className="truncate text-[10px] font-semibold uppercase tracking-wide text-mist-300">{label}</div>
        <div className={`tnum text-sm font-bold ${t.value}`}>{value}</div>
      </div>
    </div>
  )
}
