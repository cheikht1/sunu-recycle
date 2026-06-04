import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { Loader2 } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'

// Pages lourdes (Leaflet, Recharts) chargées à la demande pour alléger
// le premier chargement sur connexions lentes.
const CitizenApp = lazy(() => import('./pages/CitizenApp'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Partners = lazy(() => import('./pages/Partners'))

// Remonte en haut à chaque changement de route.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="grid h-[60vh] place-items-center text-forest-600">
      <Loader2 className="animate-spin" size={32} />
    </div>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/app" element={<CitizenApp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/partenaires" element={<Partners />} />
            <Route path="*" element={<Landing />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
