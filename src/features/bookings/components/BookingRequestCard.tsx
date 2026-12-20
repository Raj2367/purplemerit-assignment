import type { BookingRequest } from '../types/booking'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Calendar, Clock, MessageCircle } from 'lucide-react'

interface BookingRequestCardProps {
  request: BookingRequest
  onViewDetails: (id: string) => void
  onDecline: (id: string) => void
  onAccept: (id: string) => void
}

export function BookingRequestCard({
  request,
  onViewDetails,
  onDecline,
  onAccept,
}: BookingRequestCardProps) {
  return (
    <Card padded={false} className="p-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-sm font-semibold text-ink">{request.creatorName}</h4>
          <Badge variant="neutral" className="text-[10px]">
            @{request.username}
          </Badge>
          {request.firstTimeBooking ? (
            <Badge variant="info" className="text-[10px]">First-time booking</Badge>
          ) : (
            <Badge variant="neutral" className="text-[10px]">
              Booked {request.priorBookings} calls before
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {request.date} · {request.startTime}–{request.endTime} {request.timezone}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {request.callType === 'video' ? 'Video' : 'Voice'} · {request.durationMinutes} min
          </span>
          <span className="font-medium text-ink">₹{request.amount.toLocaleString()}</span>
          <span className="text-warning">Respond in {request.respondInHours}h</span>
        </div>

        <div className="flex items-start gap-1 text-xs text-text-muted">
          <MessageCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
          <span>"{request.message}"</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => onViewDetails(request.id)}>
            View details
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDecline(request.id)}>
            Decline
          </Button>
          <Button variant="primary" size="sm" onClick={() => onAccept(request.id)}>
            Accept
          </Button>
        </div>
      </div>
    </Card>
  )
}
