import { useState, useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { FormField } from '../../../components/ui/FormField'
import { Eye, EyeOff } from 'lucide-react'

export interface CreatePasswordProps {
  email: string
  onCreateAccount: () => void
  onBack: () => void
}

export function CreatePassword({ email, onCreateAccount, onBack }: CreatePasswordProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validationRules = {
    length: password.length >= 8,
    letter: /[a-zA-Z]/.test(password),
    number: /\d/.test(password),
    symbol: /[^a-zA-Z0-9]/.test(password),
  }

  const isPasswordValid = Object.values(validationRules).every(Boolean)

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    setError(null)
  }, [])

  const handleToggleShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev)
  }, [])

  const handleCreateAccount = useCallback(() => {
    if (!isPasswordValid) {
      setError('Password must be 8+ characters and include a letter, a number, and a symbol.')
      return
    }
    onCreateAccount()
  }, [isPasswordValid, onCreateAccount])

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-text-secondary hover:text-ink"
      >
        <span className="text-[24px] leading-none">←</span> Back
      </button>

      <h2 className="text-lg font-semibold text-ink">Create a password.</h2>
      <p className="text-sm text-text-muted">You're creating a new Creators.app account.</p>
      <p className="text-sm font-medium text-ink">{email}</p>

      <FormField label="Password" required id="create-password" error={error ?? undefined}>
        <Input
          id="create-password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          value={password}
          onChange={handlePasswordChange}
          error={!!error}
          trailing={
            <button
              type="button"
              onClick={handleToggleShowPassword}
              className="p-1 text-text-muted hover:text-ink"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
        />
      </FormField>

      <div className="w-full space-y-1">
        <div className={`flex items-center gap-2 text-xs ${validationRules.length ? 'text-text-muted' : 'text-danger'}`}>
          <span className={validationRules.length ? 'text-ink' : 'text-text-muted'}>✓</span>
          <span>At least 8 characters</span>
        </div>
        <div className={`flex items-center gap-2 text-xs ${validationRules.letter ? 'text-text-muted' : 'text-danger'}`}>
          <span className={validationRules.letter ? 'text-ink' : 'text-text-muted'}>✓</span>
          <span>A letter</span>
        </div>
        <div className={`flex items-center gap-2 text-xs ${validationRules.number ? 'text-text-muted' : 'text-danger'}`}>
          <span className={validationRules.number ? 'text-ink' : 'text-text-muted'}>✓</span>
          <span>A number</span>
        </div>
        <div className={`flex items-center gap-2 text-xs ${validationRules.symbol ? 'text-text-muted' : 'text-danger'}`}>
          <span className={validationRules.symbol ? 'text-ink' : 'text-text-muted'}>✓</span>
          <span>A symbol</span>
        </div>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      <Button variant="primary" size="md" className="w-full" disabled={!isPasswordValid} onClick={handleCreateAccount}>
        Create Account
      </Button>
    </div>
  )
}
