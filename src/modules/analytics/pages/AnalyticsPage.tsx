import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { LoadingState } from '../../../components/common/LoadingState'
import { PageHeader } from '../../../components/common/PageHeader'
import { usePatients } from '../../../hooks/usePatients'
import {
  getGenderDistribution,
  getPatientSummary,
  getStatusDistribution,
} from '../../../utils/patientAnalytics'

const chartColors = ['#0f766e', '#0891b2', '#64748b']

function AnalyticsPage() {
  const { loading, patients } = usePatients()
  const summary = useMemo(() => getPatientSummary(patients), [patients])
  const statusData = useMemo(() => getStatusDistribution(patients), [patients])
  const genderData = useMemo(() => getGenderDistribution(patients), [patients])

  return (
    <div className="space-y-6">
      <PageHeader
        description="Derived analytics are generated from patient state as if records were returned by a backend service."
        title="Analytics"
      />
      {loading && patients.length === 0 ? (
        <LoadingState />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-950">
                Active vs inactive patients
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {summary.active} active out of {summary.total} total records.
              </p>
            </div>
            <div className="h-80">
              <ResponsiveContainer height="100%" width="100%">
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0f766e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-950">
                Gender distribution
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Cohort composition across active and inactive records.
              </p>
            </div>
            <div className="h-80">
              <ResponsiveContainer height="100%" width="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    dataKey="value"
                    innerRadius={70}
                    nameKey="label"
                    outerRadius={110}
                    paddingAngle={4}
                  >
                    {genderData.map((entry, index) => (
                      <Cell
                        fill={chartColors[index % chartColors.length]}
                        key={entry.label}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {genderData.map((item, index) => (
                <div className="flex items-center gap-2 text-sm" key={item.label}>
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: chartColors[index % chartColors.length] }}
                  />
                  <span className="font-medium text-slate-700">
                    {item.label}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default AnalyticsPage
