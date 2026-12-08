import { apiRequest, body } from '../../../shared/services/api'

export const infoService = {
  publications: () => apiRequest('/public/publications'),
  maintenance: () => apiRequest('/public/maintenance'),
  cookies: () => apiRequest('/privacy/cookies'),
  saveCookies: (analytics, marketing) => apiRequest('/privacy/cookies', {
    method: 'PUT', ...body({ analytics, marketing }),
  }),
  sendSupport: (values) => apiRequest('/support/messages', { method: 'POST', ...body(values) }),
}
