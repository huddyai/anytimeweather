import { useEffect, useId, useRef, useState } from 'react'
import { colorFor } from '../lib/scoring'

interface ScoreRingProps {
  score: number
  size?: number
  label?: string
  sublabel?: string
  animate?: boolean
  /** Ring thickness as a fraction of size (default 0.075). */
  thickness?: number
}

/**
 * ScoreRing — the premium radial "Anytime Score" gauge.
 *
 * A gradient sweep, tick ring, glowing arc tip and animated count-up give the
 * central score a live-instrument feel. Color is derived from the score so the
 * gauge itself communicates go / caution / no-go at a glance.
 */
export default function ScoreRing({
  score,
  size = 176,
  label = 'Anytime Score',
  sublabel,
  animate = true,
  thickness = 0.075,
}: ScoreRingProps) {
  const [shown, setShown] = useState(animate ? 0 : score)
  const gradId = useId()
  const color = colorFor(score)
  const raf = useRef(0)

  const stroke = Math.max(9, Math.round(size * thickness))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const frac = shown / 100
  const dashoffset = circumference * (1 - frac)

  // Arc-tip coordinates (clockwise from top).
  const angle = 2 * Math.PI * frac
  const tipX = size / 2 + radius * Math.sin(angle)
  const tipY = size / 2 - radius * Math.cos(angle)

  useEffect(() => {
    if (!animate) {
      setShown(score)
      return
    }
    const start = performance.now()
    const duration = 1100
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(eased * score)
      if (t < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [score, animate])

  const rounded = Math.round(shown)
  const ticks = 40

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size }}>
        {/* soft aura behind the ring */}
        <div
          className="absolute inset-3 rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${color.hex}33, transparent 70%)` }}
        />

        <svg width={size} height={size} className="relative -rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color.hex} stopOpacity="0.65" />
              <stop offset="100%" stopColor={color.hex} />
            </linearGradient>
          </defs>

          {/* tick ring */}
          <g className="rotate-90 origin-center" style={{ transformOrigin: 'center' }}>
            {Array.from({ length: ticks }).map((_, i) => {
              const a = (i / ticks) * 2 * Math.PI
              const inner = radius + stroke / 2 + 3
              const outer = inner + (i % 5 === 0 ? 5 : 2.5)
              const cx = size / 2
              const cy = size / 2
              return (
                <line
                  key={i}
                  x1={cx + inner * Math.cos(a)}
                  y1={cy + inner * Math.sin(a)}
                  x2={cx + outer * Math.cos(a)}
                  y2={cy + outer * Math.sin(a)}
                  stroke="currentColor"
                  className="text-white/10"
                  strokeWidth={i % 5 === 0 ? 1.4 : 1}
                />
              )
            })}
          </g>

          {/* track */}
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
          {/* progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            style={{ filter: `drop-shadow(0 0 10px ${color.hex}77)`, transition: animate ? 'none' : 'stroke-dashoffset 0.4s' }}
          />
          {/* glowing tip */}
          {frac > 0.01 && (
            <circle cx={tipX} cy={tipY} r={stroke * 0.42} fill="#fff" style={{ filter: `drop-shadow(0 0 6px ${color.hex})` }} />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-display font-extrabold leading-none tnum ${color.text}`} style={{ fontSize: size * 0.3 }}>
            {rounded}
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-wide text-mist-300">/ 100</span>
        </div>
      </div>

      {label && (
        <div className="mt-3 text-center">
          <div className="kicker">{label}</div>
          {sublabel && <div className={`mt-0.5 text-xs font-semibold ${color.text}`}>{sublabel}</div>}
        </div>
      )}
    </div>
  )
}
