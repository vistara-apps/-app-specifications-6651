import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Tag, MapPin, Clock, User } from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import ClaimModal from '../components/ClaimModal'

const ItemDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getItemById } = useData()
  const { user } = useAuth()
  const [showClaimModal, setShowClaimModal] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const item = getItemById(id)

  if (!item) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Item Not Found</h1>
        <p className="text-text-muted mb-6">The item you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Browse
        </button>
      </div>
    )
  }

  const daysUntilExpiry = Math.ceil((item.expiresAt - new Date()) / (1000 * 60 * 60 * 24))
  const isExpiringSoon = daysUntilExpiry <= 30
  const isClaimed = item.status === 'claimed'

  const handleClaimSuccess = () => {
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 5000)
  }

  const handleClaimClick = () => {
    if (!user) {
      navigate('/login')
      return
    }
    setShowClaimModal(true)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 animate-fadeIn">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-text-muted hover:text-text-primary mb-4 sm:mb-6 transition-all hover:gap-3 touch-manipulation"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm sm:text-base">Back to browse</span>
      </button>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-success/10 border border-success/20 text-success px-4 py-3 rounded-lg mb-4 sm:mb-6 animate-fadeInUp shadow-md">
          <p className="font-medium text-sm sm:text-base">Claim submitted successfully!</p>
          <p className="text-xs sm:text-sm mt-1">You'll receive an email notification when your claim is reviewed.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Image */}
        <div className="space-y-3 sm:space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg border shadow-lg bg-surface-hover">
            <img
              src={item.imageUrl}
              alt={item.description}
              loading="eager"
              className={`w-full h-full object-cover transition-transform duration-300 hover:scale-105 ${isClaimed ? 'grayscale' : ''}`}
            />
          </div>
          
          {/* Status Badges */}
          <div className="flex flex-wrap gap-2">
            {isClaimed && (
              <span className="bg-success text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-md">
                Already Claimed
              </span>
            )}
            {isExpiringSoon && !isClaimed && (
              <span className="bg-warning text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-md animate-pulse-slow">
                Expires in {daysUntilExpiry} days
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 sm:space-y-6">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary mb-3">
              {item.description}
            </h1>
            <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
              {item.category.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          {/* Tags */}
          {item.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-2 flex items-center space-x-1">
                <Tag className="w-4 h-4" />
                <span>Tags</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-bg text-text-secondary px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <Calendar className="w-4 h-4 text-text-muted" />
              <span className="text-text-muted">Found:</span>
              <span className="text-text-primary font-medium">
                {format(item.uploadedAt, 'MMMM d, yyyy')} 
                ({formatDistanceToNow(item.uploadedAt, { addSuffix: true })})
              </span>
            </div>
            
            <div className="flex items-center space-x-3 text-sm">
              <Clock className="w-4 h-4 text-text-muted" />
              <span className="text-text-muted">Expires:</span>
              <span className={`font-medium ${isExpiringSoon ? 'text-warning' : 'text-text-primary'}`}>
                {format(item.expiresAt, 'MMMM d, yyyy')} ({daysUntilExpiry} days left)
              </span>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <MapPin className="w-4 h-4 text-text-muted" />
              <span className="text-text-muted">Pickup:</span>
              <span className="text-text-primary font-medium">Main Office (8am - 4pm)</span>
            </div>
          </div>

          {/* Claim Button */}
          {!isClaimed ? (
            <div className="space-y-3 sm:space-y-4">
              <button
                onClick={handleClaimClick}
                className="btn-primary w-full text-base sm:text-lg py-3 sm:py-4 touch-manipulation"
              >
                {user ? 'Claim This Item' : 'Login to Claim'}
              </button>
              
              <div className="bg-bg p-3 sm:p-4 rounded-lg border">
                <h4 className="font-medium text-text-primary mb-2 text-sm sm:text-base">Before claiming:</h4>
                <ul className="text-xs sm:text-sm text-text-muted space-y-1.5">
                  <li>• Make sure this item belongs to your child</li>
                  <li>• Have details ready about when/where it was lost</li>
                  <li>• Claims are reviewed within 24 hours</li>
                  <li>• You'll receive email confirmation when approved</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-surface-hover p-4 rounded-lg border">
              <div className="flex items-center space-x-2 text-text-muted">
                <User className="w-5 h-5" />
                <span>This item has already been claimed and picked up.</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Claim Modal */}
      <ClaimModal
        item={item}
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        onSuccess={handleClaimSuccess}
      />
    </div>
  )
}

export default ItemDetails