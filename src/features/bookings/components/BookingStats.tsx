import type { BookingStats } from '../types/booking'

interface BookingStatsProps {
  stats: BookingStats
}

export function BookingStats({ stats }: BookingStatsProps) {
  const cards = [
    { label: 'Total live streams', value: stats.liveStreams },
    { label: 'Total video calls', value: stats.videoCalls },
    { label: 'Total audio calls', value: stats.audioCalls },
    { label: 'Total bookings', value: stats.totalBookings },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-surface border border-border rounded-lg p-4"
        >
          <p className="text-xs text-text-muted mb-1">{card.label}</p>
          <p className="text-lg font-semibold text-ink">{card.value.toLocaleString()}</p>
          <p className="text-xs text-text-secondary mt-1">
            +{stats.change} from last week
          </p>
        </div>
      ))}
    </div>
  )
}
