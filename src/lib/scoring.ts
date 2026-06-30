import type {
  ActivityType,
  Confidence,
  DecisionLabel,
  ForecastHour,
  RiskFactor,
  WeatherData,
} from '../types'

/**
 * AnytimeWeather scoring engine.
 *
 * Each activity has a profile that scores a single forecast hour from 0–100
 * based on the weather factors that matter for THAT activity. The engine then
 * scans the day to find the best contiguous window, derives risks, and assembles
 * the AI-style decision payload.
 *
 * The scoring is intentionally transparent and rule-based so it's easy to tune.
 * When real forecast data is wired in, only `mockWeather.ts` changes — these
 * functions keep working unchanged.
 */

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, v))
}

/**
 * Penalty helper: returns points to subtract when `value` exceeds `safe`,
 * scaling up to `weight` at/above `danger`.
 */
function over(value: number, safe: number, danger: number, weight: number): number {
  if (value <= safe) return 0
  if (value >= danger) return weight
  return ((value - safe) / (danger - safe)) * weight
}

/** Penalty for being below a comfortable floor (e.g. too cold). */
function under(value: number, safe: number, danger: number, weight: number): number {
  if (value >= safe) return 0
  if (value <= danger) return weight
  return ((safe - value) / (safe - danger)) * weight
}

/** Comfort curve for "feels like" temperature around an ideal band. */
function tempComfort(feelsLike: number, idealLow: number, idealHigh: number, weight: number): number {
  if (feelsLike >= idealLow && feelsLike <= idealHigh) return 0
  if (feelsLike < idealLow) return under(feelsLike, idealLow, idealLow - 30, weight)
  return over(feelsLike, idealHigh, idealHigh + 25, weight)
}

export interface ScoreContext {
  weather: WeatherData
}

/**
 * Score a single forecast hour for an activity. Returns 0–100.
 * `ctx` carries day-level signals (pollen, recent rain, next-24h rain).
 */
export function scoreHour(activity: ActivityType, h: ForecastHour, ctx: ScoreContext): number {
  const w = ctx.weather
  let score = 100

  switch (activity) {
    case 'car-wash': {
      // Rain ruins a fresh wash — weight current AND next-24h rain heavily.
      score -= over(h.rainChance, 10, 60, 45)
      score -= over(w.next24hRainChance, 20, 80, 25)
      score -= over(h.windSpeed, 14, 30, 14) // wind = dust + spotting
      score -= over(w.pollenLevel, 45, 90, 12) // pollen re-coats the car
      score -= over(h.windGust, 25, 45, 6)
      break
    }
    case 'lawn-mowing': {
      // Wet grass mows poorly and clumps; heat makes it miserable.
      score -= over(h.rainChance, 25, 75, 30)
      score -= over(w.recentRain, 0.05, 0.5, 22) // soggy ground
      score -= tempComfort(h.feelsLike, 45, 84, 22)
      score -= over(h.humidity, 65, 95, 14)
      score -= over(h.windSpeed, 18, 32, 10) // blows clippings around
      break
    }
    case 'dog-walk': {
      // Pavement & heat are the real risks for paws.
      score -= tempComfort(h.feelsLike, 40, 78, 30)
      score -= over(h.rainChance, 30, 80, 22)
      score -= over(h.temperature, 85, 100, 22) // hot pavement
      score -= over(h.windSpeed, 22, 38, 10)
      score -= over(h.stormRisk, 20, 70, 16)
      break
    }
    case 'outdoor-workout': {
      score -= tempComfort(h.feelsLike, 45, 75, 30)
      score -= over(h.humidity, 60, 95, 22)
      score -= over(h.uvIndex, 6, 11, 18)
      score -= over(h.stormRisk, 15, 65, 22)
      score -= over(h.rainChance, 35, 85, 10)
      break
    }
    case 'beach-day': {
      // Beach wants warmth + sun, hates rain/storms/heavy wind.
      score -= under(h.temperature, 75, 55, 26)
      score -= over(h.rainChance, 20, 70, 28)
      score -= over(h.windSpeed, 16, 32, 18)
      score -= over(h.uvIndex, 9, 12, 10) // burn risk, not a dealbreaker
      score -= over(h.stormRisk, 15, 60, 22)
      break
    }
    case 'boating': {
      // Wind, gusts and storms dominate water safety.
      score -= over(h.windSpeed, 12, 28, 30)
      score -= over(h.windGust, 18, 40, 24)
      score -= over(h.stormRisk, 10, 50, 30)
      score -= under(h.visibility, 6, 1, 18)
      score -= over(h.rainChance, 35, 85, 12)
      break
    }
    case 'roofing': {
      // Safety-critical: any rain/storm/gust quickly halts work.
      score -= over(h.rainChance, 15, 60, 30)
      score -= over(h.windGust, 18, 38, 28)
      score -= over(h.feelsLike, 88, 105, 22) // heat on a hot roof
      score -= over(h.stormRisk, 10, 50, 30)
      score -= over(w.recentRain, 0.05, 0.4, 12) // slick, undried surfaces
      break
    }
    case 'outdoor-event': {
      score -= over(h.rainChance, 20, 70, 30)
      score -= over(h.windSpeed, 15, 30, 18)
      score -= tempComfort(h.feelsLike, 55, 86, 20)
      score -= over(h.stormRisk, 12, 55, 28)
      score -= over(h.windGust, 25, 45, 10) // tents & decor
      break
    }
    case 'road-trip': {
      score -= over(h.rainChance, 35, 85, 22)
      score -= over(h.stormRisk, 15, 60, 28)
      score -= under(h.visibility, 6, 1, 26)
      score -= over(h.windGust, 25, 50, 16) // crosswinds
      score -= tempComfort(h.feelsLike, 10, 100, 8)
      break
    }
    case 'general':
    default: {
      score -= tempComfort(h.feelsLike, 50, 82, 26)
      score -= over(h.rainChance, 25, 80, 26)
      score -= over(h.windSpeed, 16, 32, 16)
      score -= over(h.uvIndex, 8, 11, 10)
      score -= over(h.stormRisk, 15, 65, 22)
      break
    }
  }

  return Math.round(clamp(score))
}

