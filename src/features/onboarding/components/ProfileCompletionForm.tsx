import { useState, useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { FormField } from '../../../components/ui/FormField'
import { PhotoCropDialog } from './PhotoCropDialog'
import { Plus } from 'lucide-react'
import { useOnboarding } from '../context/useOnboarding'

const TAKEN_USERNAMES = new Set([
  'aanya', 'john', 'sarah', 'mike', 'emma', 'alex', 'creator', 'artist',
  'designer', 'music', 'photo', 'video', 'blog', 'admin', 'test',
])

const USERNAME_SUGGESTIONS = ['aanya.kapoor', 'aanya_k', 'itsaanya']

const USERNAME_PATTERN = /^[a-zA-Z0-9_.]+$/

export interface ProfileCompletionFormProps {
  onContinue: () => void
}

export function ProfileCompletionForm({ onContinue }: ProfileCompletionFormProps) {
  const { profile, setPhotoUrl } = useOnboarding()
  const photoUrl = profile.photoUrl
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [firstNameError, setFirstNameError] = useState<string | null>(null)
  const [lastNameError, setLastNameError] = useState<string | null>(null)
  const [usernameError, setUsernameError] = useState<string | null>(null)
  const [usernameTaken, setUsernameTaken] = useState(false)
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([])
  const [showCropDialog, setShowCropDialog] = useState(false)

  const validateFirstName = useCallback((value: string): string | null => {
    if (!value.trim()) return 'First name is required.'
    return null
  }, [])

  const validateLastName = useCallback((value: string): string | null => {
    if (!value.trim()) return 'Last name is required.'
    return null
  }, [])

  const validateUsername = useCallback((value: string): string | null => {
    if (!value.trim()) return 'Username is required.'
    if (!USERNAME_PATTERN.test(value)) {
      return 'Username can only contain letters, numbers, underscores, and periods.'
    }
    return null
  }, [])

  const handleFirstNameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFirstName(e.target.value)
      setFirstNameError(validateFirstName(e.target.value))
    },
    [validateFirstName]
  )

  const handleLastNameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setLastName(e.target.value)
      setLastNameError(validateLastName(e.target.value))
    },
    [validateLastName]
  )

  const handleUsernameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setUsername(value)
      setUsernameError(validateUsername(value))
      if (TAKEN_USERNAMES.has(value)) {
        setUsernameTaken(true)
        setUsernameSuggestions(USERNAME_SUGGESTIONS)
      } else {
        setUsernameTaken(false)
        setUsernameSuggestions([])
      }
    },
    [validateUsername]
  )

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setUsername(suggestion)
    setUsernameTaken(false)
    setUsernameSuggestions([])
  }, [])

  const isFormValid =
    !firstNameError &&
    !lastNameError &&
    !usernameError &&
    !!firstName.trim() &&
    !!lastName.trim() &&
    !!username.trim()

  const handleContinue = useCallback(() => {
    if (!isFormValid || !photoUrl) return
    onContinue()
  }, [isFormValid, photoUrl, onContinue])

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-lg font-semibold text-ink">Complete your profile</h2>
      <p className="text-sm text-text-muted">This is how fans will see you.</p>

      <div className="relative group">
        <div
          className={`w-24 h-24 rounded-full border border-border bg-canvas flex items-center justify-center overflow-hidden ${photoUrl ? 'border-ink' : ''}`}
        >
          {photoUrl ? (
            <img src={photoUrl} alt="Profile photo" className="w-full h-full object-cover" />
          ) : (
            <Plus className="w-8 h-8 text-text-muted" />
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowCropDialog(true)}
          className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-xs font-medium text-ink hover:bg-canvas transition-colors"
          aria-label="Upload profile photo"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      {!photoUrl && (
        <p className="text-xs text-danger mt-2 text-center">A profile photo is required.</p>
      )}

      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        <FormField
          label="First Name"
          required
          id="profile-first-name"
          error={firstNameError ?? undefined}
        >
          <Input
            id="profile-first-name"
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={handleFirstNameChange}
            error={!!firstNameError}
          />
        </FormField>
        <FormField
          label="Last Name"
          required
          id="profile-last-name"
          error={lastNameError ?? undefined}
        >
          <Input
            id="profile-last-name"
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={handleLastNameChange}
            error={!!lastNameError}
          />
        </FormField>
      </div>

      <FormField
        label="Username"
        required
        id="profile-username"
        error={usernameError || (usernameTaken ? 'This username is already taken.' : undefined)}
      >
        <Input
          id="profile-username"
          type="text"
          placeholder="username"
          value={username}
          onChange={handleUsernameChange}
          error={!!usernameError || usernameTaken}
        />
        {usernameTaken && (
          <div className="mt-2 flex flex-col gap-1">
            <p className="text-xs text-danger">This username is already taken.</p>
            <p className="text-xs text-text-muted">Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {usernameSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs text-violet hover:underline underline-offset-2"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </FormField>

      <div className="w-full max-w-sm bg-canvas border border-border rounded-lg p-3 mt-3">
        <p className="text-xs font-medium text-text-primary">creators.app/{username}</p>
      </div>

      <Button
        variant="primary"
        size="md"
        className="w-full max-w-sm"
        disabled={!isFormValid || !photoUrl}
        onClick={handleContinue}
      >
        Continue
      </Button>

      <PhotoCropDialog
        open={showCropDialog}
        onClose={() => setShowCropDialog(false)}
        onSave={(croppedImageUrl) => {
          setPhotoUrl(croppedImageUrl)
          setShowCropDialog(false)
        }}
      />
    </div>
  )
}
