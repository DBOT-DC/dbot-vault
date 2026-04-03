import Navbar from '@/components/Navbar'

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">Skills</h1>
        <p className="text-gray-400 text-lg">
          Explore and use AI skills created by the community.
        </p>
      </div>
    </main>
  )
}
