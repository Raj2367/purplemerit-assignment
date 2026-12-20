import type { PricingConfig } from '../types/pricing'

export const DEFAULT_PRICING: PricingConfig = {
  pricePerCall: 1500,
  updatedAt: null,
}

export const PRICING_STORAGE_KEY = 'creatorsapp_pricing_v1'

export function loadPricing(): PricingConfig {
  try {
    const raw = localStorage.getItem(PRICING_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PricingConfig
      if (typeof parsed?.pricePerCall === 'number' && parsed.pricePerCall >= 0) {
        return { ...DEFAULT_PRICING, ...parsed }
      }
    }
  } catch {
    // fall through to defaults
  }
  return DEFAULT_PRICING
}

export function savePricing(pricing: PricingConfig): void {
  localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(pricing))
}
