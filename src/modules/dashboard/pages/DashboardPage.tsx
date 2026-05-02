import { useMemo } from 'react'
import { PageHeader } from '../../../components/common/PageHeader'
import { LoadingState } from '../../../components/common/LoadingState'
import { StatCard } from '../../../components/ui/StatCard'
import { usePatients } from '../../../hooks/usePatients'
import { getPatientSummary } from '../../../utils/patientAnalytics'

function DashboardPage() {
  const { loading, patients } = usePatients()
  const summary = useMemo(() => getPatientSummary(patients), [patients])
  const recentlyVisitedPatients = useMemo(
    () =>
      [...patients]
        .sort(
          (left, right) =>
            new Date(right.lastVisit).getTime() - new Date(left.lastVisit).getTime(),
        )
        .slice(0, 5),
    [patients],
  )

  return (
    <div className="space-y-6">
      <PageHeader
        description="Monitor operational health across patient records, care engagement, and visit recency."
        title="Dashboard"
      />
      {loading && patients.length === 0 ? (
        <LoadingState />
      ) : (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard helper="Total managed records" label="Total patients" value={summary.total} />
            <StatCard helper="Currently engaged" label="Active patients" value={summary.active} />
            <StatCard helper="Requires outreach" label="Inactive patients" value={summary.inactive} />
            <StatCard helper="Across all records" label="Average age" value={summary.averageAge} />
          </section>
          <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold text-slate-950">Recent visits</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {recentlyVisitedPatients.map((patient) => (
                <div
                  className="flex flex-col gap-2 px-5 py-4 md:flex-row md:items-center md:justify-between"
                  key={patient.id}
                >
                  <div>
                    <p className="font-semibold text-slate-950">{patient.name}</p>
                    <p className="text-sm capitalize text-slate-500">
                      {patient.age} years · {patient.gender}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-slate-700">
                    {patient.lastVisit}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default DashboardPage
