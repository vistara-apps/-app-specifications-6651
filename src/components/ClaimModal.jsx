import React, { useState } from 'react'
import { X, User, MessageSquare } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const ClaimModal = ({ item, isOpen, onClose, onSuccess }) => {
  const { user } = useAuth()
  const { submitClaim } = useData()
  const [formData, setFormData] = useState({
    childName: '',
    claimReason: '',
    parentEmail: user?.email || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await submitClaim(item.id, formData)
      onSuccess()
      onClose()
      setFormData({ childName: '', claimReason: '', parentEmail: user?.email || '' })
    } catch (error) {
      console.error('Error submitting claim:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-surface rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-modal animate-fadeInUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b sticky top-0 bg-surface z-10">
          <h2 className="text-lg sm:text-xl font-semibold">Claim This Item</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors touch-manipulation"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Preview */}
        <div className="p-4 sm:p-6 border-b bg-bg/50">
          <div className="flex space-x-3 sm:space-x-4">
            <img
              src={item.thumbnailUrl}
              alt={item.description}
              className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg shadow-md flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-text-primary text-sm sm:text-base">{item.description}</h3>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-surface text-text-muted px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {item.tags.length > 3 && (
                  <span className="text-xs text-text-muted">+{item.tags.length - 3}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <User className="w-4 h-4 inline mr-1" />
              Child's Name
            </label>
            <input
              type="text"
              required
              value={formData.childName}
              onChange={(e) => setFormData(prev => ({ ...prev, childName: e.target.value }))}
              className="input text-sm sm:text-base"
              placeholder="Enter your child's full name"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.parentEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, parentEmail: e.target.value }))}
              className="input text-sm sm:text-base"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <MessageSquare className="w-4 h-4 inline mr-1" />
              Why do you believe this is your child's item?
            </label>
            <textarea
              required
              rows={4}
              value={formData.claimReason}
              onChange={(e) => setFormData(prev => ({ ...prev, claimReason: e.target.value }))}
              className="input resize-none text-sm sm:text-base"
              placeholder="Please provide details like where it was lost, unique identifiers, or distinguishing features..."
            />
          </div>

          <div className="bg-primary/5 p-3 sm:p-4 rounded-lg border border-primary/20">
            <p className="text-xs sm:text-sm text-text-muted">
              <strong className="text-primary">Next steps:</strong> Your claim will be reviewed by school staff within 24 hours. 
              You'll receive an email notification when approved. Items can be picked up at the main office 
              during school hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1 order-2 sm:order-1 touch-manipulation"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2 touch-manipulation"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Claim'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClaimModal