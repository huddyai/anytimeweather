import type { ActivityType, DecisionResult, Recommendation } from '../types'
import { ACTIVITIES } from './activities'
import { generateTomorrow, generateWeather } from './mockWeather'
import {
  bestWindow,
  deriveConfidence,
  deriveRisks,
  labelFor,
  scoreHour,
  verdictFor,
} from './scoring'

/**
 * Per-activity recommendation + prep-checklist generators. These read the
 * derived weather to produce believable, specific guidance — the "AI summary"
 * feel — without any model call.
 */
function buildRecommendations(
  activity: ActivityType,
  weather: ReturnType<typeof generateWeather>,
  bestLabel: string,
  verdict: 'go' | 'caution' | 'no-go',
): { recs: Recommendation[]; checklist: string[] } {
  const w = weather
  const recs: string[] = []
  const checklist: string[] = []
  const hot = Math.max(...w.hourly.map((h) => h.feelsLike)) >= 86
  const wet = Math.max(...w.hourly.map((h) => h.rainChance)) >= 40
  const windy = Math.max(...w.hourly.map((h) => h.windGust)) >= 25
  const stormy = Math.max(...w.hourly.map((h) => h.stormRisk)) >= 30

  // Lead line keyed off the verdict.
  if (verdict === 'go') recs.push(`Conditions line up well — aim for the ${bestLabel} window.`)
  else if (verdict === 'caution') recs.push(`Workable with care — the ${bestLabel} window is your safest bet.`)
  else recs.push(`Not ideal today. Consider rescheduling, or thread the ${bestLabel} window carefully.`)

  switch (activity) {
    case 'car-wash':
      if (w.next24hRainChance >= 50) recs.push(`Rain is likely within 24h (${w.next24hRainChance}%) — a wash may not last.`)
      else recs.push('Low near-term rain means your wash should stay clean.')
      if (windy) recs.push('Breezy conditions can leave water spots — dry by hand.')
      checklist.push('Microfiber towels for spot-free drying', 'Wax/sealant for longer protection', 'Check next-day rain before waxing')
      break
    case 'lawn-mowing':
      if (w.recentRain > 0.05) recs.push('Recent rain left the grass damp — let it dry a few hours first.')
      if (hot) recs.push('Beat the heat by mowing before midday.')
      checklist.push('Hydrate & wear sun protection', 'Sharp blade for clean cuts on dry grass', 'Bag clippings if humidity is high')
      break
    case 'dog-walk':
      if (hot) recs.push('Pavement heats up fast — test it with your hand and favor grass/shade.')
      recs.push(hot ? 'Bring water for your dog and keep it short midday.' : 'Comfortable temps make for an easy walk.')
      checklist.push('Water for you and your dog', 'Walk on grass/shade when hot', 'Avoid peak-heat pavement hours')
      break
    case 'outdoor-workout':
      if (hot) recs.push('Go early or after the heat peaks; hydrate and pace effort.')
      if (w.uvIndex >= 7) recs.push('High UV midday — sunscreen and a hat help.')
      checklist.push('Electrolytes & water', 'Sunscreen for high-UV hours', 'Light, breathable layers')
      break
    case 'beach-day':
      recs.push(w.uvIndex >= 8 ? 'Strong sun — reapply SPF every 2 hours.' : 'Mild UV makes for a comfortable beach day.')
      if (windy) recs.push('Pack down umbrellas and weigh down loose items in the wind.')
      checklist.push('SPF 30+ and reapply often', 'Umbrella/shade & extra water', 'Check tide and flag conditions')
      break
    case 'boating':
      recs.push(windy || stormy ? 'Monitor marine forecasts and stay close to shore.' : 'Calm water and good visibility — solid day to be out.')
      checklist.push('Life jackets for everyone aboard', 'VHF/phone & float plan filed', 'Watch the radar for afternoon storms')
      break
    case 'roofing':
      recs.push(verdict === 'go' ? 'Surfaces should stay dry — a productive work window.' : 'Plan for weather holds and secure materials.')
      if (hot) recs.push('Roof temps run hot — schedule labor for the cooler morning hours.')
      checklist.push('Harness & fall protection', 'Tarp materials in case of rain', 'Morning start to avoid heat & storms')
      break
    case 'outdoor-event':
      recs.push(wet || stormy ? 'Have a tent or indoor backup ready and a clear rain plan.' : 'Dry, comfortable conditions for guests.')
      if (windy) recs.push('Secure tents, signage and lightweight decor against gusts.')
      checklist.push('Tent / covered backup option', 'Shade & water stations if hot', 'Comms plan for a weather call')
      break
    case 'road-trip':
      recs.push(stormy ? 'Storms en route — build in buffer time and check radar before legs.' : 'Clear driving conditions expected.')
      if (w.visibility <= 5) recs.push('Reduced visibility possible in showers — increase following distance.')
      checklist.push('Wipers & tire tread check', 'Phone mount with live radar', 'Buffer time around storm cells')
      break
    default:
      recs.push(hot ? 'Plan around the midday heat.' : 'Comfortable conditions for most outdoor plans.')
      checklist.push('Dress for the feels-like temp', 'Sun protection for peak UV', 'Keep an eye on afternoon storms')
  }

  return { recs: recs.map((text) => ({ text })), checklist }
}

export interface BuildDecisionInput {
  activity: ActivityType
  location: string
  question?: string
}

/**
 * Top-level entry point used by the UI. Generates mock weather for today and
 * tomorrow, scores every hour, and assembles the full AI-style decision.
 */
export function buildDecision({ activity, location, question }: BuildDecisionInput): DecisionResult {
  const meta = ACTIVITIES[activity]
  const weather = generateWeather(location)
  const tomorrow = generateTomorrow(location)

  const ctx = { weather }
  const scores = weather.hourly.map((h) => scoreHour(activity, h, ctx))

  // Overall score = best-window score, weighted toward the day's potential.
  const best = bestWindow(weather.hourly, scores, 3)
  const dayAvg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  const overall = Math.round(best.score * 0.65 + dayAvg * 0.35)

  // Backup window: best window tomorrow.
  const tCtx = { weather: tomorrow }
  const tScores = tomorrow.hourly.map((h) => scoreHour(activity, h, tCtx))
  const tBest = bestWindow(tomorrow.hourly, tScores, 3)

  const label = labelFor(overall)
  const verdict = verdictFor(overall)
  const { recs, checklist } = buildRecommendations(activity, weather, best.label, verdict)

  const timeline = weather.hourly.map((h, i) => ({
    time: h.time,
    hour: h.hour,
    score: scores[i],
    temperature: h.temperature,
    rainChance: h.rainChance,
  }))

  return {
    activity,
    activityName: meta.name,
    location: weather.location,
    question: question?.trim() || `${meta.shortName} in ${weather.location}`,
    score: overall,
    label,
    verdict,
    summary: recs[0]?.text ?? '',
    bestWindow: { label: best.label, day: 'Today', score: best.score },
    backupWindow: { label: tBest.label, day: 'Tomorrow', score: tBest.score },
    risks: deriveRisks(activity, weather),
    recommendations: recs,
    prepChecklist: checklist,
    confidence: deriveConfidence(scores),
    timeline,
  }
}
