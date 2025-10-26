import React from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from './auth-context'

interface Props {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: Props) {
  const auth = React.useContext(AuthContext)

  if (!auth) return null // context not available yet
  if (auth.loading) return <div className="text-center mt-10">Loading...</div>
  if (!auth.user) return <Navigate to="/login" replace />

  return <>{children}</>
}
