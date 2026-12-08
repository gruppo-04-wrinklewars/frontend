import { apiRequest, body } from '../../../shared/services/api'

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
