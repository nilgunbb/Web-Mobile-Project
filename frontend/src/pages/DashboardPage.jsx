import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import useApi from '../hooks/useApi'
import { statistics } from '../utils/statistics'
import { money, displayName } from '../utils/format'
import Feedback from '../components/Feedback'
import OrderList, { labels } from '../components/OrderList'

export default function DashboardPage() {
  const { currentUser, business } = useUser()
  const role = business ? 'provider' : 'consumer'
  const { result, error, retry } = useApi('/transactions?role=' + role, currentUser.id, true)
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState('recent')
  if (!result) return <Feedback error={error} retry={retry} />

  const orders = result.data
  const stats = statistics(orders)
  const pending = orders.filter((order) => order.status === 'pending')
  const active = orders.filter((order) => ['confirmed', 'in_progress'].includes(order.status))
  active.sort((a, b) => a.listingSnapshot.startAt.localeCompare(b.listingSnapshot.startAt))

  const history = orders.filter((order) => !status || order.status === status)
  history.sort((a, b) => {
    if (sort === 'price') return b.totalPrice - a.totalPrice
    if (sort === 'oldest') return a.createdAt.localeCompare(b.createdAt)
    return b.createdAt.localeCompare(a.createdAt)
  })

  return (
    <>
      <small>{business ? 'Business' : 'Customer'} dashboard</small>
      <h1>{displayName(currentUser)}</h1>
      <p>All-time totals for completed collections</p>
      <div className="grid metrics">
        <div>
          Packages rescued<strong>{stats.packages}</strong>
        </div>
        <div>
          Collections<strong>{stats.collections}</strong>
        </div>
        <div>
          {business ? 'Revenue' : 'Spent'}
          <strong>{money(stats.total)}</strong>
        </div>
        <div>
          {business ? 'Customer savings' : 'Saved'}
          <strong>{money(stats.savings)}</strong>
        </div>
      </div>
      <section className="panel">
        <h2>
          {business ? 'Requests to review' : 'Waiting for approval'} ({pending.length})
        </h2>
        <OrderList orders={pending} />
        <h2>Approved &amp; ready pickups ({active.length})</h2>
        <OrderList orders={active} />
        <Link to="/orders">{business ? 'Manage incoming orders' : 'View my orders'}</Link>
      </section>
      <section className="panel">
        <h2>Reservation history</h2>
        <div className="search">
          <label>
            Status
            <select
              aria-label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {Object.entries(labels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort history
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recent">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="price">Highest total</option>
            </select>
          </label>
        </div>
        <OrderList orders={history} />
      </section>
    </>
  )
}
