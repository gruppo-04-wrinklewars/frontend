export const field = (name, label, options = {}) => ({ name, label, ...options })
export const number = (name, label, min = 1, max = 2147483647) => field(name, label, { type: 'number', min, max, required: true })
export const text = (name, label, maxLength, required = true, type = 'text') => field(name, label, { type, required, maxLength })
export const select = (name, label, options, required = true) => field(name, label, { options, required })
export const date = (name, label, required = false) => field(name, label, { type: 'datetime-local', required })
export const options = (values) => values.map(value => ({ value, label: value }))
export const rowOptions = (rows) => rows.map(row => ({ value: row.id, label: row.displayName || row.name || row.id }))
export const description = text('description', 'Descrizione', 8000, false, 'textarea')
export const active = field('active', 'Attivo', { type: 'checkbox' })
export const reason = text('reason', 'Motivazione', 255)
export const ranks = { USER: 0, DEVELOPER: 1, ADMIN: 2, OWNER: 3 }

export function toLocalInput(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const parts = [date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds()]
    .map(part => String(part).padStart(2, '0'))
  return `${parts[0]}-${parts[1]}-${parts[2]}T${parts[3]}:${parts[4]}:${parts[5]}`
}

export function display(value) {
  if (typeof value === 'boolean') return value ? 'Sì' : 'No'
  return value == null || value === '' ? '—' : String(value)
}
