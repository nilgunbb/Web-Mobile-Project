import { useState } from 'react'
import { validateListing } from '../utils/listingForm'
import Field from './Field'

// Controlled form for adding and editing. The page decides how to save:
// onSave(form, windowChanged) returns a promise and throws when the API refuses.
// expired: the batch has ended, so its quantity and pickup time are locked.
export default function ListingForm({ initial, categories, expired = false, onSave }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)

  function field(name) {
    return {
      value: form[name],
      onChange: (e) => {
        setForm({ ...form, [name]: e.target.value })
        setErrors({ ...errors, [name]: '' }) // hide the old message while typing
      },
    }
  }

  async function submit(e) {
    e.preventDefault()
    const windowChanged = form.startAt !== initial.startAt || form.endAt !== initial.endAt
    const needsWindow = !initial.startAt // new listing, or one saved without a window
    const found = validateListing(form, windowChanged || needsWindow)
    setErrors(found)
    setSaveError('')
    if (Object.keys(found).length > 0) return

    setSaving(true) // disables the button, so a double click cannot save twice
    try {
      await onSave(form, windowChanged)
    } catch (err) {
      setSaveError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="panel stack" onSubmit={submit} noValidate>
      <Field label="Title" error={errors.title}>
        <input maxLength="120" {...field('title')} />
      </Field>
      <Field label="Description" error={errors.description}>
        <textarea maxLength="2000" {...field('description')} />
      </Field>
      <Field label="Category" error={errors.categoryId}>
        <select {...field('categoryId')}>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </Field>
      <div className="fields">
        <Field label="Original price (AZN)" error={errors.originalPrice}>
          <input type="number" min="0" step="0.01" {...field('originalPrice')} />
        </Field>
        <Field label="Discounted price (AZN)" error={errors.price}>
          <input type="number" min="0" step="0.01" {...field('price')} />
        </Field>
        <Field label="Number of packages" error={errors.quantity}>
          <input type="number" min="1" disabled={expired} {...field('quantity')} />
        </Field>
      </div>
      <div className="fields">
        <Field label="Pickup starts (Baku time)" error={errors.startAt}>
          <input type="datetime-local" disabled={expired} {...field('startAt')} />
        </Field>
        <Field label="Pickup ends (Baku time)" error={errors.endAt}>
          <input type="datetime-local" disabled={expired} {...field('endAt')} />
        </Field>
      </div>
      {expired && (
        <p>This batch has expired, so its quantity and pickup time are locked. Add a new listing for new food.</p>
      )}
      <Field label="Pickup location" error={errors.pickupLocation}>
        <input maxLength="2000" {...field('pickupLocation')} />
      </Field>
      <Field label="Dietary tags (separate with commas)">
        <input placeholder="vegetarian, halal" {...field('dietaryTags')} />
      </Field>
      <Field label="Allergens (separate with commas)">
        <input placeholder="milk, nuts" {...field('allergens')} />
      </Field>
      {saveError && <p role="alert">{saveError}</p>}
      <button disabled={saving}>{saving ? 'Saving…' : 'Save listing'}</button>
    </form>
  )
}
