import { useCallback, useRef, useState } from 'react'
import ActivityCardsSection from './components/ActivityCardsSection'
import BusinessSection from './components/BusinessSection'
import EarlyAccessForm from './components/EarlyAccessForm'
import Footer from './components/Footer'
import Header from './components/Header'
import ForecastVsDecision from './components/ForecastVsDecision'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import PricingTeaser from './components/PricingTeaser'
import ReportsTeaser from './components/ReportsTeaser'
import { ACTIVITIES, detectActivity, detectLocation } from './lib/activities'
import { buildDecision } from './lib/decision'
import type { ActivityType, DecisionResult } from './types'

export default function App() {
  const [location, setLocation] = useState('')
  const [question, setQuestion] = useState('')
  const [activeActivity, setActiveActivity] = useState<ActivityType | undefined>()
  const [result, setResult] = useState<DecisionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const scrollToResult = useCallback(() => {
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [])

  /** Run the decision engine, with a short delay to convey "analysis". */
  const runDecision = useCallback(
    (activity: ActivityType, loc: string, q: string) => {
      setLoading(true)
      setActiveActivity(activity)
      window.setTimeout(() => {
        setResult(buildDecision({ activity, location: loc, question: q }))
        setLoading(false)
        scrollToResult()
      }, 650)
    },
    [scrollToResult],
  )

  /**
   * Hero "Get my weather decision" handler. Parses the free-text question, or an
   * explicit `override` prompt fired from a prompt card (which always detects
   * intent fresh rather than honoring a previously-selected chip).
   */
  const handleSubmit = useCallback(
    (override?: string) => {
      const hasOverride = typeof override === 'string'
      const q = (hasOverride ? override : question).trim()
      const activity = hasOverride
        ? detectActivity(q)
        : activeActivity ?? (q ? detectActivity(q) : 'general')
      const loc = location.trim() || detectLocation(q) || 'Greenville, SC'
      if (!location.trim()) setLocation(loc)
      if (hasOverride) setQuestion(override)
      runDecision(activity, loc, q || `${ACTIVITIES[activity].shortName} in ${loc}`)
    },
    [question, location, activeActivity, runDecision],
  )

  /** Chip / card "Try this" handler — templates a question and runs it. */
  const handleActivitySelect = useCallback(
    (activity: ActivityType) => {
      const loc = location.trim() || detectLocation(question) || 'Greenville, SC'
      if (!location.trim()) setLocation(loc)
      const meta = ACTIVITIES[activity]
      const q = `Is it a good time for ${meta.shortName.toLowerCase()} in ${loc}?`
      setQuestion(q)
      runDecision(activity, loc, q)
    },
    [location, question, runDecision],
  )

  const handleReset = useCallback(() => {
    setResult(null)
    setActiveActivity(undefined)
    setQuestion('')
    document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const goToEarlyAccess = useCallback(() => {
    document.getElementById('early-access')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const goToAsk = useCallback(() => {
    document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div id="top" className="min-h-screen">
      <Header onEarlyAccess={goToEarlyAccess} onTryFree={goToAsk} />

      <main>
        <Hero
          location={location}
          question={question}
          loading={loading}
          result={result}
          onLocationChange={setLocation}
          onQuestionChange={setQuestion}
          onSubmit={handleSubmit}
          onReset={handleReset}
          resultRef={resultRef}
        />

        <HowItWorks />
        <ForecastVsDecision />
        <ActivityCardsSection onTry={handleActivitySelect} />
        <BusinessSection onWaitlist={goToEarlyAccess} />
        <ReportsTeaser />
        <PricingTeaser onCta={goToEarlyAccess} />
        <EarlyAccessForm />
      </main>

      <Footer />
    </div>
  )
}
