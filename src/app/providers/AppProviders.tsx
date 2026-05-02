import { useEffect, type PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { registerServiceWorker } from '../../services/notification.service'
import { AuthProvider } from './AuthProvider'

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    void registerServiceWorker()
  }, [])

  return (
    <BrowserRouter>
      <AuthProvider>{children}</AuthProvider>
    </BrowserRouter>
  )
}
