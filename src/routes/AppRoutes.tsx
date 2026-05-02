import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LoadingState } from '../components/common/LoadingState'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../modules/auth/pages/LoginPage'
import { SignUpPage } from '../modules/auth/pages/SignUpPage'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'

const DashboardPage = lazy(() => import('../modules/dashboard/pages/DashboardPage'))
const PatientsPage = lazy(() => import('../modules/patients/pages/PatientsPage'))
const AnalyticsPage = lazy(() => import('../modules/analytics/pages/AnalyticsPage'))

export function AppRoutes() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Routes>
        <Route
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
          path="/login"
        />
        <Route
          element={
            <PublicRoute>
              <SignUpPage />
            </PublicRoute>
          }
          path="/signup"
        />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route element={<Navigate replace to="/dashboard" />} path="/" />
          <Route element={<DashboardPage />} path="/dashboard" />
          <Route element={<PatientsPage />} path="/patients" />
          <Route element={<AnalyticsPage />} path="/analytics" />
        </Route>
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </Suspense>
  )
}
