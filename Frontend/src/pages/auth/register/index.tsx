import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockGoogleLogin, mockRegister } from '../../../api/authApi'
import { setAuthToken } from '../../../config/auth'
import RegisterPageView from './RegisterPageView'

type RegisterFormState = {
  name: string
  surname: string
  username: string
  age: string
  email: string
  password: string
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Xeta bash verdi.'
}

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<RegisterFormState>({
    name: '',
    surname: '',
    username: '',
    age: '',
    email: '',
    password: '',
  })

  const registerMutation = useMutation({
    mutationFn: mockRegister,
    onSuccess: (data) => {
      setAuthToken(data.token)
      navigate('/event', { replace: true })
    },
  })

  const googleRegisterMutation = useMutation({
    mutationFn: mockGoogleLogin,
    onSuccess: (data) => {
      setAuthToken(data.token)
      navigate('/event', { replace: true })
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    registerMutation.mutate({
      name: form.name.trim(),
      surname: form.surname.trim(),
      username: form.username.trim(),
      age: Number(form.age),
      email: form.email.trim(),
      password: form.password,
    })
  }

  function handleFormChange(field: keyof RegisterFormState, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleGoogleRegister() {
    googleRegisterMutation.mutate()
  }

  const errorMessage = registerMutation.isError
    ? getErrorMessage(registerMutation.error)
    : googleRegisterMutation.isError
      ? getErrorMessage(googleRegisterMutation.error)
      : null

  return (
    <RegisterPageView
      form={form}
      onFormChange={handleFormChange}
      onSubmit={handleSubmit}
      onGoogleRegister={handleGoogleRegister}
      isSubmitting={registerMutation.isPending}
      isGoogleSubmitting={googleRegisterMutation.isPending}
      errorMessage={errorMessage}
    />
  )
}

export default RegisterPage
