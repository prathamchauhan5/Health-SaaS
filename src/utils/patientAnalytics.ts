import type { Patient, PatientGender, PatientStatus } from '../modules/patients/types'

export interface PatientMetric {
  label: string
  value: number
}

export interface PatientSummary {
  total: number
  active: number
  inactive: number
  averageAge: number
}

export function getPatientSummary(patients: Patient[]): PatientSummary {
  const total = patients.length
  const active = patients.filter((patient) => patient.status === 'active').length
  const inactive = total - active
  const ageTotal = patients.reduce((sum, patient) => sum + patient.age, 0)

  return {
    total,
    active,
    inactive,
    averageAge: total === 0 ? 0 : Math.round(ageTotal / total),
  }
}

export function getStatusDistribution(patients: Patient[]): PatientMetric[] {
  const statusLabels: Record<PatientStatus, string> = {
    active: 'Active',
    inactive: 'Inactive',
  }

  return (Object.keys(statusLabels) as PatientStatus[]).map((status) => ({
    label: statusLabels[status],
    value: patients.filter((patient) => patient.status === status).length,
  }))
}

export function getGenderDistribution(patients: Patient[]): PatientMetric[] {
  const genderLabels: Record<PatientGender, string> = {
    male: 'Male',
    female: 'Female',
    other: 'Other',
  }

  return (Object.keys(genderLabels) as PatientGender[]).map((gender) => ({
    label: genderLabels[gender],
    value: patients.filter((patient) => patient.gender === gender).length,
  }))
}
