import { useState, type FormEvent } from 'react'
import type { EarlyAccessSubmission } from '../types'
import { CheckIcon } from './icons'
import Section from './Section'

const USER_TYPES = [
  'Individual',
  'Contractor',
  'Landscaper',
  'Roofer',
  'Event planner',
  'Marina or boating',
  'Delivery or logistics',
  'Other',
]

const EMPTY: EarlyAccessSubmission = { name: '', email: '', userType: 'Individual', message: '' }

export default function EarlyAccessForm() {
  const [form, setForm] = useState<EarlyAccessSubmission>(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof EarlyAccessSubmission, value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please add your name and email.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    // For now we just keep the submission in local state. This is the seam where
    // Netlify Forms / Supabase / Neon would be wired in later.
    // eslint-disable-next-line no-console
    console.info('[AnytimeWeather] early-access submission', form)
    setSubmitted(true)
  }

  return (
    <Section
      id="early-access"
      eyebrow="Early access"
      title="Be first to get AnytimeWeather"
      subtitle="Join the waitlist for Pro features, business dashboards and weather delay reports."
    >
      <div className="mx-auto max-w-xl">
        <div className="panel edge-lit p-6 sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-signal-500/15 text-3xl text-signal-300">
                <CheckIcon />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">You’re on the list!</h3>
              <p className="mt-2 max-w-sm text-sm text-mist-300">
                Thanks, {form.name.split(' ')[0] || 'there'} — we’ll email <span className="text-mist-100">{form.email}</span> the
                moment early access opens.
              </p>
              <button
                onClick={() => { setForm(EMPTY); setSubmitted(false) }}
                className="btn-ghost mt-6"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Jane Doe"
                    className="aw-input"
                  />
                </Field>
                <Field label="Email">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="jane@example.com"
                    className="aw-input"
                  />
                </Field>
              </div>

              <Field label="I am a…">
                <select
                  value={form.userType}
                  onChange={(e) => update('userType', e.target.value)}
                  className="aw-input"
                >
                  {USER_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-ink-800">{t}</option>
                  ))}
                </select>
              </Field>

              <Field label="Message (optional)">
                <textarea
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  rows={3}
                  placeholder="What would you use AnytimeWeather for?"
                  className="aw-input resize-none"
                />
              </Field>

              {error && <p className="text-sm text-alert-300">{error}</p>}

              <button type="submit" className="btn-primary w-full py-3.5">Join Early Access</button>
              <p className="text-center text-xs text-mist-400">No spam. We’ll only email about launch.</p>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-mist-300">{label}</span>
      {children}
    </label>
  )
}
