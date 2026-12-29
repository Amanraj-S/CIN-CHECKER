import type { ComponentPropsWithoutRef } from 'react'
import { LoaderCircle } from 'lucide-react'

type ButtonProps = ComponentPropsWithoutRef<'button'> & { busy?: boolean }

export function Button({
  busy = false,
  disabled,
  type = 'button',
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || busy}
      aria-busy={busy}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-surface enabled:cursor-pointer enabled:hover:bg-primary-hover enabled:active:bg-ink disabled:cursor-not-allowed disabled:bg-ink/75 ${className}`}
    >
      {busy && (
        <LoaderCircle
          aria-hidden="true"
          size={18}
          className="motion-safe:animate-spin"
        />
      )}
      {children}
    </button>
  )
}
