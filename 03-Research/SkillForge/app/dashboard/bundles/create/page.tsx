'use client';

import { useState } from 'react';
import { calculateBundlePrice, calculateSavings } from '../../lib/bundleUtils';

interface SelectableItem {
  id: string;
  title: string;
  price: number;
  type: 'prompt' | 'skill';
  selected?: boolean;
}

// Mock data - would come from API in real app
const availablePrompts: SelectableItem[] = [
  { id: 'p1', title: 'Blog Post Generator', price: 19.99, type: 'prompt' },
  { id: 'p2', title: 'Social Media Caption Writer', price: 14.99, type: 'prompt' },
  { id: 'p3', title: 'Email Sequence Builder', price: 24.99, type: 'prompt' },
  { id: 'p4', title: 'Product Description Writer', price: 17.99, type: 'prompt' },
  { id: 'p5', title: 'SEO Optimizer', price: 22.99, type: 'prompt' },
  { id: 'p6', title: 'Press Release Generator', price: 29.99, type: 'prompt' },
  { id: 'p7', title: 'Video Script Writer', price: 19.99, type: 'prompt' },
  { id: 'p8', title: 'Newsletter Template', price: 12.99, type: 'prompt' },
];

const availableSkills: SelectableItem[] = [
  { id: 's1', title: 'Content Strategy', price: 49.99, type: 'skill' },
  { id: 's2', title: 'Debugging Master', price: 59.99, type: 'skill' },
  { id: 's3', title: 'Code Optimization', price: 39.99, type: 'skill' },
  { id: 's4', title: 'Data Visualization', price: 69.99, type: 'skill' },
  { id: 's5', title: 'Sentiment Analysis', price: 39.99, type: 'skill' },
  { id: 's6', title: 'Auto-Response System', price: 49.99, type: 'skill' },
];

type Step = 1 | 2 | 3 | 4;

export default function CreateBundlePage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [prompts, setPrompts] = useState<SelectableItem[]>(availablePrompts);
  const [skills, setSkills] = useState<SelectableItem[]>(availableSkills);
  const [bundlePrice, setBundlePrice] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(20);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedPrompts = prompts.filter(p => p.selected);
  const selectedSkills = skills.filter(s => s.selected);
  const allSelectedItems = [...selectedPrompts, ...selectedSkills];
  
  const originalPrice = allSelectedItems.reduce((sum, item) => sum + item.price, 0);
  const calculatedBundlePrice = calculateBundlePrice(allSelectedItems, discount);
  const savings = calculateSavings(originalPrice, calculatedBundlePrice);

  const togglePrompt = (id: string) => {
    setPrompts(prompts.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };

  const toggleSkill = (id: string) => {
    setSkills(skills.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
  };

  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredSkills = skills.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canProceed = () => {
    if (currentStep === 1) return selectedPrompts.length > 0;
    if (currentStep === 2) return allSelectedItems.length >= 2;
    if (currentStep === 3) return bundlePrice > 0 && discount >= 0;
    return true;
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep((currentStep + 1) as Step);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((currentStep - 1) as Step);
  };

  const steps = [
    { number: 1, title: 'Select Prompts' },
    { number: 2, title: 'Select Skills' },
    { number: 3, title: 'Set Price' },
    { number: 4, title: 'Preview' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Bundle</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Combine prompts and skills into a discounted bundle.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                  currentStep >= step.number
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                }`}>
                  {currentStep > step.number ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : step.number}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep >= step.number ? 'text-gray-900 dark:text-white' : 'text-gray-500'
                } hidden sm:inline`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-12 sm:w-24 h-0.5 mx-2 ${
                    currentStep > step.number ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Select Prompts */}
        {currentStep === 1 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Select Prompts ({selectedPrompts.length} selected)
            </h2>
            
            <input
              type="text"
              placeholder="Search prompts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 mb-6 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
            />

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredPrompts.map((prompt) => (
                <label
                  key={prompt.id}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${
                    prompt.selected
                      ? 'bg-primary/10 border-2 border-primary'
                      : 'bg-gray-50 dark:bg-gray-700/50 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={prompt.selected || false}
                      onChange={() => togglePrompt(prompt.id)}
                      className="w-5 h-5 text-primary rounded focus:ring-primary"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">{prompt.title}</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-300">${prompt.price.toFixed(2)}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Skills */}
        {currentStep === 2 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Select Skills ({selectedSkills.length} selected)
            </h2>
            
            <div className="mb-4 p-4 bg-secondary/10 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Total selected:</strong> {allSelectedItems.length} items
                {allSelectedItems.length < 2 && (
                  <span className="text-red-500 ml-2">(Minimum 2 items required)</span>
                )}
              </p>
            </div>

            <input
              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 mb-6 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
            />

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredSkills.map((skill) => (
                <label
                  key={skill.id}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${
                    skill.selected
                      ? 'bg-secondary/10 border-2 border-secondary'
                      : 'bg-gray-50 dark:bg-gray-700/50 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={skill.selected || false}
                      onChange={() => toggleSkill(skill.id)}
                      className="w-5 h-5 text-secondary rounded focus:ring-secondary"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">{skill.title}</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-300">${skill.price.toFixed(2)}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Set Price */}
        {currentStep === 3 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Set Bundle Price & Discount
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bundle Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={bundlePrice}
                  onChange={(e) => setBundlePrice(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Suggested: ${calculatedBundlePrice.toFixed(2)} (20% discount)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={discount}
                  onChange={(e) => setDiscount(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Recommended: 15-30%
                </p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Selected prompts:</span>
                  <span className="text-gray-900 dark:text-white">{selectedPrompts.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Selected skills:</span>
                  <span className="text-gray-900 dark:text-white">{selectedSkills.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Original price:</span>
                  <span className="text-gray-900 dark:text-white line-through">${originalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 dark:border-gray-600 pt-2">
                  <span className="text-gray-600 dark:text-gray-400">Discount:</span>
                  <span className="text-secondary">{discount}%</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 dark:border-gray-600 pt-2">
                  <span className="text-gray-600 dark:text-gray-400">Bundle price:</span>
                  <span className="text-primary font-bold text-lg">${calculatedBundlePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Savings:</span>
                  <span className="text-secondary font-bold">${savings.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Preview */}
        {currentStep === 4 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Bundle Preview</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">Review your bundle before publishing</p>
                </div>
                {discount > 0 && (
                  <span className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-bold">
                    {discount}% OFF
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Included Prompts ({selectedPrompts.length})
                </h3>
                <div className="space-y-2">
                  {selectedPrompts.map((prompt) => (
                    <div key={prompt.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-gray-900 dark:text-white">{prompt.title}</span>
                      <span className="text-gray-500 line-through">${prompt.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Included Skills ({selectedSkills.length})
                </h3>
                <div className="space-y-2">
                  {selectedSkills.map((skill) => (
                    <div key={skill.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <span className="text-gray-900 dark:text-white">{skill.title}</span>
                      <span className="text-gray-500 line-through">${skill.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Original price:</p>
                    <p className="text-xl text-gray-500 line-through">${originalPrice.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-600 dark:text-gray-300">Bundle price:</p>
                    <p className="text-3xl font-bold text-primary">${calculatedBundlePrice.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600 dark:text-gray-300">You save:</p>
                    <p className="text-2xl font-bold text-secondary">${savings.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors">
                Publish Bundle
              </button>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Previous
          </button>
          
          {currentStep < 4 ? (
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                canProceed()
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Next
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
