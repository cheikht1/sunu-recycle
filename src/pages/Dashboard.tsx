import { useMemo } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import {
  Scale,
  Coins,
  Users,
  PackageOpen,
  Trophy,
  RotateCcw,
} from 'lucide-react'
import { getDeposits, getUsers, resetData } from '../lib/storage'
import { PLASTIC_LABELS, formatFcfa, formatKg } from '../lib/format'
import type { PlasticType } from '../lib/types'

const PLASTIC_COLORS: Record<PlasticType, string> = {
  PET: '#1B5E20',
  HDPE: '#4e9d56',
  AUTRE: '#FFC107',
}

function KpiCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Scale
  label: string
  value: string
  accent: string
}) {
  return (
    <div className="card flex items-center gap-4">
      <span className={`grid h-12 w-12 place-items-center rounded-2xl ${accent}`}>
        <Icon />
      </span>
      <div>
        <p className="text-sm text-forest-900/60">{label}</p>
        <p className="text-2xl font-extrabold text-forest-700">{value}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const deposits = useMemo(() => getDeposits(), [])
  const users = useMemo(() => getUsers(), [])

  const totalKg = deposits.reduce((s, d) => s + d.weightKg, 0)
  const totalFcfa = deposits.reduce((s, d) => s + d.rewardFcfa, 0)

  // Évolution sur 30 jours (kg/jour)
  const series = useMemo(() => {
    const days: { date: string; kg: number; fcfa: number }[] = []
    const now = new Date()
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(now.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      const label = d.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
      })
      const dayDeposits = deposits.filter(
        (dep) => dep.createdAt.slice(0, 10) === key,
      )
      days.push({
        date: label,
        kg: Math.round(dayDeposits.reduce((s, dep) => s + dep.weightKg, 0) * 10) / 10,
        fcfa: dayDeposits.reduce((s, dep) => s + dep.rewardFcfa, 0),
      })
    }
    return days
  }, [deposits])

  // Top 5 points
  const topPoints = useMemo(() => {
    const map = new Map<string, { name: string; kg: number; count: number }>()
    for (const d of deposits) {
      const cur = map.get(d.pointId) ?? {
        name: d.pointName.replace('Point SUNU — ', ''),
        kg: 0,
        count: 0,
      }
      cur.kg += d.weightKg
      cur.count += 1
      map.set(d.pointId, cur)
    }
    return [...map.values()].sort((a, b) => b.kg - a.kg).slice(0, 5)
  }, [deposits])

  // Répartition par type
  const byType = useMemo(() => {
    const types: PlasticType[] = ['PET', 'HDPE', 'AUTRE']
    return types
      .map((t) => ({
        name: PLASTIC_LABELS[t],
        type: t,
        value: Math.round(
          deposits
            .filter((d) => d.plasticType === t)
            .reduce((s, d) => s + d.weightKg, 0) * 10,
        ) / 10,
      }))
      .filter((x) => x.value > 0)
  }, [deposits])

  function handleReset() {
    if (
      confirm(
        'Réinitialiser toutes les données de démonstration ? (recharge le seed)',
      )
    ) {
      resetData()
      window.location.reload()
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-forest-700">
            Tableau de bord municipal
          </h1>
          <p className="text-sm text-forest-900/60">
            Suivi en temps réel de la collecte sur l’agglomération de Dakar.
          </p>
        </div>
        <button onClick={handleReset} className="btn-outline px-4 py-2 text-sm">
          <RotateCcw size={16} /> Réinitialiser la démo
        </button>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={Scale}
          label="Plastique collecté"
          value={formatKg(totalKg)}
          accent="bg-forest-50 text-forest-600"
        />
        <KpiCard
          icon={Coins}
          label="FCFA distribués"
          value={formatFcfa(totalFcfa)}
          accent="bg-gold-50 text-gold-600"
        />
        <KpiCard
          icon={Users}
          label="Citoyens recycleurs"
          value={String(users.length)}
          accent="bg-forest-50 text-forest-600"
        />
        <KpiCard
          icon={PackageOpen}
          label="Dépôts enregistrés"
          value={String(deposits.length)}
          accent="bg-gold-50 text-gold-600"
        />
      </div>

      {/* Évolution 30 jours */}
      <div className="mt-8 card">
        <h2 className="mb-4 font-bold text-forest-700">
          Évolution de la collecte (30 derniers jours)
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ left: -20, right: 10 }}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1B5E20" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#1B5E20" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef6ee" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: '#666' }}
                interval={4}
              />
              <YAxis tick={{ fontSize: 11, fill: '#666' }} />
              <Tooltip
                formatter={(v: number) => [`${v} kg`, 'Collecté']}
                contentStyle={{ borderRadius: 12, border: '1px solid #d6ead7' }}
              />
              <Area
                type="monotone"
                dataKey="kg"
                stroke="#1B5E20"
                strokeWidth={2.5}
                fill="url(#grad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Top 5 points */}
        <div className="card">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-forest-700">
            <Trophy size={18} className="text-gold-500" /> Top 5 des points de
            collecte
          </h2>
          <ul className="space-y-3">
            {topPoints.map((p, i) => {
              const max = topPoints[0]?.kg || 1
              return (
                <li key={p.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-semibold text-forest-700">
                      {i + 1}. {p.name}
                    </span>
                    <span className="text-forest-900/60">
                      {formatKg(p.kg)} · {p.count} dépôts
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-forest-50">
                    <div
                      className="h-full rounded-full bg-forest-500"
                      style={{ width: `${(p.kg / max) * 100}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Donut par type */}
        <div className="card">
          <h2 className="mb-4 font-bold text-forest-700">
            Répartition par type de plastique
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={byType}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {byType.map((entry) => (
                    <Cell
                      key={entry.type}
                      fill={PLASTIC_COLORS[entry.type]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `${v} kg`} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-forest-900/50">
        Données calculées en direct depuis localStorage (seed de démonstration +
        vos propres dépôts).
      </p>
    </div>
  )
}
