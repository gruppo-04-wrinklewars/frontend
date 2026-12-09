import { getApiUrl } from '../../../shared/services/api'

export function withQuery(path, values = {}) {
  const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value != null && value !== ''))
  return query.size ? `${path}?${query}` : path
}

async function request(path, options = {}) {
  const response = await fetch(getApiUrl(path), { credentials: 'include', cache: 'no-store', ...options })

  if (!response.ok) {
    const problem = await response.json().catch(() => null)
    const error = new Error(problem?.detail || problem?.message || `Richiesta non riuscita (HTTP ${response.status})`)
    error.status = response.status
    throw error
  }

  if (response.status === 204) return
  const type = response.headers.get('content-type') || ''
  if (type.includes('text/csv')) return response.blob()
  if (!type.includes('json')) {
    if (response.status === 200 && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(options.method) && (await response.text()) === '') return
    throw new Error('Risposta inattesa. Verifica il collegamento al backend.')
  }
  return response.json()
}

export const get = request

export function read(path, query, signal) {
  return get(withQuery(`/api/backoffice${path}`, query), { signal })
}

export async function send(path, method, data) {
  const { token } = await get('/api/auth/csrf')
  const headers = { 'X-CSRF-TOKEN': token }
  const multipart = data instanceof FormData
  if (data !== undefined && !multipart) headers['Content-Type'] = 'application/json'

  return request(path, {
    method,
    headers,
    body: multipart ? data : JSON.stringify(data)
  })
}

export function change(path, method, data) {
  return send(`/api/backoffice${path}`, method, data)
}

export async function exportCsv(path, query, name) {
  const blob = await read(path, query)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `wrinkle-wars-${name}.csv`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
