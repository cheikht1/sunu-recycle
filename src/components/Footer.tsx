import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-16 bg-forest-700 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 max-w-xs text-sm">
            La plateforme sénégalaise qui transforme vos déchets plastiques en
            revenus, payés instantanément par mobile money.
          </p>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 font-bold text-white">Navigation</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-gold-400">Accueil</Link></li>
            <li><Link to="/app" className="hover:text-gold-400">Espace citoyen</Link></li>
            <li><Link to="/dashboard" className="hover:text-gold-400">Tableau de bord</Link></li>
            <li><Link to="/partenaires" className="hover:text-gold-400">Partenaires</Link></li>
          </ul>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 font-bold text-white">Contact</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-gold-400" /> Dakar, Sénégal</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-gold-400" /> Sans smartphone : composez le #SUNU# (USSD)</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-gold-400" /> contact@sunurecycle.sn</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} SUNU RECYCLE — POC de démonstration · Licence MIT
      </div>
    </footer>
  )
}
