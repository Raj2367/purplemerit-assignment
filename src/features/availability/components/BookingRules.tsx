import { useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import type { BookingRules } from '../types/availability'
import { DEFAULT_BOOKING_RULES } from '../data/availabilityDefaults'

export interface BookingRulesProps {
  value: BookingRules
  onChange: (value: BookingRules) => void
}

const BREAK_OPTIONS = [
  { value: 0, label: '0 min' },
  { value: 5, label: '5 min' },
  { value: 10, label: '10 min' },
  { value: 15, label: '15 min' },
  { value: 20, label: '20 min' },
  { value: 30, label: '30 min' },
]

const NOTICE_OPTIONS = [
  { value: 2, label: '2 hours' },
  { value: 4, label: '4 hours' },
  { value: 12, label: '12 hours' },
  { value: 24, label: '24 hours' },
  { value: 48, label: '48 hours' },
]

const BOOK_UP_TO_OPTIONS = [
  { value: 7, label: '7 days' },
  { value: 14, label: '14 days' },
  { value: 30, label: '30 days' },
  { value: 60, label: '60 days' },
]

export function BookingRules({ value, onChange }: BookingRulesProps) {
  const update = useCallback(
    (patch: Partial<BookingRules>) => {
      onChange({ ...value, ...patch })
    },
    [value, onChange]
  )

  return (
    <section className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-start justify-between gap-2 mb-1">
        <h2 className="text-sm font-semibold text-ink">Booking rules</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            onChange(DEFAULT_BOOKING_RULES)
          }}
        >
          Reset to recommended
        </Button>
      </div>
      <p className="text-xs text-text-muted mb-3">Recommended settings — most creators keep these.</p>

      <div className="space-y-3">
        <RuleSelect
          label="Break between calls"
          hint="Allow reasonable alternatives."
          value={value.breakBetweenCalls}
          options={BREAK_OPTIONS}
          onChange={(v) => update({ breakBetweenCalls: v })}
        />
        <RuleSelect
          label="Notice before a booking"
          hint="Allow reasonable alternatives."
          value={value.noticeBeforeBooking}
          options={NOTICE_OPTIONS}
          onChange={(v) => update({ noticeBeforeBooking: v })}
        />
        <RuleSelect
          label="Book up to"
          hint="Allow reasonable alternatives."
          value={value.bookUpToDays}
          options={BOOK_UP_TO_OPTIONS}
          onChange={(v) => update({ bookUpToDays: v })}
        />
      </div>
    </section>
  )
}

interface RuleSelectProps {
  label: string
  hint: string
  value: number
  options: { value: number; label: string }[]
  onChange: (value: number) => void
}

function RuleSelect({ label, hint, value, options, onChange }: RuleSelectProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-text-secondary mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <p className="text-[11px] text-text-muted mt-1">{hint}</p>
    </div>
  )
}
