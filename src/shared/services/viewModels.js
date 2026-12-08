import { getAsset } from '../utils/getAsset'
const cardAssets = import.meta.glob('../../assets/cards/*.png', { eager: true, import: 'default' })
const packCodes = { MEMORIES: 'ricordi', MEDALS: 'medaglie', RELICS: 'reliquie', DRAWER: 'cassetto' }
const kinds = { PORCELAIN: ['porcellana','Porcellana'], SILVER: ['argento','Argento'], GOLD: ['oro','Oro'], DIAMOND: ['diamante','Diamante'], 'Rimedi della nonna': ['pillola','Rimedio'], Imprevisti: ['pericolo','Imprevisto'], 'Cimeli di famiglia': ['orologio','Cimelio'] }
export function packView(p) {
  const local = packCodes[p.code || p.pack]
  return { ...p, name: p.displayName || (local ? local[0].toUpperCase()+local.slice(1) : p.code || p.pack), image: p.imageUrl || (local ? getAsset('packs/' + local + '.png') : getAsset('cards/retro.png')), soon: !p.enabled, content: (p.content || []).map(x => ({ icon: kinds[x.kind]?.[0] || 'pillola', label: x.count + ' ' + (kinds[x.kind]?.[1] || x.kind) })) }
}
export function cardView(c) {
  const factions = { WISE: 'saggi', GRUMBLERS: 'brontoloni', NOSTALGIC: 'nostalgici', FORGETFUL: 'smemorati' }
  return { ...c, nickname: c.nickname || '', faction: factions[c.faction] || '', rarity: kinds[c.rarity]?.[0] || '', image: c.imageUrl || Object.entries(cardAssets).find(([key]) => key.split('/').pop().startsWith(c.id + '-'))?.[1] || getAsset('cards/retro.png') }
}
const date = value => value ? new Date(value).toLocaleString('it-IT', { timeZone: 'Europe/Rome' }) : ''
export const battleView = b => ({ ...b, player: { nickname: b.opponentName }, date: date(b.createdAt), result: { VITTORIA:'win', PAREGGIO:'draw', SCONFITTA:'loss' }[b.outcome], score: b.playerHousePoints + ' - ' + b.opponentHousePoints })
export const tradeView = (t, id) => ({ ...t, player: { nickname: t.senderId === id ? t.recipientName : t.senderName }, date: date(t.completedAt || t.createdAt), status: { PENDING:'waiting', COUNTER_OFFERED:'waiting', ACCEPTED:'accepted', DECLINED:'denied', CANCELLED:'cancelled', EXPIRED:'expired' }[t.status] })
export function weekView(weekly) {
  return (weekly?.days || []).map((d,i,all) => ({ day: ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'][i], state: d.accessed ? (d.date === weekly.today ? 'streak' : 'done') : 'todo', line: d.accessed ? (all[i+1]?.accessed ? 'full' : 'half') : 'empty' }))
}
