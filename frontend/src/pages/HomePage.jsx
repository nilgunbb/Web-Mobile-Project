import { useState } from 'react'
import { useUser } from '../context/UserContext'
import useApi from '../hooks/useApi'
import Filters, { defaults } from '../components/Filters'
import FoodCard from '../components/FoodCard'
import Feedback from '../components/Feedback'

function listingsPath(filters, page) {
  const params = new URLSearchParams({ page, limit: 8 })
  for (const [name, value] of Object.entries(filters)) {
    if (value.trim() === '') continue
    if (name === 'minPrice' || name === 'maxPrice') {
      params.set(name, Math.round(Number(value) * 100))
    } else {
      params.set(name, value.trim())
    }
  }
  return '/listings?' + params
}

export default function HomePage() {
  const { users } = useUser()
  const [filters, setFilters] = useState(defaults)
  const [page, setPage] = useState(1)
  const categories = useApi('/categories')
  const { result, error, retry } = useApi(listingsPath(filters, page))

  function apply(next) {
    setFilters(next)
    setPage(1)
  }

  if (!categories.result) return <Feedback {...categories} />
  const options = categories.result.data
  return (
    <>
      <section className="hero">
        <div>
          <small>BAKU &nbsp; / &nbsp; FOOD RESCUE</small>
          <h1>Good food, second chances.</h1>
          <p>Discover discounted food for pickup from local businesses.</p>
        </div>
        <span aria-hidden="true">🥬 🥖 🍊</span>
      </section>
      <Filters categories={options} onApply={apply} />
      {!result ? (
        <Feedback error={error} retry={retry} />
      ) : result.data.length === 0 ? (
        <p role="status">No food matches your search. Try fewer filters or press Reset.</p>
      ) : (
        <>
          <h2>
            Food near you <small>({result.pagination.totalItems} batches)</small>
          </h2>
          <div className="grid">
            {result.data.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                provider={users.find((user) => user.id === food.providerId)}
                category={options.find((c) => c.id === food.categoryId)?.name}
              />
            ))}
          </div>
          <div className="pager">
            <button
              disabled={!result.pagination.hasPreviousPage}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            Page {page} of {result.pagination.totalPages}
            <button
              disabled={!result.pagination.hasNextPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </>
  )
}
