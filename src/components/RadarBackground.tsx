interface RadarBackgroundProps {
  /** Extra classes for positioning the wrapper (usually absolute inset-0). */
  className?: string
  /** Show the rotating sweep line. */
  sweep?: boolean
  /** Number of expanding ping rings. */
  pings?: number
  /** Show floating condition particles. */
  particles?: boolean
  /** Overall intensity 0–1 (opacity multiplier). */
  intensity?: number
}

/**
 * RadarBackground — the signature ambient layer of the cockpit.
 *
 * Concentric radar rings, an optional rotating sweep, expanding ping pulses and
 * drifting "condition particles" over a faint weather-map contour. Purely
 * decorative and pointer-events-none so it never interferes with content.
 */
export default function RadarBackground({
  className = '',
  sweep = true,
  pings = 2,
  particles = true,
  intensity = 1,
}: RadarBackgroundProps) {
  const rings = [92, 68, 44, 22]
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity: intensity }}
      aria-hidden
    >
      {/* contour wash */}
      <div className="absolute inset-0 contours opacity-70" />

      {/* concentric rings centered on the panel */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {rings.map((r) => (
          <span
            key={r}
            className="radar-ring left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: `${r * 5}px`, height: `${r * 5}px` }}
          />
        ))}
        {/* crosshairs */}
        <span className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-sky-400/12 to-transparent" />
        <span className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[460px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-sky-400/12 to-transparent" />

        {/* rotating sweep */}
        {sweep && (
          <span className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 animate-sweep rounded-full [background:conic-gradient(from_0deg,rgba(58,166,255,0.22),transparent_35%)]" />
        )}

        {/* ping pulses */}
        {Array.from({ length: pings }).map((_, i) => (
          <span
            key={i}
            className="radar-ping left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2"
            style={{ animationDelay: `${i * 1.7}s` }}
          />
        ))}
      </div>

      {/* drifting condition particles */}
      {particles && (
        <>
          <span className="absolute left-[12%] top-[24%] h-1.5 w-1.5 animate-float-slow rounded-full bg-sky-300/50" />
          <span className="absolute left-[78%] top-[30%] h-1 w-1 animate-float rounded-full bg-storm-300/50" style={{ animationDelay: '1.2s' }} />
          <span className="absolute left-[64%] top-[68%] h-1.5 w-1.5 animate-float-slow rounded-full bg-signal-300/40" style={{ animationDelay: '2.1s' }} />
          <span className="absolute left-[28%] top-[74%] h-1 w-1 animate-float rounded-full bg-sunrise-300/40" style={{ animationDelay: '0.6s' }} />
          <span className="absolute left-[46%] top-[16%] h-1 w-1 animate-float-slow rounded-full bg-sky-200/50" style={{ animationDelay: '3s' }} />
        </>
      )}
    </div>
  )
}
