import { create } from 'zustand'
import {
  addPatient as addPatientApi,
  deletePatient as deletePatientApi,
  getPatients,
  updatePatient as updatePatientApi,
} from '../../../services/api/patient.api'
import type { Patient, PatientDraft, PatientUpdate } from '../types'

interface PatientState {
  patients: Patient[]
  loading: boolean
  error: string | null
  fetchPatients: () => Promise<void>
  addPatient: (patient: PatientDraft) => Promise<Patient>
  updatePatient: (id: string, updates: PatientUpdate) => Promise<void>
  deletePatient: (id: string) => Promise<void>
}

export const usePatientStore = create<PatientState>((set) => ({
  patients: [],
  loading: false,
  error: null,
  fetchPatients: async () => {
    set({ loading: true, error: null })
    try {
      const patients = await getPatients()
      set({ patients })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to load patients'
      set({ error: message })
    } finally {
      set({ loading: false })
    }
  },
  addPatient: async (patientDraft) => {
    set({ loading: true, error: null })
    try {
      const createdPatient = await addPatientApi(patientDraft)
      set((state) => ({ patients: [createdPatient, ...state.patients] }))
      return createdPatient
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to add patient'
      set({ error: message })
      throw error
    } finally {
      set({ loading: false })
    }
  },
  updatePatient: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const updatedPatient = await updatePatientApi(id, updates)
      set((state) => ({
        patients: state.patients.map((patient) =>
          patient.id === id ? updatedPatient : patient,
        ),
      }))
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to update patient'
      set({ error: message })
      throw error
    } finally {
      set({ loading: false })
    }
  },
  deletePatient: async (id) => {
    set({ loading: true, error: null })
    try {
      await deletePatientApi(id)
      set((state) => ({
        patients: state.patients.filter((patient) => patient.id !== id),
      }))
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to delete patient'
      set({ error: message })
      throw error
    } finally {
      set({ loading: false })
    }
  },
}))
