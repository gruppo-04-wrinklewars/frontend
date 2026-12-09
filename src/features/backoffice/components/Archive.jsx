import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Button from '../../../shared/components/button/Button'
import menuStyles from '../../decks/components/deckmenu/DeckMenu.module.css'
import Section from '../../../shared/components/section/Section'
import { change, read } from '../api/backoffice'
import { createTables, csvTables, editorConfig, filters, labels, lookupsFor, rowActions } from '../data/archive'
import { display } from '../data/fields'
import useBackofficeData, { filterAndSort, readPaged, sortOptions, useSearchPage } from '../hooks/useBackofficeData'
import BackofficeForm from './BackofficeForm'
import { DataTable, ExportCsv, ListControls, Pagination, Result, TableHeading } from './BackofficeControls'
import styles from '../pages/backoffice/Backoffice.module.css'

const preferredColumns = {
  users: ['id', 'username', 'role', 'active', 'creditBalance'],
  elder_cards: ['id', 'name', 'factionId', 'rarityId', 'atk', 'hp', 'active'],
  consumable_cards: ['id', 'name', 'consumableCategoryId', 'effectCode', 'active'],
  cards: ['id', 'name', 'nickname'],
  card_packs: ['id', 'name', 'displayName', 'priceCredits', 'active'],
  static_pages: ['id', 'title', 'slug', 'publicationStatus'],
  credit_transactions: ['id', 'userId', 'amount', 'createdAt']
}

const columnLabels = {
  id: 'ID', username: 'Nickname', role: 'Ruolo', active: 'Attivo', creditBalance: 'Crediti',
  name: 'Nome', nickname: 'Soprannome', factionId: 'Fazione (ID)', rarityId: 'Rarità (ID)',
  atk: 'ATK', hp: 'HP', consumableCategoryId: 'Categoria (ID)', effectCode: 'Codice effetto',
  displayName: 'Nome visibile', priceCredits: 'Prezzo', title: 'Titolo', slug: 'Slug',
  publicationStatus: 'Stato', userId: 'Utente (ID)', amount: 'Importo', createdAt: 'Creazione'
}

async function allRows(table, signal) {
  const size = 100
  const items = []
  let page = 0
  let totalPages
  do {
    const data = await read(`/data/${table}`, { page, size }, signal)
    items.push(...data.items)
    totalPages = data.totalPages
    page += 1
  } while (page < totalPages)
  return items
}

function ArchiveEditor({ table, editor, staff, onClose, onSaved }) {
  const load = useCallback(async signal => {
    const lists = await Promise.all(lookupsFor(table, editor.action).map(async name => [name, await allRows(name, signal)]))
    return Object.fromEntries(lists)
  }, [table, editor.action])
  const state = useBackofficeData(load)
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} aria-label='Editor archivio' className={styles.record}
      onCancel={event => { event.preventDefault(); if (editor.action === 'details') onClose() }}
      style={{ position: 'fixed', inset: 0, margin: 'auto', width: 'min(900px, calc(100% - 2rem))', maxHeight: '90dvh', overflow: 'auto' }}>
    <Section title={editor.row ? `${editor.label} · #${editor.row.id}` : editor.label} icon={editor.action === 'details' ? 'info' : 'libro'}>
      {editor.action === 'details' ? (
        <>
          <RecordDetails row={editor.row} />
          <Button size='small' title='Chiudi' handleClick={onClose} />
        </>
      ) : state.loading || state.error ? (
        <>
          <Result state={state}>{() => null}</Result>
          <Button size='small' variant='gold' title='Annulla' handleClick={onClose} />
        </>
      ) : (
        <EditorForm table={table} editor={editor} staff={staff} data={state.data} onClose={onClose} onSaved={onSaved} />
      )}
    </Section>
    </dialog>
  )
}

const imageField = { name: 'image', label: 'Immagine PNG, JPEG o WebP · max 10 MiB', type: 'file', accept: 'image/png,image/jpeg,image/webp', omitEmpty: true }

