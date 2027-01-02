import { useState } from 'react'
import { Link } from 'react-router-dom'
import useApi from '../hooks/useApi'
import { request } from '../api/client'
import { money, formatWindow } from '../utils/format'
import AvailabilityBadge from './AvailabilityBadge'

// One listing of the current business with its actions.
// onChanged tells the page to load the list again.
export default function ListingRow({ listing, userId, onChanged }) {
  const availability = useApi('/listings/' + listing.id + '/availability')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const period = availability.result ? (availability.result.data[0] ?? null) : undefined
  const path = '/listings/' + listing.id

  async function run(method, body) {
    setBusy(true)
    setError('')
    try {
      await request(path, userId, method, body)
      onChanged()
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  function archive() {
    if (window.confirm('Archive "' + listing.title + '"? This cannot be undone.')) run('DELETE')
  }

  return (
    <div className="row">
      <div>
        <Link to={'/food/' + listing.id}>{listing.title}</Link>{' '}
        <AvailabilityBadge listing={listing} period={period} />
        <small>
          {money(listing.price)} · {listing.availableQuantity} of {listing.quantity} packages left
        </small>
        <small>
          {availability.error && 'Could not load the pickup time.'}
          {period && 'Pickup ' + formatWindow(period) + ' (Baku)'}
          {period === null && 'No pickup time. Edit the listing to add one.'}
        </small>
        {error && <p role="alert">{error}</p>}
      </div>
      {listing.status !== 'archived' && (
        <div className="actions">
          <Link className="button" to={path + '/edit'}>
            Edit
          </Link>
          {listing.status === 'active' ? (
            <button disabled={busy} onClick={() => run('PATCH', { status: 'inactive' })}>
              Deactivate
            </button>
          ) : (
            <button disabled={busy} onClick={() => run('PATCH', { status: 'active' })}>
              Activate
            </button>
          )}
          <button className="light" disabled={busy} onClick={archive}>
            Archive
          </button>
        </div>
      )}
    </div>
  )
}
