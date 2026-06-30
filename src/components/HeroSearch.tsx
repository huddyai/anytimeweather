import { useEffect, useRef, useState } from 'react'
import type { ActivityType } from '../types'
import ActivityChips from './ActivityChips'

const PLACEHOLDERS = [
  'Should I mow the lawn today in Greenville?',
  'Is Saturday a good beach day in Panama City Beach?',
  "What's the best time to walk my dog today?",
  'Can my roofing crew work tomorrow in Tampa?',
  'Is it safe to take the boat out this afternoon?',
]

interface HeroSearchProps {
  location: string
  question: string
  loading: boolean
  activeActivity?: ActivityType
  onLocationChange: (v: string) => void
  onQuestionChange: (v: string) => void
  onChipSelect: (a: ActivityType) => void
  onSubmit: () => void
}

export default function HeroSearch({
  location,
  question,
  loading,
  activeActivity,
  onLocationChange,
  onQuestionChange,
  onChipSelect,
  onSubmit,
}: HeroSearchProps) {
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const questionRef = useRef<HTMLTextAreaElement>(null)

  // Rotate the example placeholder while the field is empty.
  useEffect(() => {
    if (question) return
    const id = setInterval(() => setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length), 3200)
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
    <div className="mx-auto w-full max-w-3xl">
      <div className="glass glow-border p-4 sm:p-6">
        {/* Location */}
        <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          Location
        </label>
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 focus-within:border-brand-400/50">
          <span className="text-slate-400" aria-hidden>📍</span>
          <input
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="City, ZIP, or place — e.g. Greenville, SC"
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none sm:text-base"
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </div>

        {/* Question */}
        <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          Ask AnytimeWeather
        </label>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 focus-within:border-brand-400/50">
          <div className="flex items-start gap-3">
            <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-sm">✨</span>
            <textarea
              ref={questionRef}
              value={question}
              onChange={(e) => onQuestionChange(e.target.value)}
              placeholder={PLACEHOLDERS[placeholderIdx]}
              rows={2}
              className="w-full resize-none bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none sm:text-base"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
              }}
            />
          </div>
        </div>

        <button onClick={submit} disabled={loading} className="btn-primary mt-4 w-full py-3.5 text-base disabled:opacity-70">
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Analyzing weather factors…
            </span>
          ) : (
            <>Get My Weather Decision →</>
          )}
        </button>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Or pick an activity
        </p>
        <ActivityChips onSelect={onChipSelect} active={activeActivity} />
      </div>
    </div>
  )
}
