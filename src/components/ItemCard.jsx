import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Tag, CheckCircle } from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'

const ItemCard = ({ item, index = 0 }) => {
  const daysUntilExpiry = Math.ceil((item.expiresAt - new Date()) / (1000 * 60 * 60 * 24))
  const isExpiringSoon = daysUntilExpiry <= 30
  const isClaimed = item.status === 'claimed'

  const getCategoryColor = (category) => {
    const colors = {
      jacket: 'bg-blue-100 text-blue-800',
      water_bottle: 'bg-cyan-100 text-cyan-800',
      lunch_box: 'bg-green-100 text-green-800',
      electronics: 'bg-purple-100 text-purple-800',
      other: 'bg-gray-100 text-gray-800'
    }
    return colors[category] || colors.other
  }

  return (
    <Link 
      to={`/item/${item.id}`} 
      className="block group"
      style={{ 
        animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both` 
      }}
    >
      <div className={`card p-0 overflow-hidden relative transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${isClaimed ? 'opacity-75' : ''}`}>
        {/* Status Badge */}
        {isClaimed && (
          <div className="absolute top-2 right-2 z-10 bg-success text-white px-2 py-1 rounded-md text-xs font-medium flex items-center space-x-1 shadow-md">
            <CheckCircle className="w-3 h-3" />
            <span>Claimed</span>
          </div>
        )}

        {isExpiringSoon && !isClaimed && (
          <div className="absolute top-2 right-2 z-10 bg-warning text-white px-2 py-1 rounded-md text-xs font-medium animate-pulse-slow shadow-md">
            {daysUntilExpiry} days left
          </div>
        )}

        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden bg-surface-hover">
          <img
            src={item.thumbnailUrl}
            alt={item.description}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              isClaimed ? 'grayscale' : ''
            }`}
          />
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
          {/* Category Badge */}
          <div className="flex items-center justify-between">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getCategoryColor(item.category)}`}>
              {item.category.replace('_', ' ').toUpperCase()}
            </span>
            <span className="text-xs text-text-muted flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDistanceToNow(item.uploadedAt, { addSuffix: true })}</span>
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-text-primary font-medium line-clamp-2">
            {item.description}
          </p>

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="flex items-center space-x-1 flex-wrap">
              <Tag className="w-3 h-3 text-text-muted" />
              <div className="flex flex-wrap gap-1">
                {item.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-bg text-text-muted px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {item.tags.length > 3 && (
                  <span className="text-xs text-text-muted">
                    +{item.tags.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

export default ItemCard