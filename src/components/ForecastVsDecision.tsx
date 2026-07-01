import { colorFor } from '../lib/scoring'
import Section from './Section'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  RainIcon,
  SunIcon,
  ThermometerIcon,
  WindIcon,
} from './icons'
import SignalBadge from './SignalBadge'
import WeatherMetricPill from './WeatherMetricPill'

const FORECAST = [
  { icon: <ThermometerIcon />, label: 'Temp', value: '82°F' },
  { icon: <RainIcon />, label: 'Rain', value: '35%' },
  { icon: <WindIcon />, label: 'Wind', value: '9 mph' },
  { icon: <SunIcon />, label: 'UV', value: '7' },
]

/**
 * ForecastVsDecision — the side-by-side that instantly explains the product:
 * a normal weather app dumps numbers; AnytimeWeather returns a decision.
 */
export default function ForecastVsDecision() {
  const score = 84
  const color = colorFor(score)

  return (
    <Section
      id="compare"
      eyebrow="Forecast vs decision"
      title="Other apps show numbers. We tell you what to do."
      subtitle="Same weather, two very different answers. One leaves you guessing — the other hands you a plan."
    >
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr,auto,1fr]">
        {/* Normal weather app */}
        <div className="glass flex flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="kicker">Normal weather app</span>
            <span className="rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-mist-300">Raw data</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {FORECAST.map((f) => (
              <WeatherMetricPill key={f.label} icon={f.icon} label={f.label} value={f.value} />
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-dashed border-white/10 bg-white/[0.015] px-4 py-3 text-sm text-mist-400">
            …now you figure out what it means for your plan.
          </div>
        </div>

        {/* Divider arrow */}
        <div className="flex items-center justify-center lg:flex-col">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-300 shadow-glow-sm">
            <ArrowRightIcon className="text-lg" />
          </span>
        </div>

        {/* AnytimeWeather decision */}
        <div className="panel edge-lit relative flex flex-col overflow-hidden p-6">
          <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-sky-500/25 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="kicker text-sky-200">AnytimeWeather</span>
            <SignalBadge verdict="go" size="sm" live />
          </div>

          <div className="relative mt-5 flex items-center gap-4">
            <div className="flex items-baseline gap-1">
              <span className={`font-display text-5xl font-extrabold tnum ${color.text}`}>{score}</span>
              <span className="text-sm text-mist-300">/100</span>
            </div>
            <div>
              <div className={`font-display text-lg font-bold ${color.text}`}>Good Window</div>
              <div className="text-xs text-mist-300">High confidence</div>
            </div>
          </div>

          <ul className="relative mt-5 space-y-2.5 text-sm">
            {[
              { icon: <ClockIcon />, tone: 'text-signal-300', text: <><span className="font-semibold text-white">Best time:</span> 8:30 – 10:30 AM</> },
              { icon: <ThermometerIcon />, tone: 'text-caution-300', text: <><span className="font-semibold text-white">Avoid:</span> 2 – 5 PM (heat & UV climb)</> },
              { icon: <CheckIcon />, tone: 'text-sky-300', text: <><span className="font-semibold text-white">Why:</span> comfortable morning, rising heat after noon</> },
              { icon: <ArrowRightIcon />, tone: 'text-storm-300', text: <><span className="font-semibold text-white">Backup:</span> tomorrow morning</> },
            ].map((row, i) => (
              <li key={i} className="flex items-start gap-2.5 text-mist-200">
                <span className={`mt-0.5 text-base ${row.tone}`}>{row.icon}</span>
                <span>{row.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
