import { ClockIcon, DocumentIcon, DownloadIcon } from './icons'
import ReportMockup from './ReportMockup'
import Section from './Section'

const POINTS = [
  { Icon: DocumentIcon, t: 'Defensible records', b: 'Timestamped conditions for clients, insurers and contracts.' },
  { Icon: ClockIcon, t: 'Built in seconds', b: 'Pull the day’s conditions and work impact into a clean one-pager.' },
  { Icon: DownloadIcon, t: 'Share or archive', b: 'Export a PDF for your files or send straight to a client.' },
]

export default function ReportsTeaser() {
  return (
    <Section
      id="reports"
      eyebrow="Weather Delay Reports · Coming soon"
      title="Professional weather documentation, on demand"
      subtitle="Generate clean, timestamped reports for jobs, events, delays and outdoor work decisions — the paper trail that protects your revenue."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="text-left">
          <ul className="space-y-4">
            {POINTS.map((i) => (
              <li key={i.t} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-500/12 text-lg text-sky-300">
                  <i.Icon />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{i.t}</div>
                  <div className="text-sm text-mist-300">{i.b}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ReportMockup />
      </div>
    </Section>
  )
}
