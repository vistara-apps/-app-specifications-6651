import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Mail, User, Shield } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('parent')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await login(email, role)
      navigate(role === 'admin' ? '/admin' : from, { replace: true })
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary">Welcome to FoundIt</h2>
          <p className="mt-2 text-text-muted">
            Sign in to claim lost items or manage the lost and found
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              I am a:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'parent'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                <User className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm font-medium">Parent</div>
                <div className="text-xs text-text-muted">Browse & claim items</div>
              </button>
              
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'admin'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                <Shield className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm font-medium">Admin</div>
                <div className="text-xs text-text-muted">Manage lost & found</div>
              </button>
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          {/* Info */}
          <div className="bg-bg p-4 rounded-lg">
            <p className="text-sm text-text-muted">
              <strong>Demo Mode:</strong> This is a demonstration. In production, you would receive 
              a magic link via email for secure authentication.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage