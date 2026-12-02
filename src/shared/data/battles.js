import { players } from './users'


/**
 * Battaglie di esempio (dati del mockup).
 * status: 'waiting' | 'accepted' | 'denied'
 * result: 'win' | 'draw' | 'loss'
 */

export const sentBattles = [
  { id: 1, player: players.faustin, date: 'Domani, 23.40', mode: 'acciacchi', status: 'waiting' },
  { id: 2, player: players.genna94, date: 'Oggi, 9.28', mode: 'acciacchi', status: 'accepted' },
  { id: 3, player: players.lucapiola, date: 'Venerdì, 19.46', mode: 'rissa', status: 'accepted' },
]


export const receivedBattles = [
  { id: 4, player: players.goat4lbei, date: 'Oggi, 21.09', mode: 'rissa', status: 'waiting' },
  { id: 5, player: players.assunta, date: 'Oggi, 19.03', mode: 'rissa', status: 'waiting' },
  { id: 6, player: players.maryyx, date: 'Oggi, 2.58', mode: 'acciacchi', status: 'waiting' },
]


export const battleHistory = [
  { id: 7, player: players.genna94, date: 'Oggi, 9.28', result: 'win', score: '9 - 4' },
  { id: 8, player: players.lucapiola, date: 'Venerdì, 19.46', result: 'loss', score: '4 - 6' },
  { id: 9, player: players.goat4lbei, date: 'Mercoledì, 6.45', result: 'win', score: '7 - 3' },
  { id: 10, player: players.assunta, date: 'Lunedì, 12.02', result: 'loss', score: '4 - 8' },
]
