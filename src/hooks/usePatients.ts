import { useEffect } from 'react'
import { usePatientStore } from '../modules/patients/store/patient.store'

export function usePatients() {
  const patients = usePatientStore((state) => state.patients)
  const loading = usePatientStore((state) => state.loading)
  const error = usePatientStore((state) => state.error)
  const fetchPatients = usePatientStore((state) => state.fetchPatients)

  useEffect(() => {
    if (patients.length === 0) {
      void fetchPatients()
    }
  }, [fetchPatients, patients.length])

  return { error, loading, patients }
}
