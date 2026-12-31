import { Link, useParams } from 'react-router-dom'
import useApi from '../hooks/useApi'
import { displayName, isBusiness } from '../utils/format'
import Feedback from '../components/Feedback'

export default function PublicProfilePage() {
  const { userId } = useParams()
  const { result, error, retry } = useApi('/users/' + encodeURIComponent(userId))
  if (!result) return <Feedback error={error} retry={retry} />
  const user = result.data
  const details = user.attributes
  return (
    <section className="panel stack">
      <small>Public profile · {isBusiness(user) ? 'Business' : 'Customer'}</small>
      <h1>{displayName(user)}</h1>
      <p>
        {user.location} {details.businessAddress}
      </p>
      {isBusiness(user) && (
        <p>
          {details.businessType} · {details.openingHours}
        </p>
      )}
      <p>{user.bio || 'No bio yet.'}</p>
      <Link to="/profile">Back to community</Link>
    </section>
  )
}
