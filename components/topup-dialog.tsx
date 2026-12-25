'use client'

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  CreditCard,
  Info,
  Loader2,
  LockKeyhole,
  Mail,
  Smartphone,
  Wallet,
  X,
  Zap,
} from 'lucide-react'

import { ActionButton } from '@/components/ui/action'
import { useModal } from '@/hooks/use-modal'
import {
  formatPack,
  formatPrice,
  maskPlayerValue,
  type Game,
  type Order,
  type Pack,
  type PlayerField,
} from '@/lib/games'
import { cn } from '@/lib/utils'

type Step = 1 | 2 | 3 | 4

const PROGRESS_STEPS: Array<{ id: 1 | 2 | 3; label: string }> = [
  { id: 1, label: 'Player' },
  { id: 2, label: 'Credits' },
  { id: 3, label: 'Checkout' },
]

const PAYMENT_METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
] as const

type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const inputBase =
  'h-12 w-full rounded-[4px] border bg-ink/[0.035] px-3.5 text-[15px] font-semibold text-ink outline-none transition-colors placeholder:font-medium placeholder:text-ink/45 focus:bg-paper focus:ring-2'

export function TopupDialog({
  game,
  onClose,
  onComplete,
  onBrowseGames,
}: {
  game: Game | null
  onClose: () => void
  onComplete: (order: Order) => void
  onBrowseGames: () => void
}) {
  const open = game !== null
  const [step, setStep] = useState<Step>(1)
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({})
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [method, setMethod] = useState<PaymentMethodId>('card')
  const [processing, setProcessing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)

  const headingRef = useRef<HTMLHeadingElement>(null)
  const timerRef = useRef<number | null>(null)

  const dialogRef = useModal<HTMLDivElement>(open, onClose, () => !processing)

  useEffect(() => {
    if (!game) return

    setStep(1)
    setFieldValues({})
    setFieldErrors({})
    setSelectedPackId(null)
    setEmail('')
    setEmailError('')
    setMethod('card')
    setProcessing(false)
    setOrder(null)
  }, [game])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open || !game) return

    const frame = window.requestAnimationFrame(() => {
      if (dialogRef.current) dialogRef.current.scrollTop = 0

      if (step === 1) {
        document
          .getElementById(`topup-field-${game.fields[0].id}`)
          ?.focus({ preventScroll: true })
      } else {
        headingRef.current?.focus({ preventScroll: true })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [game, open, step])

  if (!game) return null

  const selectedPack: Pack | null =
    game.packs.find((pack) => pack.id === selectedPackId) ?? null
  const total = selectedPack?.price ?? 0
  const firstField = game.fields[0]

  function handleBackdropClick() {
    if (!processing) onClose()
  }

  function updateField(field: PlayerField, rawValue: string) {
    const value =
      field.inputMode === 'numeric'
        ? rawValue.replace(/\D/g, '').slice(0, field.maxLength ?? 14)
        : rawValue

    setFieldValues((previous) => ({ ...previous, [field.id]: value }))

    if (fieldErrors[field.id]) {
      setFieldErrors((previous) => {
        const next = { ...previous }
        delete next[field.id]
        return next
      })
    }
  }

  function handlePlayerSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!game) return

    const errors: Record<string, string> = {}

    for (const field of game.fields) {
      const value = (fieldValues[field.id] ?? '').trim()

      if (!value) {
        errors[field.id] =
          field.type === 'select'
            ? `Choose your ${field.label.toLowerCase()}.`
            : `Enter your ${field.label}.`
        continue
      }

      if (field.pattern && !field.pattern.test(value)) {
        errors[field.id] =
          field.patternMessage ?? `Check your ${field.label} and try again.`
      }
    }

    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      const firstInvalid = game.fields.find((field) => errors[field.id])
      if (firstInvalid) {
        document
          .getElementById(`topup-field-${firstInvalid.id}`)
          ?.focus({ preventScroll: true })
      }
      return
    }

    setStep(2)
  }

  function handlePackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (selectedPack) setStep(3)
  }

  function handlePaymentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!game || !selectedPack || processing) return

    const cleanEmail = email.trim()
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setEmailError('Enter a valid email so we can send your receipt.')
      document.getElementById('topup-email')?.focus()
      return
    }

    setEmailError('')
    setProcessing(true)

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null

      const newOrder: Order = {
        id: `UL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        gameId: game.id,
        gameName: game.name,
        packLabel: formatPack(selectedPack.amount, game.currency),
        total: selectedPack.price,
        player: game.fields.map((field) => ({
          label: field.label,
          value: (fieldValues[field.id] ?? '').trim(),
        })),
        email: cleanEmail,
        method:
          PAYMENT_METHODS.find((item) => item.id === method)?.label ?? 'Card',
        createdAt: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        }),
      }

      setOrder(newOrder)
      onComplete(newOrder)
      setProcessing(false)
      setStep(4)
    }, 1400)
  }

  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div
        aria-hidden="true"
        onClick={handleBackdropClick}
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
      />

      <div className="pointer-events-none relative flex h-dvh items-start justify-center sm:h-full sm:items-center sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="topup-title"
          tabIndex={-1}
          data-autofocus
          className="cut-corner dialog-fullscreen pointer-events-auto relative h-full w-full max-w-5xl overflow-y-auto overscroll-contain bg-paper text-ink outline-none [color-scheme:light] sm:h-auto sm:max-h-[92vh]"
        >
          <button
            type="button"
            onClick={handleBackdropClick}
            disabled={processing}
            aria-label="Close top-up"
            className="absolute right-3 top-3 z-30 inline-flex size-11 items-center justify-center rounded-[4px] border border-paper/15 bg-ink/85 text-paper backdrop-blur-sm transition-colors outline-none hover:bg-paper hover:text-ink focus-visible:ring-2 focus-visible:ring-signal disabled:cursor-not-allowed disabled:opacity-40 lg:right-4 lg:top-4"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          <div className="grid lg:grid-cols-[minmax(0,1.42fr)_minmax(0,0.9fr)]">
            <div className="bg-paper p-5 pb-8 sm:p-8 lg:p-10">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
                Top up / {game.name}
              </p>
              <p className="sr-only" role="status" aria-live="polite">
                {processing ? 'Processing your demo order.' : ''}
              </p>

              <ol
                aria-label="Top-up progress"
                className="mb-7 mt-5 grid grid-cols-3 gap-2"
              >
                {PROGRESS_STEPS.map(({ id, label }) => {
                  const active = step === id
                  const done = step > id

                  return (
                    <li
                      key={id}
                      aria-current={active ? 'step' : undefined}
                    >
                      <div
                        className={cn(
                          'h-1 w-full transition-colors duration-300',
                          active
                            ? 'bg-brand'
                            : done
                              ? 'bg-ink/70'
                              : 'bg-ink/10',
                        )}
                      />
                      <p
                        className={cn(
                          'mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]',
                          active
                            ? 'text-ink'
                            : done
                              ? 'text-ink/75'
                              : 'text-ink/55',
                        )}
                      >
                        0{id} {label}
                      </p>
                    </li>
                  )
                })}
              </ol>

              {step === 1 && (
                <form
                  key="step-player"
                  noValidate
                  onSubmit={handlePlayerSubmit}
                  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300"
                >
                  <h2
                    ref={headingRef}
                    id="topup-title"
                    tabIndex={-1}
                    className="font-display text-3xl uppercase leading-[0.95] tracking-[-0.03em] outline-none sm:text-4xl"
                  >
                    Where should we send your {game.currency}?
                  </h2>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/65">
                    Enter your {firstField.label} below. No password and no
                    game login — just the public details we need for delivery.
                  </p>

                  <div className="mt-7 space-y-5">
                    {game.fields.map((field) => {
                      const inputId = `topup-field-${field.id}`
                      const helpId = `${inputId}-help`
                      const errorId = `${inputId}-error`
                      const error = fieldErrors[field.id]
                      const value = fieldValues[field.id] ?? ''

                      return (
                        <div key={field.id}>
                          <label
                            htmlFor={inputId}
                            className="mb-2 block text-sm font-extrabold text-ink"
                          >
                            {field.label}
                          </label>

                          {field.type === 'select' ? (
                            <div className="relative">
                              <select
                                id={inputId}
                                value={value}
                                onChange={(event) =>
                                  updateField(field, event.target.value)
                                }
                                aria-required="true"
                                aria-invalid={error ? true : undefined}
                                aria-describedby={`${helpId}${error ? ` ${errorId}` : ''}`}
                                className={cn(
                                  inputBase,
                                  'appearance-none pr-10',
                                  error
                                    ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
                                    : 'border-ink/20 focus:border-brand focus:ring-brand/25',
                                )}
                              >
                                <option value="" disabled>
                                  {field.placeholder}
                                </option>
                                {field.options?.map((option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown
                                aria-hidden="true"
                                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/50"
                              />
                            </div>
                          ) : (
                            <input
                              id={inputId}
                              type="text"
                              value={value}
                              onChange={(event) =>
                                updateField(field, event.target.value)
                              }
                              placeholder={field.placeholder}
                              inputMode={field.inputMode}
                              maxLength={field.maxLength}
                              autoComplete="off"
                              autoCorrect="off"
                              autoCapitalize="off"
                              spellCheck={false}
                              aria-required="true"
                              aria-invalid={error ? true : undefined}
                              aria-describedby={`${helpId}${error ? ` ${errorId}` : ''}`}
                              className={cn(
                                inputBase,
                                error
                                  ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
                                  : 'border-ink/20 focus:border-brand focus:ring-brand/25',
                              )}
                            />
                          )}

                          {error && (
                            <p
                              id={errorId}
                              role="alert"
                              className="mt-2 flex items-start gap-1.5 text-sm font-bold leading-snug text-destructive"
                            >
                              <Info
                                className="mt-0.5 size-4 shrink-0"
                                aria-hidden="true"
                              />
                              {error}
                            </p>
                          )}

                          <p
                            id={helpId}
                            className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-ink/60"
                          >
                            <Info
                              className="mt-0.5 size-4 shrink-0"
                              aria-hidden="true"
                            />
                            {field.help}
                          </p>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-6 flex items-start gap-3 border-l-2 border-brand bg-brand/[0.07] p-3.5 text-sm leading-relaxed text-ink/75">
                    <Info
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <p>
                      Double-check your details. Top-ups can&apos;t be reversed
                      once they land in an account.
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <ActionButton
                      type="submit"
                      variant="brand"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      Continue to credits
                      <ArrowRight aria-hidden="true" />
                    </ActionButton>
                    <p className="text-sm font-semibold text-ink/55 sm:ml-auto">
                      Takes about 30 seconds
                    </p>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form
                  key="step-credits"
                  onSubmit={handlePackSubmit}
                  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300"
                >
                  <h2
                    ref={headingRef}
                    id="topup-title"
                    tabIndex={-1}
                    className="font-display text-3xl uppercase leading-[0.95] tracking-[-0.03em] outline-none sm:text-4xl"
                  >
                    Pick your credit pack.
                  </h2>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/65">
                    Every pack lands instantly. Need more? Place a second
                    top-up — the credits stack in your account.
                  </p>

                  <div
                    role="group"
                    aria-label="Available credit packs"
                    className="mt-6 grid grid-cols-2 gap-3"
                  >
                    {game.packs.map((pack) => {
                      const selected = selectedPackId === pack.id

                      return (
                        <button
                          key={pack.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setSelectedPackId(pack.id)}
                          className={cn(
                            'cut-corner-sm flex min-h-[132px] flex-col justify-between p-4 text-left outline-none transition-all duration-200 focus-visible:ring-2',
                            selected
                              ? 'bg-ink text-paper ring-2 ring-inset ring-brand focus-visible:ring-signal'
                              : 'bg-ink/[0.04] text-ink ring-1 ring-inset ring-ink/10 hover:bg-ink/[0.075] hover:ring-ink/25 focus-visible:ring-brand',
                          )}
                        >
                          <span className="flex items-start justify-between gap-2">
                            {pack.tag ? (
                              <span
                                className={cn(
                                  'inline-block px-2 py-1 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.12em]',
                                  selected
                                    ? 'bg-signal text-ink'
                                    : pack.tag === 'Popular'
                                      ? 'bg-brand text-paper'
                                      : 'bg-ink text-paper',
                                )}
                              >
                                {pack.tag}
                              </span>
                            ) : (
                              <span aria-hidden="true" className="h-[21px]" />
                            )}

                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                                selected
                                  ? 'border-signal bg-signal text-ink'
                                  : 'border-ink/25 text-transparent',
                              )}
                            >
                              <Check className="size-3" strokeWidth={3.5} />
                            </span>
                          </span>

                          <span className="mt-4 block">
                            <span
                              className={cn(
                                'block font-display text-[28px] leading-none tracking-[-0.03em]',
                                selected ? 'text-paper' : 'text-ink',
                              )}
                            >
                              {pack.amount.toLocaleString('en-US')}
                            </span>
                            <span
                              className={cn(
                                'mt-1.5 block text-[10px] font-extrabold uppercase tracking-[0.13em]',
                                selected ? 'text-signal' : 'text-ink/65',
                              )}
                            >
                              {game.currency}
                            </span>
                          </span>

                          <span
                            className={cn(
                              'mt-4 block text-sm font-extrabold',
                              selected ? 'text-paper' : 'text-ink',
                            )}
                          >
                            {formatPrice(pack.price)}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                    <ActionButton
                      type="button"
                      variant="outline-dark"
                      size="lg"
                      onClick={() => setStep(1)}
                    >
                      <ChevronLeft aria-hidden="true" />
                      Back
                    </ActionButton>
                    <ActionButton
                      type="submit"
                      variant="brand"
                      size="lg"
                      disabled={!selectedPack}
                      className="sm:ml-auto"
                    >
                      Continue to checkout
                      <ArrowRight aria-hidden="true" />
                    </ActionButton>
                  </div>
                </form>
              )}

              {step === 3 && (
                <form
                  key="step-checkout"
                  noValidate
                  onSubmit={handlePaymentSubmit}
                  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300"
                >
                  <h2
                    ref={headingRef}
                    id="topup-title"
                    tabIndex={-1}
                    className="font-display text-3xl uppercase leading-[0.95] tracking-[-0.03em] outline-none sm:text-4xl"
                  >
                    Last step. Lock it in.
                  </h2>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/65">
                    Drop an email for your receipt and choose how you&apos;d
                    like to pay.
                  </p>

                  <div className="mt-7">
                    <label
                      htmlFor="topup-email"
                      className="mb-2 block text-sm font-extrabold text-ink"
                    >
                      Email for your receipt
                    </label>
                    <div className="relative">
                      <Mail
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/40"
                      />
                      <input
                        id="topup-email"
                        type="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value)
                          if (emailError) setEmailError('')
                        }}
                        disabled={processing}
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={emailError ? true : undefined}
                        aria-describedby={`topup-email-help${emailError ? ' topup-email-error' : ''}`}
                        className={cn(
                          inputBase,
                          'pl-10 disabled:opacity-60',
                          emailError
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
                            : 'border-ink/20 focus:border-brand focus:ring-brand/25',
                        )}
                      />
                    </div>
                    {emailError && (
                      <p
                        id="topup-email-error"
                        role="alert"
                        className="mt-2 flex items-start gap-1.5 text-sm font-bold leading-snug text-destructive"
                      >
                        <Info
                          className="mt-0.5 size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {emailError}
                      </p>
                    )}
                    <p
                      id="topup-email-help"
                      className="mt-2 text-sm leading-snug text-ink/60"
                    >
                      Your order number and receipt land here.
                    </p>
                  </div>

                  <fieldset className="mt-6" disabled={processing}>
                    <legend className="text-sm font-extrabold text-ink">
                      Payment method
                    </legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
                        const selected = method === id

                        return (
                          <label
                            key={id}
                            className={cn(
                              'relative flex cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-3 text-sm font-bold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-paper',
                              selected
                                ? 'border-brand bg-brand text-paper'
                                : 'border-ink/15 bg-ink/[0.03] text-ink hover:border-ink/35',
                            )}
                          >
                            <input
                              type="radio"
                              name="payment-method"
                              value={id}
                              checked={selected}
                              onChange={() => setMethod(id)}
                              className="sr-only"
                            />
                            <Icon className="size-4 shrink-0" aria-hidden="true" />
                            <span>{label}</span>
                            {selected && (
                              <Check
                                className="ml-auto size-4 shrink-0"
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                            )}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  <div
                    role="note"
                    className="mt-6 flex items-start gap-3 border border-signal bg-signal/25 p-3.5 text-sm leading-relaxed text-ink"
                  >
                    <Info
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <p>
                      <strong className="font-extrabold">Demo checkout.</strong>{' '}
                      No payment is taken and no real credits are delivered.
                      This storefront is a frontend showcase.
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                    <ActionButton
                      type="button"
                      variant="outline-dark"
                      size="lg"
                      disabled={processing}
                      onClick={() => setStep(2)}
                    >
                      <ChevronLeft aria-hidden="true" />
                      Back
                    </ActionButton>
                    <ActionButton
                      type="submit"
                      variant="brand"
                      size="lg"
                      disabled={processing}
                      aria-busy={processing}
                      className="sm:ml-auto"
                    >
                      {processing ? (
                        <>
                          <Loader2 className="animate-spin" aria-hidden="true" />
                          Processing…
                        </>
                      ) : (
                        <>
                          <LockKeyhole aria-hidden="true" />
                          Pay {formatPrice(total)}
                        </>
                      )}
                    </ActionButton>
                  </div>
                </form>
              )}

              {step === 4 && (
                <div
                  key="step-success"
                  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300"
                >
                  <span className="cut-corner-sm flex size-20 items-center justify-center bg-signal text-ink">
                    <Check className="size-10" strokeWidth={3} aria-hidden="true" />
                  </span>

                  <p className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                    Order {order?.id ?? ''} confirmed
                  </p>
                  <h2
                    ref={headingRef}
                    id="topup-title"
                    tabIndex={-1}
                    className="mt-2 font-display text-4xl uppercase leading-[0.95] tracking-[-0.03em] outline-none sm:text-5xl"
                  >
                    You&apos;re loaded.
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
                    {selectedPack && order ? (
                      <>
                        {formatPack(selectedPack.amount, game.currency)} is
                        heading to your {firstField.label}{' '}
                        <strong className="font-extrabold text-ink">
                          {maskPlayerValue((fieldValues[firstField.id] ?? '').trim())}
                        </strong>
                        . In a live store, it would land in seconds.
                      </>
                    ) : (
                      'Your demo order is confirmed.'
                    )}
                  </p>

                  <div className="mt-6 border-l-2 border-brand bg-brand/[0.07] p-4 text-sm leading-relaxed text-ink/75">
                    This was a demo order — no payment was taken and no credits
                    were sent. You can find it under Orders in the header.
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <ActionButton
                      type="button"
                      variant="brand"
                      size="lg"
                      onClick={onBrowseGames}
                    >
                      Top up another game
                      <ArrowRight aria-hidden="true" />
                    </ActionButton>
                    <ActionButton
                      type="button"
                      variant="outline-dark"
                      size="lg"
                      onClick={onClose}
                    >
                      Done
                    </ActionButton>
                  </div>
                </div>
              )}
            </div>

            <aside className="order-first flex flex-col bg-ink p-5 text-paper lg:order-last lg:p-7">
              <div className="lg:hidden">
                <div className="flex items-start justify-between gap-4 pr-12">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/45">
                      Your order
                    </p>
                    <p className="mt-1.5 font-display text-xl uppercase leading-none tracking-[-0.025em]">
                      {game.name}
                    </p>
                  </div>
                  {selectedPack && (
                    <p className="shrink-0 font-display text-2xl leading-none tracking-[-0.03em] text-signal">
                      {formatPrice(selectedPack.price)}
                    </p>
                  )}
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-paper/10 pt-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper/50">
                    {selectedPack
                      ? formatPack(selectedPack.amount, game.currency)
                      : 'Select a pack to continue'}
                  </p>
                  {step === 4 ? (
                    <span className="inline-flex shrink-0 items-center gap-1.5 bg-signal px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      Delivered
                    </span>
                  ) : (
                    <p className="flex shrink-0 items-center gap-1.5 text-[11px] font-bold text-paper/60">
                      <LockKeyhole
                        className="size-3.5 text-signal"
                        aria-hidden="true"
                      />
                      Secure
                    </p>
                  )}
                </div>
              </div>

              <div className="hidden lg:block">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/45">
                  Your order
                </p>

                <div className="relative mt-3 aspect-[4/3] overflow-hidden border border-paper/10">
                  <Image
                    src={game.image}
                    alt=""
                    fill
                    sizes="340px"
                    className="object-cover"
                    style={{ objectPosition: game.imagePosition }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-signal">
                        {game.category}
                      </p>
                      <p className="mt-1 font-display text-2xl uppercase leading-none tracking-[-0.03em]">
                        {game.name}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 bg-ink/80 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-paper/75 backdrop-blur-sm">
                      <Zap
                        className="size-3 text-signal"
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                      Instant
                    </span>
                  </div>
                </div>

                <dl className="mt-5 border-t border-paper/10 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-paper/10 py-3">
                    <dt className="shrink-0 text-paper/45">Pack</dt>
                    <dd className="text-right font-bold">
                      {selectedPack
                        ? formatPack(selectedPack.amount, game.currency)
                        : 'Not selected'}
                    </dd>
                  </div>
                  {game.fields.map((field) => (
                    <div
                      key={field.id}
                      className="flex items-start justify-between gap-4 border-b border-paper/10 py-3"
                    >
                      <dt className="shrink-0 text-paper/45">{field.label}</dt>
                      <dd className="min-w-0 truncate text-right font-bold">
                        {fieldValues[field.id]?.trim() || '—'}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4 border-b border-paper/10 py-3">
                    <dt className="text-paper/45">Delivery</dt>
                    <dd className="font-bold text-signal">Instant</dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                      Total today
                    </p>
                    <p className="mt-1 font-display text-4xl leading-none tracking-[-0.03em] text-signal">
                      {selectedPack ? formatPrice(selectedPack.price) : '$0.00'}
                    </p>
                  </div>
                  {step === 4 && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 bg-signal px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      Delivered
                    </span>
                  )}
                </div>

                {step === 4 && order && (
                  <p className="mt-4 truncate font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper/40">
                    Order {order.id}
                  </p>
                )}

                <div className="mt-6 space-y-2.5 border-t border-paper/10 pt-4 text-xs text-paper/50">
                  <p className="flex items-center gap-2">
                    <LockKeyhole
                      className="size-3.5 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    Encrypted checkout
                  </p>
                  <p className="flex items-center gap-2">
                    <Zap
                      className="size-3.5 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    Credits land in seconds
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
