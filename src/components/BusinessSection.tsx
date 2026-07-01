import BusinessDashboardPreview from './BusinessDashboardPreview'
import { BellIcon, CalendarIcon, ClockIcon, DocumentIcon, PinIcon, UsersIcon } from './icons'
import Section from './Section'

const TARGETS = ['Contractors', 'Landscapers', 'Roofers', 'Event planners', 'Marinas', 'Delivery teams']

const FEATURES = [
  { Icon: PinIcon, title: 'Job-site risk scoring', body: 'Live decision scores for every active site and crew location.' },
  { Icon: ClockIcon, title: 'Best work windows', body: 'Know the most productive hours before you dispatch a crew.' },
  { Icon: DocumentIcon, title: 'Weather delay reports', body: 'Timestamped documentation for clients, claims and records.' },
  { Icon: BellIcon, title: 'Crew alerts', body: 'Push warnings to the team the moment conditions turn.' },
  { Icon: UsersIcon, title: 'Team locations', body: 'Track every site, venue or route in one command center.' },
  { Icon: CalendarIcon, title: 'Weekly planning', body: 'See the week ahead and schedule around the weather.' },
]

interface BusinessSectionProps {
  onWaitlist?: () => void
}

export default function BusinessSection({ onWaitlist }: BusinessSectionProps) {
  return (
    <Section
      id="business"
      eyebrow="Business Weather Command Center"
      title="Weather intelligence for outdoor businesses"
      subtitle="Turn weather from a daily guess into an operational advantage — a monetizable command center for teams that work outside."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {TARGETS.map((t) => (
          <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-mist-100">
            {t}
          </span>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr] lg:items-center">
        {/* Dashboard preview */}
        <div className="lg:order-2">
          <BusinessDashboardPreview />
        </div>

        {/* Feature list */}
        <div className="lg:order-1">
          <div className="grid gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="glass p-4 text-left transition duration-300 hover:-translate-y-1">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-storm-500/12 text-lg text-storm-300">
                  <f.Icon />
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-white">{f.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-mist-300">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <h3 className="font-display text-xl font-bold text-white">Want business weather tools?</h3>
        <p className="max-w-md text-sm text-mist-300">Get early access to job-site dashboards, crew alerts and weather delay reports.</p>
        <button onClick={onWaitlist} className="btn-primary mt-1">Join Early Access</button>
      </div>
    </Section>
  )
}
