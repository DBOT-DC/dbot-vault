import Navbar from '@/components/Navbar'
import { Sparkles, Zap, Shield, Users } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent opacity-50" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            SkillForge
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Create, share, and monetize your AI skills. Build the future of AI-powered automation together.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg font-semibold transition-colors">
              Get Started
            </button>
            <button className="px-8 py-3 bg-card hover:bg-card/80 border border-gray-700 text-white rounded-lg font-semibold transition-colors">
              Explore Skills
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-primary">SkillForge</span>?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-card border border-gray-800 p-6 rounded-xl hover:border-primary/50 transition-colors">
              <Sparkles className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI-Powered Creation</h3>
              <p className="text-gray-400">
                Leverage advanced AI to build powerful skills without writing complex code.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card border border-gray-800 p-6 rounded-xl hover:border-secondary/50 transition-colors">
              <Zap className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">
                Deploy skills in seconds with our optimized infrastructure.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card border border-gray-800 p-6 rounded-xl hover:border-primary/50 transition-colors">
              <Shield className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure by Default</h3>
              <p className="text-gray-400">
                Enterprise-grade security to protect your skills and data.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-card border border-gray-800 p-6 rounded-xl hover:border-secondary/50 transition-colors">
              <Users className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
              <p className="text-gray-400">
                Join thousands of creators building and sharing skills together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>&copy; 2026 SkillForge. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
