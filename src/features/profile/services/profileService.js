import { apiRequest, body } from '../../../shared/services/api'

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
