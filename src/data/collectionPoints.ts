import type { CollectionPoint } from '../lib/types'

// Points de collecte fictifs SUNU RECYCLE avec coordonnées GPS réelles
// de quartiers de l'agglomération de Dakar.
export const COLLECTION_POINTS: CollectionPoint[] = [
  {
    id: 'pt-plateau',
    name: 'Point SUNU — Plateau Centre',
    district: 'Plateau',
    city: 'Dakar',
    lat: 14.6708,
    lng: -17.4357,
  },
  {
    id: 'pt-medina',
    name: 'Point SUNU — Médina Marché',
    district: 'Médina',
    city: 'Dakar',
    lat: 14.6829,
    lng: -17.4516,
  },
  {
    id: 'pt-yoff',
    name: 'Point SUNU — Yoff Plage',
    district: 'Yoff',
    city: 'Dakar',
    lat: 14.7521,
    lng: -17.4889,
  },
  {
    id: 'pt-almadies',
    name: 'Point SUNU — Almadies',
    district: 'Almadies',
    city: 'Dakar',
    lat: 14.7405,
    lng: -17.5172,
  },
  {
    id: 'pt-parcelles',
    name: 'Point SUNU — Parcelles Assainies U15',
    district: 'Parcelles Assainies',
    city: 'Dakar',
    lat: 14.7677,
    lng: -17.4279,
  },
  {
    id: 'pt-grandyoff',
    name: 'Point SUNU — Grand Yoff',
    district: 'Grand Yoff',
    city: 'Dakar',
    lat: 14.7295,
    lng: -17.4596,
  },
  {
    id: 'pt-pikine',
    name: 'Point SUNU — Pikine Centre',
    district: 'Pikine',
    city: 'Pikine',
    lat: 14.7549,
    lng: -17.3969,
  },
  {
    id: 'pt-guediawaye',
    name: 'Point SUNU — Guédiawaye Marché',
    district: 'Guédiawaye',
    city: 'Guédiawaye',
    lat: 14.7726,
    lng: -17.4061,
  },
  {
    id: 'pt-rufisque',
    name: 'Point SUNU — Rufisque Gare',
    district: 'Rufisque',
    city: 'Rufisque',
    lat: 14.7156,
    lng: -17.2736,
  },
  {
    id: 'pt-ouakam',
    name: 'Point SUNU — Ouakam Mosquée',
    district: 'Ouakam',
    city: 'Dakar',
    lat: 14.7244,
    lng: -17.4905,
  },
]

// Centre de carte par défaut (vue d'ensemble de l'agglomération de Dakar)
export const DAKAR_CENTER: [number, number] = [14.7228, -17.44]
