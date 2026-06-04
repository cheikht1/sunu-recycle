import { useMemo, useState } from 'react'
import {
  LogOut,
  Wallet,
  MapPin,
  CheckCircle2,
  History,
  Scale,
  User as UserIcon,
  Phone,
} from 'lucide-react'
import CollectionMap from '../components/CollectionMap'
import PaymentBadge, { PaymentChoice } from '../components/PaymentBadge'
import { COLLECTION_POINTS } from '../data/collectionPoints'
import type {
  CollectionPoint,
  Deposit,
  PaymentMethod,
  PlasticType,
  User,
} from '../lib/types'
import {
  addDeposit,
  getCurrentUser,
  getUserBalance,
  getUserDeposits,
  loginOrCreate,
  logout,
} from '../lib/storage'
import {
  PLASTIC_LABELS,
  computeReward,
  formatDateTime,
  formatFcfa,
  formatKg,
} from '../lib/format'

const PLASTICS: PlasticType[] = ['PET', 'HDPE', 'AUTRE']

/* ============== Écran de connexion mock ============== */
function LoginScreen({ onLogin }: { onLogin: (u: User) => void }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2) return setError('Entrez votre nom complet.')
    if (!/^\d{9}$/.test(phone)) return setError('Numéro à 9 chiffres (ex : 770000000).')
    onLogin(loginOrCreate(name.trim(), `+221${phone}`))
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="card">
        <h1 className="text-2xl font-extrabold text-forest-700">
          Espace citoyen
        </h1>
        <p className="mt-1 text-sm text-forest-900/70">
          Connexion rapide pour commencer à recycler et gagner des FCFA.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label">Nom complet</label>
            <div className="relative">
              <UserIcon
                size={18}
                className="absolute left-3 top-3.5 text-forest-400"
              />
              <input
                className="input pl-10"
                placeholder="Ex : Aïssatou Diop"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="label">Numéro de téléphone</label>
            <div className="flex items-stretch gap-2">
              <span className="flex items-center gap-1 rounded-xl bg-forest-50 px-3 font-semibold text-forest-700">
                <Phone size={16} /> +221
              </span>
              <input
                className="input"
                placeholder="77 000 00 00"
                inputMode="numeric"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))
                }
              />
            </div>
          </div>
          {error && <p className="text-sm font-medium text-red-600">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            Se connecter
          </button>
          <p className="text-center text-xs text-forest-900/50">
            Connexion mock — aucune donnée n’est envoyée, tout reste sur votre
            appareil.
          </p>
        </form>
      </div>
    </div>
  )
}

