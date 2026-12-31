import { useState, useEffect } from 'react'
import { request, getAll } from '../api/client'

export default function useApi(path, userId, allPages = false, keepData = false) {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    if (!keepData) setResult(null)
    setError('')
    const load = allPages ? getAll : request
    load(path, userId)
      .then((data) => {
        if (!ignore) setResult(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
    // An old search must never replace a newer result.
    return () => {
      ignore = true
    }
  }, [path, userId, allPages, keepData, attempt])

  return { result, error, retry: () => setAttempt(attempt + 1) }
}
