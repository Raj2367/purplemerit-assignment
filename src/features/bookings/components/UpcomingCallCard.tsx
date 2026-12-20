import type { UpcomingCall } from '../types/booking'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Video, Headphones } from 'lucide-react'

interface UpcomingCallCardProps {
  call: UpcomingCall
  onDetails: (id: string) => void
  onJoin?: (id: string) => void
}

export function UpcomingCallCard({ call, onDetails, onJoin }: UpcomingCallCardProps) {
  const isLive = call.status === 'live'

  return (
    <Card padded={false} className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-canvas border border-border flex items-center justify-center flex-shrink-0">
            <Video className="w-4 h-4 text-text-muted" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink">{call.creatorName}</h4>
            <p className="text-xs text-text-muted">
              {call.date} · {call.startTime}–{call.endTime} {call.timezone}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={isLive ? 'danger' : 'neutral'} className="text-[10px]">
                {isLive ? 'Live' : 'Upcoming'}
              </Badge>
              <span className="flex items-center gap-1 text-xs text-text-secondary">
                {call.callType === 'video' ? <Video className="w-3 h-3" /> : <Headphones className="w-3 h-3" />}
                {call.callType === 'video' ? 'Video' : 'Voice'} · {call.durationMinutes} min
              </span>
              <span className="text-xs font-medium text-ink">₹{call.amount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <Button variant="secondary" size="sm" onClick={() => onDetails(call.id)}>
          Details
        </Button>
        {isLive && onJoin && (
          <Button variant="primary" size="sm" onClick={() => onJoin(call.id)}>
            Join now
          </Button>
        )}
        {!isLive && onJoin && (
          <Button variant="primary" size="sm" onClick={() => onJoin(call.id)} disabled>
            Join
          </Button>
        )}
      </div>
    </Card>
  )
}
