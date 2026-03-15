import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import GoogleIcon from '../../../assets/icons8-google.svg'



type LoginPageViewProps = {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onGoogleLogin: () => void
  isSubmitting: boolean
  isGoogleSubmitting: boolean
  errorMessage: string | null
}

function LoginPageView({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onGoogleLogin,
  isSubmitting,
  isGoogleSubmitting,
  errorMessage,
}: LoginPageViewProps) {
  const isBusy = isSubmitting || isGoogleSubmitting

  return (
    <section className="auth-card-wrap">
      <div className="auth-card">
        <h1>Login</h1>
        <p className="auth-subtitle">Login to your account and continue.</p>

        <form className="auth-form" onSubmit={onSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="email@example.com"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="********"
            autoComplete="current-password"
            minLength={6}
            required
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
          />

          <button type="submit" disabled={isBusy}>
            {isSubmitting ? 'Loading...' : 'Login'}
          </button>
        </form>

        <div className="auth-divider" aria-hidden="true">
          <span>or</span>
        </div>

        <button
          type="button"
          className="auth-google-btn"
          disabled={isBusy}
          onClick={onGoogleLogin}
        >
          <img src={GoogleIcon} alt="Google logo" width={25} height={25} />
          
          {isGoogleSubmitting ? 'Connecting...' : 'Login with Google'}
        </button>

        {errorMessage ? (
          <p className="auth-error" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <p className="auth-switch">
          Hasn't account? <Link to="/auth/register?mode=register">Register</Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPageView
