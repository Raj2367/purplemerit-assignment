export type CallType = 'video' | 'voice'

export type BookingRequestStatus = 'pending' | 'accepted' | 'declined'

export interface BookingRequest {
  id: string
  creatorName: string
  username: string
  callType: CallType
  durationMinutes: number
  date: string
  startTime: string
  endTime: string
  timezone: string
  amount: number
  firstTimeBooking: boolean
  priorBookings: number
  message: string
  status: BookingRequestStatus
  respondInHours: number
}

export interface UpcomingCall {
  id: string
  creatorName: string
  username: string
  callType: CallType
  durationMinutes: number
  date: string
  startTime: string
  endTime: string
  timezone: string
  amount: number
  status: 'upcoming' | 'live'
  minutesUntil: number
  startsAt: string
  isFirstBooked: boolean
}

export interface BookingStats {
  liveStreams: number
  videoCalls: number
  audioCalls: number
  totalBookings: number
  change: number
}

export interface NextCall {
  creatorName: string
  username: string
  date: string
  startTime: string
  callType: CallType
  durationMinutes: number
  status: 'upcoming' | 'live'
  minutesUntil: number
  opensAt: string
  joinWindowMinutes: number
}
