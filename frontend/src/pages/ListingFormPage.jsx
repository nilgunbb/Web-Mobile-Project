import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import useApi from '../hooks/useApi'
import { request } from '../api/client'
import { emptyForm, toForm, toListingBody, toUtc } from '../utils/listingForm'
import Feedback from '../components/Feedback'
import ListingForm from '../components/ListingForm'

// Used by two routes: /listings/new and /listings/:listingId/edit
export default function ListingFormPage() {
  const { listingId } = useParams()
  const { business } = useUser()
  const categories = useApi('/categories')

  if (!business) return <p>Only business accounts can manage listings.</p>
  if (!categories.result) return <Feedback error={categories.error} retry={categories.retry} />
  const options = categories.result.data
  return listingId ? (
    <EditListing key={listingId} listingId={listingId} categories={options} />
  ) : (
    <AddListing categories={options} />
  )
}

function AddListing({ categories }) {
  const { currentUser } = useUser()
  const navigate = useNavigate()

  async function save(form) {
    const body = { ...toListingBody(form), images: ['/images/food-rescue.svg'] }
    const created = await request('/listings', currentUser.id, 'POST', body)
    const id = created.data.id
    try {
      await saveWindow(id, null, form, currentUser.id)
      navigate('/my-listings')
    } catch (err) {
      // The listing exists now, so continue on its edit page instead of
      // letting the user press Save again and create a second one.
      const message = 'The listing was saved, but not its pickup time: ' + err.message
      navigate('/listings/' + id + '/edit', { replace: true, state: { message } })
    }
  }

  return (
    <>
      <h1>Add listing</h1>
      <ListingForm initial={emptyForm} categories={categories} onSave={save} />
    </>
  )
}

function EditListing({ listingId, categories }) {
  const { currentUser } = useUser()
  const navigate = useNavigate()
  const location = useLocation()
  const path = '/listings/' + encodeURIComponent(listingId)
  const listing = useApi(path)
  const availability = useApi(path + '/availability')

  const failed = [listing, availability].find((result) => result.error)
  if (failed) return <Feedback error={failed.error} retry={failed.retry} />
  if (!listing.result || !availability.result) return <Feedback />

  const food = listing.result.data
  const period = availability.result.data[0] ?? null
  if (food.providerId !== currentUser.id) return <p>You can only edit your own listings.</p>
  if (food.status === 'archived') return <p>Archived listings cannot be edited.</p>

  async function save(form, windowChanged) {
    await request(path, currentUser.id, 'PATCH', toListingBody(form))
    if (windowChanged) {
      try {
        await saveWindow(food.id, period, form, currentUser.id)
      } catch (err) {
        throw new Error('The details were saved, but not the pickup time: ' + err.message)
      }
    }
    navigate('/my-listings')
  }

  return (
    <>
      <h1>Edit listing</h1>
      {location.state?.message && <p role="alert">{location.state.message}</p>}
      <ListingForm
        initial={toForm(food, period)}
        categories={categories}
        expired={Boolean(period?.expired)}
        onSave={save}
      />
      <Link to="/my-listings">Cancel</Link>
    </>
  )
}

// Creates the pickup window, or updates it when the listing already has one.
function saveWindow(listingId, period, form, userId) {
  const times = { startAt: toUtc(form.startAt), endAt: toUtc(form.endAt) }
  if (period) return request('/availability/' + period.id, userId, 'PATCH', times)
  // The backend requires the window capacity to equal the listing quantity.
  const body = { ...times, capacity: Number(form.quantity) }
  return request('/listings/' + listingId + '/availability', userId, 'POST', body)
}
