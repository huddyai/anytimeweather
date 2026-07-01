import { CheckIcon, LayersIcon, SparkleIcon, SunIcon } from './icons'
import Section from './Section'

type Plan = {
  name: string
  price: string
  period?: string
  tag: string
  highlight?: boolean
  Icon: (p: { className?: string }) => JSX.Element
  cta: string
  features: string[]
  note?: string
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    price: '$0',
    tag: 'Available now',
    Icon: SunIcon,
    cta: 'Try It Free',
    features: ['Basic weather decisions', 'Limited daily asks', 'Core activity scores'],
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/mo',
    tag: 'Coming soon',
    Icon: SparkleIcon,
    cta: 'Join Early Access',
    features: ['Unlimited decisions', 'Saved locations', 'Smart alerts', 'Calendar planning', 'Advanced analysis'],
  },
  {
    name: 'Business',
    price: 'Custom',
    tag: 'Coming soon',
    highlight: true,
    Icon: LayersIcon,
    cta: 'Join Early Access',
    note: 'Built for teams that work outside',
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
              p.highlight
                ? 'panel edge-lit shadow-glow-storm lg:-translate-y-3'
                : 'glass'
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-500 to-storm-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-glow-sm">
                Best for revenue
              </span>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl text-lg ${
                    p.highlight ? 'bg-gradient-to-br from-sky-500 to-storm-500 text-white' : 'bg-white/8 text-sky-300'
                  }`}
                >
                  <p.Icon />
                </span>
                <h3 className="font-display text-lg font-bold text-white">{p.name}</h3>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                  p.tag === 'Available now' ? 'bg-signal-500/15 text-signal-300' : 'bg-white/10 text-mist-200'
                }`}
              >
                {p.tag}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-extrabold text-white">{p.price}</span>
              {p.period && <span className="text-sm text-mist-300">{p.period}</span>}
            </div>
            {p.note && <p className="mt-1 text-xs text-storm-300">{p.note}</p>}

            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-mist-200">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] ${
                      p.highlight ? 'bg-storm-500/25 text-storm-200' : 'bg-sky-500/20 text-sky-200'
                    }`}
                  >
                    <CheckIcon />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button onClick={onCta} className={`mt-6 w-full ${p.highlight ? 'btn-primary' : 'btn-ghost'}`}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </Section>
  )
}
