import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useT } from '../i18n'

export default function Navbar() {
  const t = useT()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/app', label: t.nav.app, end: false },
    { to: '/dashboard', label: t.nav.dashboard, end: false },
    { to: '/partenaires', label: t.nav.partners, end: false },
  ]

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-forest-50 text-forest-700'
        : 'text-forest-900/70 hover:text-forest-700'
    }`

  return (
    <header className="sticky top-0 z-[1000] border-b border-forest-100 bg-sand/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/app" className="btn-primary ml-2 px-4 py-2 text-sm">
            {t.nav.start}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-forest-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-forest-100 bg-sand px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/app"
              className="btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              {t.nav.start}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
