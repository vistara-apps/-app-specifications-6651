import React, { useState, useEffect } from 'react'
import { useData } from '../contexts/DataContext'
import SearchBar from '../components/SearchBar'
import ItemCard from '../components/ItemCard'
import { Package, Search as SearchIcon, CheckCircle, Clock, Eye } from 'lucide-react'

const HomePage = () => {
  const { items } = useData()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Hero Section */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary mb-2">
          Find Your Lost Items
        </h1>
        <p className="text-sm sm:text-base text-text-muted max-w-2xl mx-auto px-2">
          Browse photos of lost items found at school. See something that belongs to you? 
          Claim it with just a few taps.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 sm:mb-8">
        <SearchBar />
      </div>

      {/* Results */}
      <div className="space-y-6">
        {/* Results Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
            <Package className="w-5 h-5" />
            <span>Available Items ({items.length})</span>
          </h2>
        </div>

        {/* Items Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card p-0 overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-surface-hover" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-surface-hover rounded w-1/3" />
                  <div className="h-4 bg-surface-hover rounded w-full" />
                  <div className="h-3 bg-surface-hover rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {items.map((item, index) => (
              <ItemCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <SearchIcon className="w-12 h-12 sm:w-16 sm:h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-medium text-text-primary mb-2">No items found</h3>
            <p className="text-sm sm:text-base text-text-muted px-4">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="mt-8 sm:mt-12 bg-surface rounded-lg p-5 sm:p-6 border">
        <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-4 sm:mb-6">How it works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform hover:scale-110">
              <Eye className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h4 className="font-medium text-text-primary mb-2 text-sm sm:text-base">1. Browse & Search</h4>
            <p className="text-xs sm:text-sm text-text-muted">
              Look through photos of lost items or search by color, brand, or type.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform hover:scale-110">
              <Package className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h4 className="font-medium text-text-primary mb-2 text-sm sm:text-base">2. Claim Your Item</h4>
            <p className="text-xs sm:text-sm text-text-muted">
              Found your item? Provide details about your child and when it was lost.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform hover:scale-110">
              <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h4 className="font-medium text-text-primary mb-2 text-sm sm:text-base">3. Pick Up</h4>
            <p className="text-xs sm:text-sm text-text-muted">
              Once approved, you'll get notified and can pick up at the main office.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage