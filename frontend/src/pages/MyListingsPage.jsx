import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import useApi from '../hooks/useApi'
import Feedback from '../components/Feedback'
import ListingRow from '../components/ListingRow'

export default function MyListingsPage() {
  const { currentUser, business } = useUser()
  const [status, setStatus] = useState('active')
  const { result, error, retry } = useApi(
    '/listings?providerId=' + currentUser.id + '&status=' + status,
    null,
    true,
  )

  if (!business) return <p>Only business accounts can manage listings.</p>
  return (
    <>
      <h1>My listings</h1>
      <div className="actions">
        <Link className="button" to="/listings/new">
          Add listing
        </Link>
        <label>
          Show
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="archived">Archived</option>
          </select>
        </label>
      </div>
      {!result ? (
        <Feedback error={error} retry={retry} />
      ) : (
        <section className="panel">
          {result.data.length === 0 && <p>You have no {status} listings.</p>}
          {result.data.map((listing) => (
            <ListingRow
              key={listing.id}
              listing={listing}
              userId={currentUser.id}
              onChanged={retry}
            />
          ))}
        </section>
      )}
    </>
  )
}
