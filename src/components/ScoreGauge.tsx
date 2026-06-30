import { useEffect, useState } from 'react'
import { colorFor } from '../lib/scoring'

interface ScoreGaugeProps {
  score: number
  size?: number
  label?: string
  animate?: boolean
}

/**
 * Circular "Anytime Score" gauge. Renders a 0–100 ring with the score in the
 * center and animates the sweep on mount for a premium dashboard feel.
 */
export default function ScoreGauge({ score, size = 168, label = 'Anytime Score', animate = true }: ScoreGaugeProps) {
  const [shown, setShown] = useState(animate ? 0 : score)
  const color = colorFor(score)
  const stroke = Math.max(8, Math.round(size * 0.07))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = circumference * (1 - shown / 100)

  useEffect(() => {
    if (!animate) {
      setShown(score)
      return
    }
    let raf = 0
    const start = performance.now()
    const duration = 900
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(Math.round(eased * score))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [score, animate])

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            className={`${color.ring} transition-[stroke-dashoffset] duration-300`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progress}
            style={{ filter: `drop-shadow(0 0 10px ${color.hex}66)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-5xl font-extrabold leading-none ${color.text}`} style={{ fontSize: size * 0.28 }}>
            {shown}
          </span>
          <span className="mt-1 text-xs font-medium text-slate-400">/ 100</span>
        </div>
      </div>
      {label && <span className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</span>}
    </div>
  )
}
