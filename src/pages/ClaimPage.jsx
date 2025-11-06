import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Package } from 'lucide-react'

const ClaimPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-text-muted hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to browse</span>
      </button>

      <div className="card p-8 text-center">
        <Package className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-text-primary mb-2">Claim Status</h1>
        <p className="text-text-muted">
          This page would show the claim status and history for item {id}.
          In production, this would display real-time updates on claim approval status.
        </p>
      </div>
    </div>
  )
}

export default ClaimPage
