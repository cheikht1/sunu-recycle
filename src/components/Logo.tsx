import { Recycle } from 'lucide-react'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest-600 text-gold-400 shadow-sm">
        <Recycle size={20} strokeWidth={2.5} />
      </span>
      <span
        className={`text-lg font-extrabold tracking-tight ${
          light ? 'text-white' : 'text-forest-700'
        }`}
      >
        SUNU<span className="text-gold-400"> RECYCLE</span>
      </span>
    </span>
  )
}
