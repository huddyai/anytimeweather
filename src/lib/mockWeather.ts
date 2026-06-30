import type { ForecastHour, WeatherCondition, WeatherData } from '../types'

/**
 * Deterministic mock weather generator.
 *
 * We seed off the location string so the same place always returns the same
 * (plausible) forecast within a session — this keeps the demo feeling real and
 * makes the decision results stable. Swapping this file for a real provider
 * adapter (Open-Meteo / NWS / OpenWeather) is all that's needed to go live.
 */

/** Tiny string hash → 32-bit unsigned int. */
function hashString(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Mulberry32 — small, fast, seedable PRNG. */
function makeRng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function round(v: number, places = 0): number {
  const f = 10 ** places
  return Math.round(v * f) / f
}

function formatHour(hour24: number): string {
  const period = hour24 < 12 ? 'AM' : 'PM'
  let h = hour24 % 12
  if (h === 0) h = 12
  return `${h}:00 ${period}`
}

function conditionFor(rainChance: number, stormRisk: number, cloud: number): WeatherCondition {
  if (stormRisk > 55) return 'storm'
  if (rainChance > 55) return 'rain'
  if (cloud > 75) return 'cloudy'
  if (cloud > 40) return 'partly-cloudy'
  if (cloud > 25 && rainChance < 15) return 'partly-cloudy'
  return 'clear'
}

export interface MockOptions {
  /** Hours of forecast to generate (default 14, ~6am→8pm). */
  hours?: number
  /** First hour of the day to include (24h, default 6). */
  startHour?: number
}

/**
 * Build a full day of believable weather for a location. Temperatures follow a
 * diurnal curve, rain/storm risk tends to build through the afternoon, and UV
 * peaks near midday — the patterns the scoring engine and timeline rely on.
 */
export function generateWeather(location: string, opts: MockOptions = {}): WeatherData {
  const loc = location.trim() || 'Your area'
  const hours = opts.hours ?? 14
  const startHour = opts.startHour ?? 6
  const rng = makeRng(hashString(loc.toLowerCase()))

  // Per-location climate "personality".
  const baseHigh = 68 + rng() * 28 // 68–96°F daily high
  const baseLow = baseHigh - (12 + rng() * 14)
  const humidityBase = 35 + rng() * 50 // 35–85%
  const windBase = 3 + rng() * 12 // 3–15 mph
  const rainProneness = rng() // 0 calm → 1 wet
  const stormProneness = rng() * rainProneness // storms ride on wet days
  const pollenLevel = round(20 + rng() * 70)
  const recentRain = rainProneness > 0.65 ? round(rng() * 0.6, 2) : 0

  const hourly: ForecastHour[] = []
  let peakRain = 0
  for (let i = 0; i < hours; i++) {
    const hour = (startHour + i) % 24
    // Diurnal temperature: coolest ~6am, warmest ~3–4pm.
    const dayProgress = clamp((hour - 6) / 10, 0, 1) // 0 at 6am → 1 at 4pm
    const arc = Math.sin(dayProgress * Math.PI) // 0→1→0 bell
    const temperature = round(baseLow + (baseHigh - baseLow) * arc + (rng() - 0.5) * 3)

    const humidity = round(clamp(humidityBase + (1 - arc) * 18 + (rng() - 0.5) * 8, 10, 99))
    const wind = round(clamp(windBase + arc * 6 + (rng() - 0.5) * 5, 0, 45))
    const gust = round(clamp(wind + 4 + rng() * 12 + arc * 4, wind, 60))

    // Rain & storms build into the afternoon on prone days.
    const afternoon = clamp((hour - 11) / 6, 0, 1)
    const rainChance = round(
      clamp(rainProneness * (18 + afternoon * 60) + (rng() - 0.4) * 18, 0, 98),
    )
    const stormRisk = round(
      clamp(stormProneness * (afternoon * 70) + (rng() - 0.6) * 15, 0, 95),
    )
    peakRain = Math.max(peakRain, rainChance)

    const uvIndex = round(clamp(arc * (7 + rng() * 4) - humidity / 60, 0, 11))
    const heatBump = temperature > 80 ? (temperature - 80) * 0.4 + humidity / 12 : 0
    const feelsLike = round(temperature + heatBump - (wind > 12 ? 2 : 0))
    const visibility = round(clamp(10 - rainChance / 18 - stormRisk / 20, 1, 10), 1)
    const cloud = clamp(rainChance * 0.8 + (rng() - 0.5) * 30 + stormRisk * 0.3, 0, 100)

    hourly.push({
      time: formatHour(hour),
      hour,
      temperature,
      feelsLike,
      rainChance,
      windSpeed: wind,
      windGust: gust,
      humidity,
      uvIndex,
      stormRisk,
      visibility,
      condition: conditionFor(rainChance, stormRisk, cloud),
    })
  }

  // Daytime aggregate snapshot (used by scoring for the "now/today" read).
  const mid = hourly[Math.floor(hourly.length / 2)]
  const next24hRainChance = round(clamp(peakRain * 0.85 + rng() * 10, 0, 99))

  return {
    location: loc,
    temperature: mid.temperature,
    feelsLike: mid.feelsLike,
    rainChance: mid.rainChance,
    windSpeed: mid.windSpeed,
    windGust: mid.windGust,
    humidity: mid.humidity,
    uvIndex: mid.uvIndex,
    stormRisk: mid.stormRisk,
    visibility: mid.visibility,
    pollenLevel,
    recentRain,
    next24hRainChance,
    hourly,
  }
}

/** Generate "tomorrow" by perturbing the seed — used for backup windows. */
export function generateTomorrow(location: string, opts: MockOptions = {}): WeatherData {
  return generateWeather(`${location}::tomorrow`, opts)
}
