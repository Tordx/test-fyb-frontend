import React, { useState, useContext } from 'react'
import { AuthContext } from '../../auth/auth-context'
import { Link } from 'react-router-dom'

export default function Register() {
  const auth = useContext(AuthContext)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try { await auth?.register(form.name, form.email, form.password) }
    catch { setError('Registration failed'); setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Name" required
            value={form.name} onChange={e => setForm({...form,name:e.target.value})}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <input type="email" placeholder="Email" required
            value={form.email} onChange={e => setForm({...form,email:e.target.value})}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <input type="password" placeholder="Password" required
            value={form.password} onChange={e => setForm({...form,password:e.target.value})}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <button type="submit" disabled={loading}
            className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 disabled:opacity-60">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          Already have an account? <Link to="/login" className="text-orange-600">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
