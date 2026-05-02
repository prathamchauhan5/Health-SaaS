import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../app/store/auth.store'
import { Button } from '../components/ui/Button'
import { logout } from '../services/firebase/auth.service'

const mobileNavigation = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Patients', to: '/patients' },
  { label: 'Analytics', to: '/analytics' },
]

export function Header() {
  const user = useAuthStore((state) => state.user)

  return (
    <header className="border-b border-slate-200 bg-white px-4 py-4 md:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-950">
            {user?.email ?? 'Clinical operations'}
          </p>
          <p className="text-xs text-slate-500">Enterprise patient management</p>
        </div>
        <nav className="flex gap-2 overflow-x-auto lg:hidden">
          {mobileNavigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-semibold ${
                  isActive ? 'bg-teal-50 text-teal-800' : 'text-slate-600'
                }`
              }
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button onClick={() => void logout()} variant="secondary">
          Sign out
        </Button>
      </div>
    </header>
  )
}
