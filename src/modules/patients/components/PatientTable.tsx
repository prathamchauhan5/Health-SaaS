import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import type { Patient } from '../types'

interface PatientTableProps {
  patients: Patient[]
  onDelete: (id: string) => void
  onToggleStatus: (patient: Patient) => void
}

export function PatientTable({
  onDelete,
  onToggleStatus,
  patients,
}: PatientTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Age</th>
              <th className="px-4 py-3 font-semibold">Gender</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Last visit</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-950">
                  {patient.name}
                </td>
                <td className="px-4 py-4 text-slate-600">{patient.age}</td>
                <td className="px-4 py-4 capitalize text-slate-600">
                  {patient.gender}
                </td>
                <td className="px-4 py-4">
                  <Badge tone={patient.status === 'active' ? 'success' : 'muted'}>
                    {patient.status}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {patient.lastVisit}
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <Button
                      onClick={() => onToggleStatus(patient)}
                      variant="secondary"
                    >
                      Toggle
                    </Button>
                    <Button onClick={() => onDelete(patient.id)} variant="danger">
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
