import { Logo } from './Header'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Ask Weather', href: '#ask' },
      { label: 'Activity Scores', href: '#activities' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Early Access', href: '#early-access' },
    ],
  },
  {
    title: 'Business',
    links: [
      { label: 'For teams', href: '#business' },
      { label: 'Weather Delay Reports', href: '#reports' },
      { label: 'Job-site dashboards', href: '#business' },
      { label: 'Crew alerts', href: '#business' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Why AnytimeWeather', href: '#why' },
      { label: 'Contact', href: '#early-access' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink-950/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              The AI weather decision engine. Don’t just check the weather — know what to do next.
            </p>
            <p className="mt-4 text-xs text-slate-600">Built to plug into Open-Meteo, NWS, OpenWeather & AccuWeather.</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-slate-400 transition hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} AnytimeWeather. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <a href="#" className="transition hover:text-slate-300">Privacy</a>
            <a href="#" className="transition hover:text-slate-300">Terms</a>
            <span className="text-slate-600">Demo uses modeled data</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