/* ============== Application connectée ============== */
function ConnectedApp({
  user,
  onLogout,
}: {
  user: User
  onLogout: () => void
}) {
  const [selected, setSelected] = useState<CollectionPoint | null>(null)
  const [plastic, setPlastic] = useState<PlasticType>('PET')
  const [weight, setWeight] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('WAVE')
  const [refresh, setRefresh] = useState(0)
  const [toast, setToast] = useState<Deposit | null>(null)

  const balance = useMemo(() => getUserBalance(user.id), [user.id, refresh])
  const history = useMemo(() => getUserDeposits(user.id), [user.id, refresh])

  const weightNum = parseFloat(weight.replace(',', '.'))
  const validWeight = !isNaN(weightNum) && weightNum > 0
  const reward = validWeight ? computeReward(weightNum, plastic) : 0
  const canSubmit = selected && validWeight

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit || !selected) return
    const dep = addDeposit({
      user,
      pointId: selected.id,
      pointName: selected.name,
      plasticType: plastic,
      weightKg: Math.round(weightNum * 10) / 10,
      payment,
    })
    setToast(dep)
    setWeight('')
    setRefresh((r) => r + 1)
    setTimeout(() => setToast(null), 4500)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* En-tête + solde */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-forest-900/60">Bonjour 👋</p>
          <h1 className="text-2xl font-extrabold text-forest-700">
            {user.name}
          </h1>
          <p className="text-sm text-forest-900/60">{user.phone}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-forest-600 px-5 py-3 text-white shadow-card">
            <Wallet className="text-gold-400" />
            <div>
              <p className="text-xs text-white/70">Solde cumulé</p>
              <p className="text-xl font-extrabold">{formatFcfa(balance)}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="btn-outline px-3 py-3"
            title="Se déconnecter"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Carte */}
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-forest-700">
            <MapPin size={20} /> Choisissez un point de collecte
          </h2>
          <div className="h-[360px] overflow-hidden rounded-2xl shadow-card">
            <CollectionMap
              selectedId={selected?.id}
              onSelect={(p) => setSelected(p)}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {COLLECTION_POINTS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className={`chip border ${
                  selected?.id === p.id
                    ? 'border-forest-600 bg-forest-50 text-forest-700'
                    : 'border-gray-200 bg-white text-forest-900/70'
                }`}
              >
                {p.district}
              </button>
            ))}
          </div>
        </div>

        {/* Formulaire de dépôt */}
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-forest-700">
            <Scale size={20} /> Déclarer un dépôt
          </h2>
          <form onSubmit={submit} className="card space-y-5">
            <div>
              <label className="label">Point sélectionné</label>
              <div
                className={`rounded-xl border px-4 py-3 text-sm ${
                  selected
                    ? 'border-forest-200 bg-forest-50 text-forest-700'
                    : 'border-dashed border-gray-300 text-forest-900/50'
                }`}
              >
                {selected
                  ? `${selected.name} — ${selected.city}`
                  : 'Sélectionnez un point sur la carte ou ci-dessus'}
              </div>
            </div>

            <div>
              <label className="label">Type de plastique</label>
              <div className="grid grid-cols-3 gap-2">
                {PLASTICS.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPlastic(p)}
                    className={`rounded-xl border-2 px-2 py-2.5 text-sm font-semibold transition ${
                      plastic === p
                        ? 'border-forest-600 bg-forest-50 text-forest-700'
                        : 'border-gray-200 bg-white text-forest-900/70 hover:border-forest-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-forest-900/50">
                {PLASTIC_LABELS[plastic]}
              </p>
            </div>

            <div>
              <label className="label">Poids estimé (kg)</label>
              <input
                className="input"
                inputMode="decimal"
                placeholder="Ex : 3,5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div>
              <label className="label">Mode de paiement</label>
              <div className="flex gap-3">
                <PaymentChoice
                  method="WAVE"
                  active={payment === 'WAVE'}
                  onClick={() => setPayment('WAVE')}
                />
                <PaymentChoice
                  method="ORANGE_MONEY"
                  active={payment === 'ORANGE_MONEY'}
                  onClick={() => setPayment('ORANGE_MONEY')}
                />
              </div>
            </div>

            {/* Récompense calculée */}
            <div className="flex items-center justify-between rounded-xl bg-gold-50 px-4 py-3">
              <span className="text-sm font-semibold text-forest-700">
                Récompense estimée
              </span>
              <span className="text-xl font-extrabold text-gold-600">
                {formatFcfa(reward)}
              </span>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="btn-primary w-full"
            >
              Valider le dépôt
            </button>
          </form>
        </div>
      </div>

      {/* Historique */}
      <div className="mt-10">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-forest-700">
          <History size={20} /> Historique de mes dépôts ({history.length})
        </h2>
        {history.length === 0 ? (
          <div className="card text-center text-sm text-forest-900/60">
            Aucun dépôt pour le moment. Faites votre premier dépôt ci-dessus !
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-forest-50 text-forest-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Lieu</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Poids</th>
                  <th className="px-4 py-3 font-semibold">Paiement</th>
                  <th className="px-4 py-3 text-right font-semibold">Reçu</th>
                </tr>
              </thead>
              <tbody>
                {history.map((d) => (
                  <tr
                    key={d.id}
                    className="border-t border-forest-50 hover:bg-sand"
                  >
                    <td className="px-4 py-3 text-forest-900/70">
                      {formatDateTime(d.createdAt)}
                    </td>
                    <td className="px-4 py-3">{d.pointName.replace('Point SUNU — ', '')}</td>
                    <td className="px-4 py-3">{d.plasticType}</td>
                    <td className="px-4 py-3">{formatKg(d.weightKg)}</td>
                    <td className="px-4 py-3">
                      <PaymentBadge method={d.payment} size="sm" />
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-forest-600">
                      {formatFcfa(d.rewardFcfa)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Toast de confirmation */}
      {toast && (
        <div className="fixed inset-x-0 bottom-4 z-[1100] mx-auto w-fit animate-fade-up px-4">
          <div className="flex items-center gap-3 rounded-2xl bg-forest-700 px-5 py-4 text-white shadow-card-hover">
            <CheckCircle2 className="text-gold-400" />
            <div className="text-sm">
              <p className="font-bold">Dépôt validé !</p>
              <p className="text-white/80">
                {formatFcfa(toast.rewardFcfa)} envoyés sur{' '}
                {toast.payment === 'WAVE' ? 'Wave' : 'Orange Money'}.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============== Conteneur ============== */
export default function CitizenApp() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser())

  if (!user) return <LoginScreen onLogin={setUser} />
  return (
    <ConnectedApp
      user={user}
      onLogout={() => {
        logout()
        setUser(null)
      }}
    />
  )
}
