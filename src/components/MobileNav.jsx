import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, User, Settings } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const MobileNav = () => {
  const location = useLocation()
  const { user } = useAuth()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/', icon: Search, label: 'Search' },
    { path: '/login', icon: User, label: user ? 'Profile' : 'Login' },
    { path: user?.role === 'admin' ? '/admin' : '/login', icon: Settings, label: 'Admin' }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? 'text-primary bg-primary/10' 
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileNav