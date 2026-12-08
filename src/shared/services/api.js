const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

let csrfToken = null

export function getApiUrl(path) {
  if (!path) return path
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return API_URL + (path.startsWith('/') ? path : '/' + path)
}

