import { useState, useCallback, type ReactNode } from 'react'
import { OnboardingContext } from './OnboardingContext'
import type { CreatorProfile } from './types'

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>({
    firstName: '',
    lastName: '',
    username: '',
    photoUrl: null,
  })

  const updateProfile = useCallback((updates: Partial<CreatorProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }))
  }, [])

  const setPhotoUrl = useCallback((url: string | null) => {
    setProfile((prev) => ({ ...prev, photoUrl: url }))
  }, [])

  const resetProfile = useCallback(() => {
    setProfile({ firstName: '', lastName: '', username: '', photoUrl: null })
  }, [])

  return (
    <OnboardingContext.Provider value={{ profile, updateProfile, setPhotoUrl, resetProfile }}>
      {children}
    </OnboardingContext.Provider>
  )
}
