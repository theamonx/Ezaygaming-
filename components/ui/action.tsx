import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

type ActionVariant =
  | 'signal'
  | 'brand'
  | 'ink'
  | 'outline-light'
  | 'outline-dark'

type ActionSize = 'sm' | 'md' | 'lg'

const base =
  'group/action inline-flex select-none items-center justify-center gap-2 rounded-[4px] font-sans font-extrabold tracking-[-0.01em] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0'

const variants: Record<ActionVariant, string> = {
  signal:
    'bg-signal text-ink hover:-translate-y-0.5 hover:bg-paper focus-visible:ring-signal focus-visible:ring-offset-ink',
  brand:
    'bg-brand text-paper hover:-translate-y-0.5 hover:bg-ink focus-visible:ring-brand focus-visible:ring-offset-paper',
  ink: 'bg-ink text-paper hover:-translate-y-0.5 hover:bg-signal hover:text-ink focus-visible:ring-brand focus-visible:ring-offset-paper',
  'outline-light':
    'border border-paper/25 bg-transparent text-paper hover:border-paper hover:bg-paper hover:text-ink focus-visible:ring-signal focus-visible:ring-offset-ink',
  'outline-dark':
    'border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper focus-visible:ring-brand focus-visible:ring-offset-paper',
}

const sizes: Record<ActionSize, string> = {
  sm: 'h-10 gap-1.5 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-6 text-[15px]',
}

export function actionStyles({
  variant = 'signal',
  size = 'md',
  className,
}: {
  variant?: ActionVariant
  size?: ActionSize
  className?: string
} = {}) {
  return cn(base, variants[variant], sizes[size], className)
}

export function ActionButton({
  variant = 'signal',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & {
  variant?: ActionVariant
  size?: ActionSize
}) {
  return (
    <button
      type={type}
      className={actionStyles({ variant, size, className })}
      {...props}
    />
  )
}
