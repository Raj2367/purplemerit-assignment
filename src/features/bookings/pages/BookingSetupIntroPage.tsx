import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'

export function BookingSetupIntroPage() {
  const navigate = useNavigate()

  const handleSetUpBookings = useCallback(() => {
    navigate('/dashboard/availability')
  }, [navigate])

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="max-w-2xl mx-auto p-6">
        <header className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-ink">Bookings</h1>
          <p className="text-sm text-text-muted mt-1">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </header>

        <div className="bg-ink text-surface rounded-xl p-8 mb-8 text-center">
          <h2 className="text-xl font-semibold mb-2">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="text-sm text-text-muted mb-4">
            Fans book paid video or voice calls with you. Brands book calls to talk
            collabs. You set the hours and prices — and approve every request.
          </p>
          <Button
            variant="secondary"
            size="md"
            className="cursor-pointer hover:bg-surface"
            onClick={handleSetUpBookings}
          >
            Set up bookings
          </Button>
          <p className="text-xs text-text-muted mt-2">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        <div className="text-center text-sm text-text-muted mb-6">
          GET STARTED · 2 STEPS + 2 OPTIONAL · 0 of 2 done
        </div>

        <div className="space-y-3">
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-ink">Step 1: Set your hours & prices</p>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-4 opacity-60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-ink">Step 2: Let AI take brand calls (Optional)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
