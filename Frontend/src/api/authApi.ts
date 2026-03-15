import { endpoints } from './endpoints'
import { apiClient } from './httpClient'

export type LoginPayload = {
  email: string
  password: string
}

export type RegisterPayload = {
  name: string
  surname: string
  username: string
  age: number
  email: string
  password: string
}

export type AuthResponse = {
  token: string
  user: {
    name: string
    surname: string
    age: number
    email: string
  }
}

type JsonServerUser = RegisterPayload & { id: number }

type GoogleUser = {
  id: number
  name: string
  surname: string
  age: number
  email: string
}

function buildToken(seed: string): string {
  return `fake-token-${btoa(`${seed}-${Date.now()}`)}`
}

export async function loginRequest(payload: LoginPayload): Promise<AuthResponse> {
  const normalizedEmail = payload.email.trim().toLowerCase()

  if (!normalizedEmail || !payload.password) {
    throw new Error('Email and password are required.')
  }

  const users = await apiClient.get<JsonServerUser[]>(
    `${endpoints.auth.users}?email=${encodeURIComponent(normalizedEmail)}`,
  )
  const matchedUser = users.find((user) => user.password === payload.password)

  if (!matchedUser) {
    throw new Error('Email or password is incorrect.')
  }

  return {
    token: buildToken(matchedUser.email),
    user: {
      name: matchedUser.name,
      surname: matchedUser.surname,
      age: matchedUser.age,
      email: matchedUser.email,
    },
  }
}

export async function registerRequest(payload: RegisterPayload): Promise<AuthResponse> {
  const normalizedEmail = payload.email.trim().toLowerCase()

  if (
    !payload.name.trim() ||
    !payload.surname.trim() ||
    !payload.username.trim() ||
    !normalizedEmail ||
    !payload.password
  ) {
    throw new Error('Butun fieldler doldurulmalidir.')
  }

  const existingUsers = await apiClient.get<JsonServerUser[]>(
    `${endpoints.auth.users}?email=${encodeURIComponent(normalizedEmail)}`,
  )

  if (existingUsers.length) {
    throw new Error('Bu email artiq qeydiyyatdan kecib.')
  }

  const createdUser = await apiClient.post<JsonServerUser, Omit<JsonServerUser, 'id'>>(
    endpoints.auth.users,
    {
      name: payload.name.trim(),
      surname: payload.surname.trim(),
      username: payload.username.trim(),
      age: payload.age,
      email: normalizedEmail,
      password: payload.password,
    },
  )

  return {
    token: buildToken(createdUser.email),
    user: {
      name: createdUser.name,
      surname: createdUser.surname,
      age: createdUser.age,
      email: createdUser.email,
    },
  }
}

export async function mockLogin(payload: LoginPayload): Promise<AuthResponse> {
  return loginRequest(payload)
}

export async function mockRegister(payload: RegisterPayload): Promise<AuthResponse> {
  return registerRequest(payload)
}

export async function mockGoogleLogin(): Promise<AuthResponse> {
  const googleProfiles = await apiClient.get<GoogleUser[]>(endpoints.auth.googleProfile)
  const profile = googleProfiles[0]

  if (!profile) {
    throw new Error('Google profile data not found.')
  }

  return {
    token: buildToken(profile.email),
    user: {
      name: profile.name,
      surname: profile.surname,
      age: profile.age,
      email: profile.email,
    },
  }
}
