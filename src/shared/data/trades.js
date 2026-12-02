import { players } from './users'


/**
 * Scambi di esempio (dati del mockup).
 * status attivi: 'waiting' | 'accepted' | 'denied'
 * status chiusi: 'accepted' | 'denied' | 'expired'
 * offered / requested: id delle carte del catalogo
 */

export const sentTrades = [
  { id: 1, player: players.lucapiola, date: 'Domani, 20.04', status: 'waiting', offered: [7, 13], requested: [14] },
  { id: 2, player: players.lucapiola, date: 'Domenica, 14.46', status: 'accepted', offered: [11], requested: [4] },
  { id: 3, player: players.goat4lbei, date: 'Venerdì, 17.05', status: 'accepted', offered: [2], requested: [3] },
]


export const receivedTrades = [
  { id: 4, player: players.maryyx, date: 'Oggi, 18.53', time: '23h 17m', status: 'waiting', offered: [7, 13], requested: [14] },
  { id: 5, player: players.assunta, date: 'Domenica, 9.00', time: '8h 02m', status: 'waiting', offered: [4], requested: [11] },
  { id: 6, player: players.genna94, date: 'Sabato, 19.31', time: '2h 45m', status: 'waiting', offered: [5], requested: [2] },
]


export const tradeHistory = [
  { id: 7, player: players.lucapiola, date: 'Domenica, 14.46', status: 'accepted' },
  { id: 8, player: players.assunta, date: 'Domenica, 9.00', status: 'expired' },
  { id: 9, player: players.genna94, date: 'Sabato, 19.31', status: 'denied' },
  { id: 10, player: players.goat4lbei, date: 'Venerdì, 17.05', status: 'accepted' },
]
