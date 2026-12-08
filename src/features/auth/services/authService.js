import { apiRequest, body } from '../../../shared/services/api'

export const authService = {
  me: () => apiRequest('/auth/me'),
  login: (values) => apiRequest('/auth/login', { method: 'POST', ...body(values) }),
  register: (values) => apiRequest('/auth/register', { method: 'POST', ...body(values) }),
  logout: () => apiRequest('/auth/logout', { method: 'POST' }),
  forgotPassword: (email) => apiRequest('/auth/forgot-password', { method: 'POST', ...body({ email }) }),
  resetPassword: (token, newPassword) => apiRequest('/auth/reset-password', { method: 'POST', ...body({ token, newPassword }) }),
}
