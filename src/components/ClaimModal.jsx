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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Claim This Item</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Preview */}
        <div className="p-6 border-b">
          <div className="flex space-x-4">
            <img
              src={item.thumbnailUrl}
              alt={item.description}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-medium text-text-primary">{item.description}</h3>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-bg text-text-muted px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
              className="input"
              placeholder="Enter your child's full name"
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
              className="input"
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
              className="input resize-none"
              placeholder="Please provide details like where it was lost, unique identifiers, or distinguishing features..."
            />
          </div>

          <div className="bg-bg p-4 rounded-lg">
            <p className="text-sm text-text-muted">
              <strong>Next steps:</strong> Your claim will be reviewed by school staff within 24 hours. 
              You'll receive an email notification when approved. Items can be picked up at the main office 
              during school hours.
            </p>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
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