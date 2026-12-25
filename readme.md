# UPLINK — Game Top-Up Storefront

A single-page marketing site and **demo checkout flow** for a game top-up store. Visitors browse six popular titles (PUBG Mobile, Roblox, Free Fire, Genshin Impact, Valorant, Mobile Legends), enter their public player ID, choose a credit pack, and walk through a simulated payment flow.

> **Important:** This is a frontend showcase. There is no backend, no database, no real payment processing, and no actual credit delivery. Orders live only in browser memory and disappear on refresh.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js `16.4.6` (App Router, Turbopack) |
| UI runtime | React `19`, React DOM `19` |
| Language | TypeScript `5.7.3` (strict mode) |
| Styling | Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`) |
| Components | shadcn/ui (`base-nova` style) + `@base-ui/react` primitives |
| Icons | `lucide-react` |
| Animation helpers | `tw-animate-css` |
| Analytics | `@vercel/analytics` (production only) |
| Package manager | pnpm `12.3.4` (Node 24 recommended) |

No environment variables are required to run the project.

---

## Getting Started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
```

There are currently no `lint` or `test` scripts configured.

---

## Project Structure

```
app/
  layout.tsx               Root layout: fonts (Archivo Black + Manrope), SEO metadata, viewport, Vercel Analytics
  page.tsx                 Renders <Storefront />
  globals.css              Tailwind v4 theme, design tokens, custom utilities and keyframes

components/
  storefront.tsx           Client shell that owns all page state (active game, orders, history dialog)
  site-header.tsx          Sticky header, anchor nav, mobile menu, Orders button with count badge
  hero.tsx                 Headline, CTAs, featured-game spotlight card
  game-ticker.tsx          Infinite marquee strip of titles and delivery claim
  game-catalog.tsx         Category filter + grid of all games
  how-it-works.tsx         Three-step explainer
  why-uplink.tsx           Feature cards and stats
  faq.tsx                  Native <details> accordion of FAQs
  site-footer.tsx          Footer links and legal copy
  brand-mark.tsx           UPLINK logo mark
  topup-dialog.tsx         Multi-step top-up + demo checkout modal (the core interaction)
  order-history-dialog.tsx Modal listing completed demo orders for the session
  ui/
    action.tsx             ActionButton + actionStyles (primary/secondary button system)
    button.tsx             shadcn-generated base Button (not currently used by the page)

hooks/
  use-modal.ts             Accessible modal behavior: focus trap, Escape, scroll lock, focus restore

lib/
  games.ts                 Game catalog data, types, and formatting/masking helpers
  utils.ts                 cn() class merge helper

public/
  games/*.webp             Six game artworks (1040px-ish webp, one per game)
  icon.svg                 Site favicon
  placeholder-*            Unused scaffold leftovers (safe to delete)
```

Path alias: `@/*` maps to the project root (`tsconfig.json`).

---

## Architecture & State Flow

The page is effectively a single client-side experience. All state lives in `components/storefront.tsx`:

```ts
activeGameId: string | null   // which game's TopupDialog is open (null = closed)
orders: Order[]               // completed demo orders, newest first, in-memory only
historyOpen: boolean          // whether the OrderHistoryDialog is visible
```

Data flows one way:

1. `Hero` and `GameCatalog` call `onSelectGame(gameId)`, which sets `activeGameId`.
2. `Storefront` resolves `activeGame` from the static `GAMES` array and passes it to `TopupDialog`.
3. `TopupDialog` collects input, fabricates an `Order`, calls `onComplete(order)`, and `Storefront` prepends it to `orders`.
4. The header shows `orders.length`; clicking Orders opens `OrderHistoryDialog` with the same list.
5. `onBrowseGames` closes any dialog and smooth-scrolls to `#games` (respects `prefers-reduced-motion`).

Both dialogs render through `createPortal(..., document.body)` and are controlled by presence of props/state — there is no global modal provider.

### Top-up flow (`components/topup-dialog.tsx`)

A four-step wizard driven by local `step: 1 | 2 | 3 | 4`:

1. **Player** — renders one input per `game.fields` entry (text or select). Validates required values and per-field regex patterns, shows inline errors (`role="alert"`), and moves focus to the first invalid field.
2. **Credits** — grid of `game.packs`. Selection uses `aria-pressed` buttons; packs may carry a `Popular` or `Best value` tag.
3. **Checkout** — email input (regex-validated) + payment method radios (Card / UPI / Wallet) + a visible "Demo checkout" notice. Submitting sets `processing`, waits 1400 ms with `setTimeout`, builds the `Order`, and advances to step 4. Closing is blocked while processing.
4. **Success** — shows the order ID, masked player ID, and CTAs to browse more games or close.

