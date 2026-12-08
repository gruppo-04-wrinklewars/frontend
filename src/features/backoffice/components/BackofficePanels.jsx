import { useCallback, useState } from 'react'
import Section from '../../../shared/components/section/Section'
import Button from '../../../shared/components/button/Button'
import { change, get, read } from '../api/backoffice'
import { date, display, number, select, text, toLocalInput } from '../data/fields'
import useBackofficeData, { filterAndSort, readPaged, sortOptions, useSearchPage } from '../hooks/useBackofficeData'
import BackofficeForm from './BackofficeForm'
import { DataTable, ExportCsv, ListControls, Pagination, Result, StyledSelect, TableHeading } from './BackofficeControls'
import styles from '../pages/backoffice/Backoffice.module.css'

const totals = {
  users: 'Utenti', activeUsers: 'Utenti attivi', onlineUsers: 'Utenti online',
  cards: 'Carte', packs: 'Pacchetti', challenges: 'Sfide', runningBattles: 'Battaglie in corso',
  trades: 'Scambi', tickets: 'Ticket', audit: 'Operazioni registrate',
  newUsersToday: 'Nuovi iscritti oggi', battlesToday: 'Battaglie oggi', paidPacksToday: 'Pacchetti pagati oggi'
}

const daily = [
  { name: 'date', label: 'Data (Roma)' },
  { name: 'newUsers', label: 'Nuovi iscritti' },
  { name: 'battles', label: 'Battaglie' },
  { name: 'paidPacks', label: 'Pacchetti pagati' }
]

export function Dashboard() {
  const [days, setDays] = useState(7)
  const [keyword, setKeyword] = useState('')
  const [order, setOrder] = useState('default')
  const load = useCallback(signal => read('/dashboard', { days }, signal), [days])
  const state = useBackofficeData(load)

  return (
    <Section title='Panoramica' icon='home'>
      <div className={styles.actions}>
        <Button size='small' variant='gold' title='Aggiorna' handleClick={state.reload} />
        <StyledSelect label='Periodo' value={days} onChange={value => setDays(Number(value))}
          options={[7, 14, 30].map(value => ({ value, label: `${value} giorni` }))} />
        <ExportCsv path='/export/statistics' query={{ days }} name='statistics' />
      </div>
      <Result state={state}>{data => (
        <>
          <dl className={styles.metrics}>
            {Object.entries(totals).map(([name, label]) => (
              <div key={name}><dt>{label}</dt><dd className='text-h3'>{data[name]}</dd></div>
            ))}
          </dl>
          <h3 className='text-h4'>Andamento giornaliero</h3>
          <ListControls keyword={keyword} order={order} options={sortOptions(daily.map(field => ({ ...field, type: field.name === 'date' ? 'date' : 'number' })))} onSearch={setKeyword} onOrder={setOrder} />
          <DataTable columns={daily} rows={filterAndSort(data.days, keyword, order)} />
        </>
      )}</Result>
    </Section>
  )
}

const statuses = [
  { value: 'OPENED', label: 'Aperto' },
  { value: 'IN_PROGRESS', label: 'In lavorazione' },
  { value: 'RESOLVED', label: 'Risolto' },
  { value: 'CLOSED', label: 'Chiuso' }
]

function Ticket({ item, reload }) {
  const [action, setAction] = useState('')
  const statusLabel = statuses.find(option => option.value === item.status)?.label || item.status

  async function save(suffix, method, data) {
    await change(`/tickets/${item.id}/${suffix}`, method, data)
    setAction('')
    reload()
  }

  return (
    <article className={styles.record}>
      <h3 className='text-h4'>{item.subject} · #{item.id}</h3>
      <p>{item.type} · {statusLabel} · {display(item.email)} · {display(item.createdAt)}</p>
      <p className={styles.longText}>{item.message}</p>
      {item.replies.length > 0 && (
        <ul className={styles.replies}>
          {item.replies.map(reply => (
            <li key={reply.id}>
              <p>Operatore #{reply.authorId} · {display(reply.createdAt)}</p>
              <p className={styles.longText}>{reply.text}</p>
            </li>
          ))}
        </ul>
      )}
      <div className={styles.actions}>
        <Button size='small' title='Rispondi' variant={action ? 'grey' : 'gold'} disabled={!!action} handleClick={() => setAction('reply')} />
        <Button size='small' title='Cambia stato' variant={action ? 'grey' : 'gold'} disabled={!!action} handleClick={() => setAction('status')} />
      </div>
      {action === 'reply' && (
        <BackofficeForm
          fields={[{ ...text('message', 'Risposta', 8000, true, 'textarea'), minLength: 2 }]}
          title='Invia risposta'
          onCancel={() => setAction('')}
          submit={body => save('reply', 'POST', body)}
        />
      )}
      {action === 'status' && (
        <BackofficeForm
          fields={[select('status', 'Stato', statuses)]}
          initial={{ status: item.status }}
          onCancel={() => setAction('')}
          submit={body => save('status', 'PATCH', body)}
        />
      )}
    </article>
  )
}

