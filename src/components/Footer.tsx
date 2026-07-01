import BrandLogo from './BrandLogo'
import { DocumentIcon } from './icons'

const COLUMNS = [
  {
    title: 'Activity Scores',
    links: [
      { label: 'Car Wash Score', href: '#activities' },
      { label: 'Mowing Score', href: '#activities' },
      { label: 'Dog Walk Score', href: '#activities' },
      { label: 'Beach Day Score', href: '#activities' },
      { label: 'Road Trip Score', href: '#activities' },
    ],
  },
  {
    title: 'Business',
    links: [
      { label: 'Weather Command Center', href: '#business' },
      { label: 'Job-site dashboards', href: '#business' },
      { label: 'Weather Delay Reports', href: '#reports' },
      { label: 'Crew alerts', href: '#business' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Ask the cockpit', href: '#ask' },
      { label: 'Forecast vs decision', href: '#compare' },
      { label: 'How it works', href: '#how' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Early access', href: '#early-access' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-midnight-950/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr,1fr,1fr,1fr]">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-300">
              The AI weather decision cockpit. Don’t just check the weather — know what to do next.
            </p>

            {/* Reports teaser */}
            <a
              href="#reports"
              className="mt-5 inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-mist-100 transition hover:border-sky-400/40 hover:bg-sky-500/10"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky-500/12 text-sky-300">
                <DocumentIcon className="text-base" />
              </span>
              <span>
                <span className="font-semibold text-white">Weather Delay Reports</span>
                <span className="block text-[11px] text-mist-300">Coming soon for teams</span>
              </span>
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="kicker">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-mist-300 transition hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/8 pt-6">
          <p className="text-xs leading-relaxed text-mist-400">
            AnytimeWeather turns forecasts into decisions. Scores and windows are weather guidance to help you plan —
            they are not a safety guarantee. Always use your own judgment for weather-sensitive or safety-critical work.
            Current results use a modeled demo forecast; live weather API connection is coming next.
          </p>
          <div className="mt-5 flex flex-col items-center justify-between gap-3 text-xs text-mist-400 sm:flex-row">
            <span>© {new Date().getFullYear()} AnytimeWeather. All rights reserved.</span>
            <span className="flex items-center gap-4">
              <a href="#" className="transition hover:text-mist-100">Privacy</a>
              <a href="#" className="transition hover:text-mist-100">Terms</a>
              <span className="text-mist-500">Demo uses modeled data</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
