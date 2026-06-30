/**
 * Core domain types for AnytimeWeather.
 *
 * These intentionally mirror the shape of data we expect from real providers
 * (Open-Meteo, NWS, OpenWeather, AccuWeather) so the scoring engine and UI can
 * be wired to a live source later without changing component contracts.
 */

/** The set of activities AnytimeWeather can produce a decision for. */
export type ActivityType =
  | 'car-wash'
  | 'lawn-mowing'
  | 'dog-walk'
  | 'outdoor-workout'
  | 'beach-day'
  | 'boating'
  | 'roofing'
  | 'outdoor-event'
  | 'road-trip'
  | 'general'

/** Static metadata describing an activity (label, icon, marketing copy). */
export interface ActivityMeta {
  type: ActivityType
  name: string
  /** Short verb-led label used in chips, e.g. "Walk the dog". */
  shortName: string
  icon: string
  /** One-line description of what the score analyzes. */
  analyzes: string
  /** Keywords used to detect this activity from a free-text question. */
  keywords: string[]
  /** A believable sample score shown on marketing cards. */
  sampleScore: number
  accent: string
}

/**
 * A single hour of forecast data. Units are US-friendly to match the
 * consumer-facing copy; converting from metric providers happens at the
 * adapter layer.
 */
export interface ForecastHour {
  /** ISO-ish hour label, e.g. "9:00 AM". */
  time: string
  /** 24h hour value 0-23, useful for windowing logic. */
  hour: number
  temperature: number // °F
  feelsLike: number // °F
  rainChance: number // 0-100 %
  windSpeed: number // mph
  windGust: number // mph
  humidity: number // 0-100 %
  uvIndex: number // 0-11+
  stormRisk: number // 0-100 %
  visibility: number // miles
  condition: WeatherCondition
}

export type WeatherCondition =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'rain'
  | 'storm'
  | 'fog'

/** A point-in-time / aggregate snapshot used by the scoring engine. */
export interface WeatherData {
  location: string
  temperature: number // °F
  feelsLike: number // °F
  rainChance: number // 0-100 %
  windSpeed: number // mph
  windGust: number // mph
  humidity: number // 0-100 %
  uvIndex: number // 0-11+
  stormRisk: number // 0-100 %
  visibility: number // miles
  pollenLevel: number // 0-100 (low→high)
  recentRain: number // inches in the last 24h
  /** Rolling rain probability for the next 24h, used by car-wash logic. */
  next24hRainChance: number // 0-100 %
  hourly: ForecastHour[]
}

export type RiskSeverity = 'low' | 'moderate' | 'high'

/** A single weather factor surfaced in the result. */
export interface RiskFactor {
  label: string
  detail: string
  severity: RiskSeverity
  icon: string
}

/** A recommendation / prep checklist line. */
export interface Recommendation {
  text: string
}

export type DecisionLabel =
  | 'Great Window'
  | 'Good Window'
  | 'Use Caution'
  | 'Poor Window'
  | 'Not Recommended'

export type Confidence = 'Low' | 'Medium' | 'Medium-high' | 'High'

/** A best/backup time window within the day. */
export interface TimeWindow {
  label: string // e.g. "9:00 AM – 11:30 AM"
  /** Optional day qualifier, e.g. "Today" / "Tomorrow". */
  day?: string
  score: number
}

/** The full AI-style decision payload rendered by <DecisionResult />. */
export interface DecisionResult {
  activity: ActivityType
  activityName: string
  location: string
  question: string
  score: number
  label: DecisionLabel
  /** Short go / caution / no-go verdict. */
  verdict: 'go' | 'caution' | 'no-go'
  summary: string
  bestWindow: TimeWindow
  backupWindow: TimeWindow
  risks: RiskFactor[]
  recommendations: Recommendation[]
  prepChecklist: string[]
  confidence: Confidence
  /** Per-hour scores used to render the timeline. */
  timeline: { time: string; hour: number; score: number; temperature: number; rainChance: number }[]
}

/** Early-access form submission shape. */
export interface EarlyAccessSubmission {
  name: string
  email: string
  userType: string
  message: string
}