const emptyQuery = {}
const ticketCsvColumns = [
  { name: 'id', label: 'ID' }, { name: 'subject', label: 'Oggetto' },
  { name: 'type', label: 'Tipo' }, { name: 'status', label: 'Stato' },
  { name: 'email', label: 'Email' }, { name: 'createdAt', label: 'Data' },
  { name: 'message', label: 'Messaggio' }, { name: 'replies', label: 'Risposte' }
]
const ticketSort = sortOptions([
  { name: 'id', label: 'ID', type: 'number' }, { name: 'subject', label: 'Oggetto' },
  { name: 'type', label: 'Tipo' }, { name: 'status', label: 'Stato' },
  { name: 'email', label: 'Email' }, { name: 'createdAt', label: 'Data', type: 'date' }
], 'Data · più recente')

export function Tickets() {
  const [page, setPage] = useState(0)
  const [size, setSize] = useState('10')
  const [keyword, setKeyword] = useState('')
  const [order, setOrder] = useState('default')
  const state = useSearchPage('/tickets/page', emptyQuery, page, size, keyword, order)
  return (
    <Section>
      <TableHeading title='Ticket' icon='assistenza' size={size} onSize={value => { setPage(0); setSize(value) }} />
      <h3 className='text-h4'>Richieste di assistenza e contatto</h3>
      <ListControls keyword={keyword} order={order} options={ticketSort} onSearch={value => { setPage(0); setKeyword(value) }} onOrder={value => { setPage(0); setOrder(value) }} />
      <div className={styles.actions}>
        <ExportCsv name='tickets' columns={ticketCsvColumns} loadRows={async () => {
          const result = await readPaged('/tickets/page', emptyQuery, 0, 'all')
          return filterAndSort(result.items, keyword, order)
        }} />
      </div>
      <Result state={state}>{data => (
        <>
          <div className={styles.actions}><p>{data.total} ticket</p><Button size='small' variant='gold' title='Aggiorna' handleClick={state.reload} /></div>
          {data.items.map(item => <Ticket key={item.id} item={item} reload={state.reload} />)}
          {!data.items.length && <p>Non ci sono ticket da gestire.</p>}
          <Pagination data={data} onPage={setPage} />
        </>
      )}</Result>
    </Section>
  )
}

const auditFields = [
  { ...number('actor', 'ID operatore'), required: false },
  text('action', 'Operazione', 80, false),
  text('table', 'Archivio', 120, false),
  text('record', 'ID record', 120, false),
  date('from', 'Da (ora locale, inclusa)'),
  date('to', 'A (ora locale, esclusa)')
]

function auditValue(value) {
  return value == null ? '—' : typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)
}

function AuditEntry({ entry }) {
  let parsed = null
  try {
    const value = JSON.parse(entry.details || '')
    if (value && typeof value === 'object' && value.changes && typeof value.changes === 'object') parsed = value
  } catch {
    // Older audit entries can contain plain text.
  }
  const differences = Object.entries(parsed?.changes || {})
  const actions = { CREATE: 'CREAZIONE', UPDATE: 'MODIFICA', DELETE: 'ELIMINAZIONE', REPLY: 'RISPOSTA', EXPORT: 'ESPORTAZIONE' }
  return (
    <article className={styles.record} data-audit-id={entry.id}>
      <header className={styles.form}>
        <h3 className='text-h4'>{actions[entry.action] || entry.action}</h3>
        <p>{entry.table} · #{entry.record}</p>
        <p>Operatore #{display(entry.actor)} · {display(entry.date)} (UTC)</p>
      </header>
      {parsed ? (
        <details>
          <summary>Vedi dettagli ({differences.length} campi modificati)</summary>
          {differences.length ? differences.map(([name, values]) => (
            <div className={styles.record} key={name}>
              <strong>{name}</strong>
              <div className={styles.metrics}>
                <div><strong>Prima</strong><pre className={styles.longText}>{auditValue(values?.before)}</pre></div>
                <div><strong>Dopo</strong><pre className={styles.longText}>{auditValue(values?.after)}</pre></div>
              </div>
            </div>
          )) : <p>Operazione senza variazioni di campo rilevate.</p>}
          <details>
            <summary>Stato completo prima e dopo</summary>
            <div className={styles.metrics}>
              <div><strong>Prima</strong><pre className={styles.longText}>{auditValue(parsed.before)}</pre></div>
              <div><strong>Dopo</strong><pre className={styles.longText}>{auditValue(parsed.after)}</pre></div>
            </div>
          </details>
          <details><summary>Dati originali del registro</summary><pre className={styles.longText}>{JSON.stringify(parsed, null, 2)}</pre></details>
        </details>
      ) : <p className={styles.longText}>{entry.details || 'Nessun dettaglio conservato.'}</p>}
    </article>
  )
}

