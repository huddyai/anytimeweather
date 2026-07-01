interface BrandLogoProps {
  className?: string
  /** Show the "AnytimeWeather" wordmark next to the mark. */
  showWord?: boolean
  /** Pixel size of the square mark. */
  size?: number
  href?: string
}

/**
 * BrandLogo — a custom radar/weather-pin mark unique to AnytimeWeather.
 *
 * The mark fuses three ideas: a location pin, a radar/signal ring, and a
 * scanning sweep — "know what's happening, right where you are". Pure SVG so it
 * scales crisply and animates its sweep on hover.
 */
export function BrandMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <span
      className={`group/mark relative grid place-items-center rounded-2xl bg-gradient-to-br from-sky-500/90 via-sky-500 to-storm-500 ${className}`}
      style={{ width: size, height: size, boxShadow: '0 8px 24px -8px rgba(10,132,255,0.6), inset 0 1px 0 rgba(255,255,255,0.35)' }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill="none" className="text-white">
        {/* radar rings */}
        <circle cx="12" cy="11" r="8" stroke="currentColor" strokeWidth="1.1" opacity="0.35" />
        <circle cx="12" cy="11" r="5" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
        {/* sweep line — rotates on hover */}
        <g className="origin-center transition-transform duration-700 [transform-box:fill-box] group-hover/mark:rotate-[120deg]">
          <path d="M12 11L12 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* location dot */}
        <circle cx="12" cy="11" r="2.4" fill="currentColor" />
        <circle cx="12" cy="11" r="4.1" stroke="#fff" strokeWidth="0.9" opacity="0.85" />
      </svg>
      {/* soft ping */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/20" />
    </span>
  )
}

export default function BrandLogo({ className = '', showWord = true, size = 36, href = '#top' }: BrandLogoProps) {
  const content = (
    <>
      <BrandMark size={size} />
      {showWord && (
        <span className="font-display text-[1.15rem] font-extrabold tracking-tight text-white">
          Anytime<span className="bg-gradient-to-r from-sky-300 to-storm-300 bg-clip-text text-transparent">Weather</span>
        </span>
      )}
    </>
  )

  if (!href) return <span className={`flex items-center gap-2.5 ${className}`}>{content}</span>
  return (
    <a href={href} className={`flex items-center gap-2.5 ${className}`} aria-label="AnytimeWeather home">
      {content}
    </a>
  )
}
