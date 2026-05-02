import { create } from 'zustand'
import type { AuthUser } from '../../modules/auth/types'

interface AuthState {
  user: AuthUser | null
  isInitializing: boolean
  setUser: (user: AuthUser | null) => void
  setIsInitializing: (isInitializing: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => set({ user }),
  setIsInitializing: (isInitializing) => set({ isInitializing }),
}))
