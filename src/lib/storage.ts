import type { Deposit, PaymentMethod, PlasticType, User } from './types'
import { COLLECTION_POINTS } from '../data/collectionPoints'
import { computeReward } from './format'

// Clés localStorage
const K_USERS = 'sunu.users'
const K_DEPOSITS = 'sunu.deposits'
const K_SESSION = 'sunu.session' // id de l'utilisateur connecté
const K_SEEDED = 'sunu.seeded.v1'

/* -------------------- Helpers bas niveau -------------------- */

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function genId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/* -------------------- Utilisateurs -------------------- */

export function getUsers(): User[] {
  return read<User[]>(K_USERS, [])
}

export function saveUsers(users: User[]): void {
  write(K_USERS, users)
}

export function getCurrentUser(): User | null {
  const id = read<string | null>(K_SESSION, null)
  if (!id) return null
  return getUsers().find((u) => u.id === id) ?? null
}

// Connexion mock : retrouve l'utilisateur par téléphone ou le crée.
export function loginOrCreate(name: string, phone: string): User {
  const users = getUsers()
  let user = users.find((u) => u.phone === phone)
  if (!user) {
    user = { id: genId('usr'), name, phone, createdAt: new Date().toISOString() }
    users.push(user)
    saveUsers(users)
  } else if (user.name !== name) {
    user.name = name
    saveUsers(users)
  }
  write(K_SESSION, user.id)
  return user
}

export function logout(): void {
  localStorage.removeItem(K_SESSION)
}

/* -------------------- Dépôts -------------------- */

export function getDeposits(): Deposit[] {
  return read<Deposit[]>(K_DEPOSITS, []).sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  )
}

export function saveDeposits(deposits: Deposit[]): void {
  write(K_DEPOSITS, deposits)
}

export function addDeposit(input: {
  user: User
  pointId: string
  pointName: string
  plasticType: PlasticType
  weightKg: number
  payment: PaymentMethod
}): Deposit {
  const deposit: Deposit = {
    id: genId('dep'),
    userId: input.user.id,
    userName: input.user.name,
    pointId: input.pointId,
    pointName: input.pointName,
    plasticType: input.plasticType,
    weightKg: input.weightKg,
    rewardFcfa: computeReward(input.weightKg, input.plasticType),
    payment: input.payment,
    createdAt: new Date().toISOString(),
  }
  const all = read<Deposit[]>(K_DEPOSITS, [])
  all.push(deposit)
  saveDeposits(all)
  return deposit
}

export function getUserDeposits(userId: string): Deposit[] {
  return getDeposits().filter((d) => d.userId === userId)
}

export function getUserBalance(userId: string): number {
  return getUserDeposits(userId).reduce((sum, d) => sum + d.rewardFcfa, 0)
}

/* -------------------- Seed (données de démo) -------------------- */

// PRNG déterministe (mulberry32) pour un seed reproductible.
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SEED_USERS: Omit<User, 'createdAt'>[] = [
  { id: 'usr-seed-1', name: 'Aïssatou Diop', phone: '+221770000001' },
  { id: 'usr-seed-2', name: 'Mamadou Sow', phone: '+221770000002' },
  { id: 'usr-seed-3', name: 'Fatou Ndiaye', phone: '+221770000003' },
  { id: 'usr-seed-4', name: 'Ibrahima Fall', phone: '+221770000004' },
  { id: 'usr-seed-5', name: 'Awa Sarr', phone: '+221770000005' },
]

const PLASTICS: PlasticType[] = ['PET', 'HDPE', 'AUTRE']
const PAYMENTS: PaymentMethod[] = ['WAVE', 'ORANGE_MONEY']

// Crée ~50 dépôts fictifs étalés sur les 30 derniers jours.
export function ensureSeed(): void {
  if (localStorage.getItem(K_SEEDED)) return

  const rng = mulberry32(20260604)
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000

  const users: User[] = SEED_USERS.map((u, i) => ({
    ...u,
    createdAt: new Date(now - (30 - i) * dayMs).toISOString(),
  }))

  const deposits: Deposit[] = []
  const COUNT = 52
  for (let i = 0; i < COUNT; i++) {
    const user = users[Math.floor(rng() * users.length)]
    const point = COLLECTION_POINTS[Math.floor(rng() * COLLECTION_POINTS.length)]
    const plasticType = PLASTICS[Math.floor(rng() * PLASTICS.length)]
    const payment = PAYMENTS[Math.floor(rng() * PAYMENTS.length)]
    // Poids entre 0.5 et 12 kg, biaisé vers les petits volumes.
    const weightKg = Math.round((0.5 + rng() * rng() * 11.5) * 10) / 10
    // Date aléatoire sur les 30 derniers jours.
    const daysAgo = rng() * 30
    const createdAt = new Date(
      now - daysAgo * dayMs - rng() * dayMs,
    ).toISOString()

    deposits.push({
      id: `dep-seed-${i}`,
      userId: user.id,
      userName: user.name,
      pointId: point.id,
      pointName: point.name,
      plasticType,
      weightKg,
      rewardFcfa: computeReward(weightKg, plasticType),
      payment,
      createdAt,
    })
  }

  saveUsers(users)
  saveDeposits(deposits)
  localStorage.setItem(K_SEEDED, '1')
}

// Réinitialise toutes les données et recharge le seed (utile pour la démo).
export function resetData(): void {
  localStorage.removeItem(K_USERS)
  localStorage.removeItem(K_DEPOSITS)
  localStorage.removeItem(K_SESSION)
  localStorage.removeItem(K_SEEDED)
  ensureSeed()
}
