import Section from './Section'

const STEPS = [
  {
    n: '01',
    icon: '💬',
    title: 'Ask about your plan',
    body: 'Type what you want to do in plain language — mow the lawn, walk the dog, host an event, send a crew out.',
  },
  {
    n: '02',
    icon: '🧠',
    title: 'We analyze what matters',
    body: 'AnytimeWeather weighs the exact factors for your activity: rain, wind, heat, UV, storms, surface drying and more.',
  },
  {
    n: '03',
    icon: '🎯',
    title: 'Get a clear decision',
    body: 'A go, caution, or don’t-go call with your best time window, key risks, and a practical recommendation.',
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
      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="glass relative overflow-hidden p-6 text-left">
            <span className="absolute -right-3 -top-4 text-7xl font-black text-white/[0.04]">{s.n}</span>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/15 text-2xl">{s.icon}</div>
            <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
