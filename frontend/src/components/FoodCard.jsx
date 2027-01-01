import { Link } from 'react-router-dom'
import { money, displayName } from '../utils/format'
import AvailabilityBadge from './AvailabilityBadge'

const icons = {
  Bakery: '🥖',
  Produce: '🥬',
  Meals: '🍲',
  Cafe: '🥪',
  Desserts: '🥧',
  Pantry: '🫘',
  Dairy: '🥛',
  Deli: '🥗',
}

export default function FoodCard({ food, provider, category }) {
  const original = food.attributes.originalPrice
  const discount = (1 - food.price / original) * 100
  return (
    <article className="panel card">
      <div className="art">
        <span aria-hidden="true">{icons[category] || '🍽️'}</span>
        <b>{discount.toFixed(1)}% off</b>
      </div>
      <div className="info">
        <small>
          {category} <AvailabilityBadge listing={food} />
        </small>
        <h3>
          <Link to={'/food/' + food.id}>{food.title}</Link>
        </h3>
        {provider && <Link to={'/users/' + provider.id}>{displayName(provider)}</Link>}
        <p>
          <strong>{money(food.price)}</strong> <del>{money(original)}</del>
        </p>
      </div>
    </article>
  )
}
