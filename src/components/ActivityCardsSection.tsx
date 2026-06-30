import { ACTIVITY_LIST } from '../lib/activities'
import type { ActivityType } from '../types'
import ActivityCard from './ActivityCard'
import Section from './Section'

interface ActivityCardsSectionProps {
  onTry: (a: ActivityType) => void
}

/** The eight headline activity decision cards. */
const FEATURED: ActivityType[] = [
  'car-wash',
  'lawn-mowing',
  'dog-walk',
  'beach-day',
  'boating',
  'roofing',
  'outdoor-event',
  'road-trip',
]

export default function ActivityCardsSection({ onTry }: ActivityCardsSectionProps) {
  const cards = FEATURED.map((t) => ACTIVITY_LIST.find((a) => a.type === t)!).filter(Boolean)
  return (
    <Section
      id="activities"
      eyebrow="Activity Decision Cards"
      title="A purpose-built score for every plan"
      subtitle="Each score weighs the weather factors that actually make or break that activity."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((a) => (
          <ActivityCard key={a.type} activity={a} onTry={onTry} />
        ))}
      </div>
    </Section>
  )
}
