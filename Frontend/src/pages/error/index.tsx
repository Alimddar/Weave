import { hasAuthToken } from '../../config/auth'
import ErrorPageView from './ErrorPageView'

function ErrorPage() {
  const fallbackPath = hasAuthToken() ? '/events' : '/auth/login?mode=login'

  return <ErrorPageView fallbackPath={fallbackPath} />
}

export default ErrorPage
