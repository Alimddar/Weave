import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import GoogleIcon from '../../../assets/icons8-google.svg'

type RegisterFormState = {
  name: string
  surname: string
  username: string
  age: string
  email: string
  password: string
}

type RegisterPageViewProps = {
  form: RegisterFormState
  onFormChange: (field: keyof RegisterFormState, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onGoogleRegister: () => void
  isSubmitting: boolean
  isGoogleSubmitting: boolean
  errorMessage: string | null
}

function RegisterPageView({
  form,
  onFormChange,
  onSubmit,
  onGoogleRegister,
  isSubmitting,
  isGoogleSubmitting,
  errorMessage,
}: RegisterPageViewProps) {
  const isBusy = isSubmitting || isGoogleSubmitting

  return (
    <section className="auth-card-wrap">
      <div className="auth-card">
        <h1>Register</h1>
        <p className="auth-subtitle">Create new account and continue.</p>

        <form className="auth-form" onSubmit={onSubmit}>
          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            type="text"
            autoComplete="given-name"
            required
            value={form.name}
            onChange={(event) => onFormChange('name', event.target.value)}
          />

          <label htmlFor="register-surname">Surname</label>
          <input
            id="register-surname"
            type="text"
            autoComplete="family-name"
            required
            value={form.surname}
            onChange={(event) => onFormChange('surname', event.target.value)}
          />

          <label htmlFor="register-username">Username</label>
          <input
            id="register-username"
            type="text"
            autoComplete="username"
            required
            value={form.username}
            onChange={(event) => onFormChange('username', event.target.value)}
          />

          <label htmlFor="register-age">Age</label>
          <input
            id="register-age"
            type="number"
            min={1}
            max={120}
            required
            value={form.age}
            onChange={(event) => onFormChange('age', event.target.value)}
          />

          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => onFormChange('email', event.target.value)}
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={form.password}
            onChange={(event) => onFormChange('password', event.target.value)}
          />

          <button type="submit" disabled={isBusy}>
            {isSubmitting ? 'Loading...' : 'Register'}
          </button>
        </form>

        <div className="auth-divider" aria-hidden="true">
          <span>or</span>
        </div>

        <button
          type="button"
          className="auth-google-btn"
          disabled={isBusy}
          onClick={onGoogleRegister}
        >
          <img src={GoogleIcon} alt="Google logo" width={25} height={25} />
          {isGoogleSubmitting ? 'Connecting...' : 'Register with Google'}
        </button>

        {errorMessage ? (
          <p className="auth-error" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <p className="auth-switch">
          Has an account? <Link to="/auth/login?mode=login">Login</Link>
        </p>
      </div>
    </section>
  )
}

export default RegisterPageView
