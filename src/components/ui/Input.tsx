import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'

export type InputType = 'text' | 'email' | 'password' | 'tel' | 'number'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  type?: InputType
  error?: boolean
  leading?: React.ReactNode
  trailing?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error = false, leading, trailing, ...props }, ref) => {
    return (
      <div className="relative flex w-full items-center gap-2">
        {leading && (
          <span className="shrink-0 text-text-secondary">{leading}</span>
        )}
        <input
          ref={ref}
          type={type}
          className={[
            'flex-1 min-w-0 bg-surface border rounded-md px-3 py-1.5 text-text-primary',
            'placeholder:text-text-muted',
            'focus:outline-none focus:ring-1 focus:ring-ink',
            'disabled:bg-muted-surface disabled:cursor-not-allowed disabled:text-text-muted',
            error
              ? 'border-danger focus:ring-danger'
              : 'border-border',
            className,
          ].filter(Boolean).join(' ')}
          {...props}
        />
        {trailing && (
          <span className="shrink-0 text-text-secondary">{trailing}</span>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
