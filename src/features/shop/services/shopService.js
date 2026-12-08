import { apiRequest } from '../../../shared/services/api'

export const shopService = {
  packs: () => apiRequest('/packs'),
  inventory: () => apiRequest('/inventory/packs'),
  buy: (packId) => apiRequest('/packs/' + packId + '/buy', { method: 'POST' }),
  open: (purchaseId) => apiRequest('/inventory/packs/' + purchaseId + '/open', { method: 'POST' }),
}
