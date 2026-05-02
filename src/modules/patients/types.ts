export type PatientGender = 'male' | 'female' | 'other'
export type PatientStatus = 'active' | 'inactive'
export type ViewMode = 'grid' | 'list'

export interface Patient {
  id: string
  name: string
  age: number
  gender: PatientGender
  status: PatientStatus
  lastVisit: string
}

export type PatientDraft = Omit<Patient, 'id'>
export type PatientUpdate = Partial<PatientDraft>
