import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Camera, X, Package, Clock, CheckCircle, AlertCircle, BarChart3, TrendingUp, ArrowLeft } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { format } from 'date-fns'

const AdminDashboard = () => {
  const { addItem, getPendingClaims, reviewClaim, getAnalytics, allItems } = useData()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('upload')
  const [uploadForm, setUploadForm] = useState({
    imageUrl: '',
    thumbnailUrl: '',
    category: 'other',
    tags: [],
    description: ''
  })
  const [tagInput, setTagInput] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const pendingClaims = getPendingClaims()
  const analytics = getAnalytics()

  const categories = [
    { value: 'jacket', label: 'Jacket/Outerwear' },
    { value: 'water_bottle', label: 'Water Bottle' },
    { value: 'lunch_box', label: 'Lunch Box' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'other', label: 'Other' }
  ]

  const handleAddTag = () => {
    if (tagInput.trim() && !uploadForm.tags.includes(tagInput.trim())) {
      setUploadForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim().toLowerCase()]
      }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setUploadForm(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleUploadItem = async (e) => {
    e.preventDefault()
    setIsUploading(true)

    try {
      // In production, would upload image to S3/Cloudinary here
      const imageUrl = uploadForm.imageUrl || `https://images.unsplash.com/photo-${Date.now()}?w=400&h=300&fit=crop`
      const thumbnailUrl = uploadForm.thumbnailUrl || imageUrl

      addItem({
        ...uploadForm,
        imageUrl,
        thumbnailUrl
      })

      setUploadSuccess(true)
      setUploadForm({
        imageUrl: '',
        thumbnailUrl: '',
        category: 'other',
        tags: [],
        description: ''
      })

      setTimeout(() => setUploadSuccess(false), 3000)
    } catch (error) {
      console.error('Upload error:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleReviewClaim = (claimId, approved) => {
    reviewClaim(claimId, approved)
  }

  const getClaimItem = (itemId) => {
    return allItems.find(item => item.id === itemId)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-text-muted hover:text-text-primary mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to browse</span>
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Admin Dashboard</h1>
            <p className="text-text-muted mt-1">Manage lost items and review claims</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-text-muted">
            <span>Logged in as:</span>
            <span className="font-medium text-text-primary">{user?.name}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-6 border-b border-border overflow-x-auto">
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'upload'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          <Upload className="w-4 h-4 inline mr-2" />
          Upload Item
        </button>
        <button
          onClick={() => setActiveTab('claims')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap relative ${
            activeTab === 'claims'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          <Clock className="w-4 h-4 inline mr-2" />
          Pending Claims
          {pendingClaims.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-danger text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {pendingClaims.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          <BarChart3 className="w-4 h-4 inline mr-2" />
          Analytics
        </button>
      </div>

      {/* Success Message */}
      {uploadSuccess && (
        <div className="bg-success/10 border border-success/20 text-success px-4 py-3 rounded-lg mb-6 flex items-center">
          <CheckCircle className="w-5 h-5 mr-2" />
          <span className="font-medium">Item uploaded successfully!</span>
        </div>
      )}

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div className="max-w-2xl">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Camera className="w-5 h-5 mr-2" />
              Upload New Item
            </h2>
            <form onSubmit={handleUploadItem} className="space-y-5">
              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  required
                  value={uploadForm.imageUrl}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="input"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-xs text-text-muted mt-1">
                  In production, this would be a camera interface for mobile devices
                </p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Category
                </label>
                <select
                  value={uploadForm.category}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, category: e.target.value }))}
                  className="input"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                  className="input resize-none"
                  placeholder="Brief description of the item (e.g., 'Blue Nike jacket found in gym area')"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Tags
                </label>
                <div className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    className="input flex-1"
                    placeholder="Add tags (color, brand, size, etc.)"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="btn-secondary px-4"
                  >
                    Add
                  </button>
                </div>
                {uploadForm.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {uploadForm.tags.map(tag => (
                      <span
                        key={tag}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center space-x-1"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="hover:text-primary-hover"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? 'Uploading...' : 'Publish Item'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Claims Tab */}
      {activeTab === 'claims' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Pending Claims ({pendingClaims.length})
          </h2>

          {pendingClaims.length === 0 ? (
            <div className="card p-12 text-center">
              <CheckCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">All caught up!</h3>
              <p className="text-text-muted">No pending claims to review at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {pendingClaims.map(claim => {
                const item = getClaimItem(claim.itemId)
                if (!item) return null

                return (
                  <div key={claim.id} className="card p-6">
                    <div className="flex flex-col lg:flex-row lg:space-x-6">
                      {/* Item Image */}
                      <div className="flex-shrink-0 mb-4 lg:mb-0">
                        <img
                          src={item.thumbnailUrl}
                          alt={item.description}
                          className="w-full lg:w-40 h-40 object-cover rounded-lg"
                        />
                      </div>

                      {/* Claim Details */}
                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-lg font-semibold text-text-primary mb-1">
                            {item.description}
                          </h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {item.tags.map(tag => (
                              <span key={tag} className="text-xs bg-bg text-text-muted px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-text-muted">Parent:</span>
                            <span className="text-text-primary font-medium ml-2">{claim.parentEmail}</span>
                          </div>
                          <div>
                            <span className="text-text-muted">Child:</span>
                            <span className="text-text-primary font-medium ml-2">{claim.childName}</span>
                          </div>
                          <div className="md:col-span-2">
                            <span className="text-text-muted">Submitted:</span>
                            <span className="text-text-primary font-medium ml-2">
                              {format(claim.submittedAt, 'MMM d, yyyy h:mm a')}
                            </span>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium text-text-primary mb-1">Claim Reason:</p>
                          <p className="text-sm text-text-secondary bg-bg p-3 rounded-lg">
                            {claim.claimReason}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-3 pt-2">
                          <button
                            onClick={() => handleReviewClaim(claim.id, true)}
                            className="btn-primary flex-1 flex items-center justify-center space-x-2"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span>Approve Claim</span>
                          </button>
                          <button
                            onClick={() => handleReviewClaim(claim.id, false)}
                            className="btn-secondary flex-1 flex items-center justify-center space-x-2"
                          >
                            <X className="w-4 h-4" />
                            <span>Deny Claim</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text-primary flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Analytics Dashboard
          </h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <Package className="w-8 h-8 text-primary" />
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <p className="text-text-muted text-sm">Total Items</p>
              <p className="text-3xl font-bold text-text-primary mt-1">{analytics.totalItems}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <p className="text-text-muted text-sm">Items Claimed</p>
              <p className="text-3xl font-bold text-text-primary mt-1">{analytics.claimedItems}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-8 h-8 text-warning" />
              </div>
              <p className="text-text-muted text-sm">Pending Claims</p>
              <p className="text-3xl font-bold text-text-primary mt-1">{analytics.pendingClaims}</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="w-8 h-8 text-danger" />
              </div>
              <p className="text-text-muted text-sm">Expiring Soon</p>
              <p className="text-3xl font-bold text-text-primary mt-1">{analytics.expiringItems}</p>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Items by Category</h3>
            <div className="space-y-4">
              {analytics.categoryStats.map(stat => (
                <div key={stat.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-primary">{stat.category}</span>
                    <span className="text-sm text-text-muted">{stat.count} items</span>
                  </div>
                  <div className="w-full bg-bg rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${(stat.count / analytics.totalItems) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
