import Section from './Section'

export default function ReportsTeaser() {
  return (
    <Section
      id="reports"
      eyebrow="Coming soon"
      title="Weather Delay Reports"
      subtitle="Generate clean, timestamped weather documentation for jobs, events, delays, and outdoor work decisions."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="text-left">
          <ul className="space-y-4">
            {[
              { icon: '🧾', t: 'Defensible records', b: 'Timestamped conditions for clients, insurers and contracts.' },
              { icon: '⏱️', t: 'Built in seconds', b: 'Pull the day’s conditions and impact into a clean one-pager.' },
              { icon: '📤', t: 'Share or archive', b: 'Export a PDF for your files or send straight to a client.' },
            ].map((i) => (
              <li key={i.t} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-lg">{i.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-white">{i.t}</div>
                  <div className="text-sm text-slate-400">{i.b}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Sample report card */}
        <div className="glass glow-border overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.03] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-sky2-500 text-xs font-bold text-white">AW</span>
              <span className="text-sm font-semibold text-white">Weather Delay Report</span>
            </div>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">Draft</span>
          </div>

          <dl className="divide-y divide-white/5 px-5 py-2 text-sm">
            {[
              ['Location', 'Riverside Commercial Build · Tampa, FL'],
              ['Date', 'Mon, Jun 30, 2026 · 7:00 AM–4:00 PM'],
              ['Weather issue', 'Thunderstorms & 32 mph gusts (1:00–3:30 PM)'],
              ['Work impact', 'Roofing halted 2.5 hrs · crew released early'],
              ['Supporting conditions', '68% rain · storm risk 70% · gusts 32 mph'],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:w-44 sm:shrink-0">{k}</dt>
                <dd className="text-slate-200 sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="border-t border-white/8 p-4">
            <button
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-400"
            >
              ⬇ Download PDF
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">Coming soon</span>
            </button>
          </div>
        </div>
      </div>
    </Section>
  )
}
