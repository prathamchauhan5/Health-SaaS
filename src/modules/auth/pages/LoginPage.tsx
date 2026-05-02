import { LoginForm } from '../components/LoginForm'
import { Link } from 'react-router-dom'

export function LoginPage() {
  return (
    <main className="grid min-h-screen bg-slate-50 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-0 lg:py-0">
      <section className="flex items-center justify-center">
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            CareOps
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950">
            Sign in to healthcare operations
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Access patient operations, executive dashboards, and care analytics.
          </p>
          <div className="mt-8">
            <LoginForm />
            <p className="mt-4 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <Link className="font-medium text-teal-700 hover:underline" to="/signup">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="hidden bg-teal-900 px-12 py-16 text-white lg:flex lg:flex-col lg:justify-end">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-200">
            B2B Healthcare SaaS
          </p>
          <h2 className="mt-4 text-4xl font-bold">
            Operational visibility for patient-centered teams.
          </h2>
          <p className="mt-5 text-base text-teal-50">
            Centralize patient status, visit recency, and cohort analytics in one
            secure clinical workspace.
          </p>
        </div>
      </section>
    </main>
  )
}
