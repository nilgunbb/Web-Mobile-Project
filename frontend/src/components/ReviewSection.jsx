import useApi from '../hooks/useApi'
import { useUser } from '../context/UserContext'
import { getRatingSummary } from '../utils/reviews'
import Feedback from './Feedback'

// Shows the average, the rating distribution and all reviews of one listing.
export default function ReviewSection({ listingId }) {
  const { users } = useUser()
  const { result, error, retry } = useApi('/reviews?listingId=' + listingId, null, true)
  if (!result) return <Feedback error={error} retry={retry} />

  const reviews = result.data
  const summary = getRatingSummary(reviews)
  return (
    <section className="panel">
      <h2>Reviews ({summary.count})</h2>
      {summary.count === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <>
          <p>
            <strong>{summary.average.toFixed(1)} out of 5</strong>
          </p>
          {[5, 4, 3, 2, 1].map((stars) => (
            <div className="rating-row" key={stars}>
              <span>{stars} ★</span>
              <meter
                min="0"
                max={summary.count}
                value={summary.counts[stars]}
                aria-label={stars + ' star reviews'}
              />
              <span>{summary.counts[stars]}</span>
            </div>
          ))}
          {reviews.map((review) => (
            <article className="review" key={review.id}>
              <b>{users.find((user) => user.id === review.authorId)?.name}</b>{' '}
              <span>{review.rating} ★</span>
              <p>{review.comment}</p>
            </article>
          ))}
        </>
      )}
    </section>
  )
}
