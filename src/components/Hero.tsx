import type { ActivityType, DecisionResult as DecisionResultType } from '../types'
import DecisionResult from './DecisionResult'
import HeroSearch from './HeroSearch'

interface HeroProps {
  location: string
  question: string
  loading: boolean
  activeActivity?: ActivityType
  result: DecisionResultType | null
  onLocationChange: (v: string) => void
  onQuestionChange: (v: string) => void
  onChipSelect: (a: ActivityType) => void
  onSubmit: () => void
  onReset: () => void
  resultRef: React.RefObject<HTMLDivElement>
}

const STATS = [
  { value: '10', label: 'Activities scored' },
  { value: '0–100', label: 'Anytime Score' },
  { value: 'Hourly', label: 'Best-window finder' },
]

export default function Hero({
  location,
  question,
  loading,
  activeActivity,
  result,
  onLocationChange,
  onQuestionChange,
  onChipSelect,
  onSubmit,
  onReset,
  resultRef,
}: HeroProps) {
  return (
    <section id="ask" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Ambient grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-grid-fade bg-[size:48px_48px] [mask-image:radial-gradient(60%_55%_at_50%_0%,#000_0%,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px] animate-pulse-glow" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow animate-fade-up">⚡ AI weather decision engine</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white animate-fade-up sm:text-6xl">
            Weather answers for{' '}
            <span className="bg-gradient-to-r from-brand-300 via-sky2-400 to-brand-200 bg-clip-text text-transparent">
              anything
            </span>{' '}
            you’re about to do.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 animate-fade-up sm:text-lg">
            Ask AnytimeWeather if it’s a good time to work, travel, play, plan, or go outside — and get a clear decision,
            a score, and the best time window.
          </p>
        </div>

        <div className="mt-10 animate-fade-up">
          <HeroSearch
            location={location}
            question={question}
            loading={loading}
            activeActivity={activeActivity}
            onLocationChange={onLocationChange}
            onQuestionChange={onQuestionChange}
            onChipSelect={onChipSelect}
            onSubmit={onSubmit}
          />
        </div>

        {/* Result / placeholder */}
        <div ref={resultRef} className="mt-10 scroll-mt-24">
          {result ? (
            <div className="mx-auto max-w-3xl">
              <DecisionResult result={result} onReset={onReset} />
            </div>
          ) : (
            <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/8 pt-8">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold text-white">{s.value}</div>
                  <div className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
