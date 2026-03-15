import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockGoogleLogin, mockLogin } from '../../../api/authApi'
import { setAuthToken } from '../../../config/auth'
import LoginPageView from './LoginPageView'

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Xeta bash verdi.'
}

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const loginMutation = useMutation({
    mutationFn: mockLogin,
    onSuccess: (data) => {
      setAuthToken(data.token)
      navigate('/event', { replace: true })
    },
  })

  const googleLoginMutation = useMutation({
    mutationFn: mockGoogleLogin,
    onSuccess: (data) => {
      setAuthToken(data.token)
      navigate('/event', { replace: true })
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    loginMutation.mutate({
      email: form.email.trim(),
      password: form.password,
    })
  }

  function handleGoogleLogin() {
    googleLoginMutation.mutate()
  }

  const errorMessage = loginMutation.isError
    ? getErrorMessage(loginMutation.error)
    : googleLoginMutation.isError
      ? getErrorMessage(googleLoginMutation.error)
      : null

  return (
    <LoginPageView
      email={form.email}
      password={form.password}
      onEmailChange={(value) =>
        setForm((current) => ({ ...current, email: value }))
      }
      onPasswordChange={(value) =>
        setForm((current) => ({ ...current, password: value }))
      }
      onSubmit={handleSubmit}
      onGoogleLogin={handleGoogleLogin}
      isSubmitting={loginMutation.isPending}
      isGoogleSubmitting={googleLoginMutation.isPending}
      errorMessage={errorMessage}
    />
  )
}

export default LoginPage
