'use client';

import React from 'react';
import PromptCard from './PromptCard';

interface Prompt {
  id: string;
  title: string;
  description: string;
  category: string;
  model: string;
  price: number;
  rating: number;
  downloads: number;
  imageUrl?: string;
}

interface PromptGridProps {
  prompts: Prompt[];
  loading?: boolean;
}

function SkeletonCard() {
  return (
    <div className="bg-card border border-gray-800 rounded-xl overflow-hidden animate-pulse">
      <div className="h-40 bg-gray-800" />
      <div className="p-5">
        <div className="flex justify-between mb-3">
          <div className="h-6 w-20 bg-gray-800 rounded-full" />
          <div className="h-6 w-6 bg-gray-800 rounded" />
        </div>
        <div className="h-6 w-3/4 bg-gray-800 rounded mb-2" />
        <div className="h-4 w-full bg-gray-800 rounded mb-4" />
        <div className="flex justify-between">
          <div className="h-4 w-16 bg-gray-800 rounded" />
          <div className="h-6 w-12 bg-gray-800 rounded" />
        </div>
      </div>
    </div>
  );
}

export default function PromptGrid({ prompts, loading = false }: PromptGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (prompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-white mb-2">No prompts found</h3>
        <p className="text-gray-400">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {prompts.map((prompt) => (
        <PromptCard key={prompt.id} {...prompt} />
      ))}
    </div>
  );
}
