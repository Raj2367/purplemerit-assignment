import { Card } from '../../../components/ui/Card'
import { FormField } from '../../../components/ui/FormField'
import { Input } from '../../../components/ui/Input'
import type { PricingConfig } from '../types/pricing'

interface PricingPanelProps {
  pricing: PricingConfig
  onChange: (pricePerCall: number) => void
}

export function PricingPanel({ pricing, onChange }: PricingPanelProps) {
  const price = Number.isFinite(pricing.pricePerCall) ? pricing.pricePerCall : 0

  return (
    <Card padded={false} className="p-4">
      <div className="space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-ink">Call price</h2>
          <p className="text-xs text-text-muted mt-1">
            Set what fans pay for a 1:1 call.
          </p>
        </div>

        <FormField
          label="Price per call"
          required
          helperText="Amount fans pay per call. Applies to new bookings only."
        >
          <Input
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={Number.isFinite(price) ? price : 0}
            onChange={(e) => onChange(Number(e.target.value))}
            leading={<span className="text-text-secondary">₹</span>}
          />
        </FormField>

        <p className="text-xs text-text-secondary">
          Fans pay ₹{price.toLocaleString()} per call.
        </p>
      </div>
    </Card>
  )
}
