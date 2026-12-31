const base = 'http://127.0.0.1:3001/api'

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
  if (!response.ok) throw new Error(result.error.message)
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
