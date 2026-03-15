import { env } from '../config/env'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type RequestOptions = {
  method: HttpMethod
  body?: unknown
  headers?: HeadersInit
}

async function request<T>(path: string, options: RequestOptions): Promise<T> {
  const response = await fetch(`${env.baseUrl}${path}`, {
    method: options.method,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    let message = 'Request failed'

    try {
      const errorPayload = (await response.json()) as { message?: string }
      if (errorPayload.message) {
        message = errorPayload.message
      }
    } catch {
      message = response.statusText || message
    }

    throw new Error(message)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export const apiClient = {
  get<T>(path: string, headers?: HeadersInit): Promise<T> {
    return request<T>(path, { method: 'GET', headers })
  },
  post<T, B>(path: string, body: B, headers?: HeadersInit): Promise<T> {
    return request<T>(path, { method: 'POST', body, headers })
  },
  put<T, B>(path: string, body: B, headers?: HeadersInit): Promise<T> {
    return request<T>(path, { method: 'PUT', body, headers })
  },
  patch<T, B>(path: string, body: B, headers?: HeadersInit): Promise<T> {
    return request<T>(path, { method: 'PATCH', body, headers })
  },
  delete<T>(path: string, headers?: HeadersInit): Promise<T> {
    return request<T>(path, { method: 'DELETE', headers })
  },
}
