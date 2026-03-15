import { Link } from 'react-router-dom'

type ErrorPageViewProps = {
  fallbackPath: string
}

function ErrorPageView({ fallbackPath }: ErrorPageViewProps) {
  return (
    <section className="page error-page">
      <p className="error-code">404</p>
      <h1>Sehv Route Secildi</h1>
      <p>Yazdiginiz URL movcud deyil. Zehmet olmasa duzgun route secin.</p>
      <Link to={fallbackPath} className="error-back-link">
        Ana sehifeye qayit
      </Link>
    </section>
  )
}

export default ErrorPageView
