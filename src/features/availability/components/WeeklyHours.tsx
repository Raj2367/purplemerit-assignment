import { useState, useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import type { DayOfWeek, DaySchedule, TimeInterval } from '../types/availability'
import {
  addIntervalIfValid,
  createId,
  isValidInterval,
  updateInterval,
  removeInterval,
  hasOverlap,
} from '../utils/availabilityUtils'
import { DAY_LABELS } from '../data/availabilityDefaults'

export interface WeeklyHoursProps {
  value: DaySchedule[]
  onChange: (value: DaySchedule[]) => void
  onDirty: () => void
}

export function WeeklyHours({ value, onChange, onDirty }: WeeklyHoursProps) {
  const [copyTarget, setCopyTarget] = useState<DayOfWeek>('tuesday')
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null)
  const [addError, setAddError] = useState<string | null>(null)

  const updateDay = useCallback(
    (index: number, updater: (day: DaySchedule) => DaySchedule) => {
      const next = value.map((day, i) => (i === index ? updater(day) : day))
      onChange(next)
      onDirty()
    },
    [value, onChange, onDirty]
  )

  const toggleDay = useCallback(
    (index: number) => {
      updateDay(index, (day) => ({ ...day, enabled: !day.enabled }))
    },
    [updateDay]
  )

  const handleAddInterval = useCallback(
    (index: number) => {
      const day = value[index]
      if (!day.enabled) {
        setAddError('This day is disabled.')
        return
      }
      const candidate: TimeInterval = { id: createId('int'), start: '10:00', end: '11:00' }
      const result = addIntervalIfValid(day.intervals, candidate)
      if (result.ok) {
        setAddError(null)
        updateDay(index, (d) => ({ ...d, intervals: [...d.intervals, candidate] }))
      } else {
        setAddError(result.reason ?? 'This time overlaps with an existing interval.')
      }
    },
    [value, updateDay]
  )

  const handleIntervalChange = useCallback(
    (dayIndex: number, intervalId: string, patch: Partial<TimeInterval>): boolean => {
      const day = value[dayIndex]
      if (!day) return false
      const current = day.intervals.find((i) => i.id === intervalId)
      if (!current) return false
      const nextStart = patch.start ?? current.start
      const nextEnd = patch.end ?? current.end
      if (!isValidInterval(nextStart, nextEnd)) return false
      const candidate: TimeInterval = { ...current, start: nextStart, end: nextEnd }
      if (hasOverlap(day.intervals.filter((i) => i.id !== intervalId), candidate)) {
        return false
      }
      updateDay(dayIndex, (d) => ({
        ...d,
        intervals: updateInterval(d.intervals, intervalId, patch),
      }))
      return true
    },
    [value, updateDay]
  )

  const handleRemoveInterval = useCallback(
    (dayIndex: number, intervalId: string) => {
      updateDay(dayIndex, (day) => ({ ...day, intervals: removeInterval(day.intervals, intervalId) }))
    },
    [updateDay]
  )

  const handleCopy = useCallback(
    (sourceIndex: number) => {
      const source = value[sourceIndex]
      if (!source || !source.enabled) return
      const targetIndex = value.findIndex((d) => d.day === copyTarget)
      if (targetIndex === -1 || targetIndex === sourceIndex) return
      const copiedIntervals = source.intervals.map((i) => ({ ...i, id: createId('copy') }))
      updateDay(targetIndex, (day) => ({ ...day, enabled: true, intervals: copiedIntervals }))
      setCopyFeedback(`Copied ${DAY_LABELS[source.day]} to ${DAY_LABELS[copyTarget]}`)
      setTimeout(() => setCopyFeedback(null), 2000)
    },
    [value, copyTarget, updateDay]
  )

  return (
    <section className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
        <h2 className="text-sm font-semibold text-ink">Weekly hours</h2>
        <div className="flex items-center gap-2">
          <label className="text-xs text-text-muted">
            Copy to
            <select
              value={copyTarget}
              onChange={(e) => setCopyTarget(e.target.value as DayOfWeek)}
              className="ml-1 px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary"
            >
              {value
                .filter((d) => d.day !== 'sunday')
                .map((d) => (
                  <option key={d.day} value={d.day}>
                    {DAY_LABELS[d.day]}
                  </option>
                ))}
            </select>
          </label>
          {copyFeedback && <span className="text-xs text-success">{copyFeedback}</span>}
        </div>
      </div>

      {addError && <p className="text-xs text-danger mb-2">{addError}</p>}

      <div className="space-y-3">
        {value.map((day, index) => (
          <DayRow
            key={day.day}
            day={day}
            onToggle={() => toggleDay(index)}
            onAdd={() => handleAddInterval(index)}
            onIntervalChange={(id, patch) => handleIntervalChange(index, id, patch)}
            onRemoveInterval={(id) => handleRemoveInterval(index, id)}
            onCopy={() => handleCopy(index)}
          />
        ))}
      </div>

      <p className="text-xs text-text-muted mt-3">
        Changes to your hours only apply to new bookings — calls already booked won't change.
      </p>
    </section>
  )
}

interface DayRowProps {
  day: DaySchedule
  onToggle: () => void
  onAdd: () => void
  onIntervalChange: (id: string, patch: Partial<TimeInterval>) => boolean
  onRemoveInterval: (id: string) => void
  onCopy: () => void
}

function DayRow({ day, onToggle, onAdd, onIntervalChange, onRemoveInterval, onCopy }: DayRowProps) {
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="p-3 border border-border rounded-md">
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <label className="flex items-center gap-2 text-sm font-medium text-ink min-w-0">
          <input
            type="checkbox"
            checked={day.enabled}
            onChange={onToggle}
            className="accent-ink"
          />
          {DAY_LABELS[day.day]}
        </label>
        <div className="flex items-center gap-1">
          {day.enabled && (
            <>
              <Button variant="ghost" size="sm" className="shrink-0" onClick={onAdd}>
                + interval
              </Button>
              <Button variant="ghost" size="sm" className="shrink-0" onClick={onCopy}>
                Copy
              </Button>
            </>
          )}
        </div>
      </div>

      {day.enabled ? (
        <div className="mt-2 space-y-2">
          {day.intervals.length === 0 && (
            <p className="text-xs text-text-muted">No time intervals set.</p>
          )}
          {day.intervals.map((interval) => (
            <div key={interval.id} className="flex flex-nowrap items-center gap-2 text-sm min-w-0">
              <input
                type="time"
                value={interval.start}
                onChange={(e) => {
                  const start = e.target.value
                  const ok = onIntervalChange(interval.id, { start })
                  setError(ok ? null : 'This time overlaps with another interval or is invalid.')
                }}
                className="px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary min-w-0"
              />
              <span className="text-text-muted shrink-0">–</span>
              <input
                type="time"
                value={interval.end}
                onChange={(e) => {
                  const end = e.target.value
                  const ok = onIntervalChange(interval.id, { end })
                  setError(ok ? null : 'This time overlaps with another interval or is invalid.')
                }}
                className="px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary min-w-0"
              />
              <Button
                variant="ghost"
                size="sm"
                className="shrink-0"
                aria-label={`Remove interval ${interval.start} to ${interval.end}`}
                onClick={() => onRemoveInterval(interval.id)}
              >
                Remove
              </Button>
            </div>
          ))}
          {error && <p className="text-xs text-danger">{error}</p>}
        </div>
      ) : (
        <p className="mt-2 text-xs text-text-muted">Unavailable</p>
      )}
    </div>
  )
}
