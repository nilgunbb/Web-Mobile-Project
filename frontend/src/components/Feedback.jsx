export default function Feedback({ error, retry }) {
  if (!error) return <p role="status">Loading…</p>
  return (
    <div role="alert">
      <p>
        {error === 'Failed to fetch'
          ? 'Cannot reach the API. Check that the backend is running on port 3001.'
          : error}
      </p>
      <button onClick={retry}>Try again</button>
    </div>
  )
}
