import { hasAuthToken } from '../../config/auth'
import NotFoundPageView from './NotFoundPageView'

function NotFoundPage() {
  const fallbackPath = hasAuthToken() ? '/event' : '/auth/login?mode=login'

  return <NotFoundPageView fallbackPath={fallbackPath} />
}

export default NotFoundPage
