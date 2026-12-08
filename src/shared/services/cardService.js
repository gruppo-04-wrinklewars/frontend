import { apiRequest } from './api'

export const cardService = {
  rules: () => apiRequest('/rules'),
  cards: (activeOnly = false) => apiRequest('/cards?activeOnly=' + activeOnly),
  card: (id) => apiRequest('/cards/' + id),
  collection: () => apiRequest('/collection'),
}
