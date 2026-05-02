import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../app/store/auth.store'
import { LoadingState } from '../components/common/LoadingState'

interface LocationState {
  from?: {
    pathname?: string
  }
}

export function PublicRoute({ children }: PropsWithChildren) {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const location = useLocation()
  const state = location.state as LocationState | null
  const redirectTo = state?.from?.pathname ?? '/dashboard'

  if (isInitializing) {
    return <LoadingState />
  }

  if (user) {
    return <Navigate replace to={redirectTo} />
  }

  return children
}
