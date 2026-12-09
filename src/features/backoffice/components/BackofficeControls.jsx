import { useState } from 'react'
import Searchbar from '../../../shared/components/inputs/searchbar/Searchbar'
import Icon from '../../../shared/components/icon/Icon'
import HeadingSection from '../../../shared/components/headingsection/HeadingSection'
import dropdownStyles from '../../../shared/components/inputs/dropdown/Dropdown.module.css'
import Button from '../../../shared/components/button/Button'
import { exportCsv } from '../api/backoffice'
import { display } from '../data/fields'
import styles from '../pages/backoffice/Backoffice.module.css'

export function Result({ state, children }) {
  if (state.loading) return <p role='status'>Caricamento…</p>
  if (state.error) return (
    <div className={styles.actions}>
      <p className={styles.error} role='alert'>{state.error.message}</p>
      <Button title='Riprova' size='small' handleClick={state.reload} />
    </div>
  )
  return children(state.data)
}

// Same design-system CSS and chevron as the player Dropdown, with controlled values.
export function StyledSelect({ label, options, value, onChange, name, required, emptyLabel }) {
  return (
    <label className={`${dropdownStyles.dropdown} ${styles.selectControl}`}>
      <span className={`text-body-big ${dropdownStyles.label}`}>{label}</span>
      <select className={`text-body-semi-bold ${dropdownStyles.value}`} aria-label={label}
        name={name} required={required} value={value} onChange={event => onChange(event.target.value)}>
        {emptyLabel !== undefined && <option value=''>{emptyLabel}</option>}
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <Icon name='chevron-rossa' size='xs' />
    </label>
  )
}

const rowOptions = ['5', '10', '15', '20', '30', '50', 'all'].map(value => ({ value, label: value === 'all' ? 'Tutte' : value }))

export function PageSize({ value, onChange }) {
  return <StyledSelect label='Righe per pagina' options={rowOptions} value={value} onChange={onChange} />
}

// Keep the original game section heading and the page-size selector on a shared row.
export function TableHeading({ title, icon, size, onSize }) {
  return (
    <div className={styles.tableHeading} data-backoffice-table-heading>
      <HeadingSection title={title} icon={icon} />
      {onSize && <div className={styles.tableHeadingSize}><PageSize value={size} onChange={onSize} /></div>}
    </div>
  )
}

export function ListControls({ keyword, order, options, onSearch, onOrder, disabled = false }) {
  const [draft, setDraft] = useState(keyword)
  return (
    <div className={styles.listControls} data-backoffice-list-controls>
      <form className={styles.keywordForm} onSubmit={event => { event.preventDefault(); if (!disabled) onSearch(draft.trim()) }}>
        <Searchbar placeholder='Parola chiave' name='keyword' value={draft} onChange={event => setDraft(event.target.value)} />
        <Button type='submit' title='Cerca' size='small' variant={disabled ? 'grey' : 'gold'} disabled={disabled} />
        <Button title='Azzera ricerca' size='small' variant={disabled ? 'grey' : 'gold'} disabled={disabled} handleClick={() => { setDraft(''); onSearch('') }} />
      </form>
      <fieldset className={styles.sortControl} disabled={disabled}>
        <StyledSelect label='Ordinamento' value={order} options={options} onChange={onOrder} />
      </fieldset>
    </div>
  )
}

export function Pagination({ data, onPage }) {
  const count = data.totalPages || 0
  const page = data.page || 0
  const pages = [...new Set([0, ...Array.from({ length: 5 }, (_, i) => page + i - 2), count - 1])].filter(i => i >= 0 && i < count).sort((a, b) => a - b)
  const atStart = page <= 0
  const atEnd = page + 1 >= count
  const first = count ? page * data.size + 1 : 0
  const last = count ? Math.min((page + 1) * data.size, data.total) : 0
  return (
    <nav className={styles.pagination} aria-label='Paginazione'>
      <p className='text-body-big' aria-live='polite'>{count ? `Pagina ${page + 1} di ${count}` : 'Nessun risultato'} · {first}–{last} di {data.total} record</p>
      <div className={styles.pageButtons}>
        <Button title='Precedente' size='small' variant={atStart ? 'grey' : 'gold'} disabled={atStart} handleClick={() => onPage(page - 1)} />
        {pages.map((index, i) => (
          <span key={index} className={styles.pageItem}>
            {i > 0 && index - pages[i - 1] > 1 && <span aria-hidden='true'>…</span>}
            <button type='button' className={styles.tab} aria-label={`Pagina ${index + 1}`} aria-current={index === page ? 'page' : undefined}
              onClick={() => onPage(index)}>{index + 1}</button>
          </span>
        ))}
        <Button title='Successiva' size='small' variant={atEnd ? 'grey' : 'gold'} disabled={atEnd} handleClick={() => onPage(page + 1)} />
      </div>
    </nav>
  )
}

export function DataTable({ columns, rows, actions }) {
  if (!rows.length) return <p>Nessun risultato.</p>
  return (
    <div className={styles.scroll} tabIndex={0} role='region' aria-label='Tabella dati'>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map(column => <th key={column.name} scope='col'>{column.label || column.name}</th>)}
            {actions && <th scope='col'>Azioni</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id ?? row.date ?? index}>
              {columns.map(column => <td key={column.name}>{column.render ? column.render(row) : display(row[column.name])}</td>)}
              {actions && <td>{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Quote every cell, keep numeric values numeric, and neutralize spreadsheet formulas
// in untrusted strings (including whitespace-prefixed formulas and control characters).
function csvCell(value) {
  let content = value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value)
  if (typeof value !== 'number' && (/^[=+@-]/u.test(content.trimStart()) || /^[\t\r\n]/u.test(content))) content = "'" + content
  return '"' + content.replaceAll('"', '""') + '"'
}

function serializeCsv(columns, rows) {
  const fields = columns.filter(column => !column.name.startsWith('__'))
  const lines = [fields.map(column => csvCell(column.label || column.name)).join(',')]
  for (const row of rows) lines.push(fields.map(column => csvCell(row[column.name])).join(','))
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}

async function downloadRows(name, columns, loadRows) {
  const rows = await loadRows()
  const blob = new Blob([serializeCsv(columns, rows)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `wrinkle-wars-${name}.csv`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function ExportCsv({ path, query, name, columns, loadRows, disabled = false }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function download() {
    if (pending || disabled) return
    setPending(true)
    setError('')
    try {
      if (loadRows) await downloadRows(name, columns, loadRows)
      else await exportCsv(path, query, name)
    } catch (error) {
      setError(error.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={styles.actions}>
      <Button size='small' title={pending ? 'Esportazione…' : 'Esporta CSV'} variant={pending || disabled ? 'grey' : 'gold'} disabled={pending || disabled} handleClick={download} />
      {error && <p className={styles.error} role='alert'>{error}</p>}
    </div>
  )
}
