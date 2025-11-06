import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Search, User, LogOut, Upload } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group touch-manipulation">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Search className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-text-primary">FoundIt</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-text-muted">
                  Welcome, <span className="font-medium text-text-primary">{user.name}</span>
                </span>
                {user.role === 'admin' && !isAdminPage && (
                  <Link 
                    to="/admin" 
                    className="flex items-center space-x-1 text-primary hover:text-primary-hover transition-colors px-3 py-2 rounded-lg hover:bg-primary/5"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-text-muted hover:text-text-primary transition-colors px-3 py-2 rounded-lg hover:bg-surface-hover"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center space-x-1 text-white bg-primary hover:bg-primary-hover transition-colors px-4 py-2 rounded-lg font-medium"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile User Menu */}
          <div className="md:hidden flex items-center space-x-2">
            {user ? (
              <>
                {user.role === 'admin' && !isAdminPage && (
                  <Link 
                    to="/admin" 
                    className="p-2 text-primary hover:bg-primary/5 rounded-lg transition-colors touch-manipulation"
                    aria-label="Admin dashboard"
                  >
                    <Upload className="w-5 h-5" />
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors touch-manipulation"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center space-x-1 bg-primary text-white hover:bg-primary-hover px-3 py-1.5 rounded-lg text-sm font-medium transition-colors touch-manipulation"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header