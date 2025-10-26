import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './auth/auth-context'
import ProtectedRoute from './auth/protected-route'
import Login from './pages/user/login'
import Register from './pages/user/register'
import Products from './pages/products'
import PublicRoute from './auth/public-route'
import ProductDetail from './pages/products/details'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
  path="/products/:id"
  element={
    <ProtectedRoute>
      <ProductDetail />
    </ProtectedRoute>
  }
/>
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
