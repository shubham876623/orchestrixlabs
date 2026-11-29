export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PHONE_RE = /^\+?[0-9 ()\-.]{7,32}$/

/** Matches the backend check (contact/serializers.py): separators allowed, at least 7 digits. */
export function phoneError(value, { required = false } = {}) {
  const phone = value.trim()
  if (!phone) return required ? 'Enter your phone number with country code.' : ''
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, '').length < 7) {
    return 'Enter a phone number with country code, like +1 555 010 0199.'
  }
  return ''
}
