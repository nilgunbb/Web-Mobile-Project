import { Routes, Route, Link } from 'react-router-dom'
import FoodDetailsPage from './pages/FoodDetailsPage'
import MyListingsPage from './pages/MyListingsPage'
import ListingFormPage from './pages/ListingFormPage'
import ReservationPage from './pages/ReservationPage'
import OrdersPage from './pages/OrdersPage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import FavouritesPage from './pages/FavouritesPage'

export default function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<h1>FoodRescue</h1>} />
          <Route path="/profile" element={<h1>Profile</h1>} />
          <Route path="/users/:userId" element={<h1>Public profile</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
          <Route path="/food/:listingId" element={<FoodDetailsPage />} />
          <Route path="/my-listings" element={<MyListingsPage />} />
          <Route path="/listings/new" element={<ListingFormPage />} />
          <Route path="/listings/:listingId/edit" element={<ListingFormPage />} />
          <Route path="/reserve/:listingId" element={<ReservationPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route
            path="*"
            element={
              <>
                <h1>Page not found</h1>
                <Link to="/">Back to discovery</Link>
              </>
            }
          />
        </Routes>
      </main>
    </>
  )
}
