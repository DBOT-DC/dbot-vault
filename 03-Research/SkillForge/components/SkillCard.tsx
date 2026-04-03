'use client'

import { useState } from 'react'

interface SkillCardProps {
  id: string
  name: string
  description: string
  category: string
  price: number
  rating: number
  downloads: number
  icon?: string
}

const categoryColors: Record<string, string> = {
  Productivity: 'bg-blue-500/20 text-blue-400',
  Development: 'bg-green-500/20 text-green-400',
  Marketing: 'bg-orange-500/20 text-orange-400',
  Analytics: 'bg-cyan-500/20 text-cyan-400',
  Communication: 'bg-purple-500/20 text-purple-400',
  Security: 'bg-red-500/20 text-red-400',
  Integration: 'bg-yellow-500/20 text-yellow-400',
}

export default function SkillCard({
  id,
  name,
  description,
  category,
  price,
  rating,
  downloads,
  icon = '⚡',
}: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isInstalling, setIsInstalling] = useState(false)

  const handleInstall = async () => {
    setIsInstalling(true)
    // Simulate download - in real app, this would trigger .skill file download
    setTimeout(() => {
      setIsInstalling(false)
      alert(`Installing ${name}...`)
    }, 1000)
  }

  return (
    <div
      className={`
        group relative bg-card rounded-xl border border-white/5 
        transition-all duration-300 overflow-hidden
        ${isHovered ? 'border-primary/50 shadow-lg shadow-primary/10 -translate-y-1' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      <div 
        className={`
          absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 
          opacity-0 transition-opacity duration-300
          ${isHovered ? 'opacity-100' : ''}
        `}
      />

      <div className="relative p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-white group-hover:text-primary transition-colors">
                {name}
              </h3>
              <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[category] || 'bg-gray-500/20 text-gray-400'}`}>
                {category}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1 text-yellow-400">
            <span>★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
          <div className="text-gray-500">
            <span className="text-gray-400">{downloads.toLocaleString()}</span> downloads
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="text-lg font-bold">
            {price === 0 ? (
              <span className="text-green-400">Free</span>
            ) : (
              <span className="text-white">${price}</span>
            )}
          </div>
          <button
            onClick={handleInstall}
            disabled={isInstalling}
            className={`
              px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
              ${isInstalling 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-primary hover:bg-primary/80 text-white hover:shadow-lg hover:shadow-primary/25'
              }
            `}
          >
            {isInstalling ? 'Installing...' : 'Install'}
          </button>
        </div>
      </div>
    </div>
  )
}
