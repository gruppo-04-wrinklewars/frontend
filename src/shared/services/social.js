import { api } from './api'
export async function findPlayer(value) {
  const name = String(value || '').trim()
  if (!name) throw new Error('Inserisci il nickname o ID del giocatore.')
  if (/^\d+$/.test(name)) return api('/users/' + name)
  const players = await api('/users?nickname=' + encodeURIComponent(name))
  const player = players.find(p => p.displayName.toLocaleLowerCase('it-IT') === name.toLocaleLowerCase('it-IT'))
  if (!player) throw new Error('Giocatore non trovato.')
  return player
}
export async function allTrades() {
  const result = new Map()
  for (let page=0;;page++) {
    const items = await api('/trades?page='+page+'&limit=100')
    for (const item of items) result.set(item.id,item)
    if (items.length < 100) return [...result.values()]
  }
}
export const deckView = d => ({ ...d, cards: d.cardIds.length })
export const challengeView = (c,id) => ({...c, player:{nickname:c.challengerId===id?c.opponentName:c.challengerName}, date:new Date(c.createdAt).toLocaleString('it-IT',{timeZone:'Europe/Rome'}), mode:c.mode==='BASE'?'rissa':'acciacchi', status:c.status==='PENDING'?'waiting':c.status==='IN_PROGRESS'?'accepted':'denied', originalStatus:c.status })
