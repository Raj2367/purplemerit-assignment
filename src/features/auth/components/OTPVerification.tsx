import { useState, useCallback, useEffect, useRef } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { ArrowLeft } from 'lucide-react'

export interface OTPVerificationProps {
  phone: string
  purpose: 'login' | 'signup'
  onVerify: () => void
  onBack: () => void
}

const MOCK_OTP = '482916'

export function OTPVerification({ phone, purpose, onVerify, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [resendCountdown, setResendCountdown] = useState(30)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const canResend = resendCountdown === 0

  useEffect(() => {
    if (resendCountdown > 0) {
      timerRef.current = setTimeout(() => {
        setResendCountdown((prev) => prev - 1)
      }, 1000)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [resendCountdown])

  useEffect(() => {
    inputRefs.current = Array.from({ length: 6 }, () => null)
  }, [])

  const paddedOtp = (value: string) => {
    const arr = Array(6).fill('')
    for (let i = 0; i < value.length && i < 6; i++) {
      arr[i] = value[i]
    }
    return arr.join('')
  }

  const handleOtpChange = useCallback(
    (index: number, value: string) => {
      const digits = value.replace(/\D/g, '').slice(0, 1)
      const arr = paddedOtp(otp).split('')
      arr[index] = digits
      setOtp(arr.join(''))
      setError(null)

      if (digits && index < 5) {
        inputRefs.current[index + 1]?.focus()
      }
    },
    [otp]
  )

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    },
    [otp]
  )

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const nextOtp = paddedOtp(pasted)
    setOtp(nextOtp)
    setError(null)
    inputRefs.current[Math.min(pasted.length - 1, 5)]?.focus()
  }, [])

  const handleVerify = useCallback(() => {
    if (otp.length !== 6) return
    if (otp === MOCK_OTP) {
      onVerify()
    } else {
      setError("That code didn't match. Try again.")
      setOtp('')
      inputRefs.current[0]?.focus()
    }
  }, [otp, onVerify])

  const handleResend = useCallback(() => {
    if (canResend) {
      setResendCountdown(30)
      setOtp('')
      setError(null)
      inputRefs.current[0]?.focus()
    }
  }, [canResend])

  const maskedPhone = phone.replace(/(\d{3})(\d{5})/, '$1 $2')

  const isComplete = otp.length === 6

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-text-secondary hover:text-ink"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <h2 className="text-lg font-semibold text-ink">Verify your number</h2>
      <p className="text-sm text-text-muted">
        Enter the 6-digit code sent to <span className="font-medium text-ink">{maskedPhone}</span>
      </p>

      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Input
            key={i}
            id={`otp-${i}`}
            ref={(el) => { inputRefs.current[i] = el }}
            type="text"
            maxLength={1}
            inputMode="numeric"
            autoComplete="one-time-code"
            className="w-8 h-10 text-center font-mono text-lg"
            value={otp[i] || ''}
            error={!!error}
            onChange={(e) => handleOtpChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            autoFocus={i === 0}
          />
        ))}
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
        <span>Didn't receive the code?</span>
        <button
          type="button"
          disabled={!canResend}
          onClick={handleResend}
          className={`font-medium transition-colors ${
            canResend ? 'text-ink hover:text-violet' : 'text-text-muted cursor-not-allowed opacity-50'
          }`}
        >
          Resend code{canResend ? '' : ` (${resendCountdown}s)`}
        </button>
      </div>

      <Button
        variant="primary"
        size="md"
        className="w-full"
        disabled={!isComplete}
        onClick={handleVerify}
      >
        {purpose === 'login' ? 'Verify & Sign In' : 'Verify & Create Account'}
      </Button>
    </div>
  )
}
