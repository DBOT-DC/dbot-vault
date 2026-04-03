'use client'

import SkillCard from './SkillCard'

interface Skill {
  id: string
  name: string
  description: string
  category: string
  price: number
  rating: number
  downloads: number
  icon?: string
}

interface SkillGridProps {
  skills: Skill[]
  isLoading?: boolean
}

function SkeletonCard() {
  return (
    <div className="bg-card rounded-xl border border-white/5 p-5 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-lg bg-gray-700" />
        <div className="space-y-2">
          <div className="w-24 h-4 bg-gray-700 rounded" />
          <div className="w-16 h-3 bg-gray-700 rounded" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="w-full h-3 bg-gray-700 rounded" />
        <div className="w-3/4 h-3 bg-gray-700 rounded" />
      </div>
      <div className="flex gap-4 mb-4">
        <div className="w-12 h-4 bg-gray-700 rounded" />
        <div className="w-20 h-4 bg-gray-700 rounded" />
      </div>
      <div className="pt-4 border-t border-white/5 flex justify-between">
        <div className="w-12 h-6 bg-gray-700 rounded" />
        <div className="w-20 h-8 bg-gray-700 rounded" />
      </div>
    </div>
  )
}

export default function SkillGrid({ skills, isLoading = false }: SkillGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (skills.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-white mb-2">No skills found</h3>
        <p className="text-gray-400">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skill) => (
        <SkillCard key={skill.id} {...skill} />
      ))}
    </div>
  )
}
