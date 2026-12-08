import { getAsset } from './getAsset'

const statusNames = {
  PENDING: 'waiting', IN_PROGRESS: 'accepted', ACCEPTED: 'accepted',
  DECLINED: 'denied', CANCELLED: 'denied', EXPIRED: 'expired', COUNTER_OFFERED: 'waiting',
}
const results = { VITTORIA: 'win', PAREGGIO: 'draw', SCONFITTA: 'loss' }

export const playerView = (nickname) => ({
  nickname: nickname || 'Giocatore',
  avatar: getAsset('avatars/fausto.png'),
})

const showDate = (date) => date ? new Date(date).toLocaleDateString('it-IT') : ''

export function matchView(match) {
  return {
    id: match.id,
    player: playerView(match.opponentName),
    date: showDate(match.createdAt),
    result: results[match.outcome],
    score: match.playerHousePoints + ' - ' + match.opponentHousePoints,
  }
}

export function challengeView(challenge, userId) {
  const sent = challenge.challengerId === userId
  return {
    ...challenge,
    player: playerView(sent ? challenge.opponentName : challenge.challengerName),
    date: showDate(challenge.createdAt),
    mode: challenge.mode === 'BASE' ? 'rissa' : 'acciacchi',
    status: statusNames[challenge.status],
    apiStatus: challenge.status,
  }
}

export function tradeView(trade, userId) {
  const sent = trade.senderId === userId
  return {
    ...trade,
    player: playerView(sent ? trade.recipientName : trade.senderName),
    date: showDate(trade.createdAt),
    status: statusNames[trade.status],
    apiStatus: trade.status,
    time: trade.expiresAt ? new Date(trade.expiresAt).toLocaleString('it-IT') : '',
    offered: trade.offeredModelId ? [trade.offeredModelId] : [],
    requested: trade.requestedCardId ? [trade.requestedCardId] : [],
  }
}
