const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

let csrfRequest = null

export function getApiUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path
  return API_URL + (path.startsWith('/') ? path : '/' + path)
}

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

async function request(path, options) {
  let response
  try {
    response = await fetch(getApiUrl('/api' + path), {
      ...options,
      credentials: 'include',
    })
  } catch {
    throw new ApiError('Impossibile raggiungere il server. Riprova tra poco.', 0)
  }

  if (response.status === 204) return null

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('json') ? await response.json() : null
  if (!response.ok) {
    const message = data?.detail || data?.message || data?.title || 'Il server non ha completato la richiesta.'
    throw new ApiError(message, response.status, data)
  }

  if (data === null) throw new ApiError('Risposta non valida dal server.', response.status)
  return data
}

export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const headers = { ...options.headers }

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    // Il token appartiene alla sessione corrente. Condividi solo la lettura in corso.
    if (!csrfRequest) {
      csrfRequest = request('/auth/csrf', { cache: 'no-store' }).finally(() => { csrfRequest = null })
    }
    const { token } = await csrfRequest
    if (!token) throw new ApiError('Impossibile inizializzare la sessione.', 0)
    headers['X-CSRF-TOKEN'] = token
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  return request(path, { ...options, method, headers })
}

export const body = (value) => ({ body: JSON.stringify(value) })
