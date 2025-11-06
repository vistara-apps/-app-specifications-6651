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
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border md:hidden shadow-lg z-40 safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2 px-2">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={`${item.path}-${index}`}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all touch-manipulation min-w-[60px] ${
                isActive 
                  ? 'text-primary bg-primary/10 scale-105' 
                  : 'text-text-muted hover:text-text-primary active:scale-95'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileNav