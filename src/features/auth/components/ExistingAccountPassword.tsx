import { useState, useCallback } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { FormField } from '../../../components/ui/FormField'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'

export interface ExistingAccountPasswordProps {
  email: string
  onLogin: () => void
  onBack: () => void
  onForgotPassword: () => void
}

const MOCK_PASSWORD = 'password123'

export function ExistingAccountPassword({ email, onLogin, onBack, onForgotPassword }: ExistingAccountPasswordProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    setError(null)
  }, [])

  const handleToggleShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev)
  }, [])

  const handleLogin = useCallback(() => {
    if (!password) return
    if (password === MOCK_PASSWORD) {
      onLogin()
    } else {
      setError('Incorrect password. Try again or reset it.')
    }
  }, [password, onLogin])

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-text-secondary hover:text-ink"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <h2 className="text-lg font-semibold text-ink">Welcome back!</h2>
      <p className="text-sm text-text-muted">Enter your password to continue.</p>
      <p className="text-sm font-medium text-ink">{email}</p>

      <FormField label="Password" required id="existing-password" error={error ?? undefined}>
        <Input
          id="existing-password"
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

      <div className="w-full text-right mb-6">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-xs text-ink hover:text-violet underline underline-offset-2"
        >
          Forgot password?
        </button>
      </div>

      <Button variant="primary" size="md" className="w-full" disabled={!password} onClick={handleLogin}>
        Log In
      </Button>
    </div>
  )
}
