import type { BookingRequest } from '../types/booking'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Video, Headphones, MessageCircle } from 'lucide-react'

interface BookingRequestPanelProps {
  request: BookingRequest
  onAccept: (id: string) => void
  onDecline: (id: string) => void
}

export function BookingRequestPanel({ request, onAccept, onDecline }: BookingRequestPanelProps) {
  return (
    <Card padded={false} className="p-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-semibold text-ink">{request.creatorName}</h3>
            <p className="text-xs text-text-muted">@{request.username}</p>
          </div>
          <Badge variant="info" className="text-[10px]">
            Fan since Aug 2026
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          {request.firstTimeBooking && (
            <Badge variant="info" className="text-[10px]">First-time booking</Badge>
          )}
          <span className="text-warning">Respond in {request.respondInHours}h</span>
        </div>

        <div className="p-3 bg-canvas border border-border rounded-lg">
          <p className="text-xs font-medium text-ink mb-1">
            {request.callType === 'video' ? <Video className="w-3 h-3 inline mr-1" /> : <Headphones className="w-3 h-3 inline mr-1" />}
            {request.callType === 'video' ? 'Video call' : 'Voice call'} · {request.durationMinutes} min
          </p>
          <p className="text-xs text-text-secondary">
            {request.date} · {request.startTime}–{request.endTime} {request.timezone}
          </p>
        </div>

        <div className="p-3 bg-canvas border border-border rounded-lg">
          <p className="text-xs font-medium text-ink">Payment</p>
          <p className="text-sm font-semibold text-ink">₹{request.amount.toLocaleString()} paid</p>
          <p className="text-xs text-text-muted mt-1">
            Held safely until you accept. Refunded to {request.creatorName} automatically if you decline.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-ink mb-1">Message</p>
          <div className="flex items-start gap-2 text-xs text-text-secondary">
            <MessageCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
            <span>{request.message} I'd love tips on building a morning habit.</span>
          </div>
        </div>

        <div className="flex gap-2 mt-2">
          <Button variant="danger" size="sm" className="flex-1" onClick={() => onDecline(request.id)}>
            Decline
          </Button>
          <Button variant="primary" size="sm" className="flex-1" onClick={() => onAccept(request.id)}>
            Accept
          </Button>
        </div>
      </div>
    </Card>
  )
}
