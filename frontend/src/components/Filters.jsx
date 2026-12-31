import { useState } from 'react'

export const defaults = {
  search: '',
  categoryId: '',
  minPrice: '',
  maxPrice: '',
  available: '',
  dietaryTag: '',
  minDiscount: '',
  pickupDate: '',
  sort: 'createdAt',
  order: 'desc',
}

export default function Filters({ categories, onApply }) {
  const [form, setForm] = useState(defaults)

  function field(name) {
    return { value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) }
  }

  function reset() {
    setForm(defaults)
    onApply(defaults)
  }

  return (
    <form
      className="panel filters"
      onSubmit={(e) => {
        e.preventDefault()
        onApply(form)
      }}
    >
      <div className="search">
        <input
          aria-label="Search food"
          type="search"
          placeholder="Search food by name or description"
          {...field('search')}
        />
        <button>Search</button>
        <button type="button" className="light" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="fields">
        <label>
          Category
          <select {...field('categoryId')}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Min AZN
          <input type="number" min="0" step="0.01" placeholder="0" {...field('minPrice')} />
        </label>
        <label>
          Max AZN
          <input
            type="number"
            min={form.minPrice || 0}
            step="0.01"
            placeholder="Any"
            {...field('maxPrice')}
          />
        </label>
        <label>
          Availability
          <select {...field('available')}>
            <option value="">All batches</option>
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </select>
        </label>
        <label>
          Dietary tag
          <input placeholder="e.g. vegetarian" list="tags" {...field('dietaryTag')} />
        </label>
        <datalist id="tags">
          <option value="vegetarian" />
        </datalist>
        <label>
          Min discount %
          <input type="number" min="0" max="100" placeholder="0" {...field('minDiscount')} />
        </label>
        <label>
          Pickup date
          <input type="date" {...field('pickupDate')} />
        </label>
        <label>
          Sort by
          <select {...field('sort')}>
            <option value="createdAt">Date added</option>
            <option value="price">Price</option>
            <option value="title">Title</option>
          </select>
        </label>
        <label>
          Order
          <select {...field('order')}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>
      <small>Press Search to apply filters and sorting.</small>
    </form>
  )
}
