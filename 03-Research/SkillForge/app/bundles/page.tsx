'use client';

import { useState } from 'react';
import BundleCard from '../../components/BundleCard';

export interface BundleItem {
  id: string;
  title: string;
  price: number;
  type: 'prompt' | 'skill';
}

export interface Bundle {
  id: string;
  title: string;
  description: string;
  prompts: BundleItem[];
  skills: BundleItem[];
  price: number;
  discount: number;
  category?: string;
  popular?: boolean;
  createdAt?: string;
}

// Mock data - would come from API in real app
const mockBundles: Bundle[] = [
  {
    id: '1',
    title: 'AI Content Creation Pack',
    description: 'Everything you need to create compelling AI-powered content. Includes prompts for writing, social media, and marketing.',
    prompts: [
      { id: 'p1', title: 'Blog Post Generator', price: 19.99, type: 'prompt' },
      { id: 'p2', title: 'Social Media Caption Writer', price: 14.99, type: 'prompt' },
      { id: 'p3', title: 'Email Sequence Builder', price: 24.99, type: 'prompt' },
    ],
    skills: [
      { id: 's1', title: 'Content Strategy', price: 49.99, type: 'skill' },
    ],
    price: 79.99,
    discount: 30,
    category: 'Content',
    popular: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Developer Productivity Suite',
    description: 'Supercharge your development workflow with these expert prompts and skills for code generation, debugging, and documentation.',
    prompts: [
      { id: 'p4', title: 'Code Review Assistant', price: 29.99, type: 'prompt' },
      { id: 'p5', title: 'Documentation Generator', price: 19.99, type: 'prompt' },
    ],
    skills: [
      { id: 's2', title: 'Debugging Master', price: 59.99, type: 'skill' },
      { id: 's3', title: 'Code Optimization', price: 39.99, type: 'skill' },
    ],
    price: 109.99,
    discount: 25,
    category: 'Development',
    popular: true,
    createdAt: '2024-02-01',
  },
  {
    id: '3',
    title: 'Business Analytics Bundle',
    description: 'Data-driven insights and automation for your business. Analyze metrics, generate reports, and make smarter decisions.',
    prompts: [
      { id: 'p6', title: 'Market Analysis Report', price: 34.99, type: 'prompt' },
      { id: 'p7', title: 'Competitor Research', price: 29.99, type: 'prompt' },
      { id: 'p8', title: 'Customer Insights Generator', price: 24.99, type: 'prompt' },
    ],
    skills: [
      { id: 's4', title: 'Data Visualization', price: 69.99, type: 'skill' },
    ],
    price: 129.99,
    discount: 20,
    category: 'Business',
    createdAt: '2024-02-15',
  },
  {
    id: '4',
    title: 'Customer Support Toolkit',
    description: 'Handle customer inquiries with ease. Templates, response patterns, and automation skills included.',
    prompts: [
      { id: 'p9', title: 'Support Response Templates', price: 19.99, type: 'prompt' },
      { id: 'p10', title: 'Complaint Resolution Guide', price: 14.99, type: 'prompt' },
    ],
    skills: [
      { id: 's5', title: 'Sentiment Analysis', price: 39.99, type: 'skill' },
      { id: 's6', title: 'Auto-Response System', price: 49.99, type: 'skill' },
    ],
    price: 99.99,
    discount: 35,
    category: 'Support',
    popular: false,
    createdAt: '2024-03-01',
  },
];

const categories = ['All', 'Content', 'Development', 'Business', 'Support'];

type SortOption = 'popular' | 'newest' | 'discount';

export default function BundlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const filteredBundles = mockBundles
    .filter(bundle => selectedCategory === 'All' || bundle.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
        case 'newest':
          return new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime();
        case 'discount':
          return b.discount - a.discount;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Browse Bundles</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Discover curated collections of prompts and skills at amazing discounts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="popular">Popular</option>
              <option value="newest">Newest</option>
              <option value="discount">Discount</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBundles.map((bundle) => (
            <BundleCard key={bundle.id} bundle={bundle} />
          ))}
        </div>

        {filteredBundles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No bundles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
