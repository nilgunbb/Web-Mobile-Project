import { Link, NavLink } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { displayName, isBusiness } from '../utils/format'

export default function Navbar() {
  const { users, currentUser, switchUser, business } = useUser()
  return (
    <header>
      <div className="bar">
        <Link className="brand" to="/">
          <span>◒</span> FoodRescue
        </Link>
        <nav>
          <NavLink to="/">Discover</NavLink>
          {business && <NavLink to="/my-listings">My listings</NavLink>}
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
        <label className="account">
          {business ? 'Business' : 'Customer'}
          <select
            aria-label="Switch account"
            value={currentUser.id}
            onChange={(e) => switchUser(e.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {displayName(user)} · {isBusiness(user) ? 'Business' : 'Customer'} ({user.id})
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  )
}
