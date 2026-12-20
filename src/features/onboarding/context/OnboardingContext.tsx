import { createContext } from 'react'
import type { CreatorProfile } from './types'

export interface OnboardingContextValue {
  profile: CreatorProfile
  updateProfile: (updates: Partial<CreatorProfile>) => void
  setPhotoUrl: (url: string | null) => void
  resetProfile: () => void
}

export const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined)
