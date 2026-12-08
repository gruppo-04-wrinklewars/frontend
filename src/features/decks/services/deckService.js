import { apiRequest, body } from '../../../shared/services/api'

export const deckService = {
  decks: () => apiRequest('/decks'),
  deck: (id) => apiRequest('/decks/' + id),
  validateDeck: (cardIds, mode = 'BASE') => apiRequest('/decks/validate', { method: 'POST', ...body({ cardIds, mode }) }),
  saveDeck: (name, cardIds, mode = 'BASE', id = null) => apiRequest(id ? '/decks/' + id : '/decks', {
    method: id ? 'PUT' : 'POST',
    ...body({ name, cardIds, mode }),
  }),
  renameDeck: (id, name) => apiRequest('/decks/' + id, { method: 'PATCH', ...body({ name }) }),
  deleteDeck: (id) => apiRequest('/decks/' + id, { method: 'DELETE' }),
}
