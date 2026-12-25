'use client'

import { createPortal } from 'react-dom'
import { ArrowRight, Check, ReceiptText, X } from 'lucide-react'

import { ActionButton } from '@/components/ui/action'
import { useModal } from '@/hooks/use-modal'
import { formatPrice, type Order } from '@/lib/games'

export function OrderHistoryDialog({
  open,
  orders,
  onClose,
  onBrowseGames,
}: {
  open: boolean
  orders: Order[]
  onClose: () => void
  onBrowseGames: () => void
}) {
  const dialogRef = useModal<HTMLDivElement>(open, onClose)

  if (!open) return null

  const hasOrders = orders.length > 0

  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
      />

      <div className="pointer-events-none relative flex h-dvh items-start justify-center sm:h-full sm:items-center sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="orders-title"
          tabIndex={-1}
          data-autofocus
          className="cut-corner pointer-events-auto relative max-h-dvh w-full max-w-lg overflow-y-auto overscroll-contain bg-paper p-6 text-ink outline-none [color-scheme:light] sm:max-h-[88vh] sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-[4px] border border-ink/15 text-ink transition-colors outline-none hover:bg-ink hover:text-paper focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
            Your locker
          </p>
          <h2
            id="orders-title"
            className="mt-2 pr-12 font-display text-3xl uppercase leading-[0.95] tracking-[-0.03em] sm:text-4xl"
          >
            Orders
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            {hasOrders
              ? `${orders.length} demo ${orders.length === 1 ? 'order' : 'orders'} in this session, newest first.`
              : 'Completed demo top-ups will show up here.'}
          </p>

          {hasOrders ? (
            <>
              <ul className="mt-6 space-y-3">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="cut-corner-sm bg-ink p-4 text-paper sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                          {order.id}
                        </p>
                        <p className="mt-1.5 font-display text-xl uppercase leading-none tracking-[-0.025em]">
                          {order.gameName}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 bg-signal px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        Delivered
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-4 border-t border-paper/10 pt-4">
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold">{order.packLabel}</p>
                        <p className="mt-1 text-sm text-paper/55">
                          {order.createdAt} · {order.method}
                        </p>
                      </div>
                      <p className="shrink-0 font-display text-2xl leading-none tracking-[-0.02em] text-signal">
                        {formatPrice(order.total)}
                      </p>
                    </div>

                    <dl className="mt-3 space-y-2 border-t border-paper/10 pt-3 text-sm">
                      {order.player.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <dt className="shrink-0 text-paper/45">{item.label}</dt>
                          <dd className="min-w-0 truncate text-right font-semibold text-paper/75">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="shrink-0 text-paper/45">Receipt</dt>
                        <dd className="min-w-0 truncate text-right font-semibold text-paper/75">
                          {order.email}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm leading-relaxed text-ink/55">
                Demo orders only — no payment was taken and no credits were
                sent. This list stays in the current browser session.
              </p>

              <ActionButton
                variant="outline-dark"
                size="md"
                className="mt-5 w-full"
                onClick={onBrowseGames}
              >
                Top up another game
                <ArrowRight aria-hidden="true" />
              </ActionButton>
            </>
          ) : (
            <div className="mt-7 border border-dashed border-ink/20 p-6">
              <span className="cut-corner-sm flex size-12 items-center justify-center bg-ink text-signal">
                <ReceiptText className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-2xl uppercase leading-none tracking-[-0.025em]">
                No top-ups yet.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                Finish a demo checkout and your receipt lands here. Orders stay
                in this browser tab only.
              </p>
              <ActionButton
                variant="brand"
                size="md"
                className="mt-5"
                onClick={onBrowseGames}
              >
                Browse games
                <ArrowRight aria-hidden="true" />
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
