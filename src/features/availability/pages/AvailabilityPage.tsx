import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Copy, ArrowLeft, Globe, Clock } from 'lucide-react'
import { useOnboarding } from '../../onboarding/context/useOnboarding'
import { Button } from '../../../components/ui/Button'
import { Dialog } from '../../../components/ui/Dialog'
import { BookingSidebar } from '../../bookings/components/BookingSidebar'
import { WeeklyHours } from '../components/WeeklyHours'
import { UnavailableDays } from '../components/UnavailableDays'
import { BookingRules } from '../components/BookingRules'
import { PricingPanel } from '../components/PricingPanel'
import { loadAvailability, saveAvailability } from '../data/availabilityDefaults'
import { loadPricing, savePricing } from '../data/pricingDefaults'
import type { AvailabilityConfig } from '../types/availability'
import type { PricingConfig } from '../types/pricing'

type Tab = 'availability' | 'pricing'
type GuardAction = 'switch-pricing' | 'switch-availability' | 'leave'
type GuardKind = 'availability' | 'pricing'
interface Guard {
  action: GuardAction
  kind: GuardKind
}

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

const switchCopy = {
  availability: {
    title: 'Save changes to availability?',
    switch:
      "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost.",
    leave:
      "You changed your weekly hours. If you leave now, these changes won't be saved.",
  },
  pricing: {
    title: 'Save changes to pricing?',
    switch: "You changed your pricing. Save them before you switch to Availability, or they'll be lost.",
    leave: "You changed your pricing. If you leave now, these changes won't be saved.",
  },
} as const

