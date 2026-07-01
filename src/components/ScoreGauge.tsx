import ScoreRing from './ScoreRing'

interface ScoreGaugeProps {
  score: number
  size?: number
  label?: string
  animate?: boolean
}

/**
 * Backward-compatible alias for the upgraded {@link ScoreRing}. Existing callers
 * keep working while the premium gauge does the rendering.
 */
export default function ScoreGauge({ score, size, label, animate }: ScoreGaugeProps) {
  return <ScoreRing score={score} size={size} label={label} animate={animate} />
}
