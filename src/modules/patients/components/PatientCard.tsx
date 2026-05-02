import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import type { Patient } from '../types'

interface PatientCardProps {
  patient: Patient
  onDelete: (id: string) => void
  onToggleStatus: (patient: Patient) => void
}

export function PatientCard({
  onDelete,
  onToggleStatus,
  patient,
}: PatientCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-950">{patient.name}</h3>
          <p className="mt-1 text-sm capitalize text-slate-500">
            {patient.age} years · {patient.gender}
          </p>
        </div>
        <Badge tone={patient.status === 'active' ? 'success' : 'muted'}>
          {patient.status}
        </Badge>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-slate-500">Patient ID</dt>
          <dd className="mt-1 font-semibold text-slate-900">{patient.id}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Last visit</dt>
          <dd className="mt-1 font-semibold text-slate-900">{patient.lastVisit}</dd>
        </div>
      </dl>
      <div className="mt-5 flex gap-2">
        <Button
          className="flex-1"
          onClick={() => onToggleStatus(patient)}
          variant="secondary"
        >
          Toggle status
        </Button>
        <Button onClick={() => onDelete(patient.id)} variant="danger">
          Delete
        </Button>
      </div>
    </article>
  )
}
