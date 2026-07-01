import type { SVGProps } from 'react'
import type { ActivityType } from '../types'

/**
 * AnytimeWeather icon system.
 *
 * Custom inline SVGs replace emoji as the primary visual language. Every icon
 * draws with `currentColor` and inherits sizing from `className` (default 1em),
 * so they can be tinted per-activity and per-context. Stroke-based, 24px grid.
 */

export type IconProps = SVGProps<SVGSVGElement> & { title?: string }

function Svg({ title, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

/* ── Brand / UI ─────────────────────────────────────────── */

export const SparkleIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.4l-1.6-4.6L6 9.2l4.4-1.6L12 3z" />
    <path d="M18.5 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
  </Svg>
)

export const PinIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </Svg>
)

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </Svg>
)

export const RadarIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" opacity="0.5" />
    <circle cx="12" cy="12" r="4.5" opacity="0.75" />
    <path d="M12 12L18 6.4" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </Svg>
)

export const SignalIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 15a7 7 0 0 1 14 0" opacity="0.5" />
    <path d="M8 15a4 4 0 0 1 8 0" opacity="0.8" />
    <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
  </Svg>
)

export const GaugeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 14a8 8 0 0 1 16 0" />
    <path d="M12 14l3.5-3" />
    <circle cx="12" cy="14" r="1.2" fill="currentColor" stroke="none" />
  </Svg>
)

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </Svg>
)

export const ArrowRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12h13M13 6l6 6-6 6" />
  </Svg>
)

export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l7 2.5v5.5c0 4.6-3 7.7-7 9.5-4-1.8-7-4.9-7-9.5V5.5L12 3z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
)

export const AlertIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4l9 15.5H3L12 4z" />
    <path d="M12 10v4M12 17.2v.1" />
  </Svg>
)

export const BellIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 10a6 6 0 0 1 12 0c0 5 1.6 6 1.6 6H4.4S6 15 6 10z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </Svg>
)

export const CalendarIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2.5" />
    <path d="M4 9.5h16M8 3.5v3M16 3.5v3" />
  </Svg>
)

export const DocumentIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 3h7l4 4v12.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7 3z" />
    <path d="M14 3v4h4M9 12.5h6M9 16h4" />
  </Svg>
)

export const DownloadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4v10M8 11l4 4 4-4M5 19h14" />
  </Svg>
)

export const ChartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20V5M4 20h16" />
    <path d="M8 20v-5M12 20v-9M16 20v-6M20 20V8" />
  </Svg>
)

export const LayersIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4l8 4-8 4-8-4 8-4z" />
    <path d="M4 12l8 4 8-4M4 16l8 4 8-4" />
  </Svg>
)

export const UsersIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
    <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 19a5.5 5.5 0 0 0-2.2-4.4" />
  </Svg>
)

export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
)

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

/* ── Weather factors ────────────────────────────────────── */

export const RainIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 15a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.4A3.4 3.4 0 0 1 17 15H7z" />
    <path d="M8.5 18l-1 2M12 18l-1 2M15.5 18l-1 2" />
  </Svg>
)

export const StormIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 14a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.4A3.4 3.4 0 0 1 17 14" />
    <path d="M12 12l-2.5 4H12l-1 4 3.5-5H12l1.5-3z" fill="currentColor" stroke="none" />
  </Svg>
)

export const WindIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 9h11a2.5 2.5 0 1 0-2.5-2.5" />
    <path d="M3 14h15a2.5 2.5 0 1 1-2.5 2.5" />
    <path d="M3 19h8" opacity="0.6" />
  </Svg>
)

export const SunIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
  </Svg>
)

export const ThermometerIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4a2 2 0 0 1 2 2v8.2a3.5 3.5 0 1 1-4 0V6a2 2 0 0 1 2-2z" />
    <path d="M12 9v5.5" />
  </Svg>
)

export const SnowIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5L4.2 16.5" />
    <path d="M12 6l-2 1.5M12 6l2 1.5M12 18l-2-1.5M12 18l2-1.5" opacity="0.7" />
  </Svg>
)

export const PollenIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="2.4" />
    <path d="M12 4v3.6M12 16.4V20M4 12h3.6M16.4 12H20M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M17.7 6.3l-2.5 2.5M8.8 15.2l-2.5 2.5" opacity="0.75" />
  </Svg>
)

export const EyeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.6" />
  </Svg>
)

