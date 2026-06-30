import type { ActivityMeta, ActivityType } from '../types'

/**
 * Static catalog of every activity AnytimeWeather supports.
 *
 * `keywords` powers the lightweight intent detection in `detectActivity`,
 * which lets the hero question box feel "AI-like" without an LLM call yet.
 */
export const ACTIVITIES: Record<ActivityType, ActivityMeta> = {
  'car-wash': {
    type: 'car-wash',
    name: 'Car Wash Score',
    shortName: 'Car wash',
    icon: '🚗',
    analyzes: 'Rain chance, wind, pollen & dust, plus the next 24h of rain risk.',
    keywords: ['car wash', 'wash my car', 'wash the car', 'clean my car', 'detail'],
    sampleScore: 82,
    accent: 'from-sky-400/30 to-blue-500/10',
  },
  'lawn-mowing': {
    type: 'lawn-mowing',
    name: 'Mowing Score',
    shortName: 'Lawn mowing',
    icon: '🌱',
    analyzes: 'Rain chance, recent rain, heat index, humidity and wind.',
    keywords: ['mow', 'mowing', 'lawn', 'cut the grass', 'cut grass', 'yard work'],
    sampleScore: 74,
    accent: 'from-emerald-400/30 to-green-500/10',
  },
  'dog-walk': {
    type: 'dog-walk',
    name: 'Dog Walk Score',
    shortName: 'Dog walk',
    icon: '🐕',
    analyzes: 'Feels-like temp, rain, pavement heat, wind and storm risk.',
    keywords: ['dog', 'walk my dog', 'walk the dog', 'puppy', 'pet'],
    sampleScore: 91,
    accent: 'from-amber-400/30 to-orange-500/10',
  },
  'outdoor-workout': {
    type: 'outdoor-workout',
    name: 'Outdoor Workout Score',
    shortName: 'Outdoor workout',
    icon: '🏃',
    analyzes: 'Feels-like temp, humidity, UV index, storm risk and air comfort.',
    keywords: ['run', 'running', 'workout', 'exercise', 'jog', 'gym', 'bike', 'cycling', 'ride'],
    sampleScore: 79,
    accent: 'from-fuchsia-400/30 to-purple-500/10',
  },
  'beach-day': {
    type: 'beach-day',
    name: 'Beach Day Score',
    shortName: 'Beach day',
    icon: '🏖️',
    analyzes: 'Temperature, rain chance, wind, UV index and storm risk.',
    keywords: ['beach', 'ocean', 'sand', 'sunbathe', 'pool day', 'surf'],
    sampleScore: 88,
    accent: 'from-cyan-400/30 to-teal-500/10',
  },
  boating: {
    type: 'boating',
    name: 'Boating Score',
    shortName: 'Boating',
    icon: '⛵',
    analyzes: 'Wind speed, gusts, storm risk, visibility and rain chance.',
    keywords: ['boat', 'boating', 'sail', 'fishing', 'kayak', 'paddle', 'jet ski', 'lake'],
    sampleScore: 67,
    accent: 'from-blue-400/30 to-indigo-500/10',
  },
  roofing: {
    type: 'roofing',
    name: 'Roofing Work Score',
    shortName: 'Roofing work',
    icon: '🛠️',
    analyzes: 'Rain chance, wind gusts, heat, storm risk and surface drying.',
    keywords: ['roof', 'roofing', 'crew', 'job site', 'construction', 'contractor', 'paint'],
    sampleScore: 71,
    accent: 'from-orange-400/30 to-red-500/10',
  },
  'outdoor-event': {
    type: 'outdoor-event',
    name: 'Outdoor Event Score',
    shortName: 'Outdoor event',
    icon: '🎪',
    analyzes: 'Rain chance, wind, heat, storm risk and timing reliability.',
    keywords: ['event', 'wedding', 'party', 'festival', 'cookout', 'bbq', 'gathering', 'picnic'],
    sampleScore: 84,
    accent: 'from-pink-400/30 to-rose-500/10',
  },
  'road-trip': {
    type: 'road-trip',
    name: 'Travel Score',
    shortName: 'Road trip',
    icon: '🚙',
    analyzes: 'Rain, storm risk, visibility, wind and temperature extremes.',
    keywords: ['road trip', 'travel', 'drive', 'driving', 'commute', 'trip'],
    sampleScore: 86,
    accent: 'from-violet-400/30 to-blue-500/10',
  },
  general: {
    type: 'general',
    name: 'Outdoor Plan Score',
    shortName: 'General outdoor plan',
    icon: '🌤️',
    analyzes: 'A balanced read on comfort, rain, wind, UV and storm risk.',
    keywords: ['outside', 'outdoor', 'go out', 'plans', 'today', 'weekend'],
    sampleScore: 80,
    accent: 'from-brand-400/30 to-sky2-500/10',
  },
}

/** Ordered list used for grids and chip rows. */
export const ACTIVITY_ORDER: ActivityType[] = [
  'car-wash',
  'lawn-mowing',
  'dog-walk',
  'outdoor-workout',
  'beach-day',
  'boating',
  'roofing',
  'outdoor-event',
  'road-trip',
  'general',
]

export const ACTIVITY_LIST: ActivityMeta[] = ACTIVITY_ORDER.map((t) => ACTIVITIES[t])

/**
 * Best-effort detection of which activity a free-text question is about.
 * Falls back to `general` when nothing matches. This is deliberately simple —
 * it's the seam where a real NLU / LLM call would slot in later.
 */
export function detectActivity(question: string): ActivityType {
  const q = question.toLowerCase()
  let best: ActivityType = 'general'
  let bestLen = 0
  for (const type of ACTIVITY_ORDER) {
    if (type === 'general') continue
    for (const kw of ACTIVITIES[type].keywords) {
      if (q.includes(kw) && kw.length > bestLen) {
        best = type
        bestLen = kw.length
      }
    }
  }
  return best
}

/**
 * Pull a likely location out of a question like
 * "Should I mow the lawn today in Greenville?" → "Greenville".
 * Returns null when no " in <place>" pattern is found.
 */
export function detectLocation(question: string): string | null {
  const match = question.match(/\bin\s+([A-Z][a-zA-Z.\- ]+?(?:,\s*[A-Z]{2})?)\s*[?.!]?$/)
  if (match) return match[1].trim()
  return null
}