export function Audit() {
  const [query, setQuery] = useState({})
  const [page, setPage] = useState(0)
  const [size, setSize] = useState('10')
  const [formKey, setFormKey] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [order, setOrder] = useState('default')
  const state = useSearchPage('/audit/page', query, page, size, keyword, order)

  return (
    <Section>
      <TableHeading title='Registro attività' icon='orologio' size={size} onSize={value => { setPage(0); setSize(value) }} />
      <h3 className='text-h4'>Registro completo delle modifiche</h3>
      <p>Consulta i valori precedenti, quelli successivi e le differenze registrate dal server.</p>
      <ListControls keyword={keyword} order={order} options={sortOptions([
        { name: 'id', label: 'ID', type: 'number' }, { name: 'actor', label: 'Operatore', type: 'number' },
        { name: 'action', label: 'Operazione' }, { name: 'table', label: 'Archivio' },
        { name: 'record', label: 'ID record' }, { name: 'date', label: 'Data', type: 'date' }
      ], 'Data · più recente')} onSearch={value => { setPage(0); setKeyword(value) }} onOrder={value => { setPage(0); setOrder(value) }} />
      {(keyword || order !== 'default') && <p className='text-body-small'>Il CSV usa i filtri server; la ricerca per parola chiave e l’ordinamento riguardano la vista.</p>}
      <BackofficeForm key={formKey} fields={auditFields} filterLayout title='Applica filtri' cancelTitle='Azzera filtri' onCancel={() => {
        setQuery({})
        setPage(0)
        setFormKey(key => key + 1)
      }} submit={values => {
        setQuery(values)
        setPage(0)
      }} />
      <div className={styles.actions}><ExportCsv path='/audit/export' query={query} name='audit' /></div>
      <Result state={state}>{data => (
        <>
          <p>{data.total} operazioni corrispondenti ai filtri applicati.</p>
          {data.items.map(entry => <AuditEntry key={entry.id} entry={entry} />)}
          {!data.items.length && <p>Nessuna operazione corrispondente.</p>}
          <Pagination data={data} onPage={setPage} />
        </>
      )}</Result>
    </Section>
  )
}

const maintenanceFields = [
  date('startsAt', 'Inizio (ora locale, vuoto per iniziare subito)'),
  date('endsAt', 'Fine (ora locale)', true),
  text('message', 'Messaggio', 500, true, 'textarea')
]

export function Maintenance({ staff }) {
  const load = useCallback(signal => get('/api/public/maintenance', { signal }), [])
  const state = useBackofficeData(load)
  const [cancel, setCancel] = useState(false)
  const canManage = ['OWNER', 'ADMIN'].includes(staff.role)

  return (
    <Section title='Manutenzione' icon='pericolo'>
      <Result state={state}>{data => (
        <>
          <p role='status'>{data.active ? 'In corso' : data.scheduled ? 'Programmata' : data.endsAt ? 'Terminata' : 'Nessuna finestra impostata'}</p>
          {data.endsAt && <p>{display(data.startsAt)} → {data.endsAt} (UTC)</p>}
          {data.message && <p className={styles.longText}>{data.message}</p>}
          {canManage && !cancel && (
            <BackofficeForm fields={maintenanceFields} initial={{
              startsAt: data.scheduled ? toLocalInput(data.startsAt) : '', endsAt: toLocalInput(data.endsAt), message: data.message
            }} title='Salva finestra' submit={async body => {
              if (!body.startsAt) delete body.startsAt
              await change('/maintenance', 'PUT', body)
              state.reload()
            }} />
          )}
          {canManage && data.endsAt && !cancel && <Button title='Cancella finestra' size='small' variant='red' handleClick={() => setCancel(true)} />}
          {cancel && (
            <BackofficeForm fields={[]} title='Conferma cancellazione' onCancel={() => setCancel(false)} submit={async () => {
              await change('/maintenance', 'DELETE')
              setCancel(false)
              state.reload()
            }} />
          )}
        </>
      )}</Result>
    </Section>
  )
}
