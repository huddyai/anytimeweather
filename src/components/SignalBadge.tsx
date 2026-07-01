import { AlertIcon, CheckIcon, WindIcon } from './icons'

export type Verdict = 'go' | 'caution' | 'no-go'

const CONFIG: Record<Verdict, { cls: string; text: string; Icon: (p: { className?: string }) => JSX.Element; dot: string }> = {
  go: { cls: 'signal-go', text: 'Go', Icon: CheckIcon, dot: 'bg-signal-400' },
  caution: { cls: 'signal-caution', text: 'Caution', Icon: WindIcon, dot: 'bg-caution-400' },
  'no-go': { cls: 'signal-nogo', text: "Don't go", Icon: AlertIcon, dot: 'bg-alert-400' },
}

interface SignalBadgeProps {
  verdict: Verdict
  /** Override the label (e.g. show the decision label instead of the verb). */
  label?: string
  size?: 'sm' | 'md'
  /** Show the pulsing signal dot. */
  live?: boolean
  className?: string
}

/**
 * SignalBadge — the go / caution / no-go signal used across cockpit, cards and
 * results. A pulsing "live" dot reinforces the decision-engine feel.
 */
export default function SignalBadge({ verdict, label, size = 'md', live = false, className = '' }: SignalBadgeProps) {
  const c = CONFIG[verdict]
  const pad = size === 'sm' ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1.5 text-xs'
  return (
    <span className={`signal ${c.cls} ${pad} ${className}`}>
      {live ? (
        <span className="relative flex h-2 w-2">
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${c.dot}`} />
          <span className={`relative inline-flex h-2 w-2 rounded-full ${c.dot}`} />
        </span>
      ) : (
        <c.Icon className="text-[1.1em]" />
      )}
      {label ?? c.text}
    </span>
  )
}
