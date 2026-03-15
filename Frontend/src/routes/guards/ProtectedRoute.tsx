import type { ReactElement } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { hasAuthToken } from '../../config/auth'

type ProtectedRouteProps = {
  children: ReactElement
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation()

  if (!hasAuthToken()) {
    return (
      <Navigate
        to="/auth/login?mode=login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return children
}

export default ProtectedRoute
