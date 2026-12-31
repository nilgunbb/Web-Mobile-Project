export function statistics(orders) {
  const completed = orders.filter((order) => order.status === 'completed')
  let packages = 0
  let total = 0
  let savings = 0
  for (const order of completed) {
    packages += order.quantity
    total += order.totalPrice
    savings += order.savings
  }
  return { collections: completed.length, packages, total, savings }
}
