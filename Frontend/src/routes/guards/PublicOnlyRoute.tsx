import type { ReactElement } from 'react'
import { Navigate } from 'react-router-dom'
import { hasAuthToken } from '../../config/auth'

type PublicOnlyRouteProps = {
  children: ReactElement
}

function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  if (hasAuthToken()) {
    return <Navigate to="/event" replace />
  }

  return children
}

export default PublicOnlyRoute
