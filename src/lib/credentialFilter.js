// Search and category filtering for the credentials section. Kept free of
// React so the matching rules can be unit tested on their own.

export const credentialCategories = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Anthropic' },
  { id: 'technical', label: 'Technical' },
]

export const isAiCredential = (credential) => credential.issuer === 'Anthropic'

// Anthropic issues two kinds of IDs: 32-character Claude Academy codes and
// 12-character codes from its earlier Skilljar platform. Each has a public
// verification page; other issuers' IDs are shown without a link.
export function credentialVerifyUrl(credential) {
  const id = credential?.credentialId
  if (!isAiCredential(credential || {}) || !id) return null
  if (/^[0-9a-f]{32}$/.test(id)) return `https://academy.claude.com/verify/${id}`
  if (/^[a-z0-9]{12}$/.test(id)) return `https://verify.skilljar.com/c/${id}`
  return null
}

export function filterCredentials(records, { query = '', category = 'all' } = {}) {
  const terms = String(query).toLocaleLowerCase('en').split(/\s+/).filter(Boolean)

  return records.filter((credential) => {
    if (category === 'ai' && !isAiCredential(credential)) return false
    if (category === 'technical' && isAiCredential(credential)) return false
    if (terms.length === 0) return true

    const searchable = [credential.title, credential.issuer, credential.kind, credential.credentialId]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('en')
    return terms.every((term) => searchable.includes(term))
  })
}
