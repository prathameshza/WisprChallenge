export type Visit = {
  kind: 'visit' | 'other'
  id: string
  raw: string
  patient: string
  symptoms: string[]
  duration: string
  pregnancy: string
  vaccine: string
  medicines: string
  nextVisit: string
  redFlags: string[]
  danger: boolean
  dangerNotes: string[]
  createdAt: number
  synced: boolean
}
