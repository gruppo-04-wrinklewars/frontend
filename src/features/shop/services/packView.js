import { packs } from '../../../shared/data/packs'
import { getAsset } from '../../../shared/utils/getAsset'
import { getApiUrl } from '../../../shared/services/api'

const packIds = { MEMORIES: 'ricordi', MEDALS: 'medaglie', RELICS: 'reliquie', DRAWER: 'cassetto' }
const icons = {
  PORCELAIN: 'porcellana', SILVER: 'argento', GOLD: 'oro', DIAMOND: 'diamante',
  'Rimedi della nonna': 'pillola', Imprevisti: 'pericolo', 'Cimeli di famiglia': 'orologio',
}

export function packView(pack) {
  const art = packs.find((item) => item.id === packIds[pack.code])
  return {
    ...pack,
    name: pack.displayName || art?.name || pack.code,
    image: art?.image || (pack.imageUrl ? getApiUrl(pack.imageUrl) : getAsset('packs/ricordi.png')),
    soon: !pack.enabled,
    content: (pack.content || []).map((item) => ({
      icon: icons[item.kind] || 'pillola',
      label: item.count + ' ' + item.kind,
    })),
  }
}
