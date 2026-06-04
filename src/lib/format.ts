import type { PlasticType } from './types'

// Taux de conversion mock : 1 kg de plastique = 100 FCFA (référence)
export const RATE_FCFA_PER_KG = 100

// Bonus de valeur selon le type de plastique (le PET propre vaut plus cher).
export const PLASTIC_MULTIPLIER: Record<PlasticType, number> = {
  PET: 1.2, // bouteilles transparentes — forte demande
  HDPE: 1.0, // bidons, bouchons
  AUTRE: 0.7, // plastiques mélangés
}

export const PLASTIC_LABELS: Record<PlasticType, string> = {
  PET: 'PET (bouteilles)',
  HDPE: 'HDPE (bidons)',
  AUTRE: 'Autre plastique',
}

// Calcule la récompense en FCFA, arrondie à l'entier le plus proche.
export function computeReward(weightKg: number, type: PlasticType): number {
  const raw = weightKg * RATE_FCFA_PER_KG * PLASTIC_MULTIPLIER[type]
  return Math.round(raw)
}

// Formate un montant en FCFA avec séparateur de milliers (espace insécable).
export function formatFcfa(amount: number): string {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
    .format(Math.round(amount))
    .replace(/ /g, ' ') + ' FCFA'
}

// Formate un poids en kg.
export function formatKg(kg: number): string {
  return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(kg)} kg`
}

// Formate une date ISO en format court français.
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
