const TOKEN_COOKIE_KEY = 'hackathon_token'
const TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 7

function getCookieValue(key: string): string | null {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const matcher = new RegExp(`(?:^|; )${escapedKey}=([^;]*)`)
  const match = document.cookie.match(matcher)

  return match ? decodeURIComponent(match[1]) : null
}

export function getAuthToken(): string | null {
  return getCookieValue(TOKEN_COOKIE_KEY)
}

export function hasAuthToken(): boolean {
  return Boolean(getAuthToken())
}

export function setAuthToken(token: string): void {
  document.cookie = `${TOKEN_COOKIE_KEY}=${encodeURIComponent(token)}; path=/; max-age=${TOKEN_MAX_AGE_SECONDS}; samesite=lax`
}

export function clearAuthToken(): void {
  document.cookie = `${TOKEN_COOKIE_KEY}=; path=/; max-age=0; samesite=lax`
}
