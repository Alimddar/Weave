import { Link } from 'react-router-dom'

type NotFoundPageViewProps = {
  fallbackPath: string
}

function NotFoundPageView({ fallbackPath }: NotFoundPageViewProps) {
  return (
    <section className="page">
      <h1>404</h1>
      <p>Axtardigin sehife tapilmadi.</p>
      <Link to={fallbackPath}>Geri qayit</Link>
    </section>
  )
}

export default NotFoundPageView