async function validateImage(file) {
  if (!file || file.size <= 0 || file.size > 10485760) throw new Error('Scegli un’immagine di massimo 10 MiB.')
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('Usa un’immagine PNG, JPEG o WebP.')
  let bitmap
  try { bitmap = await createImageBitmap(file) } catch { throw new Error('Immagine non leggibile.') }
  try {
    if (bitmap.width < 16 || bitmap.height < 16 || bitmap.width > 4000 || bitmap.height > 4000) throw new Error('Le dimensioni devono essere comprese tra 16 e 4000 pixel.')
  } finally { bitmap.close() }
}

async function uploadImage(path, image) {
  const form = new FormData()
  form.append('image', image)
  await change(path, 'PUT', form)
}

function EditorForm({ table, editor, staff, data, onClose, onSaved }) {
  const [partial, setPartial] = useState(null)
  const config = editorConfig(table, editor.action, editor.row, staff, data)
  const method = config.method || (editor.action === 'create' ? 'POST' : 'PUT')
  const createWithImage = editor.action === 'create' && ['elder_cards', 'consumable_cards', 'card_packs'].includes(table)
  const fields = createWithImage ? values => [...(typeof config.fields === 'function' ? config.fields(values) : config.fields), imageField] : config.fields
  if (partial) return (
    <>
      <p role='alert' className={styles.error}>{partial.message}</p>
      {partial.path ? <BackofficeForm fields={[{ ...imageField, required: true }]} title='Riprova caricamento' cancelTitle='Continua senza immagine'
        onCancel={() => onSaved('Record creato. Puoi caricare l’immagine dal menu della riga.')}
        submit={async ({ image }) => { await validateImage(image); await uploadImage(partial.path, image); onSaved() }} />
        : <Button title='Chiudi e aggiorna' size='small' handleClick={() => onSaved('Record creato. Controlla l’archivio prima di riprovare.')} />}
    </>
  )
  if (config.disabled) return <><p>{config.message}</p><Button size='small' variant='gold' title='Annulla' handleClick={onClose} /></>
  return (
    <>
      {config.message && <p>{config.message}</p>}
      <BackofficeForm
        fields={fields}
        initial={config.initial}
        disabled={config.disabled}
        title={config.fields.length === 0 ? 'Conferma' : 'Salva'}
        onCancel={onClose}
        submit={async values => {
          if (!createWithImage) {
            await change(config.path, method, method === 'DELETE' ? undefined : config.body?.(values) ?? values)
            onSaved()
            return
          }
          const { image, ...record } = values
          if (image) await validateImage(image)
          const created = await change(config.path, method, config.body?.(record) ?? record)
          if (image) {
            if (!Number.isInteger(created?.id) || created.id <= 0) {
              setPartial({ message: 'Il server ha risposto alla creazione, ma non ha restituito un ID valido. Controlla l’archivio prima di riprovare.' })
              return
            }
            // Cards use the subtype ID returned by the creation endpoint, not cardId.
            const path = `${config.path}/${created.id}/image`
            try { await uploadImage(path, image) }
            catch (error) {
              setPartial({ path, message: `Record #${created.id} creato, ma l’immagine non è stata caricata: ${error.message}` })
              return
            }
          }
          onSaved()
        }}
      />
    </>
  )
}

function RecordDetails({ row }) {
  const image = typeof row.imageUrl === 'string' && /^\/api\/images\/(cards|packs)\/\d+$/.test(row.imageUrl)
  return (
    <div className={styles.detailPanel}>
      {image && <a href={row.imageUrl} target='_blank' rel='noreferrer'>Apri immagine</a>}
      <dl className={styles.recordDetails}>
        {Object.entries(row).filter(([key]) => !key.startsWith('__')).map(([key, value]) => (
          <div key={key}><dt>{columnLabels[key] || key}</dt><dd>{display(value)}</dd></div>
        ))}
      </dl>
    </div>
  )
}

