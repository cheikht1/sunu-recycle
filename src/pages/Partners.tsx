import { useState } from 'react'
import {
  Building2,
  HandCoins,
  Landmark,
  Smartphone,
  CheckCircle2,
  Send,
} from 'lucide-react'
import { PARTNERS, type Partner } from '../data/partners'

const CATEGORY_STYLE: Record<
  Partner['category'],
  { icon: typeof Building2; bg: string; text: string }
> = {
  Financement: { icon: HandCoins, bg: 'bg-gold-50', text: 'text-gold-600' },
  Institution: { icon: Landmark, bg: 'bg-forest-50', text: 'text-forest-600' },
  Paiement: { icon: Smartphone, bg: 'bg-forest-50', text: 'text-forest-600' },
  Collectivité: { icon: Building2, bg: 'bg-gold-50', text: 'text-gold-600' },
}

export default function Partners() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ org: '', name: '', email: '', message: '' })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
    setForm({ org: '', name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div>
      {/* En-tête */}
      <section className="bg-forest-600 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-3xl font-extrabold md:text-4xl">
            Nos partenaires
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            SUNU RECYCLE fédère institutions financières, opérateurs de mobile
            money et collectivités locales autour de l’économie circulaire.
          </p>
        </div>
      </section>

      {/* Grille partenaires */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((p) => {
            const s = CATEGORY_STYLE[p.category]
            return (
              <div
                key={p.name}
                className="card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${s.bg} ${s.text}`}
                  >
                    <s.icon />
                  </span>
                  <span className={`chip ${s.bg} ${s.text}`}>{p.category}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-forest-700">
                  {p.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-forest-900/50">
                  {p.type}
                </p>
                <p className="mt-2 text-sm text-forest-900/70">{p.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Devenir partenaire */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <span className="chip bg-gold-50 text-gold-600">Rejoignez-nous</span>
            <h2 className="mt-3 text-3xl font-extrabold text-forest-700">
              Devenir partenaire
            </h2>
            <p className="mt-3 text-forest-900/70">
              Vous êtes une institution, une entreprise ou une collectivité
              engagée pour un Sénégal plus propre ? Rejoignez l’écosystème SUNU
              RECYCLE et participez à la création d’emplois verts.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-forest-900/80">
              {[
                'Visibilité auprès de milliers de citoyens recycleurs',
                'Données d’impact environnemental et social',
                'Contribution mesurable aux ODD',
              ].map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-forest-600" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} className="card space-y-4">
            {sent && (
              <div className="flex items-center gap-2 rounded-xl bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-700">
                <CheckCircle2 size={18} /> Merci ! Votre demande a bien été
                enregistrée (démo).
              </div>
            )}
            <div>
              <label className="label">Organisation</label>
              <input
                className="input"
                required
                value={form.org}
                onChange={(e) => setForm({ ...form, org: e.target.value })}
                placeholder="Nom de votre structure"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Contact</label>
                <input
                  className="input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="vous@exemple.sn"
                />
              </div>
            </div>
            <div>
              <label className="label">Message</label>
              <textarea
                className="input min-h-[100px]"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Comment souhaitez-vous contribuer ?"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send size={18} /> Envoyer la demande
            </button>
            <p className="text-center text-xs text-forest-900/50">
              Formulaire de démonstration — aucune donnée n’est réellement
              transmise.
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}
