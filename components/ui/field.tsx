import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

const CONTROL =
  'block w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-[15px] text-ink transition-colors placeholder:text-ink-muted hover:border-ink/50 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15 aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-red-600/15'

type FieldProps = {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  children: ReactNode
}

export const Field = ({ id, label, required, hint, error, className, children }: FieldProps) => (
  <div className={cn('flex flex-col gap-1.5', className)}>
    <label htmlFor={id} className="text-sm font-semibold">
      {label}
      {required && <span aria-hidden="true"> *</span>}
    </label>
    {children}
    {hint && !error && (
      <p id={`${id}-hint`} className="text-xs text-ink-muted">
        {hint}
      </p>
    )}
    {error && (
      <p id={`${id}-error`} role="alert" className="text-xs font-semibold text-red-700">
        {error}
      </p>
    )}
  </div>
)

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<'input'>>(({ className, ...rest }, ref) => (
  <input ref={ref} className={cn(CONTROL, className)} {...rest} />
))
Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<'textarea'>>(({ className, ...rest }, ref) => (
  <textarea ref={ref} className={cn(CONTROL, 'min-h-[7.5rem] resize-y', className)} {...rest} />
))
Textarea.displayName = 'Textarea'

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<'select'>>(({ className, children, ...rest }, ref) => (
  <div className="relative">
    <select ref={ref} className={cn(CONTROL, 'appearance-none pr-11', className)} {...rest}>
      {children}
    </select>
    <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft" />
  </div>
))
Select.displayName = 'Select'

export const Checkbox = ({ id, label, className, ...rest }: { id: string; label: ReactNode } & ComponentPropsWithoutRef<'input'>) => (
  <label htmlFor={id} className={cn('flex cursor-pointer items-start gap-3 text-sm leading-snug text-ink-soft', className)}>
    <input
      id={id}
      type="checkbox"
      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-ink/30 accent-primary"
      {...rest}
    />
    <span>{label}</span>
  </label>
)
