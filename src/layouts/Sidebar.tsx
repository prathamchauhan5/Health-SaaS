import { NavLink } from 'react-router-dom'

interface NavigationItem {
  label: string
  to: string
}

const navigationItems: NavigationItem[] = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Patients', to: '/patients' },
  { label: 'Analytics', to: '/analytics' },
]

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-5 py-6 lg:block">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          CareOps
        </p>
        <h2 className="mt-2 text-lg font-bold text-slate-950">Healthcare SaaS</h2>
      </div>
      <nav className="space-y-1">
        {navigationItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              `block rounded-md px-3 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-teal-50 text-teal-800'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
              }`
            }
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
