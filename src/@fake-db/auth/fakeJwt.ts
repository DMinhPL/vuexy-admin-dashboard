// Browser-safe JWT-like helper for the fake backend.
// `jsonwebtoken` v9 is Node-only (relies on Node's crypto/Buffer), which Next 16 / Turbopack
// no longer polyfills in the browser. This mock only needs a token that carries a payload and
// an expiry, so it uses a simple keyed hash instead of real HMAC. Do NOT use outside the mock.

type Payload = { [key: string]: any; iat?: number; exp?: number }

const base64UrlEncode = (str: string) =>
  btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

const base64UrlDecode = (str: string) => {
  const base64 = str.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)

  return decodeURIComponent(escape(atob(padded)))
}

// FNV-1a hash — good enough to detect tampering in a fake backend
const hash = (input: string) => {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }

  return (h >>> 0).toString(16)
}

// Supports values like 60, '60', '30s', '5m', '2h', '7d'
const toSeconds = (value: string | number) => {
  if (typeof value === 'number') return value
  const match = /^(\d+)\s*([smhd]?)$/i.exec(value.trim())
  if (!match) return undefined
  const n = Number(match[1])
  const unit = match[2].toLowerCase()
  const multiplier = unit === 'm' ? 60 : unit === 'h' ? 3600 : unit === 'd' ? 86400 : 1

  return n * multiplier
}

const sign = (payload: Payload, secret: string, options?: { expiresIn?: string | number }) => {
  const now = Math.floor(Date.now() / 1000)
  const body: Payload = { ...payload, iat: now }
  const expiresIn = options?.expiresIn !== undefined ? toSeconds(options.expiresIn) : undefined
  if (expiresIn !== undefined) body.exp = now + expiresIn

  const header = base64UrlEncode(JSON.stringify({ alg: 'FAKE', typ: 'JWT' }))
  const content = base64UrlEncode(JSON.stringify(body))
  const signature = hash(`${header}.${content}.${secret}`)

  return `${header}.${content}.${signature}`
}

const decode = (token: string): Payload | null => {
  try {
    const [, content] = token.split('.')

    return JSON.parse(base64UrlDecode(content))
  } catch {
    return null
  }
}

const verify = (token: string, secret: string): { error: string | null; payload: Payload | null } => {
  const parts = (token || '').split('.')
  if (parts.length !== 3) return { error: 'Malformed token', payload: null }

  const [header, content, signature] = parts
  if (hash(`${header}.${content}.${secret}`) !== signature) return { error: 'Invalid signature', payload: null }

  const payload = decode(token)
  if (!payload) return { error: 'Invalid payload', payload: null }
  if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return { error: 'Token expired', payload }

  return { error: null, payload }
}

const fakeJwt = { sign, verify, decode }

export default fakeJwt
