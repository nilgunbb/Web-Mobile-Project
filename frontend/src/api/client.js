const server = 'http://127.0.0.1:3001'
const base = server + '/api'

// The API gives image paths such as /images/food-rescue.svg, or full links.
export function imageUrl(path) {
  return path.startsWith('/') ? server + path : path
}

export async function request(path, userId, method = 'GET', body) {
  const headers = {}
  if (userId) headers['X-User-Id'] = userId
  if (body) headers['Content-Type'] = 'application/json'

  const response = await fetch(base + path, {
    method,
    headers,
    body: JSON.stringify(body),
  })
  const result = await response.json()
  if (!response.ok) {
    // Keep the code and details so pages can show exact stock numbers.
    const error = new Error(result.error.message)
    error.code = result.error.code
    error.details = result.error.details
    throw error
  }
  return result
}

// Use this for users and statistics. Discovery loads just one page at a time.
export async function getAll(path, userId) {
  const data = []
  const separator = path.includes('?') ? '&' : '?'
  let page = 1
  while (true) {
    const result = await request(path + separator + 'page=' + page + '&limit=20', userId)
    data.push(...result.data)
    if (!result.pagination.hasNextPage) return { data }
    page++
  }
}
