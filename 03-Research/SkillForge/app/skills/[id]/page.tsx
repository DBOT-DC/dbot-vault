'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// Mock skill data (in real app, fetch from API)
const mockSkill = {
  id: '1',
  name: 'Discord Integration',
  description: 'Connect your Discord server with powerful automation tools. Manage roles, channels, and notifications seamlessly.',
  category: 'Integration',
  price: 29.99,
  rating: 4.8,
  downloads: 12453,
  version: '2.1.0',
  lastUpdated: '2024-01-15',
  fileSize: '2.4 MB',
  icon: '💬',
  requirements: ['Node.js 18+', 'Discord Bot Token', 'OpenClaw Gateway'],
  seller: {
    name: 'TechForge Labs',
    avatar: '🧪',
    rating: 4.9,
    sales: 15420,
    memberSince: '2023-01',
  },
  readme: `# Discord Integration Skill

## Overview
This skill provides seamless Discord bot integration for OpenClaw, enabling powerful automation and management capabilities.

## Features
- Auto-role management
- Channel moderation
- Notification webhooks
- User tracking
- Custom commands

## Installation
1. Download the .skill file
2. Install via OpenClaw dashboard
3. Configure your Discord bot token
4. Set up desired permissions

## Configuration
\`\`\`json
{
  "botToken": "your-token-here",
  "serverId": "123456789",
  "channels": {
    "modLog": "987654321"
  }
}
\`\`\`

## Support
Join our Discord server for support.`,
  reviews: [
    { id: 1, user: 'CryptoKing', avatar: '👑', rating: 5, text: 'Amazing integration! Works perfectly.', date: '2024-01-10' },
    { id: 2, user: 'DevDave', avatar: '👨‍💻', rating: 5, text: 'Best Discord skill available. Highly recommend!', date: '2024-01-08' },
    { id: 3, user: 'BotMaster', avatar: '🤖', rating: 4, text: 'Great functionality, easy setup.', date: '2024-01-05' },
  ],
}

export default function SkillDetailPage({ params }: { params: { id: string } }) {
  const [isInstalling, setIsInstalling] = useState(false)
  const [activeTab, setActiveTab] = useState<'readme' | 'reviews'>('readme')

  const handleInstall = async () => {
    setIsInstalling(true)
    // Simulate .skill file download
    setTimeout(() => {
      setIsInstalling(false)
      // In real app: window.location.href = `/api/skills/${params.id}/download`
      alert('Downloading .skill file...')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Link 
            href="/skills" 
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Skills
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Skill Header */}
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl">
                {mockSkill.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{mockSkill.name}</h1>
                <p className="text-gray-400 mb-3">{mockSkill.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full">
                    {mockSkill.category}
                  </span>
                  <span className="text-yellow-400">★ {mockSkill.rating}</span>
                  <span className="text-gray-500">{mockSkill.downloads.toLocaleString()} downloads</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-white/5">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab('readme')}
                  className={`pb-4 text-sm font-medium transition-colors relative ${
                    activeTab === 'readme' ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  README
                  {activeTab === 'readme' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-4 text-sm font-medium transition-colors relative ${
                    activeTab === 'reviews' ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Reviews ({mockSkill.reviews.length})
                  {activeTab === 'reviews' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'readme' && (
              <div className="bg-card rounded-xl border border-white/5 p-6">
                <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">
                  {mockSkill.readme}
                </pre>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {mockSkill.reviews.map((review) => (
                  <div key={review.id} className="bg-card rounded-xl border border-white/5 p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/50 to-secondary/50 flex items-center justify-center text-xl">
                        {review.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="font-medium text-white">{review.user}</span>
                            <div className="flex items-center gap-1 mt-1">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-600'}>
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                          <span className="text-gray-500 text-sm">{review.date}</span>
                        </div>
                        <p className="text-gray-400">{review.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Install Card */}
            <div className="bg-card rounded-xl border border-white/5 p-6 sticky top-6">
              <div className="text-3xl font-bold text-white mb-1">
                {mockSkill.price === 0 ? 'Free' : `$${mockSkill.price}`}
              </div>
              <div className="text-gray-500 text-sm mb-6">One-time purchase</div>

              <button
                onClick={handleInstall}
                disabled={isInstalling}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                  isInstalling
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-primary hover:bg-primary/80 text-white hover:shadow-lg hover:shadow-primary/25'
                }`}
              >
                {isInstalling ? 'Downloading...' : 'Download .skill File'}
              </button>

              <div className="mt-6 pt-6 border-t border-white/5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Version</span>
                  <span className="text-white">{mockSkill.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">File Size</span>
                  <span className="text-white">{mockSkill.fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Updated</span>
                  <span className="text-white">{mockSkill.lastUpdated}</span>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-card rounded-xl border border-white/5 p-6">
              <h3 className="font-semibold text-white mb-4">Requirements</h3>
              <ul className="space-y-2">
                {mockSkill.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                    <span className="text-primary">•</span>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Seller Info */}
            <div className="bg-card rounded-xl border border-white/5 p-6">
              <h3 className="font-semibold text-white mb-4">Seller</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/50 to-secondary/50 flex items-center justify-center text-2xl">
                  {mockSkill.seller.avatar}
                </div>
                <div>
                  <div className="font-medium text-white">{mockSkill.seller.name}</div>
                  <div className="text-sm text-gray-500">
                    ★ {mockSkill.seller.rating} • {mockSkill.seller.sales.toLocaleString()} sales
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Member since {mockSkill.seller.memberSince}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
