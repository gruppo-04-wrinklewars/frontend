import { active, date, description, field, number, options, ranks, reason, rowOptions, select, text, toLocalInput } from './fields'

export const labels = {
  users: 'Utenti', elder_cards: 'Carte anziano', consumable_cards: 'Carte consumabile',
  cards: 'Catalogo carte', card_packs: 'Pacchetti', credit_transactions: 'Movimenti crediti',
  challenges: 'Sfide', trades: 'Scambi', roles: 'Ruoli', rarities: 'Rarità', factions: 'Fazioni',
  consumable_categories: 'Categorie consumabili', note_types: 'Tipi di nota',
  game_modes: 'Modalità di gioco', static_pages: 'Pubblicazioni'
}

export const csvTables = ['users', 'cards', 'elder_cards', 'consumable_cards', 'credit_transactions']

const id = { ...number('id', 'ID'), required: false }
const name = text('name', 'Nome', 255, false)
const state = select('state', 'Stato', [
  { value: 'active', label: 'Attivo' },
  { value: 'inactive', label: 'Disattivato' }
], false)

export const filters = {
  users: [id, text('nickname', 'Nickname', 255, false), select('role', 'Ruolo', options(Object.keys(ranks)), false),
    { ...state, options: [...state.options, { value: 'deleted', label: 'Eliminato' }] }],
  cards: [id, name],
  elder_cards: [id, name, { ...number('rarityId', 'ID rarità'), required: false },
    { ...number('factionId', 'ID fazione'), required: false }, state],
  consumable_cards: [id, name, state],
  credit_transactions: [id, { ...number('userId', 'ID utente'), required: false }]
}

export const cardKinds = ['elder_cards', 'consumable_cards']
export const createTables = [...cardKinds, 'card_packs', 'static_pages']

export function publicationKind(row) {
  if (row.slug?.startsWith('faq-')) return 'faq'
  if (row.slug?.startsWith('annuncio-')) return 'annuncio'
  return ''
}

export function rowActions(table, row, staff) {
  if (table === 'users') {
    return [
      ...(row.__canManage && ranks[staff.role] >= ranks.ADMIN ? [
        ['role', 'Cambia ruolo'], ['active', row.active ? 'Disattiva' : 'Riattiva'], ['erase', 'Elimina account']
      ] : []),
      ...(row.__canAdjustCredits ? [['credits', 'Rettifica crediti']] : []),
      ...(row.__canGift ? [['gift', 'Regala pacchetto']] : [])
    ]
  }

  if (row.__canManage && (cardKinds.includes(table) || table === 'card_packs')) {
    return [['edit', 'Modifica'], ['image', 'Carica immagine'], ...(row.imageUrl ? [['remove-image', 'Rimuovi immagine']] : [])]
  }

  return table === 'static_pages' && row.__canManage && publicationKind(row)
    ? [['edit', 'Modifica'], ['withdraw', 'Ritira pubblicazione']]
    : []
}

export function lookupsFor(table, action) {
  if (action === 'role') return ['roles']
  if (action === 'gift') return ['card_packs', 'game_modes']
  if (action !== 'create') return []
  if (table === 'elder_cards') return ['factions', 'rarities', 'note_types']
  if (table === 'consumable_cards') return ['consumable_categories', 'note_types']
  if (table === 'card_packs') return ['rarities', 'consumable_categories']
  return []
}

function publication(row) {
  const kind = row ? publicationKind(row) : 'faq'
  const group = row?.metaDescription?.split('|').map(value => value.trim()) || []
  return {
    path: row ? `/publications/${row.id}` : '/publications',
    initial: {
      kind, title: row?.title, content: row?.content, section: group[0], subsection: group[1], topic: group[2],
      publishAt: toLocalInput(row?.publishAt), expireAt: toLocalInput(row?.expireAt)
    },
    fields: values => [
      ...(row ? [] : [select('kind', 'Tipo', [{ value: 'faq', label: 'FAQ' }, { value: 'annuncio', label: 'Annuncio' }])]),
      text('title', 'Titolo', 255), text('content', 'Contenuto', 8000, true, 'textarea'),
      ...(values.kind === 'faq' ? [
        text('section', 'Sezione', 80), text('subsection', 'Sottosezione', 80), text('topic', 'Argomento', 80)
      ] : [
        { ...date('publishAt', 'Pubblica da (ora locale)'), omitUnchanged: !!row },
        { ...date('expireAt', 'Scade il (ora locale)'), omitUnchanged: !!row }
      ])
    ],
    body: ({ section, subsection, topic, ...values }) => ({
      ...values, kind: values.kind || kind,
      ...(section !== undefined ? { group: [section, subsection, topic].join(' | ') } : {})
    })
  }
}

