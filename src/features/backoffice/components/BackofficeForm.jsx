import { Fragment, useState } from 'react'
import { StyledSelect } from './BackofficeControls'
import Button from '../../../shared/components/button/Button'
import styles from '../pages/backoffice/Backoffice.module.css'

export default function BackofficeForm({ fields, initial = {}, submit, title = 'Salva', onCancel, cancelTitle = 'Annulla', disabled, filterLayout = false }) {
  const [values, setValues] = useState(initial)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const visible = typeof fields === 'function' ? fields(values) : fields

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending || disabled) return
    setPending(true)
    setError('')

    try {
      const body = Object.fromEntries(visible.flatMap(({ name, type, options, omitEmpty, omitUnchanged }) => {
        const value = values[name]
        if (omitUnchanged && value === initial[name]) return []
        if (omitEmpty && (value == null || value === '')) return []
        if (type === 'checkbox') return [[name, Boolean(value)]]
        if (type === 'file') return [[name, value]]
        if (type === 'datetime-local') return [[name, value ? new Date(value).toISOString() : null]]
        if (type === 'number' || options?.some(option => typeof option.value === 'number')) {
          return [[name, value === '' || value == null ? null : Number(value)]]
        }
        return [[name, value ?? '']]
      }))
      await submit(body)
    } catch (error) {
      setError(error.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <form className={`${styles.form} ${filterLayout ? styles.filterForm : ''}`} data-backoffice-filter-form={filterLayout ? '' : undefined} onSubmit={handleSubmit}>
      <fieldset disabled={pending || disabled} className={styles.fields}>
        {visible.map(({ name, label, options, type = 'text', ...spec }) => {
          const value = values[name] ?? ''
          const setValue = value => setValues(previous => ({ ...previous, [name]: value }))
          const inputProps = {
            required: spec.required,
            maxLength: spec.maxLength,
            minLength: spec.minLength,
            autoComplete: spec.autoComplete,
            placeholder: spec.placeholder
          }

          if (options) {
            const control = <StyledSelect label={label} name={name} options={options} value={value} onChange={setValue} required={spec.required} emptyLabel={spec.emptyLabel || 'Seleziona'} />
            // The archive filter grid has an external label for every control.
            // Other forms keep their existing inline-label dropdown.
            return filterLayout ? (
              <div key={name} className={`${styles.field} ${styles.filterSelect}`}>
                <span aria-hidden='true'>{label}</span>
                {control}
              </div>
            ) : <Fragment key={name}>{control}</Fragment>
          }

          return (
            <label key={name} className={styles.field}>
              <span>{label}</span>
              {type === 'textarea' ? (
                <textarea {...inputProps} rows={4} value={value} onChange={event => setValue(event.target.value)} />
              ) : type === 'checkbox' ? (
                <input type='checkbox' checked={Boolean(value)} onChange={event => setValue(event.target.checked)} />
              ) : type === 'file' ? (
                <input type='file' {...inputProps} accept={spec.accept} onChange={event => setValue(event.target.files[0])} />
              ) : (
                <input
                  {...inputProps}
                  type={type}
                  min={spec.min}
                  max={spec.max}
                  step={type === 'datetime-local' ? 1 : undefined}
                  value={value}
                  onChange={event => setValue(event.target.value)}
                />
              )}
            </label>
          )
        })}
      </fieldset>
      {error && <p className={styles.error} role='alert'>{error}</p>}
      <div className={styles.actions}>
        <Button type='submit' size='small' variant={pending || disabled ? 'grey' : 'bordeaux'} title={pending ? 'Attendi…' : title} disabled={pending || disabled} />
        {onCancel && <Button size='small' variant={pending || disabled ? 'grey' : 'gold'} title={cancelTitle} disabled={pending || disabled} handleClick={onCancel} />}
      </div>
    </form>
  )
}
