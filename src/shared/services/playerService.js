import { apiRequest } from './api'

export const playerService = {
  players: (nickname) => apiRequest('/users?nickname=' + encodeURIComponent(nickname)),
}
