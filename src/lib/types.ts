// Types partagés du POC SUNU RECYCLE

export type PlasticType = 'PET' | 'HDPE' | 'AUTRE'

export type PaymentMethod = 'WAVE' | 'ORANGE_MONEY'

export interface CollectionPoint {
  id: string
  name: string
  district: string // quartier / commune
  city: string
  lat: number
  lng: number
}

export interface User {
  id: string
  name: string
  phone: string // format +221...
  createdAt: string // ISO
}

export interface Deposit {
  id: string
  userId: string
  userName: string
  pointId: string
  pointName: string
  plasticType: PlasticType
  weightKg: number
  rewardFcfa: number
  payment: PaymentMethod
  createdAt: string // ISO
}
