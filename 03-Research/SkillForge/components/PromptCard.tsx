'use client';

import React from 'react';

interface PromptCardProps {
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

const categoryColors: Record<string, string> = {
  Writing: 'bg-blue-500/20 text-blue-400',
  Coding: 'bg-green-500/20 text-green-400',
  Design: 'bg-pink-500/20 text-pink-400',
  Research: 'bg-yellow-500/20 text-yellow-400',
  Crypto: 'bg-orange-500/20 text-orange-400',
};

const modelIcons: Record<string, string> = {
  GPT: '🤖',
  Claude: '🧠',
  Midjourney: '🎨',
  DALL-E: '🖼️',
  StableDiffusion: '✨',
  Gemini: '🌟',
};

export default function PromptCard({
  id,
  title,
  description,
  category,
  model,
  price,
  rating,
  downloads,
  imageUrl,
}: PromptCardProps) {
  return (
    <div className="group relative bg-card border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:border-primary/50 cursor-pointer">
      {/* Image Section */}
      {imageUrl && (
        <div className="h-40 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      )}

      <div className="p-5">
        {/* Category Badge */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[category] || 'bg-gray-500/20 text-gray-400'}`}>
            {category}
          </span>
          <span className="text-lg" title={model}>
            {modelIcons[model] || '💬'}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2 truncate group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Stats Row */}
        <div className="flex items-center justify-between">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="text-white text-sm font-medium">{rating.toFixed(1)}</span>
            <span className="text-gray-500 text-xs">({downloads})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold text-lg">${price}</span>
            <span className="text-gray-500 text-xs">DC</span>
          </div>
        </div>

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </div>
  );
}
