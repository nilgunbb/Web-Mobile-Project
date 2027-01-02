// Calculates the average rating and how many reviews gave each star count.
export function getRatingSummary(reviews) {
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  let total = 0
  for (const review of reviews) {
    counts[review.rating]++
    total += review.rating
  }
  return {
    count: reviews.length,
    average: reviews.length ? total / reviews.length : 0,
    counts,
  }
}
