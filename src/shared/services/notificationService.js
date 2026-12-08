import { apiRequest } from './api'

export const notificationService = {
  list: (page = 0, size = 20, unreadOnly = false) => apiRequest('/notifications?page=' + page + '&size=' + size + '&unreadOnly=' + unreadOnly),
  unreadCount: () => apiRequest('/notifications/unread-count'),
  read: (id) => apiRequest('/notifications/' + id + '/read', { method: 'PATCH' }),
  readAll: () => apiRequest('/notifications/read-all', { method: 'PATCH' }),
}
