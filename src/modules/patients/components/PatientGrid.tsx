import type { Patient } from '../types'
import { PatientCard } from './PatientCard'

interface PatientGridProps {
  patients: Patient[]
  onDelete: (id: string) => void
  onToggleStatus: (patient: Patient) => void
}

export function PatientGrid({
  onDelete,
  onToggleStatus,
  patients,
}: PatientGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {patients.map((patient) => (
        <PatientCard
          key={patient.id}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          patient={patient}
        />
      ))}
    </div>
  )
}
