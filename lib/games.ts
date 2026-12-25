export type GameCategory = 'Battle royale' | 'Sandbox' | 'RPG' | 'Tactical' | 'MOBA'

export type PlayerField = {
  id: string
  label: string
  placeholder: string
  help: string
  type: 'text' | 'select'
  inputMode?: 'numeric' | 'text'
  pattern?: RegExp
  patternMessage?: string
  maxLength?: number
  options?: string[]
}

export type Pack = {
  id: string
  amount: number
  price: number
  tag?: 'Popular' | 'Best value'
}

export type Game = {
  id: string
  name: string
  currency: string
  category: GameCategory
  image: string
  imagePosition: string
  fields: PlayerField[]
  packs: Pack[]
}

export type Order = {
  id: string
  gameId: string
  gameName: string
  packLabel: string
  total: number
  player: { label: string; value: string }[]
  email: string
  method: string
  createdAt: string
}

export const CATEGORIES: Array<'All' | GameCategory> = [
  'All',
  'Battle royale',
  'Sandbox',
  'RPG',
  'Tactical',
  'MOBA',
]

export const GAMES: Game[] = [
  {
    id: 'pubg-mobile',
    name: 'PUBG Mobile',
    currency: 'UC',
    category: 'Battle royale',
    image: '/games/battle-royale.webp',
    imagePosition: '50% 42%',
    fields: [
      {
        id: 'player-id',
        label: 'Player ID',
        placeholder: 'e.g. 51234567890',
        help: 'In PUBG Mobile, open your Profile and tap Copy ID right under your name.',
        type: 'text',
        inputMode: 'numeric',
        pattern: /^\d{6,14}$/,
        patternMessage: 'Player IDs are 6–14 digits. Check the number and try again.',
        maxLength: 14,
      },
    ],
    packs: [
      { id: 'uc-60', amount: 60, price: 0.99 },
      { id: 'uc-325', amount: 325, price: 4.99 },
      { id: 'uc-660', amount: 660, price: 8.99, tag: 'Popular' },
      { id: 'uc-1800', amount: 1800, price: 22.99, tag: 'Best value' },
      { id: 'uc-3850', amount: 3850, price: 44.99 },
      { id: 'uc-8100', amount: 8100, price: 89.99 },
    ],
  },
  {
    id: 'roblox',
    name: 'Roblox',
    currency: 'Robux',
    category: 'Sandbox',
    image: '/games/blocky-sandbox.webp',
    imagePosition: '50% 48%',
    fields: [
      {
        id: 'username',
        label: 'Roblox username',
        placeholder: 'e.g. Builder_27',
        help: 'Use the username at the top of your Roblox profile — not your display name.',
        type: 'text',
        inputMode: 'text',
        pattern: /^[A-Za-z0-9_]{3,20}$/,
        patternMessage: 'Use 3–20 letters, numbers or underscores, with no spaces.',
        maxLength: 20,
      },
    ],
    packs: [
      { id: 'robux-80', amount: 80, price: 0.99 },
      { id: 'robux-400', amount: 400, price: 4.99 },
      { id: 'robux-800', amount: 800, price: 9.99, tag: 'Popular' },
      { id: 'robux-1700', amount: 1700, price: 19.99 },
      { id: 'robux-4500', amount: 4500, price: 49.99, tag: 'Best value' },
      { id: 'robux-10000', amount: 10000, price: 99.99 },
    ],
  },
  {
    id: 'free-fire',
    name: 'Free Fire',
    currency: 'Diamonds',
    category: 'Battle royale',
    image: '/games/survival-island.webp',
    imagePosition: '50% 46%',
    fields: [
      {
        id: 'player-id',
        label: 'Player ID',
        placeholder: 'e.g. 1839204512',
        help: 'Tap your avatar in the lobby to find your numeric Player ID.',
        type: 'text',
        inputMode: 'numeric',
        pattern: /^\d{6,14}$/,
        patternMessage: 'Player IDs are 6–14 digits. Check the number and try again.',
        maxLength: 14,
      },
    ],
    packs: [
      { id: 'ff-100', amount: 100, price: 0.99 },
      { id: 'ff-310', amount: 310, price: 4.99 },
      { id: 'ff-520', amount: 520, price: 8.99, tag: 'Popular' },
      { id: 'ff-1060', amount: 1060, price: 17.99 },
      { id: 'ff-2180', amount: 2180, price: 34.99, tag: 'Best value' },
      { id: 'ff-5600', amount: 5600, price: 89.99 },
    ],
  },
  {
    id: 'genshin-impact',
    name: 'Genshin Impact',
    currency: 'Genesis Crystals',
    category: 'RPG',
    image: '/games/fantasy-rpg.webp',
    imagePosition: '50% 62%',
    fields: [
      {
        id: 'uid',
        label: 'UID',
        placeholder: 'e.g. 804512673',
        help: 'Find your UID in the bottom-right corner of the Paimon menu.',
        type: 'text',
        inputMode: 'numeric',
        pattern: /^\d{9,10}$/,
        patternMessage: 'UIDs are 9 or 10 digits. Check the number and try again.',
        maxLength: 10,
      },
      {
        id: 'server',
        label: 'Server',
        placeholder: 'Select your server',
        help: 'Choose the server your account was created on.',
        type: 'select',
        options: ['America', 'Europe', 'Asia', 'TW, HK, MO'],
      },
    ],
    packs: [
      { id: 'gc-60', amount: 60, price: 0.99 },
      { id: 'gc-300', amount: 300, price: 4.99 },
      { id: 'gc-980', amount: 980, price: 14.99 },
      { id: 'gc-1980', amount: 1980, price: 29.99, tag: 'Popular' },
      { id: 'gc-3280', amount: 3280, price: 49.99 },
      { id: 'gc-6480', amount: 6480, price: 99.99, tag: 'Best value' },
    ],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    currency: 'VP',
    category: 'Tactical',
    image: '/games/tactical-shooter.webp',
    imagePosition: '50% 22%',
    fields: [
      {
        id: 'riot-id',
        label: 'Riot ID',
        placeholder: 'e.g. Agent#NA1',
        help: 'Your Riot ID includes the #tag. Find it in the top-right of your Valorant profile.',
        type: 'text',
        inputMode: 'text',
        pattern: /^[^\s#]{3,16}#[A-Za-z0-9]{2,5}$/,
        patternMessage: 'Include your #tag exactly as shown, for example Agent#NA1.',
        maxLength: 22,
      },
    ],
    packs: [
      { id: 'vp-475', amount: 475, price: 4.99 },
      { id: 'vp-1000', amount: 1000, price: 9.99 },
      { id: 'vp-2050', amount: 2050, price: 19.99, tag: 'Popular' },
      { id: 'vp-3650', amount: 3650, price: 34.99 },
      { id: 'vp-5350', amount: 5350, price: 49.99 },
      { id: 'vp-11000', amount: 11000, price: 99.99, tag: 'Best value' },
    ],
  },
  {
    id: 'mobile-legends',
    name: 'Mobile Legends',
    currency: 'Diamonds',
    category: 'MOBA',
    image: '/games/fantasy-moba.webp',
    imagePosition: '50% 42%',
    fields: [
      {
        id: 'user-id',
        label: 'User ID',
        placeholder: 'e.g. 928374615',
        help: 'Open your in-game profile to find your User ID and Zone ID under your name.',
        type: 'text',
        inputMode: 'numeric',
        pattern: /^\d{6,14}$/,
        patternMessage: 'User IDs are 6–14 digits. Check the number and try again.',
        maxLength: 14,
      },
      {
        id: 'zone-id',
        label: 'Zone ID',
        placeholder: 'e.g. 2045',
        help: 'Your Zone ID is the short number shown in brackets next to your User ID.',
        type: 'text',
        inputMode: 'numeric',
        pattern: /^\d{3,5}$/,
        patternMessage: 'Zone IDs are 3–5 digits.',
        maxLength: 5,
      },
    ],
    packs: [
      { id: 'ml-86', amount: 86, price: 0.99 },
      { id: 'ml-172', amount: 172, price: 1.99 },
      { id: 'ml-257', amount: 257, price: 2.99 },
      { id: 'ml-706', amount: 706, price: 9.99, tag: 'Popular' },
      { id: 'ml-2195', amount: 2195, price: 29.99 },
      { id: 'ml-5530', amount: 5530, price: 69.99, tag: 'Best value' },
    ],
  },
]

export const FEATURED_GAME_ID = 'pubg-mobile'

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`
}

export function formatPack(amount: number, currency: string) {
  return `${amount.toLocaleString('en-US')} ${currency}`
}

export function startingPrice(game: Game) {
  return Math.min(...game.packs.map((pack) => pack.price))
}

export function maskPlayerValue(value: string) {
  if (value.length <= 4) return value
  return `${'•'.repeat(Math.min(4, value.length - 4))}${value.slice(-4)}`
}
