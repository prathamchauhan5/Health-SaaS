import { useEffect, type PropsWithChildren } from 'react'
import { subscribeToAuthChanges } from '../../services/firebase/auth.service'
import { useAuthStore } from '../store/auth.store'

export function AuthProvider({ children }: PropsWithChildren) {
  const setUser = useAuthStore((state) => state.setUser)
  const setIsInitializing = useAuthStore((state) => state.setIsInitializing)

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {
      setUser(user)
      setIsInitializing(false)
    })

    return unsubscribe
  }, [setIsInitializing, setUser])

  return children
}
