import { Gamepad } from 'lucide-react'

import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>

      <Gamepad className="size-10 text-signal" />

      <span className="font-display text-[22px] leading-none tracking-[-0.04em] text-paper">
        EZAYGAMING
        <span className="text-signal">.</span>
      </span>
    </span>
  )
}
