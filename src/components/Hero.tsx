import type { DecisionResult as DecisionResultType } from '../types'
import CommandSearchPanel from './CommandSearchPanel'
import DecisionResult from './DecisionResult'
import HeroCockpitPreview from './HeroCockpitPreview'
import { CheckIcon, RadarIcon } from './icons'

interface HeroProps {
  location: string
  question: string
  loading: boolean
  result: DecisionResultType | null
  onLocationChange: (v: string) => void
  onQuestionChange: (v: string) => void
  onSubmit: (override?: string) => void
  onReset: () => void
  resultRef: React.RefObject<HTMLDivElement>
}

const TRUST = ['Activity-aware scoring', 'Best-window finder', 'Built for real-life plans', 'Business reports coming soon']

export default function Hero({
  location,
  question,
  loading,
  result,
  onLocationChange,
  onQuestionChange,
  onSubmit,
  onReset,
  resultRef,
}: HeroProps) {
  return (
    <section id="ask" className="relative overflow-hidden pb-8 pt-24 sm:pt-28">
      {/* Ambient backdrop: aurora + grid + horizon */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[620px] bg-grid-fade bg-[size:52px_52px] [mask-image:radial-gradient(58%_52%_at_50%_0%,#000_0%,transparent_78%)]" />
        <div className="absolute left-1/2 top-[-160px] h-[520px] w-[900px] -translate-x-1/2 animate-aurora rounded-full bg-aurora opacity-60 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-horizon-glow" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1.04fr,0.96fr]">
          {/* Left — message + ask */}
          <div>
            <span className="eyebrow animate-fade-up">
              <RadarIcon className="text-sm" /> The AI weather decision cockpit
            </span>

            <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-tight text-white text-balance animate-fade-up sm:text-[3.4rem]">
              Weather answers for{' '}
              <span className="relative whitespace-nowrap">
                <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-storm-300 bg-clip-text text-transparent">
                  anything
                </span>
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-sky-400/70 to-storm-400/40" />
              </span>{' '}
              you’re about to do.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-mist-200 animate-fade-up sm:text-[1.05rem]">
              Ask about your plan and get a clear <span className="font-semibold text-signal-300">go</span>,{' '}
              <span className="font-semibold text-caution-300">caution</span>, or{' '}
              <span className="font-semibold text-alert-300">don’t-go</span> decision — with the best time window, the
              real risks, and a backup option.
            </p>

            {/* Trust strip */}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 animate-fade-up">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-[13px] font-medium text-mist-200">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-signal-500/20 text-[10px] text-signal-300">
                    <CheckIcon />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-7 animate-fade-up">
              <CommandSearchPanel
                location={location}
                question={question}
                loading={loading}
                onLocationChange={onLocationChange}
                onQuestionChange={onQuestionChange}
                onSubmit={onSubmit}
              />
            </div>
          </div>

          {/* Right — live cockpit */}
          <div className="animate-fade-in lg:pt-10">
            <div className="lg:animate-float-slow">
              <HeroCockpitPreview />
            </div>
          </div>
        </div>

        {/* Result region */}
        <div ref={resultRef} className="scroll-mt-24">
          {result && (
            <div className="mt-12 animate-fade-up">
              <DecisionResult result={result} onReset={onReset} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
