import { useState, useCallback } from 'react'
import { Dialog } from '../../../components/ui/Dialog'
import { Button } from '../../../components/ui/Button'

export interface DeclineRequestDialogProps {
  open: boolean
  requestName: string
  requestAmount: number
  onClose: () => void
  onConfirm: (reason: string | null, message: string, sendBookingLink: boolean) => void
}

const REASONS = [
  'I\'m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]

export function DeclineRequestDialog({
  open,
  requestName,
  requestAmount,
  onClose,
  onConfirm,
}: DeclineRequestDialogProps) {
  const [reason, setReason] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [sendBookingLink, setSendBookingLink] = useState(true)

  const handleConfirm = useCallback(() => {
    onConfirm(reason, message, sendBookingLink)
  }, [reason, message, sendBookingLink, onConfirm])

  return (
    <Dialog open={open} onClose={onClose} size="md">
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-lg font-semibold text-ink">Decline {requestName}'s request?</h2>

        <div className="w-full text-left space-y-2">
          {REASONS.map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 p-2 rounded-md border border-border hover:bg-canvas cursor-pointer transition-colors"
            >
              <input
                type="radio"
                name="decline-reason"
                value={r}
                checked={reason === r}
                onChange={() => setReason(r)}
                className="accent-ink"
              />
              <span className="text-sm text-text-secondary">{r}</span>
            </label>
          ))}
        </div>

        <div className="w-full">
          <label className="block text-xs font-medium text-text-secondary mb-1">
            Optional message (max 300 characters)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 300))}
            maxLength={300}
            rows={3}
            className="w-full px-3 py-2 text-sm text-text-primary bg-surface border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ink resize-none"
            placeholder="Add a message (optional)"
          />
          <p className="text-xs text-text-muted text-right mt-1">{message.length}/300</p>
        </div>

        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={sendBookingLink}
            onChange={(e) => setSendBookingLink(e.target.checked)}
            className="accent-ink"
          />
          Send my booking link so {requestName} can pick another time.
        </label>

        <div className="p-3 bg-canvas border border-border rounded-lg text-xs text-text-secondary">
          {requestName} gets their ₹{requestAmount.toLocaleString()} back automatically. The slot opens up for others.
        </div>

        <div className="flex justify-end gap-2 w-full">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleConfirm}>
            Decline request
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
