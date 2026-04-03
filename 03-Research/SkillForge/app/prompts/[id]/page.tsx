'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';

// Mock data - in real app, fetch from API
const mockPrompt = {
  id: '1',
  title: 'Professional Email Writer',
  description: 'Craft perfect professional emails for any situation. This prompt helps you write clear, concise, and professional emails that get results.',
  content: `You are a professional email writing assistant. Your task is to help me write a clear, professional, and effective email.

Context:
- Recipient: [RECIPIENT_NAME]
- Purpose: [EMAIL_PURPOSE]
- Tone: [FORMAL/CASUAL/FRIENDLY]
- Key points to include:
  1. [POINT_1]
  2. [POINT_2]
  3. [POINT_3]

Please write a professional email that:
- Opens with an appropriate greeting
- States the purpose clearly in the first sentence
- Uses concise paragraphs
- Includes a clear call to action
- Ends with a professional closing

Format the email with proper line spacing and professional formatting.`,
  category: 'Writing',
  model: 'GPT',
  price: 15,
  rating: 4.8,
  downloads: 1234,
  seller: {
    name: 'PromptMaster',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PromptMaster',
    rating: 4.9,
    sales: 5432,
  },
  createdAt: '2024-01-15',
};

const relatedPrompts = [
  { id: '2', title: 'Cold Email Generator', price: 12, category: 'Writing', rating: 4.6 },
  { id: '3', title: 'Follow-up Email Template', price: 8, category: 'Writing', rating: 4.5 },
  { id: '4', title: 'Email Sequence Builder', price: 25, category: 'Writing', rating: 4.9 },
];

function SyntaxHighlight({ code }: { code: string }) {
  // Simple syntax highlighting for prompt content
  const lines = code.split('\n');
  return (
    <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm">
      {lines.map((line, i) => (
        <div key={i} className="text-gray-300">
          {line.startsWith('  ') || line.startsWith('\t') ? (
            <span className="text-purple-400">{line}</span>
          ) : line.includes(':') && !line.startsWith('-') ? (
            <span className="text-blue-400">{line}</span>
          ) : line.startsWith('-') ? (
            <span className="text-green-400">{line}</span>
          ) : (
            <span>{line}</span>
          )}
        </div>
      ))}
    </pre>
  );
}

export default function PromptDetailPage() {
  const params = useParams();
  const [isPreview, setIsPreview] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);

  const prompt = mockPrompt; // Use mock for demo

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
                  {prompt.category}
                </span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400 text-sm">{prompt.model}</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">{prompt.title}</h1>
              <p className="text-gray-400">{prompt.description}</p>
            </div>

            {/* Preview Toggle */}
            <div className="flex items-center justify-between bg-card border border-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPreview(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    !isPreview
                      ? 'bg-primary text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Code View
                </button>
                <button
                  onClick={() => setIsPreview(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isPreview
                      ? 'bg-primary text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Preview
                </button>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>★</span>
                <span>{prompt.rating}</span>
                <span className="text-gray-600">({prompt.downloads} downloads)</span>
              </div>
            </div>

            {/* Content */}
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              {isPreview ? (
                <div className="prose prose-invert max-w-none">
                  <div className="bg-gray-900 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Preview Mode</h3>
                    <p className="text-gray-300 whitespace-pre-line">
                      {prompt.content.replace(/\[.*?\]/g, '(example)')}
                    </p>
                  </div>
                </div>
              ) : (
                <SyntaxHighlight code={prompt.content} />
              )}
            </div>

            {/* Related Prompts */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Related Prompts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedPrompts.map((related) => (
                  <div
                    key={related.id}
                    className="bg-card border border-gray-800 rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer"
                  >
                    <h3 className="text-white font-medium mb-2 truncate">{related.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">★ {related.rating}</span>
                      <span className="text-primary font-bold">${related.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Buy Card */}
            <div className="bg-card border border-gray-800 rounded-xl p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-white mb-2">${prompt.price}</div>
                <div className="text-gray-500 text-sm">Dogechain (DC)</div>
              </div>

              {isPurchased ? (
                <button
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all"
                  onClick={() => {
                    navigator.clipboard.writeText(prompt.content);
                  }}
                >
                  Copy to Clipboard
                </button>
              ) : (
                <button
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold rounded-lg transition-all hover:scale-[1.02]"
                  onClick={() => setIsPurchased(true)}
                >
                  Buy Now
                </button>
              )}

              <div className="mt-4 text-center text-gray-500 text-sm">
                {isPurchased ? 'Purchased! Click to copy.' : 'Instant delivery after payment'}
              </div>

              {/* Features */}
              <div className="mt-6 pt-6 border-t border-gray-800">
                <h4 className="text-white font-medium mb-3">Includes</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    Full prompt template
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    Usage examples
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    Lifetime updates
                  </li>
                </ul>
              </div>
            </div>

            {/* Seller Info */}
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Seller</h3>
              <div className="flex items-center gap-4">
                <img
                  src={prompt.seller.avatar}
                  alt={prompt.seller.name}
                  className="w-12 h-12 rounded-full bg-gray-800"
                />
                <div>
                  <div className="text-white font-medium">{prompt.seller.name}</div>
                  <div className="text-gray-500 text-sm">
                    ★ {prompt.seller.rating} • {prompt.seller.sales} sales
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-all">
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