Each step resets the dialog to step 1 whenever a new game is selected. On mobile the dialog is fullscreen; on `lg` it becomes a two-column layout with an order summary aside.

### Modal accessibility (`hooks/use-modal.ts`)

`useModal(open, onClose, canClose?)` returns a ref for the dialog container and handles:

- Moving focus into the dialog (`[data-autofocus]`, then first focusable element)
- Trapping Tab / Shift+Tab focus
- Closing on Escape (blocked when `canClose()` returns false, used while payment is processing)
- Locking body scroll
- Restoring focus to the previously focused element on close

---

## Data Model (`lib/games.ts`)

```ts
type PlayerField = {
  id: string
  label: string
  placeholder: string
  help: string
  type: 'text' | 'select'
  inputMode?: 'numeric' | 'text'
  pattern?: RegExp
  patternMessage?: string
  maxLength?: number
  options?: string[]          // for type: 'select'
}

type Pack = {
  id: string
  amount: number
  price: number               // USD
  tag?: 'Popular' | 'Best value'
}

type Game = {
  id: string
  name: string
  currency: string            // e.g. 'UC', 'Robux', 'Diamonds'
  category: 'Battle royale' | 'Sandbox' | 'RPG' | 'Tactical' | 'MOBA'
  image: string               // path under /public
  imagePosition: string       // CSS object-position for cropping
  fields: PlayerField[]
  packs: Pack[]
}

type Order = {
  id: string                  // 'UL-XXXXXX' generated client-side
  gameId: string
  gameName: string
  packLabel: string           // e.g. '660 UC'
  total: number
  player: { label: string; value: string }[]
  email: string
  method: string              // 'Card' | 'UPI' | 'Wallet'
  createdAt: string           // pre-formatted display string
}
```

Current catalog (all in `GAMES`):

| Game | Currency | Category | Required fields |
| --- | --- | --- | --- |
| PUBG Mobile (featured) | UC | Battle royale | Player ID (numeric, 6–14 digits) |
| Roblox | Robux | Sandbox | Username (3–20 alphanumeric/underscore) |
| Free Fire | Diamonds | Battle royale | Player ID (numeric, 6–14 digits) |
| Genshin Impact | Genesis Crystals | RPG | UID (9–10 digits) + Server (select) |
| Valorant | VP | Tactical | Riot ID (`name#tag`) |
| Mobile Legends | Diamonds | MOBA | User ID (6–14 digits) + Zone ID (3–5 digits) |

Exported helpers: `formatPrice`, `formatPack`, `startingPrice`, `maskPlayerValue`, plus `CATEGORIES` and `FEATURED_GAME_ID`.

---

## Design System

Defined in `app/globals.css` with Tailwind v4's `@theme inline`. Components should use semantic token classes (`bg-background`, `bg-paper`, `text-ink`, `bg-signal`, `bg-brand`, etc.) rather than raw colors.

### Palette

| Token | Value | Use |
| --- | --- | --- |
| `--ink` / `--background` | `#070b14` | Page and dark surfaces |
| `--paper` / `--foreground` | `#f4f6fb` | Light text and light dialog surfaces |
| `--brand` / `--accent` | `#3d5afe` | Primary blue accent |
| `--brand-bright` / `--ring` | `#8da2ff` | Focus rings |
| `--signal` / `--primary` | `#ffd43b` | High-visibility yellow accent |
| `--destructive` | `#ff6b6b` | Validation errors |

`--surface`, `--muted`, `--secondary`, `--border`, `--input`, `--popover` are derived from ink/paper via `color-mix`.

### Typography

Loaded in `app/layout.tsx` via `next/font/google`:

- **Display:** Archivo Black → `font-display` (uppercase headlines, tight tracking)
- **Body:** Manrope → `font-sans`
- UI labels, progress steps, order IDs use `font-mono`

### Custom utilities and effects