/** Map a 0–100 score to its decision label. */
export function labelFor(score: number): DecisionLabel {
  if (score >= 80) return 'Great Window'
  if (score >= 65) return 'Good Window'
  if (score >= 45) return 'Use Caution'
  if (score >= 25) return 'Poor Window'
  return 'Not Recommended'
}

/** Coarse go / caution / no-go verdict for badges and copy. */
export function verdictFor(score: number): 'go' | 'caution' | 'no-go' {
  if (score >= 65) return 'go'
  if (score >= 45) return 'caution'
  return 'no-go'
}

/** Color token used across gauges, rings and badges. */
export function colorFor(score: number): { text: string; ring: string; bg: string; hex: string } {
  if (score >= 80) return { text: 'text-emerald-300', ring: 'stroke-emerald-400', bg: 'bg-emerald-500/15', hex: '#34d399' }
  if (score >= 65) return { text: 'text-green-300', ring: 'stroke-green-400', bg: 'bg-green-500/15', hex: '#4ade80' }
  if (score >= 45) return { text: 'text-amber-300', ring: 'stroke-amber-400', bg: 'bg-amber-500/15', hex: '#fbbf24' }
  if (score >= 25) return { text: 'text-orange-300', ring: 'stroke-orange-400', bg: 'bg-orange-500/15', hex: '#fb923c' }
  return { text: 'text-rose-300', ring: 'stroke-rose-400', bg: 'bg-rose-500/15', hex: '#fb7185' }
}

/**
 * Find the best contiguous window of `windowHours` hours by average score.
 * Returns the window label, average score and start index.
 */
export function bestWindow(
  hourly: ForecastHour[],
  scores: number[],
  windowHours = 3,
): { label: string; score: number; startIndex: number } {
  const n = scores.length
  const size = Math.min(windowHours, n)
  let bestAvg = -1
  let bestStart = 0
  for (let i = 0; i + size <= n; i++) {
    let sum = 0
    for (let j = i; j < i + size; j++) sum += scores[j]
    const avg = sum / size
    if (avg > bestAvg) {
      bestAvg = avg
      bestStart = i
    }
  }
  const startLabel = hourly[bestStart].time
  const endHour24 = (hourly[bestStart + size - 1].hour + 1) % 24
  const endLabel = formatHour(endHour24)
  return { label: `${startLabel} – ${endLabel}`, score: Math.round(bestAvg), startIndex: bestStart }
}

