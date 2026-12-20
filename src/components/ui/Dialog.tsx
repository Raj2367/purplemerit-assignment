import { useEffect, useRef } from 'react'

export type DialogSize = 'sm' | 'md' | 'lg'

export interface DialogProps {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  size?: DialogSize
  footer?: React.ReactNode
  children: React.ReactNode
}

const sizeStyles: Record<DialogSize, string> = {
  sm: 'max-w-[min(420px,calc(100vw-32px))]',
  md: 'max-w-[min(560px,calc(100vw-32px))]',
  lg: 'max-w-[min(720px,calc(100vw-32px))]',
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  size = 'md',
  footer,
  children,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      dialog.showModal()
    } else {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={[
        'fixed z-50 m-auto',
        'border border-border/30 bg-surface rounded-[22px] shadow-lg p-6',
        'w-auto max-h-[90vh]',
        sizeStyles[size],
        'outline-none',
      ].filter(Boolean).join(' ')}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.preventDefault()
          onClose()
        }
      }}
    >
      <div className="flex flex-col gap-3 w-full max-h-[80vh] overflow-y-auto">
        {title && (
          <h2 className="text-lg font-semibold text-ink">{title}</h2>
        )}
        {description && (
          <p className="text-sm text-text-muted">{description}</p>
        )}
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="mt-4 flex justify-end gap-2">{footer}</div>}
      </div>
      <button
        type="button"
        className="absolute right-6 top-6 z-20 p-1 text-text-muted hover:text-ink"
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
        aria-label="Close dialog"
      >
        <svg
          className="w-5 h-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </dialog>
  )
}