export function AvailabilityPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('availability')

  const [config, setConfig] = useState<AvailabilityConfig>(() => loadAvailability())
  const savedConfigRef = useRef<AvailabilityConfig>(config)
  const [availabilityDirty, setAvailabilityDirty] = useState(false)
  const [availabilitySaving, setAvailabilitySaving] = useState(false)

  const [pricing, setPricing] = useState<PricingConfig>(() => loadPricing())
  const savedPricingRef = useRef<PricingConfig>(pricing)
  const [pricingDirty, setPricingDirty] = useState(false)
  const [pricingSaving, setPricingSaving] = useState(false)

  const [toast, setToast] = useState<ToastState | null>(null)
  const [guard, setGuard] = useState<Guard | null>(null)

  const persistAvailability = useCallback(async (): Promise<boolean> => {
    if (availabilitySaving) return true
    setAvailabilitySaving(true)
    await new Promise((resolve) => setTimeout(resolve, 600))
    const next: AvailabilityConfig = { ...config, updatedAt: new Date().toISOString() }
    saveAvailability(next)
    savedConfigRef.current = next
    setConfig(next)
    setAvailabilityDirty(false)
    setAvailabilitySaving(false)
    return true
  }, [config, availabilitySaving])

  const persistPricing = useCallback(async (): Promise<boolean> => {
    if (pricingSaving) return true
    setPricingSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 600))
    const next: PricingConfig = { ...pricing, updatedAt: new Date().toISOString() }
    savePricing(next)
    savedPricingRef.current = next
    setPricing(next)
    setPricingDirty(false)
    setPricingSaving(false)
    return true
  }, [pricing, pricingSaving])

  const revertAvailability = useCallback(() => {
    setConfig(savedConfigRef.current)
    setAvailabilityDirty(false)
  }, [])

  const revertPricing = useCallback(() => {
    setPricing(savedPricingRef.current)
    setPricingDirty(false)
  }, [])

  const applyGuard = useCallback(
    async (result: 'save' | 'stay' | 'discard') => {
      if (!guard) return
      if (result === 'stay') {
        setGuard(null)
        return
      }
      if (result === 'discard') {
        if (guard.kind === 'availability') revertAvailability()
        else revertPricing()
      } else if (guard.kind === 'availability') {
        await persistAvailability()
      } else {
        await persistPricing()
      }
      setGuard(null)
      if (guard.action === 'leave') navigate('/dashboard/bookings')
      else if (guard.action === 'switch-pricing') setTab('pricing')
      else setTab('availability')
    },
    [guard, revertAvailability, revertPricing, persistAvailability, persistPricing, navigate]
  )

  const requestSwitch = useCallback(
    (next: Tab) => {
      if (next === 'pricing' && availabilityDirty) {
        setGuard({ action: 'switch-pricing', kind: 'availability' })
      } else if (next === 'availability' && pricingDirty) {
        setGuard({ action: 'switch-availability', kind: 'pricing' })
      } else {
        setTab(next)
      }
    },
    [availabilityDirty, pricingDirty]
  )

  const requestLeave = useCallback(() => {
    if (availabilityDirty) setGuard({ action: 'leave', kind: 'availability' })
    else if (pricingDirty) setGuard({ action: 'leave', kind: 'pricing' })
    else navigate('/dashboard/bookings')
  }, [availabilityDirty, pricingDirty, navigate])

  const handleAvailabilityUpdate = useCallback((next: AvailabilityConfig) => {
    setConfig(next)
    setAvailabilityDirty(true)
  }, [])

  const handleWeeklyHoursChange = useCallback(
    (weeklyHours: AvailabilityConfig['weeklyHours']) => {
      handleAvailabilityUpdate({ ...config, weeklyHours })
    },
    [config, handleAvailabilityUpdate]
  )

  const handleUnavailableChange = useCallback(
    (unavailableDays: AvailabilityConfig['unavailableDays']) => {
      handleAvailabilityUpdate({ ...config, unavailableDays })
    },
    [config, handleAvailabilityUpdate]
  )

  const handleRulesChange = useCallback(
    (bookingRules: AvailabilityConfig['bookingRules']) => {
      handleAvailabilityUpdate({ ...config, bookingRules })
    },
    [config, handleAvailabilityUpdate]
  )

  const handlePricingChange = useCallback((pricePerCall: number) => {
    setPricing((prev) => ({ ...prev, pricePerCall }))
    setPricingDirty(true)
  }, [])

  const handleSaveActive = useCallback(async () => {
    if (tab === 'availability') {
      await persistAvailability()
      setToast({ message: 'Availability saved · Your booked calls stay as they are' })
    } else {
      await persistPricing()
      setToast({ message: 'Pricing saved' })
    }
    setTimeout(() => setToast(null), 4000)
  }, [tab, persistAvailability, persistPricing])

  const activeDirty = tab === 'availability' ? availabilityDirty : pricingDirty
  const activeSaving = tab === 'availability' ? availabilitySaving : pricingSaving
  const activeCopy = switchCopy[guard?.kind ?? 'availability']

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <BookingSidebar />

        <main className="w-full lg:flex-1 lg:min-w-0 p-6">
          <header className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <button
                type="button"
                onClick={requestLeave}
                className="flex items-center gap-1 text-xs text-text-muted hover:text-ink mb-2"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to Bookings
              </button>
              <h1 className="text-xl font-semibold text-ink">Availability & pricing</h1>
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
                disabled={!activeDirty || activeSaving}
                onClick={handleSaveActive}
              >
                {activeSaving
                  ? 'Saving...'
                  : tab === 'availability'
                    ? 'Save availability'
                    : 'Save pricing'}
              </Button>
            </div>
          </header>

          <div
            className="flex gap-1 mb-4 border-b border-border"
            role="tablist"
            aria-label="Availability and pricing"
          >
            {(['availability', 'pricing'] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => requestSwitch(t)}
                className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                  tab === t
                    ? 'border-ink text-ink'
                    : 'border-transparent text-text-muted hover:text-ink'
                }`}
              >
                {t === 'availability' ? 'Availability' : 'Pricing'}
              </button>
            ))}
          </div>

          {tab === 'availability' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-1">
                <WeeklyHours
                  value={config.weeklyHours}
                  onChange={handleWeeklyHoursChange}
                  onDirty={() => setAvailabilityDirty(true)}
                />
              </div>

              <div className="lg:col-span-2 space-y-4">
                <UnavailableDays
                  value={config.unavailableDays}
                  onChange={handleUnavailableChange}
                  onDirty={() => setAvailabilityDirty(true)}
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
                    Whether brands can offer you a product-exchange deal instead of a paid one —
                    based on your Instagram follower count.
                  </p>
                  <p className="text-xs text-text-secondary mt-2 font-medium">
                    Available to you — under 10,000 Instagram followers.
                  </p>
                  <p className="text-xs text-text-muted mt-1">
                    AI never takes a barter call, even if your AI agent is on. You'll handle those
                    yourself.
                  </p>
                </section>

                <section className="bg-surface border border-border rounded-lg p-4">
                  <p className="text-xs text-text-muted">
                    Changes to your hours only apply to new bookings — calls already booked won't
                    change. Every request needs your approval, and unanswered requests expire after
                    48h or 2h before the call.
                  </p>
                </section>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl">
              <PricingPanel pricing={pricing} onChange={handlePricingChange} />
            </div>
          )}
        </main>
      </div>

      <BookingPageFloating />

      {guard && (
        <Dialog
          open={true}
          onClose={() => void applyGuard('stay')}
          size="sm"
          title={activeCopy.title}
          description={guard.action === 'leave' ? activeCopy.leave : activeCopy.switch}
        >
          <div className="flex flex-wrap justify-end gap-2 mt-2">
            <Button variant="outline" size="sm" onClick={() => void applyGuard('discard')}>
              Discard
            </Button>
            {guard.action === 'leave' ? (
              <>
                <Button variant="secondary" size="sm" onClick={() => void applyGuard('stay')}>
                  Keep editing
                </Button>
                <Button variant="primary" size="sm" onClick={() => void applyGuard('save')}>
                  Save and leave
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary" size="sm" onClick={() => void applyGuard('stay')}>
                  {guard.kind === 'availability' ? 'Stay on Availability' : 'Stay on Pricing'}
                </Button>
                <Button variant="primary" size="sm" onClick={() => void applyGuard('save')}>
                  {guard.kind === 'availability' ? 'Save availability' : 'Save pricing'}
                </Button>
              </>
            )}
          </div>
        </Dialog>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-ink text-surface rounded-lg px-4 py-3 shadow-lg flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  )
}
