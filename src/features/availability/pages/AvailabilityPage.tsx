import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Copy, ArrowLeft, Globe, Clock } from 'lucide-react'
import { useOnboarding } from '../../onboarding/context/useOnboarding'
import { Button } from '../../../components/ui/Button'
import { BookingSidebar } from '../../bookings/components/BookingSidebar'
import { WeeklyHours } from '../components/WeeklyHours'
import { UnavailableDays } from '../components/UnavailableDays'
import { BookingRules } from '../components/BookingRules'
import {
  loadAvailability,
  saveAvailability,
} from '../data/availabilityDefaults'
import type { AvailabilityConfig } from '../types/availability'

interface ToastState {
  message: string
}

function BookingPageFloating() {
  const { profile } = useOnboarding()
  const [copied, setCopied] = useState(false)

  const username = profile.username || 'creator'
  const bookingUrl = `https://creators.app/${username}/bookings`

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(bookingUrl)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = bookingUrl
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [bookingUrl])

  const handleOpen = useCallback(() => {
    window.open(bookingUrl, '_blank', 'noopener,noreferrer')
  }, [bookingUrl])

  return (
    <div className="fixed bottom-6 right-6 z-40 bg-surface border border-border rounded-xl shadow-lg p-3 w-72">
      <div className="flex items-center gap-2 mb-2">
        <Globe className="w-4 h-4 text-text-muted" />
        <p className="text-xs font-medium text-ink">Your booking page</p>
      </div>
      <p className="text-xs text-text-muted mb-2 break-all">{bookingUrl}</p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleCopy}>
          <Copy className="w-3 h-3" />
          {copied ? 'Copied' : 'Copy'}
        </Button>
        <Button variant="secondary" size="sm" onClick={handleOpen}>
          Open
        </Button>
      </div>
    </div>
  )
}

export function AvailabilityPage() {
  const navigate = useNavigate()

  const [config, setConfig] = useState<AvailabilityConfig>(() => loadAvailability())
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)

  const handleSave = useCallback(async () => {
    if (saving) return
    setSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 600))
    saveAvailability({ ...config, updatedAt: new Date().toISOString() })
    setDirty(false)
    setSaving(false)
    setToast({ message: 'Availability saved · Your booked calls stay as they are' })
    setTimeout(() => setToast(null), 4000)
  }, [config, saving])

  const handleUpdate = useCallback((next: AvailabilityConfig) => {
    setConfig(next)
    setDirty(true)
  }, [])

  const handleWeeklyHoursChange = useCallback(
    (weeklyHours: AvailabilityConfig['weeklyHours']) => {
      handleUpdate({ ...config, weeklyHours })
    },
    [config, handleUpdate]
  )

  const handleUnavailableChange = useCallback(
    (unavailableDays: AvailabilityConfig['unavailableDays']) => {
      handleUpdate({ ...config, unavailableDays })
    },
    [config, handleUpdate]
  )

  const handleRulesChange = useCallback(
    (bookingRules: AvailabilityConfig['bookingRules']) => {
      handleUpdate({ ...config, bookingRules })
    },
    [config, handleUpdate]
  )

  const hasUnsaved = dirty && !saving

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <BookingSidebar />

        <main className="w-full lg:flex-1 lg:min-w-0 p-6">
          <header className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <button
                type="button"
                onClick={() => navigate('/dashboard/bookings')}
                className="flex items-center gap-1 text-xs text-text-muted hover:text-ink mb-2"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to Bookings
              </button>
              <h1 className="text-xl font-semibold text-ink">Availability</h1>
              <p className="text-sm text-text-muted mt-1">
                Set when people can book you, and what your calls cost.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-1 text-xs text-text-secondary">
                <Clock className="w-3 h-3" />
                Timezone
                <select className="px-2 py-1 text-xs bg-surface border border-border rounded-md text-text-primary">
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                </select>
              </label>
              <Button
                variant="primary"
                size="md"
                disabled={!hasUnsaved || saving}
                onClick={handleSave}
              >
                {saving ? 'Saving...' : 'Save availability'}
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1">
              <WeeklyHours
                value={config.weeklyHours}
                onChange={handleWeeklyHoursChange}
                onDirty={() => setDirty(true)}
              />
            </div>

            <div className="lg:col-span-2 space-y-4">
              <UnavailableDays
                value={config.unavailableDays}
                onChange={handleUnavailableChange}
                onDirty={() => setDirty(true)}
                bookedCalls={[
                  {
                    id: 'call-1',
                    creatorName: 'You',
                    date: '2026-10-16',
                    startTime: '10:00',
                    endTime: '11:00',
                  },
                  {
                    id: 'call-2',
                    creatorName: 'You',
                    date: '2026-10-17',
                    startTime: '15:00',
                    endTime: '16:00',
                  },
                ]}
              />

              <BookingRules value={config.bookingRules} onChange={handleRulesChange} />

              <section className="bg-surface border border-border rounded-lg p-4">
                <h2 className="text-sm font-semibold text-ink">Barter collaborations</h2>
                <p className="text-xs text-text-muted mt-1">
                  Whether brands can offer you a product-exchange deal instead of a paid one — based on
                  your Instagram follower count.
                </p>
                <p className="text-xs text-text-secondary mt-2 font-medium">
                  Available to you — under 10,000 Instagram followers.
                </p>
                <p className="text-xs text-text-muted mt-1">
                  AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.
                </p>
              </section>

              <section className="bg-surface border border-border rounded-lg p-4">
                <p className="text-xs text-text-muted">
                  Changes to your hours only apply to new bookings — calls already booked won't change.
                  Every request needs your approval, and unanswered requests expire after 48h or 2h
                  before the call.
                </p>
              </section>
            </div>
          </div>
        </main>
      </div>

      <BookingPageFloating />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-ink text-surface rounded-lg px-4 py-3 shadow-lg flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  )
}