- `.cut-corner` / `.cut-corner-sm` — angular clipped-corner containers (the brand's signature shape)
- `.hud-grid` — faint blueprint grid background
- `.dot-field` — dot pattern
- `.marquee-track` / `.marquee` / `.marquee-mask` — ticker animation (pauses on hover)
- `.barcode` — barcode stripe texture

Reduced-motion preferences globally disable animations and smooth scrolling. Mobile dialogs drop the clip-path via `.dialog-fullscreen`.

### Components

- `ui/action.tsx` is the shared button system: variants `signal`, `brand`, `ink`, `outline-light`, `outline-dark`; sizes `sm`, `md`, `lg`. Use `ActionButton` for buttons and `actionStyles()` for anchor links.
- `components/ui/button.tsx` is an unused shadcn base component kept for future form controls.

---

## Accessibility Notes

- Dialogs use `role="dialog"`, `aria-modal`, `aria-labelledby`, focus trapping, Escape-to-close, and focus restoration.
- Form errors use `aria-invalid`, `aria-describedby`, and `role="alert"`; the processing state is announced via an `aria-live="polite"` status region.
- Pack selection exposes `aria-pressed`; step progress uses `aria-current="step"`.
- Decorative images/backgrounds have empty `alt` or `aria-hidden="true"`; focus states use `focus-visible` rings throughout.
- FAQ uses native `<details>/<summary>` for built-in keyboard behavior.

---

## Configuration & Assets

- `next.config.mjs`: `images.unoptimized: true` and `typescript.ignoreBuildErrors: true`. The ignore-build-errors flag was added by the starter and should be removed once type errors are cleaned up.
- `app/layout.tsx`: SEO metadata, Open Graph/Twitter tags, `colorScheme: 'dark'`, `themeColor: '#070b14'`, favicon from `/public/icon.svg`.
- Game artwork lives in `public/games/` and is referenced by `Game.image`; `Game.imagePosition` controls cropping in `next/image` and the catalog cards.
- `components.json`: shadcn registry config (`base-nova`, Tailwind v4, Lucide icons).

---

## Common Tasks

### Add a new game

1. Add a `.webp` image to `public/games/`.
2. Append an entry to `GAMES` in `lib/games.ts` with id, name, currency, category, image, `imagePosition`, `fields`, and `packs`.
3. If you introduce a new category, add it to the `GameCategory` union and `CATEGORIES`.
4. Nothing else is needed — the catalog grid, hero spotlight data, and top-up wizard read from the same array.

### Change the featured game

Update `FEATURED_GAME_ID` in `lib/games.ts`.

### Change prices or packs

Edit the `packs` arrays in `lib/games.ts`. In a real store these must be moved server-side (see below).

### Update page color scheme / typography

- Colors: `:root` block in `app/globals.css` (also update the `themeColor` in `app/layout.tsx`).
- Fonts: `app/layout.tsx` imports and the `--font-sans` / `--font-display` mappings in `app/globals.css`.

---

## Known Limitations & Production Checklist

Before using this as a real store, the following must be built. They are intentionally out of scope for this frontend showcase.

| Area | Current behavior | What a production build needs |
| --- | --- | --- |
| **Orders** | Stored in React state; lost on refresh; not scoped to a user | Database-backed orders with user identity, order lookup, and admin/ops views |
| **Payments** | Payment method is a UI choice only; success is faked after a 1400 ms timer | Real payment provider (e.g. Stripe), server-created checkout session, verified webhook before fulfillment |
| **Pricing** | Packs and prices live in the client bundle | Server-side catalog; recompute and verify pack/price/quantity on the server before charging |
| **Input validation** | Player fields are validated client-side only (`lib/games.ts` regexes) | Re-validate every field on the server; reject arbitrary IDs/emails; rate-limit submissions |
| **Fulfillment** | Fake — no credits sent | Integrate with a top-up supplier or game APIs; persist delivery status and retry safely |
| **Receipts** | Email shown in the success screen and order history only | Transactional email (e.g. Resend) after verified payment |
| **Auth** | None | Only needed if you want saved order history / accounts; guest checkout can work without it |
| **Error handling** | No network layer | Handle provider errors, pending states, timeouts, and idempotency for retries |
| **Type safety** | `typescript.ignoreBuildErrors` is `true` | Remove the flag and fix type errors in CI |
| **Images** | `unoptimized: true` | Re-enable optimization or switch to a CDN/relative image pipeline |
| **Tests / lint** | None | Add a test runner and lint script; cover validation and checkout flow |
| **Dependencies** | `@base-ui/react`, `shadcn`, `ui/button.tsx`, `placeholder-*` assets unused | Remove if not planned for use |

### Suggested path to a real product

1. Add a backend data layer (Postgres + ORM, or another hosted DB) for games, packs, and orders.
2. Move the `GAMES` catalog to that store and expose a read API; keep the client types aligned with it.
3. Introduce a payment provider with a server-side checkout endpoint that looks up prices from the DB. Only mark an order paid and trigger fulfillment from a verified webhook.
4. Add server-side validation and rate limiting for the player-ID and email fields.
5. Add a fulfillment worker with retries and an order status timeline, then surface status in the Orders dialog.
6. Add auth (optional) if customers should keep history across devices.
7. Wire transactional email for receipts and add monitoring/analytics on the checkout funnel.

---

## Deployment

Deployable to Vercel with zero configuration. Vercel Analytics only renders when `NODE_ENV === 'production'` and requires no setup in the Vercel dashboard. If you add secrets later, store them as environment variables in Vercel — never commit them (`.env*` is gitignored).

---

## Repo

- Base branch: `main` (single initial commit from v0)
- Git remote: v0-managed repository (`v0-games-topup-website-frontend`)
