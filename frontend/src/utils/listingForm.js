// Converts and checks the data of the add/edit listing form.
// The form keeps text in AZN and Baku time. The API needs qəpik and UTC time.

export const emptyForm = {
  title: '',
  description: '',
  categoryId: '',
  price: '',
  originalPrice: '',
  quantity: '',
  pickupLocation: '',
  dietaryTags: '',
  allergens: '',
  startAt: '',
  endAt: '',
}

const bakuOffset = 4 * 60 * 60 * 1000 // Baku is always UTC+4

// '2027-01-05T12:00' (Baku) -> '2027-01-05T08:00:00.000Z'
export function toUtc(local) {
  return new Date(local + ':00+04:00').toISOString()
}

// '2027-01-05T08:00:00.000Z' -> '2027-01-05T12:00' (Baku)
export function toBaku(iso) {
  return new Date(new Date(iso).getTime() + bakuOffset).toISOString().slice(0, 16)
}

function toQapik(azn) {
  return Math.round(Number(azn) * 100)
}

// 'milk, nuts, milk' -> ['milk', 'nuts']
function toList(text) {
  const items = text.split(',').map((item) => item.trim())
  return [...new Set(items)].filter((item) => item !== '')
}

// Fills the form with an existing listing.
export function toForm(listing, period) {
  const { originalPrice, pickupLocation, dietaryTags, allergens } = listing.attributes
  return {
    title: listing.title,
    description: listing.description,
    categoryId: listing.categoryId,
    price: String(listing.price / 100),
    originalPrice: String(originalPrice / 100),
    quantity: String(listing.quantity),
    pickupLocation,
    dietaryTags: dietaryTags.join(', '),
    allergens: allergens.join(', '),
    startAt: period ? toBaku(period.startAt) : '',
    endAt: period ? toBaku(period.endAt) : '',
  }
}

// Returns an object with one message per wrong field. Empty object = all good.
// checkWindow is false when editing a listing without changing its pickup time.
export function validateListing(form, checkWindow = true, now = new Date()) {
  const errors = {}
  if (form.title.trim().length < 3) errors.title = 'Enter at least 3 characters.'
  if (!form.description.trim()) errors.description = 'Enter a description.'
  if (!form.categoryId) errors.categoryId = 'Choose a category.'
  if (form.price === '' || !(Number(form.price) >= 0)) errors.price = 'Enter 0 or more.'
  if (!(toQapik(form.originalPrice) > toQapik(form.price))) {
    errors.originalPrice = 'The original price must be higher than the discounted price.'
  }
  if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) {
    errors.quantity = 'Enter a whole number, 1 or more.'
  }
  if (!form.pickupLocation.trim()) errors.pickupLocation = 'Enter a pickup location.'
  if (checkWindow) {
    if (!form.startAt) errors.startAt = 'Choose when pickup starts.'
    if (!form.endAt) errors.endAt = 'Choose when pickup ends.'
    else if (form.startAt && form.endAt <= form.startAt) {
      errors.endAt = 'Pickup must end after it starts.'
    } else if (new Date(toUtc(form.endAt)) <= now) {
      errors.endAt = 'Pickup must end in the future.'
    }
  }
  return errors
}

// Builds the body for POST /listings and PATCH /listings/:id.
export function toListingBody(form) {
  return {
    title: form.title.trim(),
    description: form.description.trim(),
    categoryId: form.categoryId,
    price: toQapik(form.price),
    quantity: Number(form.quantity),
    attributes: {
      originalPrice: toQapik(form.originalPrice),
      pickupLocation: form.pickupLocation.trim(),
      dietaryTags: toList(form.dietaryTags),
      allergens: toList(form.allergens),
    },
  }
}
