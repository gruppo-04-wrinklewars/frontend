export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status }
}
export async function api(endpoint, method = 'GET', body) {
  const headers = { Accept: 'application/json' }
  if (!['GET', 'HEAD'].includes(method)) {
    const { token } = await api('/auth/csrf')
    headers['X-CSRF-TOKEN'] = token
  }
  if (body !== undefined && !(body instanceof FormData)) headers['Content-Type'] = 'application/json'
  const response = await fetch('/api' + endpoint, { method, headers, credentials: 'same-origin', cache: 'no-store', ...(body === undefined ? {} : { body: body instanceof FormData ? body : JSON.stringify(body) }) })
  const content = response.headers.get('content-type') || ''
  const data = response.status !== 204 && content.includes('json') ? await response.json() : null
  if (!response.ok) {
    if (response.status === 401 && !endpoint.startsWith('/auth/')) window.dispatchEvent(new Event('ww:session-expired'))
    throw new ApiError(response.status, data?.detail || data?.message || 'Operazione non riuscita (' + response.status + ').')
  }
  if (response.status !== 204 && data === null) throw new ApiError(response.status, 'Risposta del server non valida.')
  return data
}
export function adaptUser(user) {
  return user ? { ...user, firstName: user.name || user.displayName, lastName: user.surname || '', nickname: user.displayName, avatar: user.avatarUpdatedAt ? '/api/users/' + user.id + '/avatar?v=' + encodeURIComponent(user.avatarUpdatedAt) : undefined } : null
}
export function validatePassword(password) {
  return typeof password === 'string' && Array.from(password).length >= 8 && new TextEncoder().encode(password).length <= 72
}
export function returnPath(value) {
  return typeof value === 'string' && /^\/(dashboard|battaglia|partita|mazzi|collezione|scambi|negozio|profilo|informazioni)(?:[/?#]|$)/.test(value) ? value : '/dashboard'
}
