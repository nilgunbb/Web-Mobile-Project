export function money(qapik) {
  return (qapik / 100).toFixed(2) + ' AZN'
}

// FoodRescue's seeded providers also have the consumer role.
export function isBusiness(user) {
  return user.roles.includes('provider')
}

export function displayName(user) {
  return user.attributes.businessName || user.name
}

// Shows a pickup window in Baku time, for example "3 Jan 2027, 12:00 – 15:00".
export function formatWindow(period) {
  const show = (iso, options) =>
    new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Baku', ...options })
  const full = { dateStyle: 'medium', timeStyle: 'short' }
  const sameDay =
    show(period.startAt, { dateStyle: 'medium' }) === show(period.endAt, { dateStyle: 'medium' })
  return (
    show(period.startAt, full) +
    ' – ' +
    show(period.endAt, sameDay ? { timeStyle: 'short' } : full)
  )
}