function RowActions({ row, actions, disabled, onSelect }) {
  const menuId = useId()
  const menu = useRef(null)
  const trigger = useRef(null)

  function position(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = Math.min(256, window.innerWidth - 24)
    Object.assign(menu.current.style, {
      width: `${width}px`, left: `${Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12))}px`,
      top: rect.bottom + 250 < window.innerHeight ? `${rect.bottom + 4}px` : 'auto',
      bottom: rect.bottom + 250 < window.innerHeight ? 'auto' : `${Math.max(8, window.innerHeight - rect.top + 4)}px`,
      maxHeight: `${Math.max(120, Math.max(rect.top, window.innerHeight - rect.bottom) - 16)}px`
    })
  }
  function select(action, label) {
    menu.current.hidePopover()
    trigger.current.focus()
    onSelect(action, label)
  }

  return (
    <div className={styles.gearActions}>
      <button ref={trigger} type='button' className={styles.gear} disabled={disabled}
        aria-label={`Azioni per record #${row.id}`} title='Azioni e dettagli' popoverTarget={menuId} onClick={position}>
        <svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
          <path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.09a2 2 0 0 1 1 1.73v.51a2 2 0 0 1-1 1.73l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.73v-.51a2 2 0 0 1 1-1.73l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'/>
          <circle cx='12' cy='12' r='3'/>
        </svg>
      </button>
      <div ref={menu} id={menuId} popover='auto' className={`${menuStyles.menu} ${styles.gearMenu}`}>
        <button type='button' className={`text-body-big ${menuStyles.item}`} onClick={() => select('details', 'Dettagli')}>Dettagli</button>
        {actions.map(([action, label]) => <button key={action} type='button' className={`text-body-big ${menuStyles.item} ${['erase', 'withdraw', 'remove-image'].includes(action) ? menuStyles.delete : ''}`} onClick={() => select(action, label)}>{label}</button>)}
      </div>
    </div>
  )
}

function ArchiveTable({ metadata, staff, size, onSize }) {
  const { name: table } = metadata
  const [page, setPage] = useState(0)
  const [query, setQuery] = useState({})
  const [filterKey, setFilterKey] = useState(0)
  const [editor, setEditor] = useState(null)
  const [notice, setNotice] = useState('')
  const [keyword, setKeyword] = useState('')
  const [order, setOrder] = useState('default')
  const state = useSearchPage(`/data/${table}`, query, page, size, keyword, order)
  const names = preferredColumns[table] || metadata.fields.map(field => field.name).slice(0, 7)
  const columns = names.map(name => ({ name, label: columnLabels[name] }))
  const sortable = names.map(name => ({ name, label: columnLabels[name] || name, type: metadata.fields.find(field => field.name === name)?.type || (name === 'id' ? 'number' : 'text') }))
  const dateFields = metadata.fields.filter(field => field.type === 'date' && !names.includes(field.name)).map(field => ({ ...field, label: columnLabels[field.name] || ({ updatedAt: 'Ultima modifica', createdAt: 'Creazione', lastLoginAt: 'Ultimo accesso', publishAt: 'Pubblicazione', expireAt: 'Scadenza' })[field.name] || field.name }))

  function saved(message = 'Operazione completata.') {
    setNotice(message)
    setEditor(null)
    if (page > 0 && state.data?.items.length === 1 && ['withdraw', 'erase', 'active', 'role', 'edit'].includes(editor.action)) {
      setPage(page - 1)
    } else {
      state.reload()
    }
  }

  return (
    <>
      <TableHeading title={labels[table] || table}
        icon={table === 'users' ? 'nickname' : ['cards', 'elder_cards', 'consumable_cards'].includes(table) ? 'collezione' : table === 'card_packs' ? 'mazzi' : 'libro'}
        size={size} onSize={editor ? undefined : value => { setPage(0); onSize(value) }} />
      <div className={`${styles.actions} ${styles.tableToolbar}`}>
        <p className='text-h4'>{state.data ? `${state.data.total} record` : 'Archivio database'}</p>
        <div className={styles.actions}>
        <Button size='small' variant={editor ? 'grey' : 'gold'} title='Aggiorna' disabled={!!editor} handleClick={state.reload} />
        {createTables.includes(table) && <Button title='Crea' size='small' variant={editor ? 'grey' : 'bordeaux'} disabled={!!editor} handleClick={() => {
          setNotice('')
          setEditor({ action: 'create', label: `Crea · ${labels[table]}` })
        }} />}
        {csvTables.includes(table)
          ? <ExportCsv path={`/export/${table}`} query={query} name={table} disabled={!!editor} />
          : <ExportCsv name={table} columns={columns} disabled={!!editor} loadRows={async () => {
            const result = await readPaged(`/data/${table}`, query, 0, 'all')
            return filterAndSort(result.items, keyword, order)
          }} />}
        </div>
      </div>
      <ListControls keyword={keyword} order={order} options={sortOptions([...sortable, ...dateFields], 'ID · più recente')}
        disabled={!!editor} onSearch={value => { setPage(0); setKeyword(value) }} onOrder={value => { setPage(0); setOrder(value) }} />
      {filters[table] && (
        <BackofficeForm
          key={filterKey}
          fields={filters[table]}
          filterLayout
          title='Applica filtri'
          cancelTitle='Azzera filtri'
          disabled={!!editor}
          onCancel={() => {
            setFilterKey(key => key + 1)
            setPage(0)
            setQuery({})
          }}
          submit={values => {
            setPage(0)
            setQuery(values)
          }}
        />
      )}
      {csvTables.includes(table) && (keyword || order !== 'default') && <p className='text-body-small'>Il CSV usa i filtri server; la ricerca per parola chiave e l’ordinamento riguardano la vista.</p>}
      {!csvTables.includes(table) && <p className='text-body-small'>Il CSV include tutte le righe corrispondenti ai filtri e alla ricerca, nell’ordine scelto, con le colonne della tabella.</p>}
      {notice && <p role='status'>{notice}</p>}
      {editor && (
        <ArchiveEditor table={table} editor={editor} staff={staff} onClose={() => setEditor(null)} onSaved={saved} />
      )}
      <Result state={state}>{data => (
        <>
          <DataTable columns={columns} rows={data.items} actions={row => (
            <RowActions row={row} actions={rowActions(table, row, staff)} disabled={!!editor} onSelect={(action, label) => {
              setNotice('')
              setEditor({ action, label, row })
            }} />
          )} />
          {!editor && <Pagination data={data} onPage={setPage} />}
        </>
      )}</Result>
    </>
  )
}

