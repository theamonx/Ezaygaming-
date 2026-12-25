import { memo } from 'react'
import { MessageCircle, Plus } from 'lucide-react'

const FAQS = [
  {
    question: 'How fast will my credits arrive?',
    answer:
      'Most orders land in under 30 seconds. A small share need a quick manual check and finish within 15 minutes — you never have to refresh or reconnect anything.',
  },
  {
    question: 'Do I need to share my game password?',
    answer:
      'Never. We only need your public player ID, plus a server or zone where the game asks for one. Anyone requesting your password for a top-up is not us.',
  },
  {
    question: 'Where do I find my player ID?',
    answer:
      "Open your game profile, tap your name or ID and copy the number shown. Each checkout shows exactly where to look for that game, so you don't have to guess.",
  },
  {
    question: 'What if I enter the wrong ID?',
    answer:
      "Contact support before the top-up is delivered and we'll do our best to catch it. Once credits land on the wrong account they can't be reversed, so give your ID a second look.",
  },
  {
    question: 'Which payment methods can I use?',
    answer:
      "Card, UPI and popular wallets are supported at checkout. The methods shown can vary by region and are confirmed before you pay.",
  },
  {
    question: 'Can I send credits to a friend?',
    answer:
      'Yes. Just enter your friend’s player ID (and server or zone if needed) at checkout. Double-check it with them first — in-game credits are not transferable once delivered.',
  },
]

export const Faq = memo(function Faq() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-b border-paper/10 bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/55">
            <span aria-hidden="true" className="h-px w-8 bg-signal" />
            FAQ
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-[-0.035em] text-paper sm:text-5xl">
            Questions?
            <span className="block text-paper/50">We&apos;ve got answers.</span>
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-paper/65">
            Everything you need to know before your next drop. Still unsure
            about something? A human is never far away.
          </p>

          <div className="mt-8 flex items-start gap-4 border border-paper/10 bg-paper/[0.04] p-5">
            <span className="cut-corner-sm flex size-11 shrink-0 items-center justify-center bg-signal text-ink">
              <MessageCircle className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-extrabold text-paper">Still stuck?</p>
              <p className="mt-1 text-sm leading-relaxed text-paper/60">
                Our support desk is staffed around the clock, with an average
                reply time under two minutes.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-paper/10">
            {FAQS.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group border-b border-paper/10"
              >
                <summary className="flex list-none items-center justify-between gap-6 rounded-[2px] py-5 text-left text-lg font-extrabold tracking-[-0.015em] text-paper outline-none transition-colors hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-4 focus-visible:ring-offset-ink sm:text-xl [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center border border-paper/15 text-paper transition-all duration-200 group-open:rotate-45 group-open:border-signal group-open:bg-signal group-open:text-ink"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pr-8 text-[15px] leading-relaxed text-paper/65">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})
