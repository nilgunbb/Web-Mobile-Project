import { Link } from 'react-router-dom'
import { money } from '../utils/format'

export const labels = {
  pending: 'Requested',
  confirmed: 'Approved',
  in_progress: 'Ready for pickup',
  completed: 'Collected',
  cancelled: 'Cancelled',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
}

function pickup(iso) {
  return new Date(iso).toLocaleString('en-GB', {
    timeZone: 'Asia/Baku',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function OrderList({ orders }) {
  if (!orders.length) return <p>No matching reservations.</p>
  return orders.map((order) => (
    <div className="row" key={order.id}>
      <div>
        <Link to={'/orders/' + order.id}>{order.listingSnapshot.title}</Link>
        <small>
          {order.quantity} × package · Pickup {pickup(order.listingSnapshot.startAt)} (Baku)
        </small>
      </div>
      <b>
        {labels[order.status]}
        {order.overdue ? ' · Overdue' : order.expired ? ' · Expired' : ''}
      </b>
      <strong>{money(order.totalPrice)}</strong>
    </div>
  ))
}