export default function Archive({ staff }) {
  const [table, setTable] = useState('users')
  const [tableSearch, setTableSearch] = useState('')
  const [size, setSize] = useState('10')
  const load = useCallback(signal => read('/tables', {}, signal), [])
  const state = useBackofficeData(load)

  return (
    <Result state={state}>{tables => {
      const metadata = tables.find(item => item.name === table) || tables[0]
      if (!metadata) return <Section title='Archivio database' icon='libro'><p>Nessun archivio disponibile.</p></Section>
      const search = tableSearch.trim().toLocaleLowerCase('it-IT')
      const visible = tables.filter(item => `${labels[item.name] || item.name} ${item.name}`.toLocaleLowerCase('it-IT').includes(search))
      return (
        <div className={styles.archiveLayout}>
          <aside aria-label='Catalogo tabelle' className={styles.archiveSidebar}>
            <Section title={`Tabelle (${tables.length})`} icon='libro'>
              <label className={styles.field}>
                <span>Filtra tabelle</span>
                <input type='search' value={tableSearch} placeholder='Filtra tabelle…' onChange={event => setTableSearch(event.target.value)} />
              </label>
              <nav className={styles.tableNavigation} aria-label='Tabelle archivio'>
                {visible.map(item => (
                  <button key={item.name} type='button' data-table={item.name} className={styles.tab}
                    aria-current={metadata.name === item.name ? 'page' : undefined}
                    style={{ textAlign: 'left', overflowWrap: 'anywhere' }}
                    onClick={() => setTable(item.name)}>
                    {labels[item.name] || item.name}
                  </button>
                ))}
              </nav>
              {!visible.length && <p>Nessuna tabella corrispondente.</p>}
            </Section>
          </aside>
          <div className={styles.archiveMain}>
            <Section>
              <ArchiveTable key={metadata.name} metadata={metadata} staff={staff} size={size} onSize={setSize} />
            </Section>
          </div>
        </div>
      )
    }}</Result>
  )
}
