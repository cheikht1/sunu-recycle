import { Link } from 'react-router-dom'
import {
  ArrowRight,
  UserPlus,
  PackageOpen,
  Wallet,
  Factory,
  Leaf,
  HandCoins,
  Users,
  TrendingUp,
  MapPin,
  Smartphone,
  Recycle,
} from 'lucide-react'
import { RATE_FCFA_PER_KG } from '../lib/format'

const CITIES = ['Dakar', 'Pikine', 'Guédiawaye', 'Rufisque']

const STEPS = [
  {
    icon: UserPlus,
    title: '1. Inscription',
    text: 'Créez votre compte en 30 secondes avec votre numéro de téléphone. Sans smartphone ? Le code USSD #SUNU# suffit.',
  },
  {
    icon: PackageOpen,
    title: '2. Dépôt',
    text: 'Apportez vos bouteilles et plastiques à l’un de nos points de collecte. On pèse, on valide.',
  },
  {
    icon: Wallet,
    title: '3. Récompense',
    text: `Vous êtes payé instantanément en FCFA sur Wave ou Orange Money. ${RATE_FCFA_PER_KG} FCFA / kg.`,
  },
  {
    icon: Factory,
    title: '4. Valorisation',
    text: 'Le plastique est trié puis recyclé localement, créant des emplois verts au Sénégal.',
  },
]

const IMPACTS = [
  {
    icon: HandCoins,
    color: 'text-gold-500',
    bg: 'bg-gold-50',
    title: 'Impact économique',
    text: 'Un revenu complémentaire pour les ménages urbains et la création d’une filière de recyclage locale et rentable.',
  },
  {
    icon: Users,
    color: 'text-forest-600',
    bg: 'bg-forest-50',
    title: 'Impact social',
    text: 'Inclusion des citoyens équipés ou non d’un smartphone, et autonomisation des femmes et des jeunes collecteurs.',
  },
  {
    icon: Leaf,
    color: 'text-forest-600',
    bg: 'bg-forest-50',
    title: 'Impact environnemental',
    text: 'Moins de plastique dans les rues, les plages et l’océan. Des quartiers plus propres et plus sains.',
  },
]

export default function Landing() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400" />
          <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-white" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up">
            <span className="chip bg-gold-400 text-forest-900">
              <Leaf size={16} /> Économie circulaire · Sénégal
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Vos déchets plastiques deviennent des{' '}
              <span className="text-gold-400">revenus</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-white/90">
              SUNU RECYCLE récompense chaque kilo de plastique recyclé,
              payé instantanément sur Wave ou Orange Money. Propre pour la
              planète, utile pour votre poche.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/app" className="btn-accent text-base">
                Démarrer <ArrowRight size={18} />
              </Link>
              <Link
                to="/dashboard"
                className="btn border-2 border-white/40 text-white hover:bg-white/10"
              >
                Voir l’impact
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-white/80">
              <Smartphone size={16} className="text-gold-400" />
              Accessible aussi par USSD, sans smartphone.
            </div>
          </div>

          {/* Carte d'accroche tarif */}
          <div className="animate-fade-up rounded-3xl bg-white p-6 text-forest-900 shadow-card-hover md:justify-self-end">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600 text-gold-400">
                <Recycle />
              </span>
              <div>
                <p className="text-sm font-semibold text-forest-700/70">
                  Taux de récompense
                </p>
                <p className="text-2xl font-extrabold">
                  1 kg = {RATE_FCFA_PER_KG} FCFA
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl bg-sand p-4">
                <p className="text-2xl font-extrabold text-forest-600">10</p>
                <p className="text-xs font-semibold text-forest-700/70">
                  points de collecte
                </p>
              </div>
              <div className="rounded-2xl bg-sand p-4">
                <p className="text-2xl font-extrabold text-forest-600">4</p>
                <p className="text-xs font-semibold text-forest-700/70">
                  villes couvertes
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {CITIES.map((c) => (
                <span key={c} className="chip bg-forest-50 text-forest-700">
                  <MapPin size={14} /> {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROBLÈME */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-forest-700">
            Le plastique s’accumule, sa valeur se perd
          </h2>
          <p className="mt-3 text-forest-900/70">
            Dans l’agglomération de Dakar, des milliers de tonnes de déchets
            plastiques ne sont ni collectées ni valorisées chaque année.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: '4', l: 'villes prioritaires : Dakar, Pikine, Guédiawaye, Rufisque' },
            { n: '~70%', l: 'des déchets plastiques non valorisés (estimation)' },
            { n: '0 FCFA', l: 'reversé au citoyen aujourd’hui pour son tri' },
            { n: '∞', l: 'durée de vie du plastique abandonné dans la nature' },
          ].map((s) => (
            <div key={s.l} className="card text-center">
              <p className="text-3xl font-extrabold text-gold-500">{s.n}</p>
              <p className="mt-2 text-sm text-forest-900/70">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION — 4 étapes */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="chip bg-gold-50 text-gold-600">La solution</span>
            <h2 className="mt-3 text-3xl font-extrabold text-forest-700">
              Recycler en 4 étapes simples
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.title}
                className="card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-50 text-forest-600">
                  <s.icon />
                </span>
                <h3 className="mt-4 font-bold text-forest-700">{s.title}</h3>
                <p className="mt-2 text-sm text-forest-900/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACTS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip bg-forest-50 text-forest-700">
            <TrendingUp size={16} /> Triple impact
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-forest-700">
            Un cercle vertueux pour le Sénégal
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {IMPACTS.map((i) => (
            <div key={i.title} className="card">
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${i.bg} ${i.color}`}
              >
                <i.icon />
              </span>
              <h3 className="mt-4 text-lg font-bold text-forest-700">
                {i.title}
              </h3>
              <p className="mt-2 text-sm text-forest-900/70">{i.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-forest-600 px-6 py-12 text-center text-white">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gold-400/20" />
          <h2 className="relative text-3xl font-extrabold">
            Prêt à transformer vos déchets en revenus ?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/90">
            Rejoignez le mouvement SUNU RECYCLE et soyez payé pour garder votre
            quartier propre.
          </p>
          <Link
            to="/app"
            className="btn-accent relative mx-auto mt-6 w-fit text-base"
          >
            Démarrer maintenant <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
