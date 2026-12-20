import { useState, useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import type { UnavailableDayRange } from '../types/availability'
import { createId } from '../utils/availabilityUtils'

export interface UnavailableDayCall {
  id: string
  creatorName: string
  date: string
  startTime: string
  endTime: string
}

export interface UnavailableDaysProps {
  value: UnavailableDayRange[]
  onChange: (value: UnavailableDayRange[]) => void
  onDirty: () => void
  bookedCalls: UnavailableDayCall[]
}

export function UnavailableDays({ value, onChange, onDirty, bookedCalls }: UnavailableDaysProps) {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [overlap, setOverlap] = useState<string[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAdd = useCallback(() => {
    if (!startDate || !endDate) {
      setError('Please select both a start and end date.')
      return
    }
    if (endDate < startDate) {
      setError('End date must be on or after the start date.')
      return
    }
    setError(null)

    const affected = bookedCalls.filter((call) => {
      const callDate = call.date
      return callDate >= startDate && callDate <= endDate
    })

    if (affected.length > 0) {
      setOverlap(affected.map((call) => `${call.creatorName} (${call.startTime}–${call.endTime})`))
    } else {
      setOverlap(null)
    }

    const newRange: UnavailableDayRange = {
      id: createId('unavail'),
      startDate,
      endDate,
      reason: reason || undefined,
    }
    onChange([...value, newRange])
    onDirty()
    setStartDate('')
    setEndDate('')
    setReason('')
  }, [startDate, endDate, reason, value, onChange, onDirty, bookedCalls])

  const handleRemove = useCallback(
    (id: string) => {
      onChange(value.filter((range) => range.id !== id))
      onDirty()
    },
    [value, onChange, onDirty]
  )

  return (
    <Card padded={true} className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-ink">Unavailable days</h2>
        <p className="text-xs text-text-muted mt-1">
          No one can book you on these days. If your AI agent is on, it still takes brand calls.
        </p>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs text-text-secondary">
            Start date
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 w-full px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            End date
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 w-full px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary"
            />
          </label>
        </div>
        <label className="block text-xs text-text-secondary">
          Reason / note (optional)
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Travelling"
            className="mt-1 w-full px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary"
          />
        </label>
        <Button variant="outline" size="sm" onClick={handleAdd}>
          Add unavailable days
        </Button>
        {error && <p className="text-xs text-danger">{error}</p>}
      </div>

      {overlap && overlap.length > 0 && (
        <div className="p-3 bg-warning/10 border border-warning rounded-lg">
          <p className="text-xs font-medium text-warning mb-1">These dates overlap existing bookings:</p>
          <ul className="list-disc pl-4 text-xs text-text-secondary">
            {overlap.map((call) => (
              <li key={call}>{call}</li>
            ))}
          </ul>
          <p className="text-xs text-text-secondary mt-1">
            The calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.
          </p>
        </div>
      )}

      {value.length === 0 ? (
        <p className="text-xs text-text-muted">No unavailable days set.</p>
      ) : (
        <ul className="space-y-2">
          {value.map((range) => (
            <li key={range.id} className="flex items-start justify-between gap-2 p-2 border border-border rounded-md">
              <div>
                <p className="text-xs font-medium text-ink">
                  {formatDate(range.startDate)} – {formatDate(range.endDate)}
                </p>
                {range.reason && <p className="text-xs text-text-muted">{range.reason}</p>}
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleRemove(range.id)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

function formatDate(iso: string): string {
  const date = new Date(iso + 'T00:00:00')
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
