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
