import React, { createContext, useContext, useState, useEffect } from 'react'
import { format, subDays, addDays } from 'date-fns'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data
const generateMockItems = () => [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=200&h=150&fit=crop',
    category: 'jacket',
    tags: ['blue', 'nike', 'zip-up', 'medium'],
    description: 'Blue Nike jacket found in gym area',
    status: 'available',
    uploadedAt: subDays(new Date(), 2),
    expiresAt: addDays(new Date(), 88),
    schoolId: 'school-1'
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=150&fit=crop',
    category: 'water_bottle',
    tags: ['pink', 'hydroflask', 'stickers'],
    description: 'Pink water bottle with unicorn stickers',
    status: 'available',
    uploadedAt: subDays(new Date(), 1),
    expiresAt: addDays(new Date(), 89),
    schoolId: 'school-1'
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=150&fit=crop',
    category: 'lunch_box',
    tags: ['red', 'spiderman', 'thermos'],
    description: 'Red Spiderman lunch box',
    status: 'available',
    uploadedAt: subDays(new Date(), 5),
    expiresAt: addDays(new Date(), 85),
    schoolId: 'school-1'
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1556306535-38febf6782e7?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556306535-38febf6782e7?w=200&h=150&fit=crop',
    category: 'electronics',
    tags: ['white', 'airpods', 'case'],
    description: 'White AirPods with charging case',
    status: 'claimed',
    uploadedAt: subDays(new Date(), 3),
    expiresAt: addDays(new Date(), 87),
    claimedAt: subDays(new Date(), 1),
    schoolId: 'school-1'
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=150&fit=crop',
    category: 'jacket',
    tags: ['black', 'adidas', 'hoodie', 'large'],
    description: 'Black Adidas hoodie, size large',
    status: 'available',
    uploadedAt: subDays(new Date(), 30),
    expiresAt: addDays(new Date(), 60),
    schoolId: 'school-1'
  },
  {
    id: '6',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=150&fit=crop',
    category: 'water_bottle',
    tags: ['blue', 'owala', 'name-written'],
    description: 'Light blue Owala bottle with name written on cap',
    status: 'available',
    uploadedAt: subDays(new Date(), 1),
    expiresAt: addDays(new Date(), 89),
    schoolId: 'school-1'
  }
]

const generateMockClaims = () => [
  {
    id: '1',
    itemId: '2',
    parentEmail: 'sarah.chen@email.com',
    childName: 'Lily Chen',
    claimReason: 'My daughter Lily lost her light pink Hydroflask bottle yesterday, has unicorn stickers on it',
    status: 'pending',
    submittedAt: new Date(),
  },
  {
    id: '2',
    itemId: '4',
    parentEmail: 'mike.johnson@email.com',
    childName: 'Alex Johnson',
    claimReason: 'These are my son\'s AirPods, lost them during PE class on Tuesday',
    status: 'approved',
    submittedAt: subDays(new Date(), 2),
    reviewedAt: subDays(new Date(), 1),
  }
]

export const DataProvider = ({ children }) => {
  const [items, setItems] = useState(generateMockItems())
  const [claims, setClaims] = useState(generateMockClaims())
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'jacket', label: 'Jackets & Outerwear' },
    { value: 'water_bottle', label: 'Water Bottles' },
    { value: 'lunch_box', label: 'Lunch Boxes' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'other', label: 'Other' }
  ]

  const filteredItems = items.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    
    return matchesSearch && matchesCategory && item.status === 'available'
  })

  const addItem = (itemData) => {
    const newItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...itemData,
      status: 'available',
      uploadedAt: new Date(),
      expiresAt: addDays(new Date(), 90),
      schoolId: 'school-1'
    }
    setItems(prev => [newItem, ...prev])
    return newItem
  }

  const submitClaim = (itemId, claimData) => {
    const newClaim = {
      id: Math.random().toString(36).substr(2, 9),
      itemId,
      ...claimData,
      status: 'pending',
      submittedAt: new Date()
    }
    setClaims(prev => [...prev, newClaim])
    return newClaim
  }

  const reviewClaim = (claimId, approved, reviewNotes = '') => {
    setClaims(prev => prev.map(claim => 
      claim.id === claimId 
        ? { 
            ...claim, 
            status: approved ? 'approved' : 'denied',
            reviewedAt: new Date(),
            reviewNotes 
          }
        : claim
    ))

    if (approved) {
      const claim = claims.find(c => c.id === claimId)
      if (claim) {
        setItems(prev => prev.map(item =>
          item.id === claim.itemId
            ? { ...item, status: 'claimed', claimedAt: new Date() }
            : item
        ))
      }
    }
  }

  const getItemById = (id) => items.find(item => item.id === id)
  const getClaimsByItemId = (itemId) => claims.filter(claim => claim.itemId === itemId)
  const getPendingClaims = () => claims.filter(claim => claim.status === 'pending')

  const getAnalytics = () => {
    const totalItems = items.length
    const availableItems = items.filter(item => item.status === 'available').length
    const claimedItems = items.filter(item => item.status === 'claimed').length
    const pendingClaims = claims.filter(claim => claim.status === 'pending').length
    
    const categoryStats = categories.slice(1).map(cat => ({
      category: cat.label,
      count: items.filter(item => item.category === cat.value).length
    }))

    const expiringItems = items.filter(item => {
      const daysUntilExpiry = Math.ceil((item.expiresAt - new Date()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry <= 30 && item.status === 'available'
    }).length

    return {
      totalItems,
      availableItems,
      claimedItems,
      pendingClaims,
      categoryStats,
      expiringItems
    }
  }

  const value = {
    items: filteredItems,
    allItems: items,
    claims,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    addItem,
    submitClaim,
    reviewClaim,
    getItemById,
    getClaimsByItemId,
    getPendingClaims,
    getAnalytics
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}