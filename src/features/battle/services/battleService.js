import { apiRequest, body } from '../../../shared/services/api'

export const battleService = {
  challenges: () => apiRequest('/challenges'),
  send: (recipientId, deckId) => apiRequest('/challenges', {
    method: 'POST', ...body({ recipientId: String(recipientId), deckId: String(deckId), mode: 'BASE' }),
  }),
  automatic: (deckId) => apiRequest('/challenges/automatic', {
    method: 'POST', ...body({ deckId: String(deckId), mode: 'BASE' }),
  }),
  accept: (id, deckId) => apiRequest('/challenges/' + id + '/accept', {
    method: 'POST', ...body({ deckId: String(deckId) }),
  }),
  reject: (id) => apiRequest('/challenges/' + id + '/reject', { method: 'POST' }),
  cancel: (id) => apiRequest('/challenges/' + id + '/cancel', { method: 'POST' }),
  progress: (id) => apiRequest('/challenges/' + id + '/progress'),
  challenge: (id) => apiRequest('/challenges/' + id),
  modes: () => apiRequest('/game-modes'),
  matches: (page = 0, limit = 20) => apiRequest('/battles/history?page=' + page + '&limit=' + limit),
  match: (id) => apiRequest('/matches/' + id),
}
