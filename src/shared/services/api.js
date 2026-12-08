const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

let csrfToken = null

export function getApiUrl(path) {
  if (!path) return path
  if (path.startsWith('http://') || path.startsWith('https://')) return path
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

/**
 * Esegue una richiesta al backend mantenendo la sessione HTTP.
 * Le operazioni di scrittura usano il token CSRF ottenuto dal backend.
 */
export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const headers = { ...options.headers }

  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    if (!csrfToken) {
      const csrf = await fetch(getApiUrl('/api/auth/csrf'), {
        credentials: 'include',
      })

      if (!csrf.ok) throw new ApiError('Impossibile inizializzare la sessione.', csrf.status)
      csrfToken = (await csrf.json()).token
    }

    headers['X-CSRF-TOKEN'] = csrfToken
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(getApiUrl('/api' + path), {
    ...options,
    method,
    headers,
    credentials: 'include',
  })

  if (response.status === 204) {
    if (method === 'POST' && path === '/auth/logout') csrfToken = null
    if (method === 'DELETE' && path === '/profile') csrfToken = null
    return null
  }

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('json') ? await response.json() : await response.text()

  if (!response.ok) {
    if (response.status === 403 && method !== 'GET') csrfToken = null
    const message = data?.detail || data?.message || data?.title || 'Si è verificato un errore.'
    throw new ApiError(message, response.status, data)
  }

  return data
}

const body = (value) => ({ body: JSON.stringify(value) })

export const authService = {
  csrf: () => apiRequest('/auth/csrf'),
  me: () => apiRequest('/auth/me'),
  login: (values) => apiRequest('/auth/login', { method: 'POST', ...body(values) }),
  register: (values) => apiRequest('/auth/register', { method: 'POST', ...body(values) }),
  logout: () => apiRequest('/auth/logout', { method: 'POST' }),
  forgotPassword: (email) => apiRequest('/auth/forgot-password', { method: 'POST', ...body({ email }) }),
  resetPassword: (token, newPassword) => apiRequest('/auth/reset-password', { method: 'POST', ...body({ token, newPassword }) }),
}

export const dashboardService = {
  get: () => apiRequest('/dashboard'),
  credits: () => apiRequest('/credits'),
  streak: () => apiRequest('/streak'),
}

export const gameService = {
  rules: () => apiRequest('/rules'),
  modes: () => apiRequest('/game-modes'),
  cards: (activeOnly = false) => apiRequest('/cards?activeOnly=' + activeOnly),
  card: (id) => apiRequest('/cards/' + id),
  decks: () => apiRequest('/decks'),
  deck: (id) => apiRequest('/decks/' + id),
  validateDeck: (cardIds, mode = 'BASE') => apiRequest('/decks/validate', { method: 'POST', ...body({ cardIds, mode }) }),
  saveDeck: (name, cardIds, mode = 'BASE', id = null) => apiRequest(id ? '/decks/' + id : '/decks', {
    method: id ? 'PUT' : 'POST',
    ...body({ name, cardIds, mode }),
  }),
  renameDeck: (id, name) => apiRequest('/decks/' + id, { method: 'PATCH', ...body({ name }) }),
  deleteDeck: (id) => apiRequest('/decks/' + id, { method: 'DELETE' }),
  collection: () => apiRequest('/collection'),
  matches: (page = 0, limit = 20) => apiRequest('/battles/history?page=' + page + '&limit=' + limit),
  match: (id) => apiRequest('/matches/' + id),
}

export const battleService = {
  challenges: () => apiRequest('/challenges'),
  send: (recipientId, deckId) => apiRequest('/challenges', { method: 'POST', ...body({ recipientId, deckId, mode: 'BASE' }) }),
  accept: (id, deckId) => apiRequest('/challenges/' + id + '/accept', { method: 'POST', ...body({ deckId }) }),
  reject: (id) => apiRequest('/challenges/' + id + '/reject', { method: 'POST' }),
  cancel: (id) => apiRequest('/challenges/' + id + '/cancel', { method: 'POST' }),
  progress: (id) => apiRequest('/challenges/' + id + '/progress'),
  players: (nickname) => apiRequest('/users?nickname=' + encodeURIComponent(nickname)),
}

export const tradeService = {
  list: (page = 0, limit = 20) => apiRequest('/trades?page=' + page + '&limit=' + limit),
  detail: (id) => apiRequest('/trades/' + id),
  tradableCards: (userId) => apiRequest('/users/' + userId + '/tradable-cards'),
  send: (recipientId, offeredCardId, requestedCardId) => apiRequest('/trades', {
    method: 'POST', ...body({ recipientId, offeredCardId, requestedCardId }),
  }),
  accept: (id) => apiRequest('/trades/' + id + '/accept', { method: 'POST' }),
  reject: (id) => apiRequest('/trades/' + id + '/reject', { method: 'POST' }),
  cancel: (id) => apiRequest('/trades/' + id + '/cancel', { method: 'POST' }),
}

export const shopService = {
  packs: () => apiRequest('/packs'),
  inventory: () => apiRequest('/inventory/packs'),
  buy: (packId) => apiRequest('/packs/' + packId + '/buy', { method: 'POST' }),
  open: (purchaseId) => apiRequest('/inventory/packs/' + purchaseId + '/open', { method: 'POST' }),
}

export const profileService = {
  get: () => apiRequest('/profile'),
  update: (values) => apiRequest('/profile', { method: 'PATCH', ...body(values) }),
  stats: () => apiRequest('/profile/stats'),
  changePassword: (currentPassword, newPassword) => apiRequest('/profile/password', {
    method: 'PUT', ...body({ currentPassword, newPassword }),
  }),
  delete: () => apiRequest('/profile', { method: 'DELETE', ...body({ confirmation: 'ELIMINA' }) }),
  uploadAvatar: (file) => {
    const form = new FormData()
    form.append('avatar', file)
    return apiRequest('/profile/avatar', { method: 'POST', body: form })
  },
  deleteAvatar: () => apiRequest('/profile/avatar', { method: 'DELETE' }),
}

export const notificationService = {
  list: (page = 0, size = 20, unreadOnly = false) => apiRequest('/notifications?page=' + page + '&size=' + size + '&unreadOnly=' + unreadOnly),
  unreadCount: () => apiRequest('/notifications/unread-count'),
  read: (id) => apiRequest('/notifications/' + id + '/read', { method: 'PATCH' }),
  readAll: () => apiRequest('/notifications/read-all', { method: 'PATCH' }),
}

export const infoService = {
  publications: () => apiRequest('/public/publications'),
  maintenance: () => apiRequest('/public/maintenance'),
  cookies: () => apiRequest('/privacy/cookies'),
  saveCookies: (analytics, marketing) => apiRequest('/privacy/cookies', {
    method: 'PUT', ...body({ analytics, marketing }),
  }),
  sendSupport: (values) => apiRequest('/support/messages', { method: 'POST', ...body(values) }),
}
