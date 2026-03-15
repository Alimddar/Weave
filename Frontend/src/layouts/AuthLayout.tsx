import { Outlet, useLocation, useSearchParams } from 'react-router-dom'

const LOGIN_MESSAGE =
  "Your community is still in motion. Step back in and find who's waiting to meet you."

const REGISTER_MESSAGE =
  "Tell us who you are - our AI finds where you fit and who you'll spark the best conversations with."

function AuthLayout() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const mode = searchParams.get('mode')

  const authText =
    mode === 'register' || location.pathname.includes('/register')
      ? REGISTER_MESSAGE
      : LOGIN_MESSAGE

  return (
    <div className="auth-shell">
      <aside className="auth-panel" aria-hidden="true">
        <h2>Build. Ship. Repeat.</h2>
        <p>{authText}</p>
      </aside>
      <main className="auth-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AuthLayout
