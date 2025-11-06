import React from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import MobileNav from './MobileNav'

const Layout = ({ children }) => {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="pb-20 md:pb-8">
        {children}
      </main>
      {!isAdminPage && <MobileNav />}
    </div>
  )
}

export default Layout