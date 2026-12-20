import type { NextCall } from '../types/booking'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Calendar, Clock } from 'lucide-react'

interface NextCallPanelProps {
  nextCall: NextCall
}

export function NextCallPanel({ nextCall }: NextCallPanelProps) {
  const isLive = nextCall.status === 'live'

  return (
    <Card padded={true} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          {isLive ? 'Live now' : 'Next call'}
        </h3>
        <Badge variant={isLive ? 'danger' : 'neutral'} className="text-[10px]">
          {isLive ? 'Live' : 'Upcoming'}
        </Badge>
      </div>

      <div>
        <p className="text-sm font-semibold text-ink">{nextCall.creatorName}</p>
        <p className="text-xs text-text-muted">
          {nextCall.date} · {nextCall.startTime} · {' '}
          {nextCall.callType === 'video' ? 'Video' : 'Voice'} · {nextCall.durationMinutes} min
        </p>
      </div>

      {isLive ? (
        <div className="p-3 bg-danger/10 border border-danger rounded-lg">
          <p className="text-xs font-medium text-danger mb-1">Started 2 min ago</p>
          <p className="text-xs text-text-secondary">{nextCall.creatorName} is waiting for you.</p>
          <Button variant="primary" size="sm" className="w-full mt-2">
            Join now
          </Button>
        </div>
      ) : (
        <div className="space-y-1">
          <p className="text-xs text-text-secondary">In {Math.floor(nextCall.minutesUntil / 60)}h {nextCall.minutesUntil % 60}m</p>
          <p className="text-xs text-text-secondary">Opens at {nextCall.opensAt}</p>
          <p className="text-xs text-text-secondary">
            You can join {nextCall.joinWindowMinutes} minutes before the call.
          </p>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-text-muted">
        <Calendar className="w-3 h-3" />
        <span>{nextCall.date}</span>
        <Clock className="w-3 h-3 ml-1" />
        <span>{nextCall.startTime}–{nextCall.startTime}</span>
      </div>

      {!isLive && (
        <Button variant="secondary" size="sm" className="w-full" disabled>
          Join
        </Button>
      )}
    </Card>
  )
}
