'use client'

import { useCallback, useState } from 'react'

import { Faq } from '@/components/faq'
import { GameCatalog } from '@/components/game-catalog'
import { GameTicker } from '@/components/game-ticker'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { OrderHistoryDialog } from '@/components/order-history-dialog'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TopupDialog } from '@/components/topup-dialog'
import { WhyUplink } from '@/components/why-uplink'
import { GAMES, type Order } from '@/lib/games'

export function Storefront() {
  const [activeGameId, setActiveGameId] = useState<string | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)

  const activeGame = GAMES.find((game) => game.id === activeGameId) ?? null

  const handleComplete = useCallback((order: Order) => {
    setOrders((previous) => [order, ...previous])
  }, [])

  const handleBrowseGames = useCallback(() => {
    setActiveGameId(null)
    setHistoryOpen(false)

    window.requestAnimationFrame(() => {
      const section = document.getElementById('games')
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      section?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  }, [])

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <SiteHeader
        orderCount={orders.length}
        onOpenOrders={() => setHistoryOpen(true)}
      />

      <main>
        <Hero onSelectGame={setActiveGameId} />
        <GameTicker />
        <GameCatalog onSelectGame={setActiveGameId} />
        <HowItWorks />
        <WhyUplink />
        <Faq />
      </main>

      <SiteFooter />

      <TopupDialog
        game={activeGame}
        onClose={() => setActiveGameId(null)}
        onComplete={handleComplete}
        onBrowseGames={handleBrowseGames}
      />

      <OrderHistoryDialog
        open={historyOpen}
        orders={orders}
        onClose={() => setHistoryOpen(false)}
        onBrowseGames={handleBrowseGames}
      />
    </div>
  )
}
