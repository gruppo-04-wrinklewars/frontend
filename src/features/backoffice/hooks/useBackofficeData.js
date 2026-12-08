import { useCallback, useEffect, useMemo, useState } from 'react'
import { read } from '../api/backoffice'

export default function useBackofficeData(load) {
  const [result, setResult] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    load(controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ load, version, data })
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ load, version, error })
    })

    return () => controller.abort()
  }, [load, version])

  const current = result?.load === load && result.version === version ? result : null
  return { data: current?.data, error: current?.error, loading: !current, reload: () => setVersion(value => value + 1) }
}

// Read-only pagination adapter: the server limits individual pages to 100 records.
export async function readPaged(path, query, page, size, signal) {
  if (size !== 'all') return read(path, { ...query, page, size: Number(size) }, signal)
  const first = await read(path, { ...query, page: 0, size: 100 }, signal)
  const rows = [...first.items]
  for (let index = 1; index < first.totalPages; index++) {
    const next = await read(path, { ...query, page: index, size: 100 }, signal)
    rows.push(...next.items)
  }
  const items = [...new Map(rows.map(row => [row.id, row])).values()]
  return { ...first, items, page: 0, size: Math.max(items.length, 1), total: items.length, totalPages: items.length ? 1 : 0 }
}

const collator = new Intl.Collator('it-IT', { numeric: true, sensitivity: 'base' })
const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('it-IT')
const aliases = { OPENED: 'Aperto', IN_PROGRESS: 'In lavorazione', RESOLVED: 'Risolto', CLOSED: 'Chiuso', CREATE: 'Creazione', UPDATE: 'Modifica', DELETE: 'Eliminazione', REPLY: 'Risposta', EXPORT: 'Esportazione' }
function searchable(value) {
  if (value == null) return ''
  if (typeof value === 'boolean') return value ? 'true sì' : 'false no'
  if (typeof value === 'object') return Object.entries(value).filter(([key]) => !key.startsWith('__') && key !== 'imageUrl').map(([, item]) => searchable(item)).join(' ')
  return `${value} ${aliases[value] || ''}`
}

export function filterAndSort(rows, keyword, order) {
  const terms = normalize(keyword).trim().split(/\s+/).filter(Boolean)
  const result = terms.length ? rows.filter(row => {
    const haystack = normalize(searchable(row))
    return terms.every(term => haystack.includes(term))
  }) : [...rows]
  if (!order || order === 'default') return result
  const [field, direction] = order.split('|')
  return result.sort((a, b) => {
    const x = a[field], y = b[field]
    const missing = v => v == null || v === ''
    if (missing(x) || missing(y)) return Number(missing(x)) - Number(missing(y))
    const comparison = typeof x === 'number' && typeof y === 'number' ? x - y
      : typeof x === 'boolean' && typeof y === 'boolean' ? Number(x) - Number(y)
      : collator.compare(String(x), String(y))
    return direction === 'desc' ? -comparison : comparison
  })
}

export function paginateLocal(rows, page, size) {
  const limit = size === 'all' ? Math.max(rows.length, 1) : Number(size)
  const totalPages = Math.ceil(rows.length / limit)
  const current = Math.min(Math.max(0, page), Math.max(0, totalPages - 1))
  return { items: rows.slice(current * limit, (current + 1) * limit), total: rows.length, page: current, size: limit, totalPages }
}

export function sortOptions(fields, defaultLabel = 'Predefinito') {
  return [{ value: 'default', label: defaultLabel }, ...fields.flatMap(({ name, label, type }) => {
    const kind = type === 'date' ? ['meno recente', 'più recente'] : type === 'number' || type === 'boolean' ? ['crescente', 'decrescente'] : ['A–Z', 'Z–A']
    return ['asc', 'desc'].map((direction, index) => ({ value: `${name}|${direction}`, label: `${label || name} · ${kind[index]}` }))
  })]
}

// Keep ordinary server pagination efficient. Global search/sort loads all bounded
// server pages once per structured-filter/reload change, then slices locally.
export function useSearchPage(path, query, page, size, keyword, order) {
  const local = Boolean(keyword.trim()) || order !== 'default'
  const sourcePage = local ? 0 : page
  const sourceSize = local ? 'all' : size
  const load = useCallback(signal => readPaged(path, query, sourcePage, sourceSize, signal), [path, query, sourcePage, sourceSize])
  const state = useBackofficeData(load)
  const data = useMemo(() => state.data && local ? paginateLocal(filterAndSort(state.data.items, keyword, order), page, size) : state.data, [state.data, local, keyword, order, page, size])
  return { ...state, data }
}
