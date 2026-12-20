import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { BookingSidebar } from '../components/BookingSidebar'
import { BookingStats } from '../components/BookingStats'
import { BookingRequestCard } from '../components/BookingRequestCard'
import { BookingRequestPanel } from '../components/BookingRequestPanel'
import { DeclineRequestDialog } from '../components/DeclineRequestDialog'
import { NextCallPanel } from '../components/NextCallPanel'
import { UpcomingCallCard } from '../components/UpcomingCallCard'
import { MOCK_REQUESTS, MOCK_UPCOMING_CALLS, MOCK_PAST_CALLS, MOCK_STATS, toNextCall } from '../data/mockBookings'
import type { BookingRequest, NextCall, UpcomingCall } from '../types/booking'
import { CheckCircle2, Filter, Timer } from 'lucide-react'

interface ToastState {
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function BookingsPage() {
  const navigate = useNavigate()
  const [requests, setRequests] = useState<BookingRequest[]>(MOCK_REQUESTS)
  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(MOCK_UPCOMING_CALLS)
  const [pastCalls] = useState<UpcomingCall[]>(MOCK_PAST_CALLS)
  const [viewPastCalls, setViewPastCalls] = useState(false)
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const [declineRequestId, setDeclineRequestId] = useState<string | null>(null)
  const [toast, setToast] = useState<ToastState | null>(null)

  const pendingRequests = requests.filter((r) => r.status === 'pending')

  const liveCall = upcomingCalls.find((c) => c.status === 'live') ?? null
  const upcomingCallsOnly = upcomingCalls.filter((c) => c.status === 'upcoming')
  const nextUpcoming = [...upcomingCallsOnly].sort((a, b) => a.minutesUntil - b.minutesUntil)[0] ?? null
  const featuredCall = liveCall ?? nextUpcoming
  const nextCall = featuredCall ? toNextCall(featuredCall) : null

  const selectedRequest = requests.find((r) => r.id === selectedRequestId) ?? null

  const handleAccept = useCallback((id: string) => {
    const request = requests.find((r) => r.id === id)
    if (!request || request.status !== 'pending') return

    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'accepted' as const } : r)))

    const upcomingCall: UpcomingCall = {
      id: request.id,
      creatorName: request.creatorName,
      username: request.username,
      callType: request.callType,
      durationMinutes: request.durationMinutes,
      date: request.date,
      startTime: request.startTime,
      endTime: request.endTime,
      timezone: request.timezone,
      amount: request.amount,
      status: 'upcoming',
      minutesUntil: 0,
      startsAt: request.startTime,
      isFirstBooked: request.firstTimeBooking,
    }
    setUpcomingCalls((prev) => [...prev, upcomingCall])

    setToast({
      message: 'Request accepted',
      actionLabel: 'Undo',
      onAction: () => {
        setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'pending' as const } : r)))
        setUpcomingCalls((prev) => prev.filter((c) => c.id !== id))
        setToast(null)
      },
    })
    setSelectedRequestId(null)
  }, [requests])

  const handleDeclineClick = useCallback((id: string) => {
    setDeclineRequestId(id)
  }, [])

  const handleConfirmDecline = useCallback(
    () => {
      if (!declineRequestId) return
      setRequests((prev) => prev.map((r) => (r.id === declineRequestId ? { ...r, status: 'declined' as const } : r)))
      const request = requests.find((r) => r.id === declineRequestId)
      setToast({
        message: `Request declined · ${request?.creatorName} is refunded ₹${request?.amount.toLocaleString()}`,
        actionLabel: 'Undo',
        onAction: () => {
          setRequests((prev) => prev.map((r) => (r.id === declineRequestId ? { ...r, status: 'pending' as const } : r)))
          setToast(null)
        },
      })
      setDeclineRequestId(null)
      setSelectedRequestId(null)
    },
    [declineRequestId, requests]
  )

  const handleViewDetails = useCallback((id: string) => {
    setSelectedRequestId(id)
  }, [])

  const handleOpenPastCalls = useCallback(() => {
    setViewPastCalls(true)
  }, [])

  const handleClosePastCalls = useCallback(() => {
    setViewPastCalls(false)
  }, [])

  const handleJoin = useCallback(() => {
    // In this frontend-only assignment, joining a live call is a placeholder.
    setToast({ message: 'Join is not connected in this frontend demo.' })
  }, [])

  const handleJoinNext = useCallback(() => {
    setToast({ message: 'Join is not connected in this frontend demo.' })
  }, [])

  const handleEndCall = useCallback((call: NextCall) => {
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== call.id))
    setToast({ message: `Call ended with ${call.creatorName}` })
  }, [])

  const handleManageAvailability = useCallback(() => {
    navigate('/dashboard/availability')
  }, [navigate])

  const toastRequest = declineRequestId ? requests.find((r) => r.id === declineRequestId) : null

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="flex flex-col lg:flex-row">
        <BookingSidebar />

        <main className="w-full lg:flex-1 lg:min-w-0 p-6">
          <header className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-xl font-semibold text-ink">Bookings</h1>
              <p className="text-sm text-text-muted mt-1">
                Manage 1:1 call requests from fans and brands, and your upcoming calls.
              </p>
            </div>
            <Button variant="secondary" size="md" onClick={handleManageAvailability}>
              Manage availability & Pricing
            </Button>
          </header>

          <BookingStats stats={MOCK_STATS} />

          {!viewPastCalls && (
            <>
              <section className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-ink">
                    Needs your response ({pendingRequests.length})
                  </h2>
                  <span className="text-xs text-text-muted">
                    Unanswered requests expire after 48h, or 2h before the call.
                  </span>
                </div>

                {pendingRequests.length > 0 ? (
                  <div className="space-y-3">
                    {pendingRequests.map((request) => (
                      <BookingRequestCard
                        key={request.id}
                        request={request}
                        onViewDetails={handleViewDetails}
                        onDecline={handleDeclineClick}
                        onAccept={handleAccept}
                      />
                    ))}
                    {pendingRequests.length === 2 && (
                      <p className="text-xs text-text-muted">
                        1 other request for this time · the first one you accept gets the slot.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-text-muted">No pending requests.</p>
                )}
              </section>

              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-ink">Upcoming calls</h2>
                <button
                  type="button"
                  onClick={handleOpenPastCalls}
                  className="text-xs text-violet hover:underline underline-offset-2 flex items-center gap-1"
                >
                  <Filter className="w-3 h-3" /> Past calls
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {upcomingCallsOnly.map((call) => (
                  <UpcomingCallCard
                    key={call.id}
                    call={call}
                    onDetails={handleViewDetails}
                    onJoin={handleJoin}
                  />
                ))}
                {upcomingCallsOnly.length === 0 && (
                  <p className="text-sm text-text-muted col-span-full">No upcoming calls.</p>
                )}
              </div>
            </>
          )}

          {viewPastCalls && (
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-ink">Past calls</h2>
                <Button variant="outline" size="sm" onClick={handleClosePastCalls}>
                  Back to upcoming
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pastCalls.map((call) => (
                  <UpcomingCallCard key={call.id} call={call} onDetails={handleViewDetails} />
                ))}
              </div>
            </section>
          )}

          <aside className="hidden lg:block lg:fixed lg:right-6 lg:top-6 lg:w-72 z-40">
            <NextCallPanel
              nextCall={nextCall}
              onJoin={handleJoinNext}
              onEnd={handleEndCall}
              onManageAvailability={handleManageAvailability}
            />

            <div className="mt-4 bg-surface border border-border rounded-lg p-4">
              <p className="text-xs font-medium text-text-secondary flex items-center gap-2">
                <Timer className="w-3 h-3" /> AI activity
              </p>
              <p className="text-xs text-text-muted mt-1">
                Your AI agent spoke with 2 brands — Zomato and Lenskart.
              </p>
            </div>
          </aside>

          {selectedRequest && (
            <>
              <div className="fixed inset-0 bg-ink/30 z-30 lg:hidden" onClick={() => setSelectedRequestId(null)} />
              <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-surface shadow-xl z-40 overflow-y-auto p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-ink">Booking details</h3>
                  <button
                    type="button"
                    onClick={() => setSelectedRequestId(null)}
                    className="text-xs text-text-muted hover:text-ink"
                  >
                    Close
                  </button>
                </div>
                <BookingRequestPanel
                  request={selectedRequest}
                  onAccept={handleAccept}
                  onDecline={handleDeclineClick}
                />
              </div>
            </>
          )}

          {toastRequest && (
            <DeclineRequestDialog
              open={declineRequestId !== null}
              requestName={toastRequest.creatorName}
              requestAmount={toastRequest.amount}
              onClose={() => setDeclineRequestId(null)}
              onConfirm={handleConfirmDecline}
            />
          )}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-ink text-surface rounded-lg px-4 py-3 shadow-lg flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm">{toast.message}</span>
          {toast.actionLabel && (
            <button
              type="button"
              onClick={toast.onAction}
              className="text-xs font-medium text-violet hover:underline"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
