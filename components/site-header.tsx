'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, ReceiptText, X } from 'lucide-react'

import { BrandMark } from '@/components/brand-mark'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#games', label: 'Games' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#why-us', label: 'Why UPLINK' },
  { href: '#faq', label: 'FAQ' },
]

export function SiteHeader({
  orderCount,
  onOpenOrders,
}: {
  orderCount: number
  onOpenOrders: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-4 px-5 lg:px-8">
        <a
          href="#top"
          aria-label="UPLINK home"
          className="rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-[2px] text-sm font-semibold text-paper/70 transition-colors outline-none hover:text-paper focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenOrders()
            }}
            aria-label={
              orderCount > 0 ? `Open orders, ${orderCount} placed` : 'Open orders'
            }
            className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-paper/15 px-3 text-sm font-bold text-paper transition-colors outline-none hover:border-paper/40 hover:bg-paper/10 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <ReceiptText className="size-[18px]" aria-hidden="true" />
            <span className="hidden lg:inline">Orders</span>
            {orderCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-signal px-1.5 text-[11px] font-extrabold leading-none text-ink">
                {orderCount}
              </span>
            )}
          </button>

          <a
            href="#games"
            className={actionStyles({ variant: 'signal', size: 'md', className: 'hidden sm:inline-flex' })}
            onClick={() => setMobileOpen(false)}
          >
            Top up
            <ArrowUpRight aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center rounded-[4px] border border-paper/15 text-paper transition-colors outline-none hover:bg-paper/10 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-paper/10 bg-ink px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="divide-y divide-paper/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-xl uppercase tracking-[-0.02em] text-paper outline-none transition-colors hover:text-signal focus-visible:text-signal"
                >
                  {link.label}
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#games"
            onClick={() => setMobileOpen(false)}
            className={cn(actionStyles({ variant: 'signal', size: 'md' }), 'mt-4 w-full')}
          >
            Top up now
            <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  )
}
