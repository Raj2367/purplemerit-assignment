import type { DaySchedule, TimeInterval } from '../types/availability'

export function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function isValidInterval(start: string, end: string): boolean {
  if (!start || !end) return false
  return start < end
}

export function intervalsOverlap(a: TimeInterval, b: TimeInterval): boolean {
  return a.start < b.end && b.start < a.end
}

export function hasOverlap(intervals: TimeInterval[], candidate: TimeInterval): boolean {
  return intervals.some((interval) => intervalsOverlap(interval, candidate))
}

export function addIntervalIfValid(
  intervals: TimeInterval[],
  candidate: TimeInterval
): { ok: boolean; reason?: string } {
  if (!isValidInterval(candidate.start, candidate.end)) {
    return { ok: false, reason: 'End time must be after start time.' }
  }
  if (hasOverlap(intervals, candidate)) {
    return { ok: false, reason: 'This time overlaps with an existing interval.' }
  }
  return { ok: true }
}

export function updateInterval(
  intervals: TimeInterval[],
  id: string,
  patch: Partial<TimeInterval>
): TimeInterval[] {
  return intervals.map((interval) => (interval.id === id ? { ...interval, ...patch } : interval))
}

export function removeInterval(intervals: TimeInterval[], id: string): TimeInterval[] {
  return intervals.filter((interval) => interval.id !== id)
}

export function dayEnabled(day: DaySchedule): boolean {
  return day.enabled
}
