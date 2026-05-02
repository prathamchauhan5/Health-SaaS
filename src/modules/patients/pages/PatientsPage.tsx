import { useState } from 'react'
import { EmptyState } from '../../../components/common/EmptyState'
import { LoadingState } from '../../../components/common/LoadingState'
import { PageHeader } from '../../../components/common/PageHeader'
import { usePatients } from '../../../hooks/usePatients'
import {
  notifyNewPatientAdded,
  requestNotificationPermission,
} from '../../../services/notification.service'
import type { Patient, PatientDraft, ViewMode } from '../types'
import { PatientForm } from '../components/PatientForm'
import { PatientGrid } from '../components/PatientGrid'
import { PatientTable } from '../components/PatientTable'
import { ViewModeToggle } from '../components/ViewModeToggle'
import { usePatientStore } from '../store/patient.store'

function PatientsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const { error, loading, patients } = usePatients()
  const addPatient = usePatientStore((state) => state.addPatient)
  const updatePatient = usePatientStore((state) => state.updatePatient)
  const deletePatient = usePatientStore((state) => state.deletePatient)

  const handleAddPatient = async (patient: PatientDraft) => {
    await addPatient(patient)
    const permission = await requestNotificationPermission()

    if (permission === 'granted') {
      await notifyNewPatientAdded()
    }
  }

  const handleToggleStatus = (patient: Patient) => {
    void updatePatient(patient.id, {
      status: patient.status === 'active' ? 'inactive' : 'active',
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={<ViewModeToggle onChange={setViewMode} value={viewMode} />}
        description="Manage patient records through a typed store backed by simulated asynchronous API calls."
        title="Patients"
      />
      <PatientForm disabled={loading} onSubmit={handleAddPatient} />
      {error ? (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}
      {loading && patients.length === 0 ? <LoadingState /> : null}
      {!loading && patients.length === 0 ? (
        <EmptyState
          message="Create a patient record to populate the clinical workspace."
          title="No patients found"
        />
      ) : null}
      {patients.length > 0 && viewMode === 'grid' ? (
        <PatientGrid
          onDelete={(id) => void deletePatient(id)}
          onToggleStatus={handleToggleStatus}
          patients={patients}
        />
      ) : null}
      {patients.length > 0 && viewMode === 'list' ? (
        <PatientTable
          onDelete={(id) => void deletePatient(id)}
          onToggleStatus={handleToggleStatus}
          patients={patients}
        />
      ) : null}
    </div>
  )
}

export default PatientsPage
