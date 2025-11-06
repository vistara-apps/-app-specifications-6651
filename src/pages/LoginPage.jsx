import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Mail, User, Shield, Search } from 'lucide-react'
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
    <div className="min-h-screen flex items-center justify-center px-4 py-8 animate-fadeIn">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Search className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">Welcome to FoundIt</h2>
          <p className="mt-2 text-sm sm:text-base text-text-muted">
            Sign in to claim lost items or manage the lost and found
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface p-6 sm:p-8 rounded-xl border shadow-lg space-y-5 sm:space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              I am a:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`p-3 sm:p-4 rounded-lg border-2 transition-all touch-manipulation ${
                  role === 'parent'
                    ? 'border-primary bg-primary/5 text-primary shadow-md scale-[1.02]'
                    : 'border-border text-text-secondary hover:border-primary/50 active:scale-95'
                }`}
              >
                <User className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-medium">Parent</div>
                <div className="text-[10px] sm:text-xs text-text-muted">Browse & claim items</div>
              </button>
              
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`p-3 sm:p-4 rounded-lg border-2 transition-all touch-manipulation ${
                  role === 'admin'
                    ? 'border-primary bg-primary/5 text-primary shadow-md scale-[1.02]'
                    : 'border-border text-text-secondary hover:border-primary/50 active:scale-95'
                }`}
              >
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-medium">Admin</div>
                <div className="text-[10px] sm:text-xs text-text-muted">Manage lost & found</div>
              </button>
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
                placeholder="your.email@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-base sm:text-lg touch-manipulation"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          {/* Info */}
          <div className="bg-primary/5 p-3 sm:p-4 rounded-lg border border-primary/20">
            <p className="text-xs sm:text-sm text-text-muted">
              <strong className="text-primary">Demo Mode:</strong> This is a demonstration. In production, you would receive 
              a magic link via email for secure authentication.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage