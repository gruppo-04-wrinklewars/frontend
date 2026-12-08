import { apiRequest } from '../../../shared/services/api'

export const dashboardService = {
  get: () => apiRequest('/dashboard'),
  credits: () => apiRequest('/credits'),
  streak: () => apiRequest('/streak'),
}
