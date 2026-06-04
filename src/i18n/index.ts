import { fr, type Dictionary } from './fr'

export type Lang = 'fr' | 'wo' // 'wo' (Wolof) prévu pour plus tard

const dictionaries: Record<Lang, Dictionary> = {
  fr,
  wo: fr, // fallback sur le français en attendant la traduction Wolof
}

// Langue active du POC (le sélecteur viendra avec le Wolof).
export const CURRENT_LANG: Lang = 'fr'

export function useT(): Dictionary {
  return dictionaries[CURRENT_LANG]
}
