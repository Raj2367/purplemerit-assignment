import { useState } from 'react'
import type { NextCall } from '../types/booking'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import {
  Calendar,
  CalendarX,
  Headphones,
  Mic,
  PhoneOff,
  Video,
  VideoOff,
} from 'lucide-react'

interface NextCallPanelProps {
  nextCall: NextCall | null
  onJoin?: (call: NextCall) => void
  onEnd?: (call: NextCall) => void
  onManageAvailability?: () => void
}

function CallTypeIcon({ callType }: { callType: NextCall['callType'] }) {
  return callType === 'video' ? <Video className="w-4 h-4" /> : <Headphones className="w-4 h-4" />
}

function formatMinutes(total: number): string {
  if (total < 60) return `${total} min`
  return `${Math.floor(total / 60)}h ${total % 60}m`
}

export function NextCallPanel({ nextCall, onJoin, onEnd, onManageAvailability }: NextCallPanelProps) {
  const [muted, setMuted] = useState(false)
  const [camOff, setCamOff] = useState(false)

  if (!nextCall) {
    return (
      <Card padded={true} className="space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-canvas border border-border flex items-center justify-center mx-auto">
          <CalendarX className="w-5 h-5 text-text-muted" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-ink">No upcoming calls</h3>
          <p className="text-xs text-text-muted">
            You're clear right now. Set your availability and pricing so fans can book your next call.
          </p>
        </div>
        {onManageAvailability && (
          <Button variant="secondary" size="sm" className="w-full" onClick={onManageAvailability}>
            Manage availability
          </Button>
        )}
      </Card>
    )
  }

  const isLive = nextCall.status === 'live'
  const hours = Math.floor(nextCall.minutesUntil / 60)
  const minutes = nextCall.minutesUntil % 60
  const joinOpensInMinutes = Math.max(0, nextCall.minutesUntil - nextCall.joinWindowMinutes * 60)
  const canJoinNow = nextCall.minutesUntil <= nextCall.joinWindowMinutes * 60
  const timeRange = `${nextCall.startTime}–${nextCall.endTime} ${nextCall.timezone}`

  return (
    <Card padded={true} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          {isLive ? 'Live now' : 'Next call'}
        </h3>
        {isLive ? (
          <Badge variant="danger" className="gap-1 text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-surface animate-pulse" />
            Live
          </Badge>
        ) : (
          <Badge variant="neutral" className="text-[10px]">
            Upcoming
          </Badge>
        )}
      </div>

      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-canvas border border-border flex items-center justify-center flex-shrink-0">
          <CallTypeIcon callType={nextCall.callType} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink truncate">{nextCall.creatorName}</p>
          <p className="text-xs text-text-muted truncate">@{nextCall.username}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {nextCall.date}
        </span>
        <span>{timeRange}</span>
        <span className="font-medium text-ink">₹{nextCall.amount.toLocaleString()}</span>
      </div>

      {isLive ? (
        <>
          <div className="p-3 bg-danger/10 border border-danger rounded-lg space-y-1">
            <p className="text-xs font-medium text-danger">In progress</p>
            <p className="text-xs text-text-secondary">
              Started {nextCall.startedMinutesAgo ?? 0} min ago · {nextCall.durationMinutes} min{' '}
              {nextCall.callType === 'video' ? 'video' : 'voice'}
            </p>
            <p className="text-xs text-text-secondary">{nextCall.creatorName} is waiting for you.</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={muted ? 'secondary' : 'ghost'}
              size="sm"
              aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
              aria-pressed={muted}
              onClick={() => setMuted((v) => !v)}
            >
              <Mic className="w-4 h-4" />
              {muted ? 'Unmute' : 'Mute'}
            </Button>
            <Button
              variant={camOff ? 'secondary' : 'ghost'}
              size="sm"
              aria-label={camOff ? 'Turn camera on' : 'Turn camera off'}
              aria-pressed={camOff}
              onClick={() => setCamOff((v) => !v)}
            >
              {camOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              {camOff ? 'Camera on' : 'Camera off'}
            </Button>
            <Button variant="danger" size="sm" className="flex-1" onClick={() => onEnd?.(nextCall)}>
              <PhoneOff className="w-4 h-4" />
              End call
            </Button>
          </div>
          <p className="text-[11px] text-text-muted">You can end this call anytime.</p>
        </>
      ) : (
        <>
          <div className="p-3 bg-canvas border border-border rounded-lg space-y-1">
            <p className="text-xs font-medium text-ink">
              {nextCall.minutesUntil < 60 ? `Starts in ${minutes} min` : `In ${hours}h ${minutes}m`}
            </p>
            <p className="text-xs text-text-secondary">
              {canJoinNow ? 'You can join now' : `Join window opens in ${formatMinutes(joinOpensInMinutes)}`}
            </p>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="w-full"
            disabled={!canJoinNow}
            onClick={() => onJoin?.(nextCall)}
          >
            {canJoinNow ? 'Join now' : 'Join'}
          </Button>
          {!canJoinNow && (
            <p className="text-[11px] text-text-muted text-center -mt-1">
              Joining opens {nextCall.joinWindowMinutes} min before the call
            </p>
          )}
        </>
      )}
    </Card>
  )
}
