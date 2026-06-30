import Section from './Section'

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    tag: 'Available now',
    highlight: false,
    cta: 'Try It Free',
    features: ['Basic weather decisions', 'Limited daily questions', 'Core activity scores'],
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/mo',
    tag: 'Coming soon',
    highlight: true,
    cta: 'Join Early Access',
    features: ['Unlimited decisions', 'Saved locations', 'Smart alerts', 'Calendar planning', 'Advanced activity analysis'],
  },
  {
    name: 'Business',
    price: 'Custom',
    tag: 'Coming soon',
    highlight: false,
    cta: 'Join Early Access',
    features: ['Job-site dashboards', 'Weather delay reports', 'Team locations', 'Crew planning', 'Business alerts'],
  },
]

interface PricingTeaserProps {
  onCta?: () => void
}

export default function PricingTeaser({ onCta }: PricingTeaserProps) {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Start free. Scale when you’re ready."
      subtitle="Payments aren’t live yet — join early access to lock in launch pricing."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col p-6 ${
              p.highlight ? 'glass glow-border shadow-glow lg:-translate-y-2' : 'glass'
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-sky2-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                Most popular
              </span>
            )}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${p.tag === 'Available now' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/10 text-slate-300'}`}>
                {p.tag}
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-white">{p.price}</span>
              {p.period && <span className="text-sm text-slate-400">{p.period}</span>}
            </div>

            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/20 text-[11px] text-brand-200">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button onClick={onCta} className={`mt-6 ${p.highlight ? 'btn-primary' : 'btn-ghost'} w-full`}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </Section>
  )
}
