export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export interface TimeInterval {
  id: string
  start: string
  end: string
}

export interface DaySchedule {
  day: DayOfWeek
  enabled: boolean
  intervals: TimeInterval[]
}

export interface UnavailableDayRange {
  id: string
  startDate: string
  endDate: string
  reason?: string
}

export interface BookingRules {
  breakBetweenCalls: number
  noticeBeforeBooking: number
  bookUpToDays: number
}

export interface AvailabilityConfig {
  weeklyHours: DaySchedule[]
  unavailableDays: UnavailableDayRange[]
  bookingRules: BookingRules
  updatedAt: string | null
}
