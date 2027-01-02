import { Link, useParams } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import useApi from '../hooks/useApi'
import { imageUrl } from '../api/client'
import { money, displayName, formatWindow } from '../utils/format'
import { getAvailability } from '../utils/availability'
import Feedback from '../components/Feedback'
import AvailabilityBadge from '../components/AvailabilityBadge'
import ReviewSection from '../components/ReviewSection'

export default function FoodDetailsPage() {
  const { listingId } = useParams()
  const path = '/listings/' + encodeURIComponent(listingId)
  const listing = useApi(path)
  const availability = useApi(path + '/availability')
  const categories = useApi('/categories')
  const { users } = useUser()

  if (listing.error === 'Record not found.') {
    return (
      <>
        <h1>Food not found</h1>
        <p>This listing does not exist. The link may be wrong.</p>
        <Link to="/">Back to discovery</Link>
      </>
    )
  }
  const failed = [listing, availability, categories].find((request) => request.error)
  if (failed) return <Feedback error={failed.error} retry={failed.retry} />
  if (!listing.result || !availability.result || !categories.result) return <Feedback />

  const food = listing.result.data
  // FoodRescue has one pickup window per listing. null means there is none yet.
  const period = availability.result.data[0] ?? null
  const provider = users.find((user) => user.id === food.providerId)
  const category = categories.result.data.find((item) => item.id === food.categoryId)
  const { originalPrice, dietaryTags, allergens, pickupLocation } = food.attributes
  const discount = ((originalPrice - food.price) / originalPrice) * 100

  return (
    <>
      <Link to="/">← Back to discovery</Link>
      <div className="panel food-details">
        <div>
          {food.images.map((image) => (
            <img key={image} src={imageUrl(image)} alt={food.title} />
          ))}
        </div>
        <div>
          <small>
            {category?.name} <AvailabilityBadge listing={food} period={period} />
          </small>
          <h1>{food.title}</h1>
          <p>{food.description}</p>
          <p className="food-price">
            <strong>{money(food.price)}</strong> <del>{money(originalPrice)}</del>{' '}
            {discount.toFixed(1)}% off
          </p>
          <p>You save {money(originalPrice - food.price)} per package.</p>
          <dl>
            <dt>Business</dt>
            <dd>
              <Link to={'/users/' + provider.id}>{displayName(provider)}</Link>
            </dd>
            <dt>Packages left</dt>
            <dd>
              {food.availableQuantity} of {food.quantity}
            </dd>
            <dt>Pickup time (Baku)</dt>
            <dd>{period ? formatWindow(period) : 'Not set yet'}</dd>
            <dt>Pickup location</dt>
            <dd>{pickupLocation}</dd>
            <dt>Dietary</dt>
            <dd>{dietaryTags.join(', ') || 'No dietary tags'}</dd>
            <dt>Allergens</dt>
            <dd>{allergens.join(', ') || 'None listed by the business'}</dd>
          </dl>
          <ReserveAction food={food} period={period} />
        </div>
      </div>
      <ReviewSection listingId={food.id} />
    </>
  )
}

// Decides what the current user can do with this food.
function ReserveAction({ food, period }) {
  const { currentUser, business } = useUser()
  const { canReserve, label } = getAvailability(food, period)

  if (food.providerId === currentUser.id) {
    return (
      <p>
        This is your own listing. <Link to="/my-listings">Manage my listings</Link>
      </p>
    )
  }
  if (business) return <p>Switch to a customer account to reserve food.</p>
  if (!canReserve) return <p>You cannot reserve this food: {label.toLowerCase()}.</p>
  return (
    <Link className="button" to={'/reserve/' + food.id}>
      Reserve
    </Link>
  )
}
