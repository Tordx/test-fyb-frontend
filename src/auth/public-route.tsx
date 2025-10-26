import React from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from './auth-context'

interface Props {
  children: React.ReactNode
}

export default function PublicRoute({ children }: Props) {
  const auth = React.useContext(AuthContext)

  if (!auth) return null
  if (auth.loading) return <div className="text-center mt-10">Loading...</div>

  // 🔒 If already logged in, redirect to home (or /products if you prefer)
  if (auth.user) return <Navigate to="/" replace />

  return <>{children}</>
}
