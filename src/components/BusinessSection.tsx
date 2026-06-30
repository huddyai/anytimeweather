import Section from './Section'

const TARGETS = ['Contractors', 'Landscapers', 'Roofers', 'Event planners', 'Marinas', 'Delivery teams']

const FEATURES = [
  { icon: '📍', title: 'Job-site weather risk', body: 'Live risk scoring for every active site and crew location.' },
  { icon: '🕘', title: 'Best work windows', body: 'Know the most productive hours before you dispatch.' },
  { icon: '📝', title: 'Weather delay reports', body: 'Timestamped documentation for clients, claims and records.' },
  { icon: '⭐', title: 'Saved locations', body: 'Track every site, venue or route in one dashboard.' },
  { icon: '🔔', title: 'Crew alerts', body: 'Push warnings to the team when conditions turn.' },
  { icon: '📅', title: 'Weekly planning', body: 'See the week ahead and schedule around the weather.' },
]

interface BusinessSectionProps {
  onWaitlist?: () => void
}

export default function BusinessSection({ onWaitlist }: BusinessSectionProps) {
  return (
    <Section
      id="business"
      eyebrow="For teams"
      title="Weather intelligence for outdoor businesses"
      subtitle="Turn weather from a daily guess into an operational advantage."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {TARGETS.map((t) => (
          <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200">
            {t}
          </span>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="glass p-5 text-left">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-xl">{f.icon}</div>
            <h3 className="mt-4 text-base font-semibold text-white">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <h3 className="text-xl font-bold text-white">Want business weather tools?</h3>
        <p className="max-w-md text-sm text-slate-400">Get early access to job-site dashboards, crew alerts and weather delay reports.</p>
        <button onClick={onWaitlist} className="btn-primary mt-1">Join Early Access</button>
      </div>
    </Section>
  )
}
