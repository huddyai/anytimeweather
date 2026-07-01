import { BrandMark } from './BrandLogo'
import { DownloadIcon, RainIcon, StormIcon, WindIcon } from './icons'

const FIELDS: [string, string][] = [
  ['Job site', 'Riverside Commercial Build · Tampa, FL'],
  ['Date', 'Mon, Jun 30, 2026 · 7:00 AM – 4:00 PM'],
  ['Rain window', 'Heavy rain 1:00 – 3:30 PM (0.9 in)'],
  ['Wind gusts', 'Sustained 18 mph, gusting to 32 mph'],
  ['Work impact', 'Roofing halted 2.5 hrs · crew released early'],
]

const CONDITIONS = [
  { Icon: RainIcon, label: 'Rain', value: '68%' },
  { Icon: StormIcon, label: 'Storm risk', value: '70%' },
  { Icon: WindIcon, label: 'Gusts', value: '32 mph' },
]

/**
 * ReportMockup — a clean, document-style Weather Delay Report that looks like a
 * generated one-pager sitting inside the page. Lighter "paper" surface makes it
 * read as a professional export.
 */
export default function ReportMockup() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-cockpit backdrop-blur-xl">
      {/* Document header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <BrandMark size={30} />
          <div>
            <div className="text-sm font-bold text-white">Weather Delay Report</div>
            <div className="text-[11px] text-mist-300">Report #AW-2026-0630-RV</div>
          </div>
        </div>
        <span className="rounded-full bg-caution-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-caution-300">
          Draft
        </span>
      </div>

      {/* Fields */}
      <dl className="divide-y divide-white/6 px-5">
        {FIELDS.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-6">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-mist-300 sm:w-40 sm:shrink-0">{k}</dt>
            <dd className="text-sm text-mist-100 sm:text-right">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Supporting conditions */}
      <div className="border-t border-white/8 px-5 py-4">
        <div className="kicker mb-2">Supporting conditions</div>
        <div className="grid grid-cols-3 gap-2">
          {CONDITIONS.map((c) => (
            <div key={c.label} className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-mist-300">
                <c.Icon className="text-sm" />
                <span className="text-[10px] font-semibold uppercase tracking-wide">{c.label}</span>
              </div>
              <div className="tnum mt-1 text-lg font-bold text-white">{c.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-3 border-t border-white/8 bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[11px] text-mist-400">Generated Jun 30, 2026 · 4:12 PM ET</span>
        <button
          disabled
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-mist-200"
        >
          <DownloadIcon className="text-base" /> Download PDF
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-mist-200">Coming soon</span>
        </button>
      </div>
    </div>
  )
}
