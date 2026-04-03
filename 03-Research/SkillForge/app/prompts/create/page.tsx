'use client';

import React, { useState } from 'react';

const categories = ['Writing', 'Coding', 'Design', 'Research', 'Crypto'];
const models = ['GPT', 'Claude', 'Midjourney', 'DALL-E', 'StableDiffusion', 'Gemini'];

export default function CreatePromptPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: '',
    model: '',
    price: 10,
  });
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert('Prompt published successfully!');
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create New Prompt</h1>
          <p className="text-gray-400">Share your prompt with the community and earn DC</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-card border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              placeholder="e.g., Professional Email Writer"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-card border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Brief description of what your prompt does..."
            />
          </div>

          {/* Category & Model */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category *
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      formData.category === cat
                        ? 'bg-primary text-white'
                        : 'bg-card border border-gray-800 text-gray-300 hover:border-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Model *
              </label>
              <div className="flex flex-wrap gap-2">
                {models.map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setFormData({ ...formData, model })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      formData.model === model
                        ? 'bg-secondary text-white'
                        : 'bg-card border border-gray-800 text-gray-300 hover:border-gray-700'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Price (DC) *
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                required
                min={1}
                max={1000}
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-32 bg-card border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              />
              <span className="text-gray-500">Dogechain tokens</span>
            </div>
            <div className="flex gap-2 mt-3">
              {[5, 10, 25, 50, 100].map((price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() => setFormData({ ...formData, price })}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    formData.price === price
                      ? 'bg-primary text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  ${price}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-300">
                Prompt Content *
              </label>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-primary text-sm hover:underline"
              >
                {showPreview ? 'Edit' : 'Preview'}
              </button>
            </div>
            {showPreview ? (
              <div className="bg-gray-900 rounded-lg p-4 min-h-[300px] text-gray-300 whitespace-pre-line">
                {formData.content || 'Your prompt content will appear here...'}
              </div>
            ) : (
              <textarea
                required
                rows={12}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full bg-card border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-mono text-sm"
                placeholder="Write your prompt here. Use [VARIABLE_NAME] for placeholders..."
              />
            )}
            <p className="text-gray-500 text-sm mt-2">
              Use [BRACKETS] to indicate variables that users can customize
            </p>
          </div>

          {/* Tips */}
          <div className="bg-card border border-gray-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-3">💡 Tips for a great prompt</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Be specific about the desired output format</li>
              <li>• Include examples when helpful</li>
              <li>• Use clear variable names in brackets</li>
              <li>• Explain any constraints or requirements</li>
            </ul>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting || !formData.category || !formData.model}
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all hover:scale-[1.02]"
            >
              {isSubmitting ? 'Publishing...' : 'Publish Prompt'}
            </button>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
