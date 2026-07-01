import { RadarIcon, SignalIcon, SparkleIcon } from './icons'
import Section from './Section'

const STEPS = [
  {
    n: '01',
    Icon: SparkleIcon,
    accent: '#3aa6ff',
    title: 'Ask about your plan',
    body: 'Type what you want to do in plain language — mow the lawn, walk the dog, host an event, or send a crew out.',
  },
  {
    n: '02',
    Icon: RadarIcon,
    accent: '#9c7bff',
    title: 'We analyze what matters',
    body: 'The engine weighs the exact factors for your activity: rain, wind, heat, UV, storms, surface drying and more — hour by hour.',
  },
  {
    n: '03',
    Icon: SignalIcon,
    accent: '#34d98a',
    title: 'Get a clear decision',
    body: 'A go, caution, or don’t-go call with your best time window, the real risks, a backup option and a prep checklist.',
  },
]

export default function HowItWorks() {
  return (
    <Section
      id="how"
      eyebrow="How it works"
      title="From a question to a confident decision"
      subtitle="Three steps. No forecast-reading required."
    >
      <div className="relative grid gap-5 md:grid-cols-3">
        {/* connecting line on desktop */}
        <div className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-px bg-gradient-to-r from-sky-400/30 via-storm-400/30 to-signal-400/30 md:block" />
        {STEPS.map((s) => (
          <div key={s.n} className="glass edge-lit relative overflow-hidden p-6 text-left transition duration-300 hover:-translate-y-1">
            <span className="absolute -right-3 -top-5 font-display text-7xl font-black text-white/[0.04]">{s.n}</span>
            <span
              className="relative grid h-12 w-12 place-items-center rounded-2xl text-2xl text-white"
              style={{ background: `linear-gradient(140deg, ${s.accent}cc, ${s.accent}44)`, boxShadow: `0 10px 26px -12px ${s.accent}` }}
            >
              <s.Icon className="text-[1.35rem]" />
            </span>
            <h3 className="relative mt-4 font-display text-lg font-semibold text-white">{s.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-mist-300">{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