function formatHour(hour24: number): string {
  const period = hour24 < 12 ? 'AM' : 'PM'
  let h = hour24 % 12
  if (h === 0) h = 12
  return `${h}:00 ${period}`
}

/** Derive the most relevant risk factors for an activity + weather. */
export function deriveRisks(activity: ActivityType, w: WeatherData): RiskFactor[] {
  const peakHour = w.hourly.reduce((a, b) => (b.temperature > a.temperature ? b : a), w.hourly[0])
  const risks: RiskFactor[] = []

  const add = (cond: boolean, r: RiskFactor) => {
    if (cond) risks.push(r)
  }

  add(w.rainChance >= 30 || w.next24hRainChance >= 50, {
    label: 'Rain chance',
    detail:
      w.next24hRainChance >= 50 && activity === 'car-wash'
        ? `${w.next24hRainChance}% chance of rain in the next 24h could undo a wash.`
        : `Up to ${Math.max(w.rainChance, ...w.hourly.map((h) => h.rainChance))}% rain chance later in the day.`,
    severity: w.rainChance >= 60 ? 'high' : w.rainChance >= 35 ? 'moderate' : 'low',
    icon: '🌧️',
  })

  add(w.stormRisk >= 25, {
    label: 'Storm risk',
    detail: `Thunderstorm potential climbs to ~${Math.max(...w.hourly.map((h) => h.stormRisk))}% in the afternoon.`,
    severity: w.stormRisk >= 55 ? 'high' : 'moderate',
    icon: '⛈️',
  })

  add(peakHour.feelsLike >= 86, {
    label: 'Heat',
    detail: `Feels-like temps reach ${peakHour.feelsLike}°F around ${peakHour.time} — hottest part of the day.`,
    severity: peakHour.feelsLike >= 98 ? 'high' : 'moderate',
    icon: '🔥',
  })

  add(w.feelsLike <= 45, {
    label: 'Cold',
    detail: `Feels-like temps dip to ${Math.min(...w.hourly.map((h) => h.feelsLike))}°F — dress warm.`,
    severity: w.feelsLike <= 30 ? 'high' : 'moderate',
    icon: '🥶',
  })

  const maxGust = Math.max(...w.hourly.map((h) => h.windGust))
  add(w.windSpeed >= 14 || maxGust >= 25, {
    label: 'Wind',
    detail: `Winds around ${w.windSpeed} mph with gusts to ${maxGust} mph.`,
    severity: maxGust >= 38 ? 'high' : maxGust >= 25 ? 'moderate' : 'low',
    icon: '💨',
  })

  add((activity === 'beach-day' || activity === 'outdoor-workout') && w.uvIndex >= 7, {
    label: 'UV index',
    detail: `UV peaks near ${Math.max(...w.hourly.map((h) => h.uvIndex))} midday — sunscreen recommended.`,
    severity: w.uvIndex >= 9 ? 'high' : 'moderate',
    icon: '☀️',
  })

  add(activity === 'car-wash' && w.pollenLevel >= 50, {
    label: 'Pollen & dust',
    detail: `Pollen running high (${w.pollenLevel}/100) may re-coat a clean car.`,
    severity: w.pollenLevel >= 75 ? 'moderate' : 'low',
    icon: '🌼',
  })

  add(w.visibility <= 5 && (activity === 'boating' || activity === 'road-trip'), {
    label: 'Visibility',
    detail: `Visibility may drop to ${w.visibility} mi in rain — take it slow.`,
    severity: w.visibility <= 2 ? 'high' : 'moderate',
    icon: '🌫️',
  })

  // Always surface something positive if the day is clean.
  if (risks.length === 0) {
    risks.push({
      label: 'Clear conditions',
      detail: 'No significant weather risks detected for this activity today.',
      severity: 'low',
      icon: '✅',
    })
  }

  return risks.slice(0, 5)
}

/** Confidence rises when conditions are stable across the day. */
export function deriveConfidence(scores: number[]): Confidence {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  const variance =
    scores.reduce((a, b) => a + (b - avg) ** 2, 0) / scores.length
  const sd = Math.sqrt(variance)
  if (sd < 8) return 'High'
  if (sd < 16) return 'Medium-high'
  if (sd < 26) return 'Medium'
  return 'Low'
}
