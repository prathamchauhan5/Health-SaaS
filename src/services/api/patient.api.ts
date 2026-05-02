import { patientsMock } from '../../modules/patients/data/patients.mock'
import type {
  Patient,
  PatientDraft,
  PatientUpdate,
} from '../../modules/patients/types'

let patientsDb: Patient[] = [...patientsMock]

const NETWORK_DELAY_MS = 450

function simulateNetwork<T>(payload: T): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), NETWORK_DELAY_MS)
  })
}

function clonePatient(patient: Patient): Patient {
  return { ...patient }
}

export async function getPatients(): Promise<Patient[]> {
  return simulateNetwork(patientsDb.map(clonePatient))
}

export async function addPatient(patient: PatientDraft): Promise<Patient> {
  const createdPatient: Patient = {
    ...patient,
    id: crypto.randomUUID(),
  }

  patientsDb = [createdPatient, ...patientsDb]
  return simulateNetwork(clonePatient(createdPatient))
}

export async function updatePatient(
  id: string,
  updates: PatientUpdate,
): Promise<Patient> {
  const existingPatient = patientsDb.find((patient) => patient.id === id)

  if (!existingPatient) {
    throw new Error('Patient not found')
  }

  const updatedPatient: Patient = { ...existingPatient, ...updates }
  patientsDb = patientsDb.map((patient) =>
    patient.id === id ? updatedPatient : patient,
  )

  return simulateNetwork(clonePatient(updatedPatient))
}

export async function deletePatient(id: string): Promise<string> {
  patientsDb = patientsDb.filter((patient) => patient.id !== id)
  return simulateNetwork(id)
}
