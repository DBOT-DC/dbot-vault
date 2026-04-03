import Link from 'next/link'
import { Code2, Layers, MessageSquare } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="border-b border-gray-800 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SF</span>
            </div>
            <span className="text-xl font-bold">SkillForge</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link 
              href="/prompts" 
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Prompts</span>
            </Link>
            <Link 
              href="/skills" 
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Skills</span>
            </Link>
            <Link 
              href="/api" 
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>API</span>
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <button className="text-gray-300 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg text-sm font-medium transition-colors">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
