export const faqLevels = ['Categoria', 'Sezione', 'Argomento']

const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('it-IT').trim()
export const faqGroup = faq => {
  const parts = String(faq.group ?? '').split('|').map(value => value.trim())
  return faqLevels.map((_, index) => parts[index] || 'Non specificato')
}

export function faqOptions(faqs, filters, level) {
  return [...new Set(faqs.map(faqGroup)
    .filter(group => filters.slice(0, level).every((value, index) => !value || group[index] === value))
    .map(group => group[level]))].sort((a, b) => a.localeCompare(b, 'it-IT'))
}

export function filterFaqs(faqs, query, filters) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return faqs.filter(faq => {
    const group = faqGroup(faq)
    const text = normalize([faq.title, faq.content, ...group].join(' '))
    return filters.every((value, index) => !value || group[index] === value) && words.every(word => text.includes(word))
  })
}
