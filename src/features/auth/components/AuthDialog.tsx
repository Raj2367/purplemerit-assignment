import { useState, useCallback, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog } from '../../../components/ui/Dialog'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { FormField } from '../../../components/ui/FormField'
import { User } from 'lucide-react'
import { OTPVerification } from './OTPVerification'
import { ExistingAccountPassword } from './ExistingAccountPassword'
import { CreatePassword } from './CreatePassword'

type Mode = 'email' | 'phone'
type Purpose = 'login' | 'signup'
type FlowStep = 'entry' | 'otp' | 'existing-password' | 'create-password'

export interface AuthDialogProps {
  open: boolean
  onClose: () => void
  purpose?: Purpose
}

export function AuthDialog({ open, onClose, purpose = 'login' }: AuthDialogProps) {
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('email')
  const [flowStep, setFlowStep] = useState<FlowStep>('entry')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [socialMessage, setSocialMessage] = useState<string | null>(null)

  const prevOpenRef = useRef(open)
  const prevPurposeRef = useRef(purpose)

  useEffect(() => {
    const justOpened = !prevOpenRef.current && open
    const purposeChanged = prevPurposeRef.current !== purpose
    prevOpenRef.current = open
    prevPurposeRef.current = purpose
    if (justOpened || purposeChanged) {
      setMode('email')
      setFlowStep('entry')
      setEmail('')
      setPhone('')
      setEmailError(null)
      setPhoneError(null)
      setSocialMessage(null)
    }
  }, [open, purpose])

  const validateEmail = useCallback((value: string): string | null => {
    if (!value.trim()) return 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email address'
    return null
  }, [])

  const validatePhone = useCallback((value: string): string | null => {
    if (!value.trim()) return 'Mobile number is required'
    const digits = value.replace(/\D/g, '')
    const clean = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits
    if (clean.length !== 10) return 'Enter a valid 10-digit mobile number'
    return null
  }, [])

  const handleEmailChange = useCallback(
    (value: string) => {
      setEmail(value)
      setEmailError(validateEmail(value))
    },
    [validateEmail]
  )

  const handlePhoneChange = useCallback(
    (value: string) => {
      setPhone(value)
      setPhoneError(validatePhone(value))
    },
    [validatePhone]
  )

  const isEmailValid = email.trim() !== '' && !emailError
  const isPhoneValid = phone.trim() !== '' && !phoneError

  const handleSwitch = useCallback(() => {
    setMode((prev) => (prev === 'email' ? 'phone' : 'email'))
    setEmailError(null)
    setPhoneError(null)
  }, [])

  const handleSocial = useCallback((provider: string) => {
    setSocialMessage(`${provider} authentication is not connected in this frontend demo.`)
    setTimeout(() => setSocialMessage(null), 4000)
  }, [])

  const handlePrimary = useCallback(() => {
    if (mode === 'email' && isEmailValid) {
      if (purpose === 'login') {
        setFlowStep('existing-password')
      } else {
        setFlowStep('create-password')
      }
    } else if (mode === 'phone' && isPhoneValid) {
      setFlowStep('otp')
    }
  }, [mode, isEmailValid, isPhoneValid, purpose])

  const handleOtpVerify = useCallback(() => {
    if (purpose === 'login') {
      navigate('/dashboard/bookings')
    } else {
      navigate('/onboarding/profile')
    }
    onClose()
  }, [purpose, navigate, onClose])

  const handleLoginSuccess = useCallback(() => {
    navigate('/dashboard/bookings')
    onClose()
  }, [navigate, onClose])

  const handleSignupSuccess = useCallback(() => {
    navigate('/onboarding/profile')
    onClose()
  }, [navigate, onClose])

  const handleForgotPassword = useCallback(() => {
    setSocialMessage('Password reset is not connected in this frontend demo.')
    setTimeout(() => setSocialMessage(null), 4000)
  }, [])

  const handleBack = useCallback(() => {
    if (flowStep === 'otp' || flowStep === 'existing-password' || flowStep === 'create-password') {
      setFlowStep('entry')
      setEmailError(null)
      setPhoneError(null)
    }
  }, [flowStep])

  const renderEntryScreen = () => (
    <>
      <div className="w-16 h-16 rounded-full bg-canvas border border-border flex items-center justify-center shrink-0">
        <User className="w-8 h-8 text-text-muted" />
      </div>
      <h2 className="text-lg font-semibold text-ink">Welcome to Creators.app</h2>
      <p className="text-sm text-text-muted">Please sign in or sign up below.</p>

      <FormField
        label={mode === 'email' ? 'Email' : 'Mobile number'}
        required
        id={mode === 'email' ? 'auth-email' : 'auth-phone'}
        error={mode === 'email' ? emailError ?? undefined : phoneError ?? undefined}
      >
        <Input
          id={mode === 'email' ? 'auth-email' : 'auth-phone'}
          type={mode === 'email' ? 'email' : 'tel'}
          placeholder={mode === 'email' ? 'you@email.com' : '+91 00000 00000'}
          value={mode === 'email' ? email : phone}
          onChange={mode === 'email'
            ? (e) => handleEmailChange(e.target.value)
            : (e) => handlePhoneChange(e.target.value)}
          error={mode === 'email' ? !!emailError : !!phoneError}
        />
      </FormField>

      <Button
        variant="primary"
        size="md"
        className="w-full mb-6"
        disabled={mode === 'email' ? !isEmailValid : !isPhoneValid}
        onClick={handlePrimary}
      >
        {mode === 'email' ? 'Continue with Email' : 'Send Code'}
      </Button>

      {mode === 'email' && (
        <>
          <div className="relative w-full mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase text-text-muted">
              <span className="bg-surface px-2">or</span>
            </div>
          </div>

          <Button variant="outline" className="w-full mb-2" onClick={() => handleSocial('Google')}>
            Sign in with Google
          </Button>
          <Button variant="outline" className="w-full mb-6" onClick={() => handleSocial('Apple')}>
            Sign in with Apple
          </Button>

          {socialMessage && (
            <p className="text-xs text-text-muted">{socialMessage}</p>
          )}
        </>
      )}

      <div className="text-xs text-text-secondary">
        {mode === 'email' ? "Don't have an account? " : 'Already have an account? '}
        <button
          type="button"
          onClick={handleSwitch}
          className="text-ink underline underline-offset-4 hover:text-violet"
        >
          {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
        </button>
      </div>
    </>
  )

  const renderCurrentScreen = () => {
    switch (flowStep) {
      case 'entry':
        return renderEntryScreen()
      case 'otp':
        return (
          <OTPVerification
            phone={phone}
            purpose={purpose}
            onVerify={handleOtpVerify}
            onBack={handleBack}
          />
        )
      case 'existing-password':
        return (
          <ExistingAccountPassword
            email={email}
            onLogin={handleLoginSuccess}
            onBack={handleBack}
            onForgotPassword={handleForgotPassword}
          />
        )
      case 'create-password':
        return (
          <CreatePassword
            email={email}
            onCreateAccount={handleSignupSuccess}
            onBack={handleBack}
          />
        )
    }
  }

  return (
    <Dialog open={open} onClose={onClose} size="md">
      <div className="flex flex-col items-center gap-4 text-center">
        {renderCurrentScreen()}
      </div>
    </Dialog>
  )
}
