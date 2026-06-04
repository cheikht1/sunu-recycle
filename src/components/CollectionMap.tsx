import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { COLLECTION_POINTS, DAKAR_CENTER } from '../data/collectionPoints'
import type { CollectionPoint } from '../lib/types'

// Icône personnalisée (DivIcon) — évite les problèmes de chemins d'images
// des marqueurs Leaflet par défaut sur GitHub Pages.
function makeIcon(active: boolean) {
  const color = active ? '#FFC107' : '#1B5E20'
  const ring = active ? '#1B5E20' : '#ffffff'
  return L.divIcon({
    className: '',
    html: `
      <div style="transform: translate(-50%, -100%);">
        <svg width="34" height="44" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 0C7.6 0 0 7.6 0 17c0 12 17 27 17 27s17-15 17-27C34 7.6 26.4 0 17 0z" fill="${color}" stroke="${ring}" stroke-width="2"/>
          <circle cx="17" cy="17" r="6.5" fill="${ring}"/>
        </svg>
      </div>`,
    iconSize: [34, 44],
    iconAnchor: [0, 0],
  })
}

export default function CollectionMap({
  selectedId,
  onSelect,
}: {
  selectedId?: string
  onSelect?: (point: CollectionPoint) => void
}) {
  return (
    <MapContainer
      center={DAKAR_CENTER}
      zoom={11}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
      className="rounded-2xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {COLLECTION_POINTS.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={makeIcon(p.id === selectedId)}
          eventHandlers={{ click: () => onSelect?.(p) }}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-bold text-forest-700">{p.name}</p>
              <p className="text-gray-600">
                {p.district} · {p.city}
              </p>
              {onSelect && (
                <button
                  className="mt-2 rounded-lg bg-forest-600 px-3 py-1 font-semibold text-white"
                  onClick={() => onSelect(p)}
                >
                  Choisir ce point
                </button>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
