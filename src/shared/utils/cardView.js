import { getApiUrl } from '../services/api'
import { getAsset } from './getAsset'
import { cards } from '../data/cards'

const images = new Map(cards.map((card) => [card.name.toLocaleLowerCase('it-IT'), card.image]))

export function cardView(card) {
  return {
    ...card,
    nickname: card.nickname || card.category || '',
    image: images.get(card.name.toLocaleLowerCase('it-IT'))
      || (card.imageUrl ? getApiUrl(card.imageUrl) : getAsset('cards/retro.png')),
  }
}

export const factionNames = { WISE: 'saggi', GRUMBLERS: 'brontoloni', NOSTALGIC: 'nostalgici', FORGETFUL: 'smemorati' }
export const rarityNames = { PORCELAIN: 'porcellana', SILVER: 'argento', GOLD: 'oro', DIAMOND: 'diamante' }
