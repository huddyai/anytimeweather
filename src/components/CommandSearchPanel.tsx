import { useEffect, useRef, useState } from 'react'
import type { ActivityType } from '../types'
import { ACTIVITY_ICON, ArrowRightIcon, PinIcon, SparkleIcon } from './icons'

const PLACEHOLDERS = [
  'Should I mow the lawn today in Greenville?',
  'Is Saturday a good beach day in Panama City Beach?',
  "What's the best time to walk my dog this afternoon?",
  'Can my roofing crew work tomorrow in Tampa?',
  'Is it safe to take the boat out this afternoon?',
]

const PROMPTS: { text: string; activity: ActivityType }[] = [
  { text: 'Can I mow today?', activity: 'lawn-mowing' },
  { text: 'Best time to walk my dog?', activity: 'dog-walk' },
  { text: 'Should I wash my car?', activity: 'car-wash' },
  { text: 'Is Saturday good for the beach?', activity: 'beach-day' },
  { text: 'Can my crew work tomorrow?', activity: 'roofing' },
]

interface CommandSearchPanelProps {
  location: string
  question: string
  loading: boolean
  onLocationChange: (v: string) => void
  onQuestionChange: (v: string) => void
  /** Run the engine; pass a prompt string to ask it directly. */
  onSubmit: (override?: string) => void
}

/**
 * CommandSearchPanel — the AI command bar. Feels like asking an assistant, not
 * filling a form: a scanning location field, a shimmering "Ask AnytimeWeather…"
 * input, and clickable prompt cards that fire the engine directly.
 */
export default function CommandSearchPanel({
  location,
  question,
  loading,
  onLocationChange,
  onQuestionChange,
  onSubmit,
}: CommandSearchPanelProps) {
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const questionRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (question) return
    const id = setInterval(() => setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length), 3400)
    return () => clearInterval(id)
  }, [question])

  const submit = () => {
    if (!question.trim() && !location.trim()) {
      questionRef.current?.focus()
      return
    }
    onSubmit()
  }

  return (
    <div className="panel edge-lit relative overflow-hidden p-4 sm:p-5">
      {/* Location — with a subtle scanning line */}
      <div className="group relative mb-3 flex items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-midnight-900/60 px-4 py-3 transition focus-within:border-sky-400/50">
        <PinIcon className="text-lg text-sky-300" />
        <input
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="Location — city, ZIP, or place"
          className="w-full bg-transparent text-sm text-white placeholder:text-mist-400 focus:outline-none sm:text-[15px]"
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          aria-label="Location"
        />
        <span className="pointer-events-none absolute inset-x-0 top-0 h-8 animate-scanline bg-gradient-to-b from-sky-400/12 to-transparent opacity-0 group-focus-within:opacity-100" />
      </div>

      {/* AI command bar */}
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-midnight-900/60 p-3 transition focus-within:border-sky-400/60">
        <div className="shimmer pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex items-start gap-3">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500/30 to-storm-500/25 text-base text-sky-200">
            <SparkleIcon />
          </span>
          <textarea
            ref={questionRef}
            value={question}
            onChange={(e) => onQuestionChange(e.target.value)}
            placeholder={`Ask AnytimeWeather…  e.g. ${PLACEHOLDERS[placeholderIdx]}`}
            rows={2}
            className="w-full resize-none bg-transparent pt-1 text-sm text-white placeholder:text-mist-400 focus:outline-none sm:text-[15px]"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
            }}
          />
        </div>
      </div>

      <button
        onClick={submit}
        disabled={loading}
        className="btn-primary mt-3 w-full py-3.5 text-base disabled:opacity-70"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Reading the forecast…
          </span>
        ) : (
          <>
            Get my weather decision
            <ArrowRightIcon className="text-lg" />
          </>
        )}
      </button>

      {/* Prompt cards */}
      <div className="mt-4">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-mist-300">
          <span className="h-px flex-1 bg-white/8" />
          Try a prompt
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <div className="flex flex-wrap gap-2">
          {PROMPTS.map((p) => {
            const Icon = ACTIVITY_ICON[p.activity]
            return (
              <button
                key={p.text}
                onClick={() => onSubmit(p.text)}
                disabled={loading}
                className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left text-[13px] font-medium text-mist-100 transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white disabled:opacity-60"
              >
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-white/6 text-sky-300 transition group-hover:bg-sky-500/20">
                  <Icon className="text-sm" />
                </span>
                {p.text}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
