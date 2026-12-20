import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProfileCompletionForm } from '../components/ProfileCompletionForm'

export function ProfileCompletionPage() {
  const navigate = useNavigate()

  const handleContinue = useCallback(() => {
    navigate('/onboarding/website')
  }, [navigate])

  return (
    <div className="min-h-screen bg-surface text-ink p-4 md:p-8">
      <div className="max-w-sm mx-auto">
        <ProfileCompletionForm onContinue={handleContinue} />
      </div>
    </div>
  )
}