function createCard(table, data) {
  return {
    path: `/catalog/${table}`,
    initial: { active: true },
    fields: values => [
      text('name', 'Nome', 100), text('nickname', 'Soprannome', 150, false), description,
      ...(table === 'elder_cards' ? [
        select('factionId', 'Fazione', rowOptions(data.factions)),
        select('rarityId', 'Rarità', rowOptions(data.rarities)),
        number('atk', 'Attacco', data.rarities.find(row => row.id === Number(values.rarityId))?.atkMin ?? 0,
          data.rarities.find(row => row.id === Number(values.rarityId))?.atkMax),
        number('hp', 'Punti vita', data.rarities.find(row => row.id === Number(values.rarityId))?.hpMin ?? 0,
          data.rarities.find(row => row.id === Number(values.rarityId))?.hpMax)
      ] : [
        select('categoryId', 'Categoria', rowOptions(data.consumable_categories)),
        text('effectCode', 'Codice effetto', 80), text('effectText', 'Effetto', 8000, true, 'textarea')
      ]),
      text('note', 'Nota', 8000, false, 'textarea'),
      ...(values.note?.trim() ? [select('noteTypeId', 'Tipo di nota', rowOptions(data.note_types))] : []),
      active
    ]
  }
}

function createPack(data) {
  return {
    path: '/packs',
    initial: { mode: 'BASE', active: true },
    fields: values => [
      text('name', 'Codice pacchetto', 100), text('displayName', 'Nome visibile', 100, false),
      description, number('priceCredits', 'Prezzo in crediti', 0),
      select('mode', 'Modalità', options(['BASE', 'AILMENTS'])), active,
      ...(values.mode === 'BASE' ? data.rarities : data.consumable_categories).map(row => ({
        ...number(`quantity-${values.mode}-${row.id}`, `Quantità · ${row.name || row.id}`, 0, 5), required: false
      }))
    ],
    body: values => {
      const quantities = {}
      const pack = {}
      for (const [key, value] of Object.entries(values)) {
        if (key.startsWith('quantity-')) {
          if (value) quantities[key.split('-')[2]] = value
        } else {
          pack[key] = value
        }
      }
      const total = Object.values(quantities).reduce((sum, value) => sum + value, 0)
      const required = pack.mode === 'BASE' ? 5 : 3
      if (total !== required) throw new Error(`La composizione richiede ${required} carte.`)
      return { ...pack, quantities }
    }
  }
}

function accountAction(action, row, staff, data) {
  const path = `/users/${row.id}`
  switch (action) {
    case 'role':
      return {
        path: `${path}/role`,
        fields: [select('roleId', 'Ruolo', rowOptions(data.roles.filter(role => ranks[role.name] < ranks[staff.role])))],
        initial: { roleId: row.roleId }
      }
    case 'active':
      return { path: `${path}/active`, fields: [], body: () => ({ active: !row.active }) }
    case 'erase':
      return { path, fields: [], method: 'DELETE', message: 'L’eliminazione dell’account è permanente.' }
    case 'credits':
      return { path: `${path}/credits`, fields: [number('amount', 'Importo (positivo o negativo)', -2147483647), reason] }
    case 'gift': {
      const base = data.game_modes.find(row => row.name === 'BASE')
      const packs = base ? data.card_packs.filter(row => row.active && row.gameModeId === base.id) : []
      return {
        path: `${path}/gift`, fields: [select('packId', 'Pacchetto BASE attivo', rowOptions(packs)), reason],
        method: 'POST', disabled: !packs.length, message: packs.length ? '' : 'Nessun pacchetto BASE attivo.'
      }
    }
  }
}

export function editorConfig(table, action, row, staff, data) {
  if (table === 'users') return accountAction(action, row, staff, data)
  if (table === 'static_pages') {
    if (action === 'withdraw') return { path: `/publications/${row.id}`, method: 'DELETE', fields: [] }
    return publication(row)
  }
  if (action === 'create') return table === 'card_packs' ? createPack(data) : createCard(table, data)

  const pack = table === 'card_packs'
  const path = pack ? `/packs/${row.id}` : `/catalog/${table}/${row.id}`
  if (action === 'remove-image') return { path: `${path}/image`, method: 'DELETE', fields: [] }
  if (action === 'image') return {
    path: `${path}/image`,
    fields: [field('image', 'Immagine PNG, JPEG o WebP · max 10 MiB', {
      type: 'file', required: true, accept: 'image/png,image/jpeg,image/webp'
    })],
    body: ({ image }) => {
      if (image.size > 10485760) throw new Error('L’immagine supera 10 MiB.')
      const data = new FormData()
      data.append('image', image)
      return data
    }
  }

  return {
    path,
    fields: [active, description, ...(pack ? [number('priceCredits', 'Prezzo in crediti', 0)] : [])],
    initial: { active: row.active, description: row.description, priceCredits: row.priceCredits }
  }
}
