import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import SignIn from '../pages/SignIn'
import SignUp from '../pages/SignUp'
import Drinks from '../pages/Drinks'
import History from '../pages/History'
import ProtectedRoute from './ProtectedRoute'
import BalancePage from '../pages/BalancePage'
import UserProfile from '../pages/UserProfile'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />

      <Route
        path="/drinks"
        element={
          <ProtectedRoute>
            <Drinks />
          </ProtectedRoute>
        }
      />

      {/* 🔹 New Balance route */}
      <Route
        path="/balance"
        element={
          <ProtectedRoute>
            <BalancePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
            <ProtectedRoute>
            <UserProfile />
            </ProtectedRoute>
        }
        />
    </Routes>
  )
}
