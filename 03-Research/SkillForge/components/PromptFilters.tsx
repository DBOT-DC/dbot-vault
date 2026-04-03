'use client';

import React, { useState } from 'react';

interface PromptFiltersProps {
  onFilterChange?: (filters: FilterState) => void;
}

interface FilterState {
  categories: string[];
  models: string[];
  priceRange: [number, number];
  sortBy: 'newest' | 'popular' | 'price_low' | 'price_high';
}

const categories = ['Writing', 'Coding', 'Design', 'Research', 'Crypto'];
const models = ['GPT', 'Claude', 'Midjourney', 'DALL-E', 'StableDiffusion', 'Gemini'];

export default function PromptFilters({ onFilterChange }: PromptFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    models: [],
    priceRange: [0, 100],
    sortBy: 'newest',
  });

  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100);

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleModelToggle = (model: string) => {
    const newModels = filters.models.includes(model)
      ? filters.models.filter((m) => m !== model)
      : [...filters.models, model];
    const newFilters = { ...filters, models: newModels };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handlePriceChange = () => {
    const newFilters = { ...filters, priceRange: [priceMin, priceMax] as [number, number] };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleSortChange = (sortBy: FilterState['sortBy']) => {
    const newFilters = { ...filters, sortBy };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="bg-card border border-gray-800 rounded-xl p-6 space-y-6">
      <h2 className="text-xl font-bold text-white">Filters</h2>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryToggle(category)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filters.categories.includes(category)
                  ? 'bg-primary text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Model Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Model</h3>
        <div className="flex flex-wrap gap-2">
          {models.map((model) => (
            <button
              key={model}
              onClick={() => handleModelToggle(model)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filters.models.includes(model)
                  ? 'bg-secondary text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {model}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Price Range (DC)</h3>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <input
              type="number"
              min={0}
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              onBlur={handlePriceChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
              placeholder="Min"
            />
          </div>
          <span className="text-gray-500">-</span>
          <div className="flex-1">
            <input
              type="number"
              min={0}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              onBlur={handlePriceChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
              placeholder="Max"
            />
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          onMouseUp={handlePriceChange}
          className="w-full mt-3 accent-primary"
        />
      </div>

      {/* Sort Options */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Sort By</h3>
        <div className="space-y-2">
          {[
            { value: 'newest', label: 'Newest' },
            { value: 'popular', label: 'Most Popular' },
            { value: 'price_low', label: 'Price: Low to High' },
            { value: 'price_high', label: 'Price: High to Low' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleSortChange(option.value as FilterState['sortBy'])}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filters.sortBy === option.value
                  ? 'bg-primary/20 text-primary border border-primary/50'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-transparent'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          const resetFilters: FilterState = {
            categories: [],
            models: [],
            priceRange: [0, 100],
            sortBy: 'newest',
          };
          setFilters(resetFilters);
          setPriceMin(0);
          setPriceMax(100);
          onFilterChange?.(resetFilters);
        }}
        className="w-full py-2 text-sm text-gray-400 hover:text-white transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}
