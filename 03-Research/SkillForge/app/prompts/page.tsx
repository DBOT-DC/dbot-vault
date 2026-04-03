import Navbar from '@/components/Navbar'

export default function PromptsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">Prompts</h1>
        <p className="text-gray-400 text-lg">
          Browse and discover powerful AI prompts shared by the community.
        </p>
      </div>
    </main>
  )
}
