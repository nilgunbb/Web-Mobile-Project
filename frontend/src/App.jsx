import { Routes, Route, Link } from 'react-router-dom'
import { useUser } from './context/UserContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import PublicProfilePage from './pages/PublicProfilePage'
import FoodDetailsPage from './pages/FoodDetailsPage'
import MyListingsPage from './pages/MyListingsPage'
import ListingFormPage from './pages/ListingFormPage'
import ReservationPage from './pages/ReservationPage'
import OrdersPage from './pages/OrdersPage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import FavouritesPage from './pages/FavouritesPage'

export default function App() {
  const { currentUser } = useUser()
  return (
    <>
      <Navbar />
      {/* Reset page state when switching accounts. */}
      <main key={currentUser.id}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users/:userId" element={<PublicProfilePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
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
