'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'

interface SkillMetadata {
  name: string
  description: string
  category: string
  price: number
  icon: string
}

const categories = [
  'Productivity',
  'Development',
  'Marketing',
  'Analytics',
  'Communication',
  'Security',
  'Integration',
]

const iconOptions = ['⚡', '🔧', '📊', '💬', '🤖', '📁', '🔒', '🌐', '💡', '🎯']

export default function CreateSkillPage() {
  const [step, setStep] = useState<'upload' | 'metadata' | 'preview'>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [metadata, setMetadata] = useState<SkillMetadata>({
    name: '',
    description: '',
    category: '',
    price: 0,
    icon: '⚡',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (!selectedFile.name.endsWith('.skill') && !selectedFile.name.endsWith('.zip')) {
        setErrors({ ...errors, file: 'Please upload a .skill or .zip file' })
        return
      }
      setFile(selectedFile)
      setErrors({ ...errors, file: '' })
    }
  }

  const validateMetadata = () => {
    const newErrors: Record<string, string> = {}
    if (!metadata.name.trim()) newErrors.name = 'Name is required'
    if (!metadata.description.trim()) newErrors.description = 'Description is required'
    if (!metadata.category) newErrors.category = 'Category is required'
    if (metadata.price < 0) newErrors.price = 'Price cannot be negative'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 'upload' && !file) {
      setErrors({ ...errors, file: 'Please upload a skill file' })
      return
    }
    if (step === 'upload') {
      setStep('metadata')
    } else if (step === 'metadata') {
      if (validateMetadata()) {
        setStep('preview')
      }
    }
  }

  const handlePublish = async () => {
    setIsUploading(true)
    // Simulate API call
    setTimeout(() => {
      setIsUploading(false)
      alert('Skill published successfully!')
      // In real app: redirect to skill page
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link 
            href="/skills" 
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Skills
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Create New Skill</h1>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12">
          {['upload', 'metadata', 'preview'].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors
                ${step === s ? 'bg-primary text-white' : 
                  ['upload', 'metadata', 'preview'].indexOf(step) > i ? 'bg-green-500 text-white' : 'bg-gray-700 text-gray-400'}
              `}>
                {['upload', 'metadata', 'preview'].indexOf(step) > i ? '✓' : i + 1}
              </div>
              <span className={`ml-2 capitalize ${step === s ? 'text-white' : 'text-gray-500'}`}>
                {s === 'upload' ? 'Upload' : s === 'metadata' ? 'Details' : 'Preview'}
              </span>
              {i < 2 && <div className="w-12 h-0.5 bg-gray-700 mx-4" />}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-card rounded-xl border border-white/5 p-8">
          {/* Upload Step */}
          {step === 'upload' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">Upload Skill File</h2>
                <p className="text-gray-400 mb-6">
                  Upload your packaged skill as a .skill or .zip file
                </p>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className={`
                  border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
                  ${file ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-primary/50'}
                `}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".skill,.zip"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {file ? (
                  <div>
                    <div className="text-4xl mb-4">📦</div>
                    <div className="text-white font-medium">{file.name}</div>
                    <div className="text-gray-500 text-sm">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setFile(null)
                      }}
                      className="mt-4 text-red-400 hover:text-red-300 text-sm"
                    >
                      Remove file
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="text-4xl mb-4">⬆️</div>
                    <div className="text-white font-medium">Click to upload</div>
                    <div className="text-gray-500 text-sm mt-1">
                      .skill or .zip files only
                    </div>
                  </div>
                )}
              </div>
              {errors.file && (
                <p className="text-red-400 text-sm">{errors.file}</p>
              )}
            </div>
          )}

          {/* Metadata Step */}
          {step === 'metadata' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">Skill Details</h2>
                <p className="text-gray-400 mb-6">
                  Provide information about your skill
                </p>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Skill Name *
                </label>
                <input
                  type="text"
                  value={metadata.name}
                  onChange={(e) => setMetadata({ ...metadata, name: e.target.value })}
                  placeholder="e.g., Discord Integration"
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Description *
                </label>
                <textarea
                  value={metadata.description}
                  onChange={(e) => setMetadata({ ...metadata, description: e.target.value })}
                  placeholder="Describe what your skill does..."
                  rows={4}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Category *
                </label>
                <select
                  value={metadata.category}
                  onChange={(e) => setMetadata({ ...metadata, category: e.target.value })}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className="text-red-400 text-sm mt-1">{errors.category}</p>}
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Price (USD) *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={metadata.price}
                    onChange={(e) => setMetadata({ ...metadata, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-background border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <p className="text-gray-500 text-sm mt-1">Set to 0 for free</p>
                {errors.price && <p className="text-red-400 text-sm mt-1">{errors.price}</p>}
              </div>

              {/* Icon */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Icon
                </label>
                <div className="flex flex-wrap gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setMetadata({ ...metadata, icon })}
                      className={`
                        w-12 h-12 rounded-lg flex items-center justify-center text-2xl transition-all
                        ${metadata.icon === icon 
                          ? 'bg-primary text-white ring-2 ring-primary ring-offset-2 ring-offset-card' 
                          : 'bg-background hover:bg-white/5'
                        }
                      `}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Preview Step */}
          {step === 'preview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">Preview</h2>
                <p className="text-gray-400 mb-6">
                  Review your skill before publishing
                </p>
              </div>

              {/* Preview Card */}
              <div className="bg-background rounded-xl border border-white/5 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl">
                    {metadata.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white">{metadata.name}</h3>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                      {metadata.category}
                    </span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {metadata.price === 0 ? 'Free' : `$${metadata.price}`}
                  </div>
                </div>
                <p className="text-gray-400 mt-4">{metadata.description}</p>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-4 text-sm text-gray-500">
                  <span>📦 {(file?.size || 0 / 1024 / 1024).toFixed(2)} MB</span>
                  <span>📝 .skill file</span>
                </div>
              </div>

              {/* File Info */}
              <div className="bg-background rounded-xl border border-white/5 p-4">
                <h4 className="text-sm font-medium text-gray-400 mb-2">Package Contents</h4>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📦</span>
                  <div>
                    <div className="text-white">{file?.name}</div>
                    <div className="text-gray-500 text-sm">
                      {file && (file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
            {step !== 'upload' ? (
              <button
                onClick={() => setStep(step === 'preview' ? 'metadata' : 'upload')}
                className="px-6 py-3 rounded-lg font-medium text-gray-400 hover:text-white transition-colors"
              >
                Back
              </button>
            ) : (
              <div />
            )}
            
            {step !== 'preview' ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg font-medium transition-colors"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handlePublish}
                disabled={isUploading}
                className={`px-8 py-3 rounded-lg font-medium transition-all ${
                  isUploading
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-green-500 hover:bg-green-600 text-white hover:shadow-lg hover:shadow-green-500/25'
                }`}
              >
                {isUploading ? 'Publishing...' : 'Publish Skill'}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
