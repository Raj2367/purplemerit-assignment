import type { AvailabilityConfig } from '../types/availability'
import type { DayOfWeek } from '../types/availability'

export const DEFAULT_WEEKLY_HOURS: AvailabilityConfig['weeklyHours'] = [
  { day: 'monday', enabled: true, intervals: [
    { id: 'mon-1', start: '10:00', end: '13:00' },
    { id: 'mon-2', start: '15:00', end: '18:00' },
  ]},
  { day: 'tuesday', enabled: true, intervals: [
    { id: 'tue-1', start: '10:00', end: '13:00' },
    { id: 'tue-2', start: '14:00', end: '18:00' },
  ]},
  { day: 'wednesday', enabled: true, intervals: [
    { id: 'wed-1', start: '10:00', end: '18:00' },
  ]},
  { day: 'thursday', enabled: true, intervals: [
    { id: 'thu-1', start: '11:00', end: '13:00' },
    { id: 'thu-2', start: '14:00', end: '18:00' },
  ]},
  { day: 'friday', enabled: true, intervals: [
    { id: 'fri-1', start: '10:00', end: '16:00' },
  ]},
  { day: 'saturday', enabled: true, intervals: [
    { id: 'sat-1', start: '11:00', end: '14:00' },
  ]},
  { day: 'sunday', enabled: false, intervals: [] },
]

export const DEFAULT_UNAVAILABLE_DAYS: AvailabilityConfig['unavailableDays'] = [
  {
    id: 'unavail-1',
    startDate: '2026-10-15',
    endDate: '2026-10-18',
    reason: 'Travelling',
  },
]

export const DEFAULT_BOOKING_RULES: AvailabilityConfig['bookingRules'] = {
  breakBetweenCalls: 15,
  noticeBeforeBooking: 24,
  bookUpToDays: 30,
}

export const DEFAULT_CONFIG: AvailabilityConfig = {
  weeklyHours: DEFAULT_WEEKLY_HOURS,
  unavailableDays: DEFAULT_UNAVAILABLE_DAYS,
  bookingRules: DEFAULT_BOOKING_RULES,
  updatedAt: null,
}

export const DAY_LABELS: Record<DayOfWeek, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
}

export const STORAGE_KEY = 'creatorsapp_availability_v1'

export function loadAvailability(): AvailabilityConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AvailabilityConfig
      if (parsed?.weeklyHours?.length === 7) {
        return { ...DEFAULT_CONFIG, ...parsed }
      }
    }
  } catch {
    // fall through to defaults
  }
  return DEFAULT_CONFIG
}

export function saveAvailability(config: AvailabilityConfig): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
}

export function formatTime12(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}
