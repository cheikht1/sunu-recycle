import type { PaymentMethod } from '../lib/types'

const CONFIG: Record<
  PaymentMethod,
  { label: string; bg: string; text: string }
> = {
  WAVE: { label: 'Wave', bg: 'bg-[#1DC8FF]', text: 'text-[#003049]' },
  ORANGE_MONEY: { label: 'Orange Money', bg: 'bg-[#FF6600]', text: 'text-white' },
}

// Pastille de marque mobile money (couleurs reconnaissables).
export default function PaymentBadge({
  method,
  size = 'md',
}: {
  method: PaymentMethod
  size?: 'sm' | 'md'
}) {
  const c = CONFIG[method]
  const pad = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-bold ${pad} ${c.bg} ${c.text}`}
    >
      {c.label}
    </span>
  )
}

// Bouton sélectionnable Wave / Orange Money pour le formulaire de dépôt.
export function PaymentChoice({
  method,
  active,
  onClick,
}: {
  method: PaymentMethod
  active: boolean
  onClick: () => void
}) {
  const c = CONFIG[method]
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 font-bold transition ${
        active
          ? 'border-forest-600 bg-forest-50 ring-2 ring-forest-200'
          : 'border-gray-200 bg-white hover:border-forest-300'
      }`}
    >
      <span
        className={`grid h-7 w-7 place-items-center rounded-full text-[11px] ${c.bg} ${c.text}`}
      >
        {method === 'WAVE' ? 'W' : 'OM'}
      </span>
      <span className="text-forest-900">{c.label}</span>
    </button>
  )
}