export const CloudSunIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="8" r="2.6" />
    <path d="M8 2.8v1.6M3.4 8H2M12.6 8h1.4M4.7 4.7l1 1M11.3 4.7l-1 1" opacity="0.7" />
    <path d="M8.5 19a3.5 3.5 0 0 1 .4-7 4.4 4.4 0 0 1 8.4 1.2A3 3 0 0 1 17 19H8.5z" />
  </Svg>
)

/* ── Activity icons ─────────────────────────────────────── */

export const CarWashIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 16v-3l1.8-4a2 2 0 0 1 1.9-1.3h6.6A2 2 0 0 1 16.2 9L18 13v3" />
    <path d="M3 16h18" />
    <circle cx="7.5" cy="18" r="1.6" />
    <circle cx="16.5" cy="18" r="1.6" />
    <path d="M7 4.5l-.8 1.4M12 3.5l-.8 1.4M17 4.5l-.8 1.4" opacity="0.8" />
  </Svg>
)

export const MowingIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 18h6l1.5-3H14a4 4 0 0 1 4 4h2" />
    <circle cx="6" cy="19.5" r="1.6" />
    <circle cx="18" cy="19.5" r="1.6" />
    <path d="M4 15v-2M7 15v-3M10 14v-2M13 12V9" opacity="0.85" />
  </Svg>
)

export const DogWalkIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 17v-4l2-2h4l2 2.5h3l2.5 1.5" />
    <path d="M6 17v2M18 15v4M12 17v2" />
    <path d="M4 11l-1-2 2 .5.5-2 1 2" />
    <circle cx="17.5" cy="14" r="0.4" fill="currentColor" stroke="none" />
  </Svg>
)

export const WorkoutIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="14" cy="5.5" r="1.8" />
    <path d="M6 20l3-4 3 1.5V13l-3-2 3-3 2.5 2.5H18" />
    <path d="M9 16l-1 4" />
  </Svg>
)

export const BeachIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4c3.5 0 6.5 2.8 6.5 4L12 8 5.5 8C5.5 6.8 8.5 4 12 4z" />
    <path d="M12 8v11" />
    <path d="M3 19c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0" />
  </Svg>
)

export const BoatingIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v9M12 4l5 7h-5" />
    <path d="M4.5 14h15l-2 4a3 3 0 0 1-2.6 1.5H9.1A3 3 0 0 1 6.5 18l-2-4z" />
  </Svg>
)

export const RoofingIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12l9-6.5L21 12" />
    <path d="M6 10.8V19h12v-8.2" />
    <path d="M10.5 19v-4h3v4" opacity="0.85" />
  </Svg>
)

export const EventIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4l8 7H4l8-7z" />
    <path d="M6.5 11v8h11v-8" />
    <path d="M9.5 19l1.2-8M14.5 19l-1.2-8" opacity="0.8" />
  </Svg>
)

export const RoadTripIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 21c-1-4-4-4-4-8a4 4 0 0 1 8 0c0 2-1 3-1.5 4" />
    <circle cx="8" cy="5" r="1.4" />
    <path d="M13 15l7-3-3 7-1.5-2.5L13 15z" />
  </Svg>
)

/* ── Registries ─────────────────────────────────────────── */

export const ACTIVITY_ICON: Record<ActivityType, (p: IconProps) => JSX.Element> = {
  'car-wash': CarWashIcon,
  'lawn-mowing': MowingIcon,
  'dog-walk': DogWalkIcon,
  'outdoor-workout': WorkoutIcon,
  'beach-day': BeachIcon,
  boating: BoatingIcon,
  roofing: RoofingIcon,
  'outdoor-event': EventIcon,
  'road-trip': RoadTripIcon,
  general: CloudSunIcon,
}

/** Map a risk label (from scoring.ts) to a weather icon. */
export function riskIcon(label: string): (p: IconProps) => JSX.Element {
  const l = label.toLowerCase()
  if (l.includes('rain')) return RainIcon
  if (l.includes('storm')) return StormIcon
  if (l.includes('heat')) return ThermometerIcon
  if (l.includes('cold')) return SnowIcon
  if (l.includes('wind')) return WindIcon
  if (l.includes('uv')) return SunIcon
  if (l.includes('pollen') || l.includes('dust')) return PollenIcon
  if (l.includes('visib')) return EyeIcon
  if (l.includes('clear')) return CheckIcon
  return CloudSunIcon
}
