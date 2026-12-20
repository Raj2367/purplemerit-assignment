import type { DetailedHTMLProps, HTMLAttributes } from 'react'

export interface FormFieldProps
  extends Omit<DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>, 'ref'> {
  label?: string
  required?: boolean
  helperText?: string
  error?: string
  id?: string
}

export function FormField({
  label,
  required,
  helperText,
  error,
  id,
  className,
  children,
  ...props
}: FormFieldProps) {
  const fieldId = id

  return (
    <div className={['space-y-1', className].filter(Boolean).join(' ')} {...props}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
          {required && (
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="flex flex-col gap-1">{children}</div>
      {error && (
        <p className="text-sm text-danger">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-sm text-text-muted">{helperText}</p>
      )}
    </div>
  )
}
