import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import SearchBar from '../components/SearchBar'
import ItemCard from '../components/ItemCard'
import { Package, Search as SearchIcon } from 'lucide-react'

const HomePage = () => {
  const { items } = useData()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Find Your Lost Items
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Browse photos of lost items found at school. See something that belongs to you? 
          Claim it with just a few taps.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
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
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <SearchIcon className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No items found</h3>
            <p className="text-text-muted">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-surface rounded-lg p-6 border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">How it works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3">
              <SearchIcon className="w-6 h-6" />
            </div>
            <h4 className="font-medium text-text-primary mb-2">1. Browse & Search</h4>
            <p className="text-sm text-text-muted">
              Look through photos of lost items or search by color, brand, or type.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6" />
            </div>
            <h4 className="font-medium text-text-primary mb-2">2. Claim Your Item</h4>
            <p className="text-sm text-text-muted">
              Found your item? Provide details about your child and when it was lost.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3">
              <SearchIcon className="w-6 h-6" />
            </div>
            <h4 className="font-medium text-text-primary mb-2">3. Pick Up</h4>
            <p className="text-sm text-text-muted">
              Once approved, you'll get notified and can pick up at the main office.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage